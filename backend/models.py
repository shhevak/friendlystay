import json
from datetime import datetime
from sqlalchemy import Column, Integer, String, Float, Boolean, Text, DateTime
from .database import Base

class Property(Base):
    __tablename__ = "properties"

    id = Column(Integer, primary_key=True, index=True, autoincrement=True)
    title = Column(String(255), nullable=False)
    description = Column(Text, nullable=False)
    city = Column(String(50), nullable=False, index=True) # "Chennai" or "Trichy"
    locality = Column(String(100), nullable=False, index=True)
    address = Column(String(255), nullable=False)
    
    listing_type = Column(String(20), nullable=False, index=True) # "buy" or "rent"
    property_type = Column(String(50), nullable=False, index=True) # "Apartment", "Villa / House", "Plot / Land", etc.
    
    bhk = Column(Integer, nullable=True, index=True) # 1, 2, 3, 4...
    bathrooms = Column(Integer, default=1)
    balconies = Column(Integer, default=1)
    
    area_sqft = Column(Float, nullable=False)
    carpet_area_sqft = Column(Float, nullable=True)
    
    price = Column(Float, nullable=False, index=True) # Total in INR for buy; monthly rent in INR for rent
    price_per_sqft = Column(Float, nullable=True)
    maintenance_pm = Column(Float, default=0.0)
    security_deposit = Column(Float, default=0.0) # Relevant for rentals
    
    furnishing = Column(String(50), default="Semi-Furnished") # "Furnished", "Semi-Furnished", "Unfurnished"
    possession_status = Column(String(50), default="Ready to Move") # "Ready to Move", "Under Construction"
    facing = Column(String(30), default="East")
    floor_info = Column(String(50), default="2 of 5")
    parking = Column(String(50), default="1 Covered")
    age_of_property = Column(String(30), default="0-1 Years")
    
    images = Column(Text, nullable=False) # JSON encoded list of URLs
    amenities = Column(Text, nullable=False) # JSON encoded list of amenities
    
    posted_by = Column(String(50), default="Owner") # "Owner", "Builder", "Agent"
    contact_name = Column(String(100), nullable=False)
    contact_phone = Column(String(30), nullable=False)
    contact_email = Column(String(100), nullable=False)
    
    featured = Column(Boolean, default=False)
    created_at = Column(DateTime, default=datetime.utcnow)

    def get_images(self):
        try:
            return json.loads(self.images)
        except Exception:
            return []

    def get_amenities(self):
        try:
            return json.loads(self.amenities)
        except Exception:
            return []

class ContactInquiry(Base):
    __tablename__ = "inquiries"

    id = Column(Integer, primary_key=True, index=True, autoincrement=True)
    property_id = Column(Integer, nullable=False)
    property_title = Column(String(255), nullable=False)
    name = Column(String(100), nullable=False)
    email = Column(String(100), nullable=False)
    phone = Column(String(30), nullable=False)
    message = Column(Text, nullable=True)
    created_at = Column(DateTime, default=datetime.utcnow)
