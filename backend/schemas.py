from typing import List, Optional
from datetime import datetime
from pydantic import BaseModel, Field

class PropertyBase(BaseModel):
    title: str
    description: str
    city: str
    locality: str
    address: str
    listing_type: str # buy, rent
    property_type: str # Apartment, Villa / House, Plot / Land, Commercial
    bhk: Optional[int] = None
    bathrooms: Optional[int] = 1
    balconies: Optional[int] = 1
    area_sqft: float
    carpet_area_sqft: Optional[float] = None
    price: float
    price_per_sqft: Optional[float] = None
    maintenance_pm: Optional[float] = 0.0
    security_deposit: Optional[float] = 0.0
    furnishing: Optional[str] = "Semi-Furnished"
    possession_status: Optional[str] = "Ready to Move"
    facing: Optional[str] = "East"
    floor_info: Optional[str] = "2 of 5"
    parking: Optional[str] = "1 Covered"
    age_of_property: Optional[str] = "0-1 Years"
    images: List[str]
    amenities: List[str]
    posted_by: Optional[str] = "Owner"
    contact_name: str
    contact_phone: str
    contact_email: str
    featured: Optional[bool] = False

class PropertyCreate(PropertyBase):
    pass

class PropertyResponse(BaseModel):
    id: int
    title: str
    description: str
    city: str
    locality: str
    address: str
    listing_type: str
    property_type: str
    bhk: Optional[int] = None
    bathrooms: Optional[int] = 1
    balconies: Optional[int] = 1
    area_sqft: float
    carpet_area_sqft: Optional[float] = None
    price: float
    price_per_sqft: Optional[float] = None
    maintenance_pm: Optional[float] = 0.0
    security_deposit: Optional[float] = 0.0
    furnishing: Optional[str] = None
    possession_status: Optional[str] = None
    facing: Optional[str] = None
    floor_info: Optional[str] = None
    parking: Optional[str] = None
    age_of_property: Optional[str] = None
    images: List[str]
    amenities: List[str]
    posted_by: Optional[str] = None
    contact_name: str
    contact_phone: str
    contact_email: str
    featured: bool
    created_at: Optional[datetime] = None

    class Config:
        from_attributes = True

class InquiryCreate(BaseModel):
    property_id: int
    property_title: str
    name: str
    email: str
    phone: str
    message: Optional[str] = ""

class InquiryResponse(InquiryCreate):
    id: int
    created_at: datetime

    class Config:
        from_attributes = True

class StatsResponse(BaseModel):
    total_properties: int
    chennai_total: int
    trichy_total: int
    buy_count: int
    rent_count: int
    avg_buy_price: float
    avg_rent_price: float
