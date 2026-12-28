import React from 'react';
import { X, Heart, Trash2, ArrowUpRight, Phone } from 'lucide-react';
import { formatIndianPrice } from '../utils/formatters';

export default function ShortlistModal({
  shortlistedProperties,
  onClose,
  onRemoveShortlist,
  onSelectProperty,
  onOpenContact
}) {
  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 animate-in fade-in duration-200">
      <div 
        className="bg-white w-full max-w-2xl rounded-3xl overflow-hidden shadow-2xl border border-[#E5DFD5] max-h-[85vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 bg-[#FAF8F5] border-b border-[#F0ECE3]">
          <div className="flex items-center gap-2">
            <Heart className="w-5 h-5 fill-[#C86D51] text-[#C86D51]" />
            <h3 className="text-lg font-bold font-display text-[#2C2723]">
              Your Shortlisted Havens ({shortlistedProperties.length})
            </h3>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-full hover:bg-[#EFEAE1] text-[#2C2723] transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="overflow-y-auto p-6 space-y-4">
          {shortlistedProperties.length === 0 ? (
            <div className="text-center py-12 space-y-3">
              <div className="w-14 h-14 rounded-full bg-[#F6F2EC] text-[#877E74] mx-auto flex items-center justify-center">
                <Heart className="w-7 h-7" />
              </div>
              <p className="text-base font-semibold text-[#2C2723]">No Havens Shortlisted Yet</p>
              <p className="text-xs text-[#877E74] max-w-xs mx-auto">
                Click the heart icon on any Chennai or Trichy property card to save it here for quick comparison.
              </p>
            </div>
          ) : (
            shortlistedProperties.map((prop) => (
              <div 
                key={prop.id}
                className="flex items-center gap-4 p-3.5 rounded-2xl bg-[#FAF8F5] border border-[#EAE4D9] hover:border-[#D6CAB8] transition-all"
              >
                <img
                  src={prop.images && prop.images[0] ? prop.images[0] : "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1000&q=80"}
                  alt={prop.title}
                  className="w-20 h-20 rounded-xl object-cover shrink-0"
                />

                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <span className={`px-2 py-0.5 rounded-md text-[10px] font-bold uppercase text-white ${
                      prop.listing_type === 'rent' ? 'bg-[#4B6652]' : 'bg-[#C86D51]'
                    }`}>
                      {prop.listing_type === 'rent' ? 'Rent' : 'Buy'}
                    </span>
                    <span className="text-xs text-[#877E74] truncate">
                      {prop.locality}, {prop.city}
                    </span>
                  </div>

                  <h4 
                    onClick={() => {
                      onClose();
                      onSelectProperty(prop);
                    }}
                    className="text-sm font-bold text-[#2C2723] hover:text-[#C86D51] transition-colors truncate mt-0.5 cursor-pointer"
                  >
                    {prop.title}
                  </h4>

                  <p className="text-sm font-bold text-[#C86D51] mt-0.5">
                    {formatIndianPrice(prop.price, prop.listing_type)}
                  </p>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <button
                    onClick={() => {
                      onClose();
                      onOpenContact(prop);
                    }}
                    className="p-2 rounded-xl bg-[#2C2723] text-white hover:bg-[#403934] transition-colors"
                    title="Connect Host"
                  >
                    <Phone className="w-4 h-4 text-[#D4A373]" />
                  </button>

                  <button
                    onClick={() => onRemoveShortlist(prop.id)}
                    className="p-2 rounded-xl text-red-600 hover:bg-red-50 transition-colors"
                    title="Remove"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

      </div>
    </div>
  );
}
