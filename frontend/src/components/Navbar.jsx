import React from 'react';
import { Sparkles, Heart, Plus, MapPin, Compass } from 'lucide-react';

export default function Navbar({ 
  selectedCity, 
  onCityChange, 
  activeTab, 
  onTabChange, 
  shortlistCount, 
  onOpenShortlist,
  onOpenPostProperty 
}) {
  return (
    <header className="sticky top-0 z-40 bg-[#FBF9F5]/90 backdrop-blur-md border-b border-[#E8E2D7] transition-all">
      {/* Top subtle earthy greeting bar */}
      <div className="bg-[#EFE9DF] text-[12px] text-[#6E665F] px-4 py-1.5 border-b border-[#E3DBD0] hidden sm:block">
        <div className="max-w-7xl mx-auto flex justify-between items-center tracking-wide">
          <div className="flex items-center space-x-3">
            <span className="inline-block w-2 h-2 rounded-full bg-[#4B6652]"></span>
            <span className="font-medium text-[#2C2723]">Friendlystay Havens</span>
            <span className="text-[#A89F95]">|</span>
            <span>Curated homes with warmth & character in Chennai and Trichy</span>
          </div>
          <div className="flex items-center space-x-4 text-[12px]">
            <span className="text-[#4B6652] font-semibold flex items-center gap-1">
              <Sparkles className="w-3 h-3 text-[#D4A373]" /> 100% Verified Community Hosts
            </span>
            <span className="text-[#A89F95]">|</span>
            <span>Tamil Nadu Living</span>
          </div>
        </div>
      </div>

      {/* Main Friendlystay Navbar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Logo & City Pill */}
          <div className="flex items-center space-x-6 sm:space-x-8">
            <div 
              onClick={() => { onTabChange("all"); onCityChange(""); }}
              className="flex items-center space-x-3 cursor-pointer group"
            >
              {/* Organic Earthy Emblem */}
              <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-[#C86D51] to-[#A24E36] text-[#FDFBF7] flex items-center justify-center shadow-md shadow-[#C86D51]/20 group-hover:scale-105 transition-transform duration-300">
                <svg className="w-6 h-6 fill-current" viewBox="0 0 24 24">
                  {/* Stylized warm hearth with leaf/roof chimney */}
                  <path d="M12 2.5L2 11h3v10h14V11h3L12 2.5zm0 3.7l6 5.1V19h-3v-5a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v5H6v-7.7l6-5.1z" />
                  <circle cx="12" cy="9.5" r="1.5" className="text-[#F3ECE1] fill-current" />
                </svg>
              </div>

              <div>
                <div className="flex items-center space-x-1">
                  <span className="text-2xl font-bold tracking-tight text-[#2C2723] font-display">
                    Friendly<span className="text-[#C86D51] italic">stay</span>
                  </span>
                </div>
                <p className="text-[11px] font-medium text-[#7C7369] tracking-widest uppercase -mt-1">
                  Homes & Sanctuaries
                </p>
              </div>
            </div>

            {/* Earthy Organic City Selector */}
            <div className="relative flex items-center bg-[#F3ECE1] hover:bg-[#EAE2D5] border border-[#DDD5C7] rounded-full px-3.5 py-1.5 transition-colors shadow-2xs">
              <MapPin className="w-4 h-4 text-[#C86D51] mr-2 shrink-0" />
              <select
                value={selectedCity}
                onChange={(e) => onCityChange(e.target.value)}
                className="bg-transparent text-xs sm:text-sm font-semibold text-[#2C2723] focus:outline-hidden cursor-pointer pr-3"
              >
                <option value="">Chennai & Trichy</option>
                <option value="Chennai">Chennai Only</option>
                <option value="Trichy">Trichy Only</option>
              </select>
            </div>
          </div>

          {/* Center Navigation Links with Organic styling */}
          <div className="hidden md:flex items-center space-x-2 bg-[#F1EDE4] p-1.5 rounded-full border border-[#E3DBD0]">
            <button
              onClick={() => onTabChange("all")}
              className={`px-4 py-1.5 text-xs font-semibold rounded-full transition-all duration-200 ${
                activeTab === "all" 
                  ? "bg-white text-[#2C2723] shadow-xs font-bold" 
                  : "text-[#6E665F] hover:text-[#2C2723]"
              }`}
            >
              All Havens
            </button>
            <button
              onClick={() => onTabChange("buy")}
              className={`px-4 py-1.5 text-xs font-semibold rounded-full transition-all duration-200 ${
                activeTab === "buy" 
                  ? "bg-[#C86D51] text-white shadow-xs font-bold" 
                  : "text-[#6E665F] hover:text-[#2C2723]"
              }`}
            >
              Buy a Home
            </button>
            <button
              onClick={() => onTabChange("rent")}
              className={`px-4 py-1.5 text-xs font-semibold rounded-full transition-all duration-200 ${
                activeTab === "rent" 
                  ? "bg-[#4B6652] text-white shadow-xs font-bold" 
                  : "text-[#6E665F] hover:text-[#2C2723]"
              }`}
            >
              Rent a Stay
            </button>
          </div>

          {/* Right Action buttons */}
          <div className="flex items-center space-x-3">
            {/* Shortlisted Havens Pill */}
            <button
              onClick={onOpenShortlist}
              className="relative flex items-center space-x-2 px-3.5 py-2 rounded-full text-xs font-semibold text-[#544C44] bg-[#F1EDE4] hover:bg-[#EAE2D5] border border-[#E0D8CB] transition-colors"
            >
              <Heart className={`w-4 h-4 ${shortlistCount > 0 ? "fill-[#C86D51] text-[#C86D51]" : "text-[#7C7369]"}`} />
              <span className="hidden sm:inline">Saved</span>
              {shortlistCount > 0 && (
                <span className="bg-[#C86D51] text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                  {shortlistCount}
                </span>
              )}
            </button>

            {/* List a Haven (Earthy Call-To-Action) */}
            <button
              onClick={onOpenPostProperty}
              className="flex items-center space-x-1.5 bg-[#2C2723] hover:bg-[#403934] text-[#FAF8F5] px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all duration-200 shadow-sm hover:shadow-md cursor-pointer group"
            >
              <Plus className="w-4 h-4 text-[#D4A373] group-hover:rotate-90 transition-transform duration-200" />
              <span>List a Haven</span>
            </button>
          </div>

        </div>
      </div>
    </header>
  );
}
