import React, { useState } from 'react';
import { X, MapPin, Phone, Mail, CheckCircle2, Heart } from 'lucide-react';
import { formatIndianPrice } from '../utils/formatters';

export default function PropertyDetailModal({
  property,
  ...props
}) {
  if (!property) return null;

  return (
    <PropertyDetailContent
      key={property.id}
      property={property}
      {...props}
    />
  );
}

function PropertyDetailContent({
  property,
  onClose,
  isShortlisted,
  onToggleShortlist,
  onOpenContact
}) {
  const [activeImg, setActiveImg] = useState(0);
  const images = property.images && property.images.length > 0
    ? property.images
    : ["https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1000&q=80"];

  const isRent = property.listing_type === "rent";

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6 animate-in fade-in duration-200">
      
      {/* Modal Dialog Card */}
      <div 
        className="bg-white w-full max-w-4xl rounded-3xl overflow-hidden shadow-2xl border border-[#E5DFD5] max-h-[90vh] flex flex-col relative"
        onClick={(e) => e.stopPropagation()}
      >
        
        {/* Sticky Header inside modal */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-[#F0ECE3] bg-[#FAF8F5]">
          <div className="flex items-center gap-2">
            <span className={`px-3 py-0.5 rounded-full text-xs font-bold uppercase tracking-wider text-white ${
              isRent ? "bg-[#4B6652]" : "bg-[#C86D51]"
            }`}>
              {isRent ? "For Rent" : "For Sale"}
            </span>
            <span className="text-xs font-semibold text-[#6E665F] flex items-center gap-1">
              <MapPin className="w-3.5 h-3.5 text-[#C86D51]" />
              {property.locality}, {property.city}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => onToggleShortlist(property)}
              className="p-2 rounded-full hover:bg-[#EFEAE1] text-[#2C2723] transition-colors"
              title="Shortlist"
            >
              <Heart className={`w-5 h-5 ${isShortlisted ? "fill-[#C86D51] text-[#C86D51]" : "text-[#6E665F]"}`} />
            </button>
            <button
              onClick={onClose}
              className="p-2 rounded-full hover:bg-[#EFEAE1] text-[#2C2723] transition-colors"
              aria-label="Close"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Scrollable Body */}
        <div className="overflow-y-auto p-6 sm:p-8 space-y-8">
          
          {/* Main Gallery */}
          <div className="space-y-3">
            <div className="relative aspect-16/9 rounded-3xl overflow-hidden bg-[#F2EDE4] shadow-sm">
              <img
                src={images[activeImg]}
                alt={property.title}
                className="w-full h-full object-cover"
              />
            </div>

            {images.length > 1 && (
              <div className="flex gap-2 overflow-x-auto pb-1">
                {images.map((img, i) => (
                  <button
                    key={i}
                    onClick={() => setActiveImg(i)}
                    className={`relative w-20 h-16 rounded-xl overflow-hidden shrink-0 border-2 transition-all cursor-pointer ${
                      activeImg === i ? "border-[#C86D51] ring-2 ring-[#C86D51]/30" : "border-transparent opacity-70 hover:opacity-100"
                    }`}
                  >
                    <img src={img} alt="Thumbnail" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Pricing & Key Title */}
          <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-4 border-b border-[#F0ECE3] pb-6">
            <div>
              <div className="flex items-baseline gap-3">
                <span className="text-3xl sm:text-4xl font-bold font-display text-[#2C2723]">
                  {formatIndianPrice(property.price, property.listing_type)}
                </span>
                {property.price_per_sqft && (
                  <span className="text-sm font-semibold text-[#877E74]">
                    ₹{property.price_per_sqft.toLocaleString('en-IN')} / sq.ft
                  </span>
                )}
              </div>

              {isRent && property.security_deposit > 0 && (
                <p className="text-xs text-[#877E74] mt-1">
                  Security Deposit: ₹{property.security_deposit.toLocaleString('en-IN')} • Maintenance: ₹{property.maintenance_pm || 0}/mo
                </p>
              )}

              <h1 className="text-xl sm:text-2xl font-bold text-[#2C2723] mt-2 font-display">
                {property.title}
              </h1>
              <p className="text-xs sm:text-sm text-[#7A7167] mt-1">
                {property.address}
              </p>
            </div>

            <div className="shrink-0 flex sm:flex-col items-center sm:items-end gap-2">
              <span className="px-3 py-1 rounded-full text-xs font-bold bg-[#EAF2EC] text-[#34583E] border border-[#D0E2D5]">
                ✓ {property.possession_status}
              </span>
              <span className="text-xs text-[#877E74]">
                Age: {property.age_of_property || "Ready"}
              </span>
            </div>
          </div>

          {/* Key Architectural Specifications Grid */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-[#7C7369] mb-4">
              Haven Specifications
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 bg-[#FAF8F5] p-5 rounded-3xl border border-[#EAE4D9]">
              <div className="space-y-1">
                <span className="text-xs text-[#877E74]">Configuration</span>
                <p className="text-sm font-bold text-[#2C2723]">{property.bhk ? `${property.bhk} BHK` : "Studio"}</p>
              </div>
              <div className="space-y-1">
                <span className="text-xs text-[#877E74]">Super Area</span>
                <p className="text-sm font-bold text-[#2C2723]">{property.area_sqft} sq.ft</p>
              </div>
              <div className="space-y-1">
                <span className="text-xs text-[#877E74]">Carpet Area</span>
                <p className="text-sm font-bold text-[#2C2723]">{property.carpet_area_sqft || (property.area_sqft * 0.8).toFixed(0)} sq.ft</p>
              </div>
              <div className="space-y-1">
                <span className="text-xs text-[#877E74]">Furnishing</span>
                <p className="text-sm font-bold text-[#2C2723]">{property.furnishing}</p>
              </div>
              <div className="space-y-1">
                <span className="text-xs text-[#877E74]">Facing</span>
                <p className="text-sm font-bold text-[#2C2723]">{property.facing} Facing</p>
              </div>
              <div className="space-y-1">
                <span className="text-xs text-[#877E74]">Floor Details</span>
                <p className="text-sm font-bold text-[#2C2723]">{property.floor_info || "2 of 4"}</p>
              </div>
              <div className="space-y-1">
                <span className="text-xs text-[#877E74]">Bathrooms</span>
                <p className="text-sm font-bold text-[#2C2723]">{property.bathrooms} Baths</p>
              </div>
              <div className="space-y-1">
                <span className="text-xs text-[#877E74]">Car Parking</span>
                <p className="text-sm font-bold text-[#2C2723]">{property.parking || "1 Covered"}</p>
              </div>
            </div>
          </div>

          {/* Description */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-[#7C7369] mb-3">
              About This Haven
            </h3>
            <p className="text-sm sm:text-base text-[#544C44] leading-relaxed whitespace-pre-line bg-[#FCFBF8] p-5 rounded-2xl border border-[#F0ECE3]">
              {property.description}
            </p>
          </div>

          {/* Amenities Checklist */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-[#7C7369] mb-4">
              Community & Haven Amenities
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
              {property.amenities && property.amenities.map((amenity, idx) => (
                <div key={idx} className="flex items-center gap-2 p-3 rounded-2xl bg-[#F6F2EC] text-[#3D3630] text-xs font-semibold">
                  <CheckCircle2 className="w-4 h-4 text-[#4B6652] shrink-0" />
                  <span>{amenity}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Direct Host Card & Contact Button */}
          <div className="bg-gradient-to-br from-[#F4EFE7] to-[#EAE2D5] p-6 rounded-3xl border border-[#DDD5C7] flex flex-col sm:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-2xl bg-[#2C2723] text-white flex items-center justify-center text-xl font-bold font-display shadow-md">
                {property.contact_name ? property.contact_name.charAt(0) : "H"}
              </div>
              <div>
                <span className="text-xs font-semibold uppercase text-[#7A7167]">
                  Verified {property.posted_by || "Host"}
                </span>
                <h4 className="text-lg font-bold text-[#2C2723]">{property.contact_name}</h4>
                <div className="flex flex-wrap items-center gap-3 mt-1 text-xs text-[#544C44]">
                  <span className="flex items-center gap-1">
                    <Phone className="w-3.5 h-3.5 text-[#C86D51]" /> {property.contact_phone}
                  </span>
                  <span>•</span>
                  <span className="flex items-center gap-1">
                    <Mail className="w-3.5 h-3.5 text-[#4B6652]" /> {property.contact_email}
                  </span>
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={() => {
                onClose();
                onOpenContact(property);
              }}
              className="w-full sm:w-auto px-6 py-3.5 rounded-2xl bg-[#C86D51] hover:bg-[#B55F45] text-white text-sm font-bold shadow-md shadow-[#C86D51]/20 transition-all cursor-pointer text-center"
            >
              Message or Schedule Visit
            </button>
          </div>

        </div>

      </div>

    </div>
  );
}
