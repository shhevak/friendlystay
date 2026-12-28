import React, { useState } from 'react';
import { X, Plus, Upload, CheckCircle2, Home } from 'lucide-react';
import { POPULAR_LOCALITIES } from '../utils/formatters';
import { apiUrl } from '../utils/api';

const DEFAULT_AMENITIES_LIST = [
  "24x7 Security", "Power Backup", "Covered Parking", "Lift", 
  "Gymnasium", "Swimming Pool", "Kaveri Water Connection", 
  "Private Garden", "CCTV Security", "Rain Water Harvesting"
];

export default function PostPropertyModal({ onClose, onPropertyAdded }) {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    city: 'Chennai',
    locality: 'OMR',
    address: '',
    listing_type: 'buy',
    property_type: 'Apartment',
    bhk: 2,
    bathrooms: 2,
    area_sqft: 1100,
    price: 6500000,
    furnishing: 'Semi-Furnished',
    possession_status: 'Ready to Move',
    facing: 'East',
    parking: '1 Covered',
    amenities: ["24x7 Security", "Power Backup", "Covered Parking"],
    posted_by: 'Owner',
    contact_name: '',
    contact_phone: '',
    contact_email: '',
    image_url: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1000&q=80'
  });

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  const toggleAmenity = (amenity) => {
    if (formData.amenities.includes(amenity)) {
      setFormData({
        ...formData,
        amenities: formData.amenities.filter((a) => a !== amenity)
      });
    } else {
      setFormData({
        ...formData,
        amenities: [...formData.amenities, amenity]
      });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.title || !formData.address || !formData.contact_name || !formData.contact_phone) {
      setError('Please fill out all required fields.');
      return;
    }

    setSubmitting(true);
    setError('');

    try {
      const payload = {
        title: formData.title,
        description: formData.description || `Beautiful ${formData.bhk} BHK ${formData.property_type} in ${formData.locality}, ${formData.city}.`,
        city: formData.city,
        locality: formData.locality,
        address: formData.address,
        listing_type: formData.listing_type,
        property_type: formData.property_type,
        bhk: Number(formData.bhk),
        bathrooms: Number(formData.bathrooms),
        area_sqft: Number(formData.area_sqft),
        price: Number(formData.price),
        furnishing: formData.furnishing,
        possession_status: formData.possession_status,
        facing: formData.facing,
        parking: formData.parking,
        amenities: formData.amenities,
        images: [formData.image_url],
        posted_by: formData.posted_by,
        contact_name: formData.contact_name,
        contact_phone: formData.contact_phone,
        contact_email: formData.contact_email || 'host@friendlystay.in',
        featured: false
      };

      const res = await fetch(apiUrl('/api/properties'), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });

      if (!res.ok) {
        throw new Error('Failed to create listing');
      }

      const created = await res.json();
      setSuccess(true);
      if (onPropertyAdded) {
        onPropertyAdded(created);
      }
    } catch (err) {
      setError(err.message || 'Error creating property listing.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6 animate-in fade-in duration-200">
      <div 
        className="bg-white w-full max-w-2xl rounded-3xl overflow-hidden shadow-2xl border border-[#E5DFD5] max-h-[90vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="flex items-center justify-between px-6 py-4 bg-[#FAF8F5] border-b border-[#F0ECE3]">
          <div>
            <h3 className="text-xl font-bold font-display text-[#2C2723]">
              List Your Haven on Friendlystay
            </h3>
            <p className="text-xs text-[#7C7369]">
              Reach trusted homebuyers & peaceful tenants in Chennai and Trichy.
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-full hover:bg-[#EFEAE1] text-[#2C2723] transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {success ? (
          <div className="p-8 text-center space-y-4">
            <div className="w-16 h-16 rounded-full bg-[#EAF2EC] text-[#4B6652] mx-auto flex items-center justify-center">
              <CheckCircle2 className="w-10 h-10" />
            </div>
            <h4 className="text-2xl font-bold font-display text-[#2C2723]">
              Haven Listed Successfully!
            </h4>
            <p className="text-sm text-[#6E665F]">
              Your haven in <strong className="text-[#2C2723]">{formData.locality}, {formData.city}</strong> is now live on Friendlystay.
            </p>
            <button
              onClick={onClose}
              className="mt-4 px-6 py-2.5 rounded-2xl bg-[#C86D51] text-white text-xs font-bold shadow-sm"
            >
              View Listings
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="overflow-y-auto p-6 space-y-5">
            {error && (
              <div className="p-3 rounded-xl bg-red-50 text-red-700 text-xs font-semibold">
                {error}
              </div>
            )}

            {/* City & Purpose Toggle */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-[#6E665F] uppercase tracking-wider mb-1">
                  City *
                </label>
                <select
                  value={formData.city}
                  onChange={(e) => {
                    const newCity = e.target.value;
                    const defaultLoc = newCity === 'Chennai' ? 'OMR' : 'Thillai Nagar';
                    setFormData({ ...formData, city: newCity, locality: defaultLoc });
                  }}
                  className="w-full px-3.5 py-2.5 rounded-2xl bg-[#FBF9F5] border border-[#DDD5C7] text-sm text-[#2C2723] font-semibold focus:border-[#C86D51] focus:outline-hidden"
                >
                  <option value="Chennai">Chennai</option>
                  <option value="Trichy">Trichy</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-[#6E665F] uppercase tracking-wider mb-1">
                  Listing Purpose *
                </label>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setFormData({ ...formData, listing_type: 'buy', price: 6500000 })}
                    className={`py-2 rounded-xl text-xs font-bold transition-all ${
                      formData.listing_type === 'buy'
                        ? 'bg-[#C86D51] text-white shadow-xs'
                        : 'bg-[#F4EFE7] text-[#6E665F]'
                    }`}
                  >
                    🏡 For Sale (Buy)
                  </button>
                  <button
                    type="button"
                    onClick={() => setFormData({ ...formData, listing_type: 'rent', price: 25000 })}
                    className={`py-2 rounded-xl text-xs font-bold transition-all ${
                      formData.listing_type === 'rent'
                        ? 'bg-[#4B6652] text-white shadow-xs'
                        : 'bg-[#F4EFE7] text-[#6E665F]'
                    }`}
                  >
                    🌿 For Rent
                  </button>
                </div>
              </div>
            </div>

            {/* Title */}
            <div>
              <label className="block text-xs font-bold text-[#6E665F] uppercase tracking-wider mb-1">
                Haven Title *
              </label>
              <input
                type="text"
                required
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                placeholder="e.g. 3 BHK Serene Garden Villa in Thillai Nagar"
                className="w-full px-3.5 py-2.5 rounded-2xl bg-[#FBF9F5] border border-[#DDD5C7] text-sm text-[#2C2723] focus:border-[#C86D51] focus:outline-hidden"
              />
            </div>

            {/* Locality & Address */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-[#6E665F] uppercase tracking-wider mb-1">
                  Locality / Neighborhood *
                </label>
                <select
                  value={formData.locality}
                  onChange={(e) => setFormData({ ...formData, locality: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-2xl bg-[#FBF9F5] border border-[#DDD5C7] text-sm text-[#2C2723] focus:border-[#C86D51] focus:outline-hidden"
                >
                  {POPULAR_LOCALITIES[formData.city].map((loc) => (
                    <option key={loc} value={loc}>{loc}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-[#6E665F] uppercase tracking-wider mb-1">
                  Full Address *
                </label>
                <input
                  type="text"
                  required
                  value={formData.address}
                  onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                  placeholder="Door No, Street Name, Landmark"
                  className="w-full px-3.5 py-2.5 rounded-2xl bg-[#FBF9F5] border border-[#DDD5C7] text-sm text-[#2C2723] focus:border-[#C86D51] focus:outline-hidden"
                />
              </div>
            </div>

            {/* Specs Row: BHK, Area, Price */}
            <div className="grid grid-cols-3 gap-3">
              <div>
                <label className="block text-xs font-bold text-[#6E665F] uppercase tracking-wider mb-1">
                  BHK
                </label>
                <select
                  value={formData.bhk}
                  onChange={(e) => setFormData({ ...formData, bhk: Number(e.target.value) })}
                  className="w-full px-3 py-2 rounded-2xl bg-[#FBF9F5] border border-[#DDD5C7] text-sm text-[#2C2723] focus:border-[#C86D51] focus:outline-hidden"
                >
                  <option value={1}>1 BHK</option>
                  <option value={2}>2 BHK</option>
                  <option value={3}>3 BHK</option>
                  <option value={4}>4 BHK</option>
                  <option value={5}>5+ BHK</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-[#6E665F] uppercase tracking-wider mb-1">
                  Area (sq.ft) *
                </label>
                <input
                  type="number"
                  required
                  value={formData.area_sqft}
                  onChange={(e) => setFormData({ ...formData, area_sqft: Number(e.target.value) })}
                  className="w-full px-3 py-2 rounded-2xl bg-[#FBF9F5] border border-[#DDD5C7] text-sm text-[#2C2723] focus:border-[#C86D51] focus:outline-hidden"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-[#6E665F] uppercase tracking-wider mb-1">
                  Price (INR) *
                </label>
                <input
                  type="number"
                  required
                  value={formData.price}
                  onChange={(e) => setFormData({ ...formData, price: Number(e.target.value) })}
                  placeholder={formData.listing_type === 'rent' ? 'e.g. 25000' : 'e.g. 7500000'}
                  className="w-full px-3 py-2 rounded-2xl bg-[#FBF9F5] border border-[#DDD5C7] text-sm text-[#2C2723] focus:border-[#C86D51] focus:outline-hidden font-bold"
                />
              </div>
            </div>

            {/* Amenities Checklist */}
            <div>
              <label className="block text-xs font-bold text-[#6E665F] uppercase tracking-wider mb-2">
                Amenities & Features
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                {DEFAULT_AMENITIES_LIST.map((amenity) => {
                  const checked = formData.amenities.includes(amenity);
                  return (
                    <button
                      key={amenity}
                      type="button"
                      onClick={() => toggleAmenity(amenity)}
                      className={`text-left p-2.5 rounded-xl text-xs font-medium border transition-colors flex items-center justify-between ${
                        checked
                          ? 'bg-[#F3ECE1] border-[#C86D51] text-[#2C2723] font-semibold'
                          : 'bg-[#FAF8F5] border-[#E8E2D7] text-[#6E665F]'
                      }`}
                    >
                      <span>{amenity}</span>
                      {checked && <CheckCircle2 className="w-3.5 h-3.5 text-[#C86D51]" />}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Host Details */}
            <div className="border-t border-[#F0ECE3] pt-4">
              <h4 className="text-xs font-bold uppercase tracking-wider text-[#6E665F] mb-3">
                Host Contact Information
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <input
                  type="text"
                  required
                  placeholder="Your Name *"
                  value={formData.contact_name}
                  onChange={(e) => setFormData({ ...formData, contact_name: e.target.value })}
                  className="px-3.5 py-2.5 rounded-2xl bg-[#FBF9F5] border border-[#DDD5C7] text-sm text-[#2C2723] focus:border-[#C86D51] focus:outline-hidden"
                />
                <input
                  type="tel"
                  required
                  placeholder="Phone Number *"
                  value={formData.contact_phone}
                  onChange={(e) => setFormData({ ...formData, contact_phone: e.target.value })}
                  className="px-3.5 py-2.5 rounded-2xl bg-[#FBF9F5] border border-[#DDD5C7] text-sm text-[#2C2723] focus:border-[#C86D51] focus:outline-hidden"
                />
                <input
                  type="email"
                  placeholder="Email Address"
                  value={formData.contact_email}
                  onChange={(e) => setFormData({ ...formData, contact_email: e.target.value })}
                  className="px-3.5 py-2.5 rounded-2xl bg-[#FBF9F5] border border-[#DDD5C7] text-sm text-[#2C2723] focus:border-[#C86D51] focus:outline-hidden"
                />
              </div>
            </div>

            {/* Actions */}
            <div className="pt-2 flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={onClose}
                className="px-5 py-2.5 rounded-2xl text-xs font-bold text-[#6E665F] hover:bg-[#F4EFE7]"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={submitting}
                className="px-6 py-2.5 rounded-2xl bg-[#2C2723] hover:bg-[#403934] text-white text-xs font-bold shadow-md transition-all cursor-pointer disabled:opacity-50"
              >
                {submitting ? 'Listing...' : 'Publish Haven Listing'}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
