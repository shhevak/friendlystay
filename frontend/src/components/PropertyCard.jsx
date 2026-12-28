import React, { useState } from 'react';
import { Heart, MapPin, Bed, Bath, Maximize2, ShieldCheck, Sparkles, Phone, Compass, ArrowUpRight } from 'lucide-react';
import { formatIndianPrice } from '../utils/formatters';

export default function PropertyCard({ 
  property, 
  isShortlisted, 
  onToggleShortlist, 
  onSelectProperty,
  onOpenContact 
}) {
  const [activeImgIndex, setActiveImgIndex] = useState(0);
  const images = property.images && property.images.length > 0 
    ? property.images 
    : ["https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1000&q=80"];

  const isRent = property.listing_type === "rent";

  return (
    <article className="group bg-white rounded-3xl overflow-hidden border border-[#E8E2D6] hover:border-[#D6CAB8] shadow-[0_4px_20px_rgba(44,39,35,0.04)] hover:shadow-[0_16px_36px_rgba(44,39,35,0.08)] transition-all duration-300 flex flex-col">
      
      {/* Property Image Showcase */}
      <div className="relative aspect-16/10 overflow-hidden bg-[#F2EDE4]">
        <img
          src={images[activeImgIndex]}
          alt={property.title}
          className="w-full h-full object-cover group-hover:scale-103 transition-transform duration-500"
          loading="lazy"
        />

        {/* Gradient overlay for badges */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-black/20 pointer-events-none" />

        {/* Top Floating Badges */}
        <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between">
          <div className="flex items-center gap-1.5">
            {/* Listing Type Tag */}
            <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider shadow-sm text-white ${
              isRent ? "bg-[#4B6652]" : "bg-[#C86D51]"
            }`}>
              {isRent ? "Rent" : "Buy"}
            </span>

            {/* City Tag */}
            <span className="bg-white/90 backdrop-blur-md text-[#2C2723] px-2.5 py-1 rounded-full text-xs font-semibold shadow-sm flex items-center gap-1">
              <MapPin className="w-3 h-3 text-[#C86D51]" />
              {property.city}
            </span>
          </div>

          {/* Heart / Shortlist Button */}
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onToggleShortlist(property);
            }}
            className="w-9 h-9 rounded-full bg-white/90 backdrop-blur-md flex items-center justify-center text-[#2C2723] hover:text-[#C86D51] hover:scale-110 active:scale-95 transition-all shadow-md cursor-pointer"
            aria-label="Save to shortlist"
          >
            <Heart 
              className={`w-4 h-4 transition-colors ${
                isShortlisted ? "fill-[#C86D51] text-[#C86D51]" : "text-[#544C44]"
              }`} 
            />
          </button>
        </div>

        {/* Bottom Image Indicator / Host Tag */}
        <div className="absolute bottom-3 left-3.5 right-3.5 flex items-center justify-between text-xs text-white">
          <span className="bg-black/40 backdrop-blur-md px-2.5 py-0.5 rounded-full text-[11px] font-medium flex items-center gap-1">
            <ShieldCheck className="w-3 h-3 text-[#E8D4BE]" />
            Host: {property.posted_by}
          </span>

          {images.length > 1 && (
            <div className="flex gap-1">
              {images.map((_, i) => (
                <button
                  key={i}
                  onClick={(e) => {
                    e.stopPropagation();
                    setActiveImgIndex(i);
                  }}
                  className={`w-1.5 h-1.5 rounded-full transition-all ${
                    activeImgIndex === i ? "bg-white w-4" : "bg-white/50"
                  }`}
                  aria-label={`Photo ${i + 1}`}
                />
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Content Section */}
      <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between">
        <div>
          {/* Price Header */}
          <div className="flex items-baseline justify-between mb-2">
            <div>
              <span className="text-2xl font-bold font-display text-[#2C2723] tracking-tight">
                {formatIndianPrice(property.price, property.listing_type)}
              </span>
              {property.price_per_sqft && (
                <span className="text-xs text-[#877E74] ml-2 font-medium">
                  (₹{property.price_per_sqft.toLocaleString('en-IN')}/sq.ft)
                </span>
              )}
            </div>

            <span className="text-xs font-semibold px-2 py-0.5 rounded-md bg-[#F4EFE7] text-[#6E665F]">
              {property.possession_status}
            </span>
          </div>

          {/* Title */}
          <h3 
            onClick={() => onSelectProperty(property)}
            className="text-base sm:text-lg font-semibold text-[#2C2723] hover:text-[#C86D51] transition-colors line-clamp-1 cursor-pointer font-sans"
            title={property.title}
          >
            {property.title}
          </h3>

          {/* Locality Address */}
          <p className="text-xs text-[#7A7167] flex items-center gap-1 mt-1 font-medium">
            <MapPin className="w-3.5 h-3.5 text-[#C86D51] shrink-0" />
            <span className="truncate">{property.locality}, {property.city}</span>
          </p>

          {/* Property Specifications Row */}
          <div className="grid grid-cols-3 gap-2 my-4 py-3 border-y border-[#F0ECE3] bg-[#FAF8F5] rounded-2xl px-3 text-center">
            <div className="flex flex-col items-center">
              <span className="text-[11px] text-[#877E74] flex items-center gap-1">
                <Bed className="w-3.5 h-3.5 text-[#C86D51]" /> Bedrooms
              </span>
              <span className="text-xs font-bold text-[#2C2723] mt-0.5">
                {property.bhk ? `${property.bhk} BHK` : "Studio"}
              </span>
            </div>

            <div className="flex flex-col items-center border-x border-[#EAE4D9]">
              <span className="text-[11px] text-[#877E74] flex items-center gap-1">
                <Bath className="w-3.5 h-3.5 text-[#4B6652]" /> Bathrooms
              </span>
              <span className="text-xs font-bold text-[#2C2723] mt-0.5">
                {property.bathrooms} Baths
              </span>
            </div>

            <div className="flex flex-col items-center">
              <span className="text-[11px] text-[#877E74] flex items-center gap-1">
                <Maximize2 className="w-3.5 h-3.5 text-[#D4A373]" /> Super Area
              </span>
              <span className="text-xs font-bold text-[#2C2723] mt-0.5">
                {property.area_sqft} sq.ft
              </span>
            </div>
          </div>

          {/* Earthy Amenities Tags */}
          <div className="flex flex-wrap gap-1.5 mb-4">
            {property.amenities && property.amenities.slice(0, 3).map((amenity, idx) => (
              <span 
                key={idx}
                className="text-[11px] px-2.5 py-0.5 rounded-full bg-[#F3ECE1] text-[#544C44] font-medium"
              >
                {amenity}
              </span>
            ))}
            {property.amenities && property.amenities.length > 3 && (
              <span className="text-[11px] px-2 py-0.5 rounded-full bg-[#EAE2D5] text-[#6E665F]">
                +{property.amenities.length - 3} more
              </span>
            )}
          </div>
        </div>

        {/* Card Footer Actions */}
        <div className="pt-2 flex items-center gap-2">
          <button
            type="button"
            onClick={() => onSelectProperty(property)}
            className="flex-1 flex items-center justify-center gap-1 py-2.5 px-3 rounded-2xl bg-[#F4EFE7] hover:bg-[#EAE2D5] text-[#2C2723] text-xs font-bold transition-colors cursor-pointer"
          >
            <span>Explore Haven</span>
            <ArrowUpRight className="w-3.5 h-3.5 text-[#877E74]" />
          </button>

          <button
            type="button"
            onClick={() => onOpenContact(property)}
            className="flex-1 flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-2xl bg-[#2C2723] hover:bg-[#403934] text-[#FAF8F5] text-xs font-bold transition-all shadow-xs cursor-pointer"
          >
            <Phone className="w-3.5 h-3.5 text-[#D4A373]" />
            <span>Connect Host</span>
          </button>
        </div>

      </div>

    </article>
  );
}
