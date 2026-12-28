export function formatIndianPrice(amount, listingType) {
  if (amount === undefined || amount === null) return "₹0";

  const num = Number(amount);
  if (isNaN(num)) return "₹0";

  if (listingType === "rent") {
    return `₹${num.toLocaleString("en-IN")}/mo`;
  }

  // Buy pricing (Crores / Lakhs)
  if (num >= 10000000) {
    const cr = (num / 10000000).toFixed(2);
    // remove trailing zero if .00
    const cleanCr = cr.endsWith(".00") ? cr.slice(0, -3) : cr;
    return `₹${cleanCr} Cr`;
  } else if (num >= 100000) {
    const lk = (num / 100000).toFixed(2);
    const cleanLk = lk.endsWith(".00") ? lk.slice(0, -3) : lk;
    return `₹${cleanLk} Lac`;
  } else {
    return `₹${num.toLocaleString("en-IN")}`;
  }
}

export function formatPriceNumber(num) {
  if (!num) return "₹0";
  if (num >= 10000000) {
    return `₹${(num / 10000000).toFixed(1)} Cr`;
  }
  if (num >= 100000) {
    return `₹${(num / 100000).toFixed(0)} Lac`;
  }
  if (num >= 1000) {
    return `₹${(num / 1000).toFixed(0)}k`;
  }
  return `₹${num}`;
}

export const BUY_BUDGET_RANGES = [
  { label: "Any Budget", min: null, max: null },
  { label: "Under ₹30 Lac", min: 0, max: 3000000 },
  { label: "₹30 Lac - ₹50 Lac", min: 3000000, max: 5000000 },
  { label: "₹50 Lac - ₹75 Lac", min: 5000000, max: 7500000 },
  { label: "₹75 Lac - ₹1 Cr", min: 7500000, max: 10000000 },
  { label: "₹1 Cr - ₹2 Cr", min: 10000000, max: 20000000 },
  { label: "Above ₹2 Cr", min: 20000000, max: null }
];

export const RENT_BUDGET_RANGES = [
  { label: "Any Budget", min: null, max: null },
  { label: "Under ₹10,000", min: 0, max: 10000 },
  { label: "₹10,000 - ₹15,000", min: 10000, max: 15000 },
  { label: "₹15,000 - ₹25,000", min: 15000, max: 25000 },
  { label: "₹25,000 - ₹40,000", min: 25000, max: 40000 },
  { label: "₹40,000 - ₹60,000", min: 40000, max: 60000 },
  { label: "Above ₹60,000", min: 60000, max: null }
];

export const POPULAR_LOCALITIES = {
  Chennai: ["OMR", "Velachery", "Anna Nagar", "Adyar", "Besant Nagar", "T. Nagar", "Perungudi", "Porur", "Sholinganallur", "Alwarpet"],
  Trichy: ["Thillai Nagar", "K.K. Nagar", "Srirangam", "Cantonment", "Vayalur Road", "Srinivasa Nagar", "Karur Bypass Road"]
};
