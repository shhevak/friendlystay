import json
import os
from typing import List, Optional
from fastapi import FastAPI, Depends, HTTPException, Query
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.orm import Session
from sqlalchemy import or_, and_, desc, asc

from .database import engine, Base, get_db
from .models import Property, ContactInquiry
from .schemas import (
    PropertyResponse,
    PropertyCreate,
    InquiryCreate,
    InquiryResponse,
    StatsResponse
)
from .seed_data import seed_database

# Initialize database
Base.metadata.create_all(bind=engine)
seed_database()

app = FastAPI(
    title="MagicBricks Chennai & Trichy Property Portal API",
    description="Backend API for searching and listing Indian properties in Chennai and Trichy",
    version="1.0.0"
)

cors_origins = [
    origin.strip()
    for origin in os.getenv(
        "CORS_ORIGINS",
        "http://localhost:5173"
    ).split(",")
    if origin.strip()
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=cors_origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

def property_to_dict(prop: Property) -> dict:
    return {
        "id": prop.id,
        "title": prop.title,
        "description": prop.description,
        "city": prop.city,
        "locality": prop.locality,
        "address": prop.address,
        "listing_type": prop.listing_type,
        "property_type": prop.property_type,
        "bhk": prop.bhk,
        "bathrooms": prop.bathrooms,
        "balconies": prop.balconies,
        "area_sqft": prop.area_sqft,
        "carpet_area_sqft": prop.carpet_area_sqft,
        "price": prop.price,
        "price_per_sqft": prop.price_per_sqft,
        "maintenance_pm": prop.maintenance_pm,
        "security_deposit": prop.security_deposit,
        "furnishing": prop.furnishing,
        "possession_status": prop.possession_status,
        "facing": prop.facing,
        "floor_info": prop.floor_info,
        "parking": prop.parking,
        "age_of_property": prop.age_of_property,
        "images": prop.get_images(),
        "amenities": prop.get_amenities(),
        "posted_by": prop.posted_by,
        "contact_name": prop.contact_name,
        "contact_phone": prop.contact_phone,
        "contact_email": prop.contact_email,
        "featured": prop.featured,
        "created_at": prop.created_at
    }

@app.get("/")
def read_root():
    return {
        "message": "Welcome to MagicBricks Chennai & Trichy Real Estate API",
        "supported_cities": ["Chennai", "Trichy"],
        "endpoints": ["/api/properties", "/api/localities", "/api/stats", "/docs"]
    }

@app.get("/api/properties", response_model=List[PropertyResponse])
def get_properties(
    city: Optional[str] = Query(None, description="Chennai or Trichy"),
    listing_type: Optional[str] = Query(None, description="buy or rent"),
    min_price: Optional[float] = Query(None, description="Minimum price in INR"),
    max_price: Optional[float] = Query(None, description="Maximum price in INR"),
    bhk: Optional[str] = Query(None, description="BHK count, e.g. 1, 2, 3, 4"),
    property_type: Optional[str] = Query(None, description="Apartment, Villa / House, etc."),
    locality: Optional[str] = Query(None, description="Locality / Area"),
    furnishing: Optional[str] = Query(None, description="Furnished, Semi-Furnished, Unfurnished"),
    possession_status: Optional[str] = Query(None, description="Ready to Move, Under Construction"),
    search: Optional[str] = Query(None, description="Keyword search"),
    sort_by: Optional[str] = Query("featured", description="price_asc, price_desc, newest, area_desc, featured"),
    db: Session = Depends(get_db)
):
    query = db.query(Property)

    if city:
        query = query.filter(Property.city.ilike(f"%{city.strip()}%"))

    if listing_type:
        query = query.filter(Property.listing_type.ilike(listing_type.strip()))

    if min_price is not None:
        query = query.filter(Property.price >= min_price)

    if max_price is not None:
        query = query.filter(Property.price <= max_price)

    if bhk:
        bhk_list = []
        for b in bhk.split(","):
            b = b.strip()
            if b.isdigit():
                bhk_list.append(int(b))
            elif b.endswith("+") and b[:-1].isdigit():
                # For example 4+
                bhk_list.extend(range(int(b[:-1]), 10))
        if bhk_list:
            query = query.filter(Property.bhk.in_(bhk_list))

    if property_type:
        query = query.filter(Property.property_type.ilike(f"%{property_type.strip()}%"))

    if locality:
        query = query.filter(Property.locality.ilike(f"%{locality.strip()}%"))

    if furnishing:
        query = query.filter(Property.furnishing.ilike(f"%{furnishing.strip()}%"))

    if possession_status:
        query = query.filter(Property.possession_status.ilike(f"%{possession_status.strip()}%"))

    if search:
        search_term = f"%{search.strip()}%"
        query = query.filter(
            or_(
                Property.title.ilike(search_term),
                Property.description.ilike(search_term),
                Property.locality.ilike(search_term),
                Property.address.ilike(search_term),
                Property.city.ilike(search_term)
            )
        )

    # Sorting
    if sort_by == "price_asc":
        query = query.order_by(asc(Property.price))
    elif sort_by == "price_desc":
        query = query.order_by(desc(Property.price))
    elif sort_by == "area_desc":
        query = query.order_by(desc(Property.area_sqft))
    elif sort_by == "newest":
        query = query.order_by(desc(Property.created_at))
    else: # featured first
        query = query.order_by(desc(Property.featured), desc(Property.id))

    properties = query.all()
    return [property_to_dict(p) for p in properties]

@app.get("/api/properties/{property_id}", response_model=PropertyResponse)
def get_property_by_id(property_id: int, db: Session = Depends(get_db)):
    prop = db.query(Property).filter(Property.id == property_id).first()
    if not prop:
        raise HTTPException(status_code=404, detail="Property not found")
    return property_to_dict(prop)

@app.post("/api/properties", response_model=PropertyResponse, status_code=201)
def create_property(prop_data: PropertyCreate, db: Session = Depends(get_db)):
    # Calculate price per sqft if not provided
    price_per_sqft = prop_data.price_per_sqft
    if not price_per_sqft and prop_data.area_sqft > 0:
        price_per_sqft = round(prop_data.price / prop_data.area_sqft, 2)

    db_prop = Property(
        title=prop_data.title,
        description=prop_data.description,
        city=prop_data.city,
        locality=prop_data.locality,
        address=prop_data.address,
        listing_type=prop_data.listing_type.lower(),
        property_type=prop_data.property_type,
        bhk=prop_data.bhk,
        bathrooms=prop_data.bathrooms,
        balconies=prop_data.balconies,
        area_sqft=prop_data.area_sqft,
        carpet_area_sqft=prop_data.carpet_area_sqft or prop_data.area_sqft * 0.8,
        price=prop_data.price,
        price_per_sqft=price_per_sqft,
        maintenance_pm=prop_data.maintenance_pm or 0.0,
        security_deposit=prop_data.security_deposit or 0.0,
        furnishing=prop_data.furnishing,
        possession_status=prop_data.possession_status,
        facing=prop_data.facing,
        floor_info=prop_data.floor_info,
        parking=prop_data.parking,
        age_of_property=prop_data.age_of_property,
        images=json.dumps(prop_data.images or [
            "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1000&q=80"
        ]),
        amenities=json.dumps(prop_data.amenities or ["24x7 Security", "Power Backup", "Covered Parking"]),
        posted_by=prop_data.posted_by or "Owner",
        contact_name=prop_data.contact_name,
        contact_phone=prop_data.contact_phone,
        contact_email=prop_data.contact_email,
        featured=prop_data.featured or False
    )
    db.add(db_prop)
    db.commit()
    db.refresh(db_prop)
    return property_to_dict(db_prop)

@app.get("/api/localities")
def get_localities(db: Session = Depends(get_db)):
    chennai_locs = db.query(Property.locality).filter(Property.city == "Chennai").distinct().all()
    trichy_locs = db.query(Property.locality).filter(Property.city == "Trichy").distinct().all()

    return {
        "Chennai": sorted([loc[0] for loc in chennai_locs if loc[0]]),
        "Trichy": sorted([loc[0] for loc in trichy_locs if loc[0]])
    }

@app.get("/api/stats", response_model=StatsResponse)
def get_stats(db: Session = Depends(get_db)):
    total = db.query(Property).count()
    chennai_count = db.query(Property).filter(Property.city == "Chennai").count()
    trichy_count = db.query(Property).filter(Property.city == "Trichy").count()
    buy_count = db.query(Property).filter(Property.listing_type == "buy").count()
    rent_count = db.query(Property).filter(Property.listing_type == "rent").count()
    
    # Calculate averages
    buy_props = db.query(Property.price).filter(Property.listing_type == "buy").all()
    rent_props = db.query(Property.price).filter(Property.listing_type == "rent").all()
    
    avg_buy = sum([p[0] for p in buy_props]) / len(buy_props) if buy_props else 0.0
    avg_rent = sum([p[0] for p in rent_props]) / len(rent_props) if rent_props else 0.0

    return {
        "total_properties": total,
        "chennai_total": chennai_count,
        "trichy_total": trichy_count,
        "buy_count": buy_count,
        "rent_count": rent_count,
        "avg_buy_price": round(avg_buy, 2),
        "avg_rent_price": round(avg_rent, 2)
    }

@app.post("/api/contact", response_model=InquiryResponse, status_code=201)
def contact_agent(inquiry: InquiryCreate, db: Session = Depends(get_db)):
    # Verify property exists
    prop = db.query(Property).filter(Property.id == inquiry.property_id).first()
    if not prop:
        raise HTTPException(status_code=404, detail="Property not found")

    new_inquiry = ContactInquiry(
        property_id=inquiry.property_id,
        property_title=inquiry.property_title,
        name=inquiry.name,
        email=inquiry.email,
        phone=inquiry.phone,
        message=inquiry.message
    )
    db.add(new_inquiry)
    db.commit()
    db.refresh(new_inquiry)
    return new_inquiry
