import os
import sys
from pathlib import Path

from sqlalchemy import create_engine, func, inspect, select, text
from sqlalchemy.orm import Session

PROJECT_ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(PROJECT_ROOT))

from backend.database import Base, engine
from backend.models import ContactInquiry, Property


SOURCE_DATABASE = PROJECT_ROOT / "properties.db"
MODELS = (Property, ContactInquiry)


def main():
    if engine.dialect.name != "postgresql":
        raise SystemExit(
            "DATABASE_URL must point to PostgreSQL. Do not run this against SQLite."
        )
    if not SOURCE_DATABASE.is_file():
        raise SystemExit(f"SQLite source database not found: {SOURCE_DATABASE}")

    source_engine = create_engine(f"sqlite:///{SOURCE_DATABASE.as_posix()}")
    source_tables = set(inspect(source_engine).get_table_names())
    missing_tables = [
        model.__tablename__
        for model in MODELS
        if model.__tablename__ not in source_tables
    ]
    if missing_tables:
        raise SystemExit(
            "SQLite database is missing expected tables: "
            + ", ".join(missing_tables)
        )

    Base.metadata.create_all(bind=engine)
    imported_counts = {}

    with Session(source_engine) as source, Session(engine) as destination:
        with destination.begin():
            existing_counts = {
                model.__tablename__: destination.scalar(
                    select(func.count()).select_from(model)
                )
                for model in MODELS
            }
            populated_tables = [
                table for table, count in existing_counts.items() if count
            ]
            if populated_tables:
                raise SystemExit(
                    "Refusing to import into non-empty PostgreSQL tables: "
                    + ", ".join(populated_tables)
                    + ". Use an empty PostgreSQL database to avoid overwriting data."
                )

            for model in MODELS:
                source_rows = source.scalars(
                    select(model).order_by(model.id)
                ).all()
                destination.add_all(
                    [
                        model(
                            **{
                                column.key: getattr(row, column.key)
                                for column in model.__table__.columns
                            }
                        )
                        for row in source_rows
                    ]
                )
                imported_counts[model.__tablename__] = len(source_rows)

            destination.flush()
            for model in MODELS:
                table = model.__tablename__
                if imported_counts[table]:
                    destination.execute(
                        text(
                            f"SELECT setval("
                            f"pg_get_serial_sequence('{table}', 'id'), "
                            f"(SELECT MAX(id) FROM {table}), true)"
                        )
                    )

    source_engine.dispose()
    print("Migration complete:")
    for table, count in imported_counts.items():
        print(f"  {table}: {count} rows")


if __name__ == "__main__":
    if not os.getenv("DATABASE_URL"):
        raise SystemExit("Set DATABASE_URL to your PostgreSQL connection URL first.")
    main()
