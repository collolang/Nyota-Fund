// src/utils/constants.js

export const KENYA_COUNTIES = [
  "Baringo", "Bomet", "Bungoma", "Busia", "Elgeyo Marakwet",
  "Embu", "Garissa", "Homa Bay", "Isiolo", "Kajiado",
  "Kakamega", "Kericho", "Kiambu", "Kilifi", "Kirinyaga",
  "Kisii", "Kisumu", "Kitui", "Kwale", "Laikipia",
  "Lamu", "Machakos", "Makueni", "Mandera", "Marsabit",
  "Meru", "Migori", "Mombasa", "Murang'a", "Nairobi",
  "Nakuru", "Nandi", "Narok", "Nyamira", "Nyandarua",
  "Nyeri", "Samburu", "Siaya", "Taita Taveta", "Tana River",
  "Tharaka Nithi", "Trans Nzoia", "Turkana", "Uasin Gishu",
  "Vihiga", "Wajir", "West Pokot"
];

export const LOAN_REASONS = [
  "Business Expansion",
  "Rent/Housing",
  "School Fees",
  "Medical Emergency",
  "Personal/Family Use",
  "Agriculture/Farming",
  "Stocking Goods",
  "Other",
];

export const LOAN_PRODUCTS = [
  { amount: 5000,  fee: 299,  label: "Ksh 5,000" },
  { amount: 10000, fee: 400,  label: "Ksh 10,000" },
  { amount: 15000, fee: 550,  label: "Ksh 15,000" },
  { amount: 25000, fee: 1500, label: "Ksh 25,000" },
  { amount: 35000, fee: 2299, label: "Ksh 35,000" },
  { amount: 45000, fee: 3500, label: "Ksh 45,000" },
  { amount: 55000, fee: 4500, label: "Ksh 55,000" },
  { amount: 65000, fee: 5500, label: "Ksh 65,000" },
  { amount: 75000, fee: 6299, label: "Ksh 75,000" },
];

export const COUNTRY_CODES = [
  { code: "+254", flag: "🇰🇪", name: "Kenya" },
  { code: "+255", flag: "🇹🇿", name: "Tanzania" },
  { code: "+256", flag: "🇺🇬", name: "Uganda" },
  { code: "+250", flag: "🇷🇼", name: "Rwanda" },
  { code: "+251", flag: "🇪🇹", name: "Ethiopia" },
  { code: "+27",  flag: "🇿🇦", name: "South Africa" },
  { code: "+44",  flag: "🇬🇧", name: "UK" },
  { code: "+1",   flag: "🇺🇸", name: "USA" },
];

export const formatCurrency = (amount) =>
  `Ksh ${Number(amount).toLocaleString('en-KE')}`;
