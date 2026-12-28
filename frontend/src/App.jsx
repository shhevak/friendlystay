import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import HeroSearch from './components/HeroSearch';
import PropertyCard from './components/PropertyCard';
import PropertyDetailModal from './components/PropertyDetailModal';
import ContactModal from './components/ContactModal';
import PostPropertyModal from './components/PostPropertyModal';
import ShortlistModal from './components/ShortlistModal';
import FiltersSidebar from './components/FiltersSidebar';
import { SlidersHorizontal, Sparkles, Building, Heart, ArrowUpDown } from 'lucide-react';
import { apiUrl } from './utils/api';

export default function App() {
  // Search & Filter State
  const [city, setCity] = useState(''); // '' means both Chennai and Trichy
  const [listingType, setListingType] = useState('buy'); // 'buy' or 'rent'
  const [locality, setLocality] = useState('');
  const [bhk, setBhk] = useState('');
  const [propertyType, setPropertyType] = useState('');
  const [furnishing, setFurnishing] = useState('');
  const [possessionStatus, setPossessionStatus] = useState('');
  const [budgetRange, setBudgetRange] = useState({ min: null, max: null });
  const [sortBy, setSortBy] = useState('featured');

  // Data State
  const [properties, setProperties] = useState([]);
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState(null);

  // Shortlist State (persisted in localStorage)
  const [shortlist, setShortlist] = useState(() => {
    try {
      const saved = localStorage.getItem('friendlystay_shortlist');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  // Modal State
  const [selectedProperty, setSelectedProperty] = useState(null);
  const [contactProperty, setContactProperty] = useState(null);
  const [postPropertyOpen, setPostPropertyOpen] = useState(false);
  const [shortlistOpen, setShortlistOpen] = useState(false);
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState('');

  // Persist shortlist
  useEffect(() => {
    try {
      localStorage.setItem('friendlystay_shortlist', JSON.stringify(shortlist));
    } catch (e) {
      console.error(e);
    }
  }, [shortlist]);

  // Fetch properties from FastAPI backend
  const fetchProperties = async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      if (city) params.append('city', city);
      if (listingType && listingType !== 'all') params.append('listing_type', listingType);
      if (locality) params.append('locality', locality);
      if (bhk) params.append('bhk', bhk);
      if (propertyType) params.append('property_type', propertyType);
      if (furnishing) params.append('furnishing', furnishing);
      if (possessionStatus) params.append('possession_status', possessionStatus);
      if (budgetRange?.min !== null && budgetRange?.min !== undefined) params.append('min_price', budgetRange.min);
      if (budgetRange?.max !== null && budgetRange?.max !== undefined) params.append('max_price', budgetRange.max);
      if (sortBy) params.append('sort_by', sortBy);

      const res = await fetch(apiUrl(`/api/properties?${params.toString()}`));
      if (!res.ok) throw new Error('Failed to fetch properties');
      const data = await res.json();
      setProperties(data);
    } catch (err) {
      console.error('Error fetching properties:', err);
    } finally {
      setLoading(false);
    }
  };

  // Fetch stats
  const fetchStats = async () => {
    try {
      const res = await fetch(apiUrl('/api/stats'));
      if (res.ok) {
        const data = await res.json();
        setStats(data);
      }
    } catch (err) {
      console.error('Error fetching stats:', err);
    }
  };

  useEffect(() => {
    fetchProperties();
  }, [city, listingType, bhk, propertyType, furnishing, possessionStatus, budgetRange, sortBy]);

  useEffect(() => {
    fetchStats();
  }, []);

  const handleExecuteSearch = () => {
    fetchProperties();
  };

  const handleResetFilters = () => {
    setCity('');
    setListingType('buy');
    setLocality('');
    setBhk('');
    setPropertyType('');
    setFurnishing('');
    setPossessionStatus('');
    setBudgetRange({ min: null, max: null });
    setSortBy('featured');
  };

  const handleToggleShortlist = (prop) => {
    const exists = shortlist.some((p) => p.id === prop.id);
    if (exists) {
      setShortlist(shortlist.filter((p) => p.id !== prop.id));
      showToast(`Removed from Shortlist`);
    } else {
      setShortlist([...shortlist, prop]);
      showToast(`Added "${prop.title.slice(0, 24)}..." to Shortlist`);
    }
  };

  const showToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage('');
    }, 3000);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F8F6F0] text-[#2C2723]">
      
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 bg-[#2C2723] text-white text-xs font-semibold px-4 py-2.5 rounded-2xl shadow-xl flex items-center gap-2 animate-in slide-in-from-bottom duration-200">
          <Heart className="w-4 h-4 fill-[#C86D51] text-[#C86D51]" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Earthy Friendlystay Navbar */}
      <Navbar
        selectedCity={city}
        onCityChange={(c) => setCity(c)}
        activeTab={listingType}
        onTabChange={(tab) => setListingType(tab)}
        shortlistCount={shortlist.length}
        onOpenShortlist={() => setShortlistOpen(true)}
        onOpenPostProperty={() => setPostPropertyOpen(true)}
      />

      {/* Main Unique Hero Search Console */}
      <HeroSearch
        listingType={listingType}
        onListingTypeChange={(type) => setListingType(type)}
        city={city}
        onCityChange={(c) => setCity(c)}
        locality={locality}
        onLocalityChange={(l) => setLocality(l)}
        bhk={bhk}
        onBhkChange={(b) => setBhk(b)}
        propertyType={propertyType}
        onPropertyTypeChange={(pt) => setPropertyType(pt)}
        budgetRange={budgetRange}
        onBudgetRangeChange={(br) => setBudgetRange(br)}
        onExecuteSearch={handleExecuteSearch}
      />

      {/* Community Vibe & Stats Ribbon */}
      <section className="bg-[#F1EDE4] border-b border-[#E5DFD4] py-6 px-4">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-4 text-xs font-medium text-[#6E665F]">
          <div className="flex items-center gap-6 flex-wrap">
            <span className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-[#C86D51]" />
              <strong className="text-[#2C2723] font-bold">{stats?.chennai_total || 10} Havens</strong> in Chennai
            </span>
            <span className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-[#4B6652]" />
              <strong className="text-[#2C2723] font-bold">{stats?.trichy_total || 10} Havens</strong> in Trichy
            </span>
            <span className="hidden sm:inline">•</span>
            <span className="hidden sm:inline">Zero brokerage direct owners & verified creators</span>
          </div>

          <div className="flex items-center gap-2 text-[#7C7369]">
            <Sparkles className="w-3.5 h-3.5 text-[#D4A373]" />
            <span>Curated for Peaceful Living in Tamil Nadu</span>
          </div>
        </div>
      </section>

      {/* Main Listings Section */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 flex-1 w-full">
        
        {/* Listings Header & Sort Bar */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 mb-8 border-b border-[#E8E2D6]">
          <div>
            <h2 className="text-2xl sm:text-3xl font-display text-[#2C2723]">
              {city ? `${city} Havens` : "All Tamil Nadu Havens"}
            </h2>
            <p className="text-xs sm:text-sm text-[#7A7167] mt-1 font-medium">
              Showing {properties.length} thoughtfully designed {listingType === 'rent' ? 'rental stays' : 'homes for sale'}
              {locality && <span> matching "{locality}"</span>}
            </p>
          </div>

          <div className="flex items-center gap-3">
            {/* Mobile Filter Trigger */}
            <button
              onClick={() => setMobileFilterOpen(!mobileFilterOpen)}
              className="lg:hidden flex items-center gap-1.5 px-4 py-2 rounded-2xl bg-white border border-[#DDD5C7] text-xs font-bold text-[#2C2723] shadow-2xs"
            >
              <SlidersHorizontal className="w-3.5 h-3.5 text-[#C86D51]" />
              <span>Filters</span>
            </button>

            {/* Sort Dropdown */}
            <div className="flex items-center bg-white border border-[#DDD5C7] rounded-2xl px-3.5 py-2 text-xs shadow-2xs">
              <ArrowUpDown className="w-3.5 h-3.5 text-[#7C7369] mr-2" />
              <span className="text-[#7C7369] font-medium mr-1.5">Sort:</span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="bg-transparent font-bold text-[#2C2723] focus:outline-hidden cursor-pointer"
              >
                <option value="featured">Featured First</option>
                <option value="price_asc">Price: Low to High</option>
                <option value="price_desc">Price: High to Low</option>
                <option value="area_desc">Largest Area (sq.ft)</option>
                <option value="newest">Recently Added</option>
              </select>
            </div>
          </div>
        </div>

        {/* Content Layout: Sidebar + Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          
          {/* Desktop Filters Sidebar */}
          <div className="hidden lg:block lg:col-span-1">
            <div className="sticky top-28">
              <FiltersSidebar
                city={city}
                onCityChange={(c) => setCity(c)}
                listingType={listingType}
                onListingTypeChange={(t) => setListingType(t)}
                bhk={bhk}
                onBhkChange={(b) => setBhk(b)}
                propertyType={propertyType}
                onPropertyTypeChange={(pt) => setPropertyType(pt)}
                furnishing={furnishing}
                onFurnishingChange={(f) => setFurnishing(f)}
                possessionStatus={possessionStatus}
                onPossessionStatusChange={(ps) => setPossessionStatus(ps)}
                budgetRange={budgetRange}
                onBudgetRangeChange={(br) => setBudgetRange(br)}
                onResetFilters={handleResetFilters}
              />
            </div>
          </div>

          {/* Mobile Filters Drawer */}
          {mobileFilterOpen && (
            <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex justify-end lg:hidden">
              <div className="bg-white w-4/5 max-w-sm h-full p-6 overflow-y-auto">
                <div className="flex justify-between items-center mb-4">
                  <h3 className="font-bold font-display text-lg">Filters</h3>
                  <button onClick={() => setMobileFilterOpen(false)} className="text-xl">✕</button>
                </div>
                <FiltersSidebar
                  city={city}
                  onCityChange={(c) => { setCity(c); setMobileFilterOpen(false); }}
                  listingType={listingType}
                  onListingTypeChange={(t) => { setListingType(t); setMobileFilterOpen(false); }}
                  bhk={bhk}
                  onBhkChange={(b) => { setBhk(b); setMobileFilterOpen(false); }}
                  propertyType={propertyType}
                  onPropertyTypeChange={(pt) => { setPropertyType(pt); setMobileFilterOpen(false); }}
                  furnishing={furnishing}
                  onFurnishingChange={(f) => { setFurnishing(f); setMobileFilterOpen(false); }}
                  possessionStatus={possessionStatus}
                  onPossessionStatusChange={(ps) => { setPossessionStatus(ps); setMobileFilterOpen(false); }}
                  budgetRange={budgetRange}
                  onBudgetRangeChange={(br) => { setBudgetRange(br); setMobileFilterOpen(false); }}
                  onResetFilters={() => { handleResetFilters(); setMobileFilterOpen(false); }}
                />
              </div>
            </div>
          )}

          {/* Properties Grid */}
          <div className="lg:col-span-3">
            {loading ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 animate-pulse">
                {[1, 2, 3, 4].map((i) => (
                  <div key={i} className="h-96 bg-[#EFEAE1] rounded-3xl" />
                ))}
              </div>
            ) : properties.length === 0 ? (
              <div className="text-center py-20 px-4 bg-white rounded-3xl border border-[#E8E2D6] space-y-4">
                <div className="w-16 h-16 rounded-full bg-[#F3ECE1] text-[#C86D51] mx-auto flex items-center justify-center">
                  <Building className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-bold font-display text-[#2C2723]">
                  No Havens Found Matching Your Criteria
                </h3>
                <p className="text-xs sm:text-sm text-[#7C7369] max-w-md mx-auto">
                  Try broadening your budget range, changing your neighborhood keyword, or toggling between Buy and Rent.
                </p>
                <button
                  onClick={handleResetFilters}
                  className="px-6 py-2.5 rounded-2xl bg-[#C86D51] text-white text-xs font-bold shadow-md hover:bg-[#B55F45] transition-colors cursor-pointer"
                >
                  Reset All Filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {properties.map((prop) => (
                  <PropertyCard
                    key={prop.id}
                    property={prop}
                    isShortlisted={shortlist.some((p) => p.id === prop.id)}
                    onToggleShortlist={handleToggleShortlist}
                    onSelectProperty={(p) => setSelectedProperty(p)}
                    onOpenContact={(p) => setContactProperty(p)}
                  />
                ))}
              </div>
            )}
          </div>

        </div>

      </main>

      {/* Earthy Footer */}
      <footer className="bg-[#24201D] text-[#DDD5C7] mt-20 border-t border-[#38322D]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
            
            {/* Col 1: About Friendlystay */}
            <div className="space-y-3">
              <div className="flex items-center space-x-2">
                <div className="w-9 h-9 rounded-xl bg-[#C86D51] text-white flex items-center justify-center font-bold text-lg font-display">
                  F
                </div>
                <span className="text-xl font-bold font-display text-[#FAF8F5]">
                  Friendly<span className="text-[#C86D51] italic">stay</span>
                </span>
              </div>
              <p className="text-xs text-[#A89E92] leading-relaxed">
                An organic, human-centered real estate search designed exclusively for Chennai and Trichy. Connecting mindful homebuyers with hospitable hosts.
              </p>
            </div>

            {/* Col 2: Chennai Havens */}
            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-[#FAF8F5] mb-3">
                Chennai Neighborhoods
              </h4>
              <ul className="space-y-1.5 text-xs text-[#A89E92]">
                {["OMR IT Corridor", "Velachery", "Besant Nagar Beachside", "Anna Nagar West", "Adyar Green Belts", "T. Nagar Center"].map((n) => (
                  <li key={n}>
                    <button 
                      onClick={() => { setCity('Chennai'); setLocality(n.split(' ')[0]); }}
                      className="hover:text-[#D4A373] transition-colors cursor-pointer text-left"
                    >
                      {n}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Col 3: Trichy Havens */}
            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-[#FAF8F5] mb-3">
                Trichy Neighborhoods
              </h4>
              <ul className="space-y-1.5 text-xs text-[#A89E92]">
                {["Thillai Nagar", "Srirangam Temple Town", "K.K. Nagar Residential", "Cantonment Officer's Enclave", "Vayalur Road", "Karur Bypass Road"].map((n) => (
                  <li key={n}>
                    <button 
                      onClick={() => { setCity('Trichy'); setLocality(n.split(' ')[0]); }}
                      className="hover:text-[#D4A373] transition-colors cursor-pointer text-left"
                    >
                      {n}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Col 4: Ethos & Direct Hosting */}
            <div className="space-y-3">
              <h4 className="text-xs font-bold uppercase tracking-wider text-[#FAF8F5]">
                List With Friendlystay
              </h4>
              <p className="text-xs text-[#A89E92]">
                Have a peaceful apartment or heritage villa in Chennai or Trichy? List your property directly with no hidden brokerages.
              </p>
              <button
                onClick={() => setPostPropertyOpen(true)}
                className="px-4 py-2 rounded-xl bg-[#C86D51] hover:bg-[#B55F45] text-white text-xs font-bold transition-colors cursor-pointer"
              >
                List a Haven Free
              </button>
            </div>

          </div>

          <div className="pt-8 border-t border-[#38322D] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#80766B]">
            <p>© 2026 Friendlystay Technologies. Purely handcrafted for Chennai & Trichy real estate.</p>
            <div className="flex items-center space-x-6">
              <span>FastAPI Backend</span>
              <span>•</span>
              <span>SQLite Database</span>
              <span>•</span>
              <span>React & Tailwind CSS</span>
            </div>
          </div>
        </div>
      </footer>

      {/* Modals */}
      {selectedProperty && (
        <PropertyDetailModal
          property={selectedProperty}
          onClose={() => setSelectedProperty(null)}
          isShortlisted={shortlist.some((p) => p.id === selectedProperty.id)}
          onToggleShortlist={handleToggleShortlist}
          onOpenContact={(p) => setContactProperty(p)}
        />
      )}

      {contactProperty && (
        <ContactModal
          property={contactProperty}
          onClose={() => setContactProperty(null)}
          onSuccess={() => {}}
        />
      )}

      {postPropertyOpen && (
        <PostPropertyModal
          onClose={() => setPostPropertyOpen(false)}
          onPropertyAdded={(newProp) => {
            fetchProperties();
            fetchStats();
            showToast(`"${newProp.title.slice(0, 20)}..." published live!`);
          }}
        />
      )}

      {shortlistOpen && (
        <ShortlistModal
          shortlistedProperties={shortlist}
          onClose={() => setShortlistOpen(false)}
          onRemoveShortlist={(id) => {
            setShortlist(shortlist.filter((p) => p.id !== id));
            showToast(`Haven removed from shortlist`);
          }}
          onSelectProperty={(p) => setSelectedProperty(p)}
          onOpenContact={(p) => setContactProperty(p)}
        />
      )}

    </div>
  );
}
