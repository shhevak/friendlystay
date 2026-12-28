import React, { useState } from 'react';
import { X, Send, CheckCircle2 } from 'lucide-react';
import { formatIndianPrice } from '../utils/formatters';
import { apiUrl } from '../utils/api';

export default function ContactModal({ property, onClose, onSuccess }) {
  if (!property) return null;

  return (
    <ContactModalForm
      key={property.id}
      property={property}
      onClose={onClose}
      onSuccess={onSuccess}
    />
  );
}

function ContactModalForm({ property, onClose, onSuccess }) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: `Hi, I am interested in "${property.title}" in ${property.locality}, ${property.city}. Please share available slots for a visit.`
  });
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name || !formData.phone || !formData.email) {
      setError('Please provide your name, phone number, and email.');
      return;
    }

    setSubmitting(true);
    setError('');

    try {
      const res = await fetch(apiUrl('/api/contact'), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          property_id: property.id,
          property_title: property.title,
          name: formData.name,
          email: formData.email,
          phone: formData.phone,
          message: formData.message
        })
      });

      if (!res.ok) {
        throw new Error('Failed to submit message');
      }

      setSubmitted(true);
      if (onSuccess) onSuccess();
    } catch (err) {
      setError(err.message || 'Could not connect with server. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 animate-in fade-in duration-200">
      <div 
        className="bg-white w-full max-w-lg rounded-3xl overflow-hidden shadow-2xl border border-[#E5DFD5] relative"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 bg-[#FAF8F5] border-b border-[#F0ECE3]">
          <div>
            <h3 className="text-lg font-bold font-display text-[#2C2723]">
              Connect with Host
            </h3>
            <p className="text-xs text-[#7C7369]">{property.locality}, {property.city}</p>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-full hover:bg-[#EFEAE1] text-[#2C2723] transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {submitted ? (
          <div className="p-8 text-center space-y-4">
            <div className="w-16 h-16 rounded-full bg-[#EAF2EC] text-[#4B6652] mx-auto flex items-center justify-center">
              <CheckCircle2 className="w-10 h-10" />
            </div>
            <h4 className="text-xl font-bold font-display text-[#2C2723]">
              Inquiry Sent with Care!
            </h4>
            <p className="text-sm text-[#6E665F]">
              The host, <strong className="text-[#2C2723]">{property.contact_name}</strong>, has received your request and will get back to you at <strong className="text-[#2C2723]">{formData.phone}</strong>.
            </p>
            <div className="pt-2">
              <button
                onClick={onClose}
                className="px-6 py-2.5 rounded-2xl bg-[#C86D51] text-white text-xs font-bold shadow-sm"
              >
                Done
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="p-6 space-y-4">
            
            {/* Host summary card */}
            <div className="p-4 rounded-2xl bg-[#F6F2EC] border border-[#EAE4D9] flex items-center justify-between">
              <div>
                <span className="text-[11px] font-bold text-[#877E74] uppercase">Host Details</span>
                <p className="text-sm font-bold text-[#2C2723]">{property.contact_name} ({property.posted_by})</p>
                <p className="text-xs text-[#544C44] mt-0.5">{property.contact_phone}</p>
              </div>
              <div className="text-right">
                <span className="text-sm font-bold text-[#C86D51]">
                  {formatIndianPrice(property.price, property.listing_type)}
                </span>
                <span className="block text-[11px] text-[#877E74]">
                  {property.bhk ? `${property.bhk} BHK` : "Studio"} • {property.area_sqft} sq.ft
                </span>
              </div>
            </div>

            {error && (
              <div className="p-3 rounded-xl bg-red-50 text-red-700 text-xs font-medium">
                {error}
              </div>
            )}

            <div>
              <label className="block text-xs font-bold text-[#6E665F] uppercase tracking-wider mb-1">
                Your Full Name *
              </label>
              <input
                type="text"
                required
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="e.g. Ananya Raman"
                className="w-full px-3.5 py-2.5 rounded-2xl bg-[#FBF9F5] border border-[#DDD5C7] text-sm text-[#2C2723] focus:border-[#C86D51] focus:outline-hidden"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold text-[#6E665F] uppercase tracking-wider mb-1">
                  Phone Number *
                </label>
                <input
                  type="tel"
                  required
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  placeholder="+91 98765 43210"
                  className="w-full px-3.5 py-2.5 rounded-2xl bg-[#FBF9F5] border border-[#DDD5C7] text-sm text-[#2C2723] focus:border-[#C86D51] focus:outline-hidden"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-[#6E665F] uppercase tracking-wider mb-1">
                  Email Address *
                </label>
                <input
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="name@example.com"
                  className="w-full px-3.5 py-2.5 rounded-2xl bg-[#FBF9F5] border border-[#DDD5C7] text-sm text-[#2C2723] focus:border-[#C86D51] focus:outline-hidden"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-[#6E665F] uppercase tracking-wider mb-1">
                Message / Preferred Visit Timing
              </label>
              <textarea
                rows={3}
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-2xl bg-[#FBF9F5] border border-[#DDD5C7] text-sm text-[#2C2723] focus:border-[#C86D51] focus:outline-hidden resize-none"
              />
            </div>

            <div className="pt-2 flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2.5 rounded-2xl text-xs font-bold text-[#6E665F] hover:bg-[#F4EFE7]"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={submitting}
                className="flex items-center gap-1.5 px-6 py-2.5 rounded-2xl bg-[#C86D51] hover:bg-[#B55F45] text-white text-xs font-bold shadow-md shadow-[#C86D51]/20 transition-all cursor-pointer disabled:opacity-50"
              >
                <Send className="w-3.5 h-3.5" />
                <span>{submitting ? 'Sending...' : 'Send Inquiry'}</span>
              </button>
            </div>

          </form>
        )}

      </div>
    </div>
  );
}
