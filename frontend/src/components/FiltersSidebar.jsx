import React from 'react';
import { SlidersHorizontal, RotateCcw, Building2, Check, MapPin, IndianRupee } from 'lucide-react';
import { BUY_BUDGET_RANGES, RENT_BUDGET_RANGES } from '../utils/formatters';

export default function FiltersSidebar({
  city,
  onCityChange,
  listingType,
  onListingTypeChange,
  bhk,
  onBhkChange,
  propertyType,
  onPropertyTypeChange,
  furnishing,
  onFurnishingChange,
  possessionStatus,
  onPossessionStatusChange,
  budgetRange,
  onBudgetRangeChange,
  onResetFilters
}) {
  const currentBudgetList = listingType === "rent" ? RENT_BUDGET_RANGES : BUY_BUDGET_RANGES;

  return (
    <aside className="bg-white rounded-3xl p-6 border border-[#E8E2D6] shadow-[0_4px_20px_rgba(44,39,35,0.03)] space-y-6">
      
      {/* Header */}
      <div className="flex items-center justify-between pb-4 border-b border-[#F0ECE3]">
        <div className="flex items-center gap-2">
          <SlidersHorizontal className="w-4 h-4 text-[#C86D51]" />
          <h3 className="text-sm font-bold uppercase tracking-wider text-[#2C2723]">
            Filter Havens
          </h3>
        </div>
        <button
          onClick={onResetFilters}
          className="flex items-center gap-1 text-xs font-semibold text-[#877E74] hover:text-[#C86D51] transition-colors cursor-pointer"
        >
          <RotateCcw className="w-3 h-3" />
          <span>Reset</span>
        </button>
      </div>

      {/* 1. City Filter */}
      <div>
        <label className="block text-xs font-bold uppercase tracking-wider text-[#7C7369] mb-2.5">
          Location
        </label>
        <div className="space-y-1.5">
          {[
            { id: '', label: 'All Cities (Chennai & Trichy)' },
            { id: 'Chennai', label: 'Chennai' },
            { id: 'Trichy', label: 'Trichy' },
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => onCityChange(item.id)}
              className={`w-full flex items-center justify-between px-3.5 py-2 rounded-xl text-xs font-semibold transition-all text-left ${
                city === item.id
                  ? 'bg-[#F3ECE1] text-[#C86D51] font-bold border border-[#E3D8C8]'
                  : 'text-[#544C44] hover:bg-[#FAF8F5]'
              }`}
            >
              <span>{item.label}</span>
              {city === item.id && <Check className="w-3.5 h-3.5 text-[#C86D51]" />}
            </button>
          ))}
        </div>
      </div>

      {/* 2. Listing Type */}
      <div>
        <label className="block text-xs font-bold uppercase tracking-wider text-[#7C7369] mb-2.5">
          Type of Haven
        </label>
        <div className="grid grid-cols-2 gap-2">
          <button
            onClick={() => onListingTypeChange('buy')}
            className={`py-2 px-3 rounded-xl text-xs font-bold transition-all ${
              listingType === 'buy'
                ? 'bg-[#C86D51] text-white shadow-xs'
                : 'bg-[#F6F2EC] text-[#6E665F] hover:bg-[#EDE7DE]'
            }`}
          >
            Buy Home
          </button>
          <button
            onClick={() => onListingTypeChange('rent')}
            className={`py-2 px-3 rounded-xl text-xs font-bold transition-all ${
              listingType === 'rent'
                ? 'bg-[#4B6652] text-white shadow-xs'
                : 'bg-[#F6F2EC] text-[#6E665F] hover:bg-[#EDE7DE]'
            }`}
          >
            Rent Stay
          </button>
        </div>
      </div>

      {/* 3. Budget Filter */}
      <div>
        <label className="block text-xs font-bold uppercase tracking-wider text-[#7C7369] mb-2.5 flex items-center justify-between">
          <span>Budget Range</span>
          <span className="text-[11px] text-[#A0988E] font-normal">
            {listingType === 'rent' ? '/month' : 'Total'}
          </span>
        </label>
        <div className="space-y-1">
          {currentBudgetList.map((item, idx) => {
            const isSelected = budgetRange?.min === item.min && budgetRange?.max === item.max;
            return (
              <button
                key={idx}
                onClick={() => onBudgetRangeChange({ min: item.min, max: item.max })}
                className={`w-full flex items-center justify-between px-3 py-1.5 rounded-lg text-xs font-medium transition-colors text-left ${
                  isSelected
                    ? 'bg-[#F3ECE1] text-[#C86D51] font-bold'
                    : 'text-[#6E665F] hover:bg-[#FAF8F5]'
                }`}
              >
                <span>{item.label}</span>
                {isSelected && <Check className="w-3.5 h-3.5 text-[#C86D51]" />}
              </button>
            );
          })}
        </div>
      </div>

      {/* 4. Bedrooms / BHK */}
      <div>
        <label className="block text-xs font-bold uppercase tracking-wider text-[#7C7369] mb-2.5">
          Bedrooms
        </label>
        <div className="flex flex-wrap gap-1.5">
          {[
            { id: '', label: 'All' },
            { id: '1', label: '1 BHK' },
            { id: '2', label: '2 BHK' },
            { id: '3', label: '3 BHK' },
            { id: '4+', label: '4+ BHK' },
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => onBhkChange(item.id)}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all ${
                bhk === item.id
                  ? 'bg-[#2C2723] text-white shadow-xs'
                  : 'bg-[#F6F2EC] text-[#544C44] hover:bg-[#EDE7DE]'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      {/* 5. Furnishing Status */}
      <div>
        <label className="block text-xs font-bold uppercase tracking-wider text-[#7C7369] mb-2.5">
          Furnishing
        </label>
        <div className="space-y-1.5">
          {[
            { id: '', label: 'Any Furnishing' },
            { id: 'Furnished', label: 'Fully Furnished' },
            { id: 'Semi-Furnished', label: 'Semi-Furnished' },
            { id: 'Unfurnished', label: 'Unfurnished' },
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => onFurnishingChange(item.id)}
              className={`w-full flex items-center justify-between px-3.5 py-1.5 rounded-xl text-xs font-medium text-left transition-colors ${
                furnishing === item.id
                  ? 'bg-[#F3ECE1] text-[#C86D51] font-bold'
                  : 'text-[#6E665F] hover:bg-[#FAF8F5]'
              }`}
            >
              <span>{item.label}</span>
              {furnishing === item.id && <Check className="w-3.5 h-3.5 text-[#C86D51]" />}
            </button>
          ))}
        </div>
      </div>

      {/* 6. Possession Status */}
      <div>
        <label className="block text-xs font-bold uppercase tracking-wider text-[#7C7369] mb-2.5">
          Possession
        </label>
        <div className="space-y-1.5">
          {[
            { id: '', label: 'Any Status' },
            { id: 'Ready to Move', label: 'Ready to Move' },
            { id: 'Under Construction', label: 'Under Construction' },
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => onPossessionStatusChange(item.id)}
              className={`w-full flex items-center justify-between px-3.5 py-1.5 rounded-xl text-xs font-medium text-left transition-colors ${
                possessionStatus === item.id
                  ? 'bg-[#F3ECE1] text-[#C86D51] font-bold'
                  : 'text-[#6E665F] hover:bg-[#FAF8F5]'
              }`}
            >
              <span>{item.label}</span>
              {possessionStatus === item.id && <Check className="w-3.5 h-3.5 text-[#C86D51]" />}
            </button>
          ))}
        </div>
      </div>

    </aside>
  );
}
