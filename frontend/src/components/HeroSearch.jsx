import React, { useState } from 'react';
import { Search, MapPin, IndianRupee, Home, SlidersHorizontal, Sparkles, Building, ChevronDown, Check } from 'lucide-react';
import { BUY_BUDGET_RANGES, RENT_BUDGET_RANGES, POPULAR_LOCALITIES } from '../utils/formatters';

export default function HeroSearch({
  listingType,
  onListingTypeChange,
  city,
  onCityChange,
  locality,
  onLocalityChange,
  bhk,
  onBhkChange,
  propertyType,
  onPropertyTypeChange,
  budgetRange,
  onBudgetRangeChange,
  onExecuteSearch
}) {
  const [budgetOpen, setBudgetOpen] = useState(false);
  const currentBudgetList = listingType === "rent" ? RENT_BUDGET_RANGES : BUY_BUDGET_RANGES;

  const currentSelectedBudgetLabel = budgetRange 
    ? (currentBudgetList.find(b => b.min === budgetRange.min && b.max === budgetRange.max)?.label || "Custom Budget")
    : "Any Budget";

  const handleSelectBudget = (item) => {
    onBudgetRangeChange({ min: item.min, max: item.max });
    setBudgetOpen(false);
  };

  const handleLocalityChipClick = (loc) => {
    onLocalityChange(loc);
  };

  return (
    <section className="relative pt-8 pb-12 sm:pt-14 sm:pb-20 bg-gradient-to-b from-[#F2EAE0] via-[#F8F5EE] to-[#F8F6F0] overflow-hidden border-b border-[#E8E1D5]">
      
      {/* Decorative earthy organic background shapes */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#D4A373]/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3 pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-[#4B6652]/10 rounded-full blur-3xl translate-y-1/3 -translate-x-1/4 pointer-events-none" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 relative z-10">
        
        {/* Friendly Hero Heading */}
        <div className="text-center max-w-3xl mx-auto mb-8 sm:mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#EAE2D5] border border-[#DCD3C4] text-xs font-semibold text-[#5C5248] mb-4">
            <span className="w-2 h-2 rounded-full bg-[#C86D51]"></span>
            <span>Handpicked Stays & Residences</span>
            <span className="text-[#A3998D]">•</span>
            <span className="text-[#4B6652] font-bold">Chennai & Trichy Exclusively</span>
          </div>

          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-normal text-[#2C2723] font-display tracking-tight leading-[1.15]">
            Find a home that feels <br className="hidden sm:inline" />
            <span className="italic font-normal text-[#C86D51]">peaceful & friendly.</span>
          </h1>
          
          <p className="mt-4 text-sm sm:text-base text-[#6E665F] max-w-2xl mx-auto leading-relaxed">
            Search serene apartments, green-canopied villas, and peaceful city retreats across Chennai and Trichy with direct hosts.
          </p>
        </div>

        {/* The Earthy Organic Search Island */}
        <div className="bg-white rounded-3xl p-4 sm:p-7 shadow-[0_22px_45px_rgba(75,102,82,0.08)] border border-[#E5DFD5]">
          
          {/* Top Row: Buy vs Rent Earthy Segmented Switch */}
          <div className="flex flex-wrap items-center justify-between gap-4 pb-5 mb-5 border-b border-[#F0ECE3]">
            <div className="inline-flex p-1.5 rounded-2xl bg-[#F4EFE7] border border-[#E3DBD0]">
              <button
                type="button"
                onClick={() => onListingTypeChange("buy")}
                className={`flex items-center gap-2 px-5 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-200 cursor-pointer ${
                  listingType === "buy"
                    ? "bg-[#C86D51] text-white shadow-sm font-bold"
                    : "text-[#6E665F] hover:text-[#2C2723]"
                }`}
              >
                <span>🏡 Buy a Home</span>
              </button>

              <button
                type="button"
                onClick={() => onListingTypeChange("rent")}
                className={`flex items-center gap-2 px-5 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-200 cursor-pointer ${
                  listingType === "rent"
                    ? "bg-[#4B6652] text-white shadow-sm font-bold"
                    : "text-[#6E665F] hover:text-[#2C2723]"
                }`}
              >
                <span>🌿 Rent a Stay</span>
              </button>
            </div>

            {/* BHK Selectors */}
            <div className="flex items-center gap-2">
              <span className="text-xs font-semibold text-[#7C7369] hidden lg:inline">Bedrooms:</span>
              <div className="flex items-center gap-1.5 bg-[#FAF8F5] p-1 rounded-xl border border-[#EAE4D9]">
                {[
                  { label: "All BHK", val: "" },
                  { label: "1 BHK", val: "1" },
                  { label: "2 BHK", val: "2" },
                  { label: "3 BHK", val: "3" },
                  { label: "4+ BHK", val: "4+" },
                ].map((item) => (
                  <button
                    key={item.label}
                    type="button"
                    onClick={() => onBhkChange(item.val)}
                    className={`px-3 py-1.2 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                      bhk === item.val
                        ? "bg-[#2C2723] text-white"
                        : "text-[#6E665F] hover:bg-[#EFEAE1]"
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Core Search Fields Row */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-3 sm:gap-4 items-center">
            
            {/* 1. City Dropdown */}
            <div className="lg:col-span-3">
              <label className="block text-[11px] font-bold text-[#7C7369] uppercase tracking-wider mb-1">
                City
              </label>
              <div className="relative flex items-center bg-[#F9F7F3] rounded-2xl border border-[#DDD5C7] px-3.5 py-2.5 focus-within:border-[#C86D51] transition-colors">
                <MapPin className="w-4 h-4 text-[#C86D51] mr-2 shrink-0" />
                <select
                  value={city}
                  onChange={(e) => onCityChange(e.target.value)}
                  className="w-full bg-transparent text-sm font-semibold text-[#2C2723] focus:outline-hidden cursor-pointer"
                >
                  <option value="">Both (Chennai & Trichy)</option>
                  <option value="Chennai">Chennai</option>
                  <option value="Trichy">Trichy</option>
                </select>
              </div>
            </div>

            {/* 2. Locality or Keyword Search */}
            <div className="lg:col-span-4">
              <label className="block text-[11px] font-bold text-[#7C7369] uppercase tracking-wider mb-1">
                Neighborhood / Locality
              </label>
              <div className="relative flex items-center bg-[#F9F7F3] rounded-2xl border border-[#DDD5C7] px-3.5 py-2.5 focus-within:border-[#C86D51] transition-colors">
                <Search className="w-4 h-4 text-[#7C7369] mr-2 shrink-0" />
                <input
                  type="text"
                  placeholder="e.g. OMR, Thillai Nagar, Adyar..."
                  value={locality}
                  onChange={(e) => onLocalityChange(e.target.value)}
                  className="w-full bg-transparent text-sm text-[#2C2723] placeholder-[#A0988E] focus:outline-hidden font-medium"
                />
                {locality && (
                  <button 
                    onClick={() => onLocalityChange("")} 
                    className="text-xs text-[#A0988E] hover:text-[#2C2723] px-1"
                  >
                    ✕
                  </button>
                )}
              </div>
            </div>

            {/* 3. Budget Selector (Earthy Popup with Min/Max) */}
            <div className="lg:col-span-3 relative">
              <label className="block text-[11px] font-bold text-[#7C7369] uppercase tracking-wider mb-1">
                Budget ({listingType === "rent" ? "Monthly" : "Total"})
              </label>
              
              <button
                type="button"
                onClick={() => setBudgetOpen(!budgetOpen)}
                className="w-full flex items-center justify-between bg-[#F9F7F3] rounded-2xl border border-[#DDD5C7] px-3.5 py-2.5 text-sm font-semibold text-[#2C2723] hover:border-[#C86D51] transition-colors cursor-pointer text-left"
              >
                <div className="flex items-center truncate mr-1">
                  <IndianRupee className="w-4 h-4 text-[#4B6652] mr-1.5 shrink-0" />
                  <span className="truncate">{currentSelectedBudgetLabel}</span>
                </div>
                <ChevronDown className={`w-4 h-4 text-[#7C7369] transition-transform ${budgetOpen ? "rotate-180" : ""}`} />
              </button>

              {/* Budget Options Dropdown */}
              {budgetOpen && (
                <div className="absolute left-0 right-0 mt-2 bg-white rounded-2xl border border-[#E5DFD5] shadow-xl p-3 z-50 animate-in fade-in zoom-in-95 duration-150">
                  <div className="text-[11px] font-bold uppercase text-[#7C7369] px-2 mb-2 flex justify-between items-center">
                    <span>Select Budget Range</span>
                    <button 
                      onClick={() => handleSelectBudget({ min: null, max: null })} 
                      className="text-[#C86D51] hover:underline normal-case text-xs"
                    >
                      Clear
                    </button>
                  </div>
                  <div className="space-y-1 max-h-56 overflow-y-auto pr-1">
                    {currentBudgetList.map((item, idx) => {
                      const isSelected = budgetRange?.min === item.min && budgetRange?.max === item.max;
                      return (
                        <button
                          key={idx}
                          type="button"
                          onClick={() => handleSelectBudget(item)}
                          className={`w-full flex items-center justify-between px-3 py-2 text-xs font-semibold rounded-xl transition-colors text-left ${
                            isSelected
                              ? "bg-[#F3ECE1] text-[#C86D51] font-bold"
                              : "text-[#4A433D] hover:bg-[#FAF8F5]"
                          }`}
                        >
                          <span>{item.label}</span>
                          {isSelected && <Check className="w-3.5 h-3.5 text-[#C86D51]" />}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>

            {/* 4. Find Havens Search Button */}
            <div className="lg:col-span-2 pt-1 lg:pt-5">
              <button
                type="button"
                onClick={onExecuteSearch}
                className="w-full flex items-center justify-center gap-2 bg-[#C86D51] hover:bg-[#B55F45] text-white py-3 px-4 rounded-2xl font-bold text-sm shadow-md shadow-[#C86D51]/20 hover:shadow-lg transition-all duration-200 cursor-pointer active:scale-98"
              >
                <Search className="w-4 h-4" />
                <span>Find Havens</span>
              </button>
            </div>

          </div>

          {/* Earthy Popular Locality Chips */}
          <div className="mt-5 pt-4 border-t border-[#F2ECE3] flex flex-wrap items-center gap-2 text-xs">
            <span className="text-[#877E74] font-medium flex items-center gap-1">
              <Sparkles className="w-3.5 h-3.5 text-[#D4A373]" />
              Popular in {city || "Tamil Nadu"}:
            </span>

            {city === "Trichy" ? (
              POPULAR_LOCALITIES.Trichy.map((loc) => (
                <button
                  key={loc}
                  onClick={() => handleLocalityChipClick(loc)}
                  className={`px-3 py-1 rounded-full border transition-colors cursor-pointer ${
                    locality === loc 
                      ? "bg-[#4B6652] text-white border-[#4B6652]" 
                      : "bg-[#F7F4EE] hover:bg-[#EDE6DB] text-[#544C44] border-[#E2DAD0]"
                  }`}
                >
                  {loc}
                </button>
              ))
            ) : city === "Chennai" ? (
              POPULAR_LOCALITIES.Chennai.slice(0, 6).map((loc) => (
                <button
                  key={loc}
                  onClick={() => handleLocalityChipClick(loc)}
                  className={`px-3 py-1 rounded-full border transition-colors cursor-pointer ${
                    locality === loc 
                      ? "bg-[#C86D51] text-white border-[#C86D51]" 
                      : "bg-[#F7F4EE] hover:bg-[#EDE6DB] text-[#544C44] border-[#E2DAD0]"
                  }`}
                >
                  {loc}
                </button>
              ))
            ) : (
              // Mixed highlights from both
              ["OMR", "Thillai Nagar", "Besant Nagar", "Srirangam", "Velachery", "Cantonment"].map((loc) => (
                <button
                  key={loc}
                  onClick={() => handleLocalityChipClick(loc)}
                  className={`px-3 py-1 rounded-full border transition-colors cursor-pointer ${
                    locality === loc 
                      ? "bg-[#2C2723] text-white border-[#2C2723]" 
                      : "bg-[#F7F4EE] hover:bg-[#EDE6DB] text-[#544C44] border-[#E2DAD0]"
                  }`}
                >
                  {loc}
                </button>
              ))
            )}
          </div>

        </div>

      </div>
    </section>
  );
}
