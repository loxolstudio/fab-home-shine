// Single source for FAB Windows & Gutters' contact details, services and prices.
export const business = {
  name: "FAB Windows & Gutters",
  whatsappUrl: "https://wa.me/447940542152",
  mobileDisplay: "07940 542152",
  mobileIntl: "+44 7940 542152",
  mobileTel: "tel:+447940542152",
  landlineDisplay: "01902 288312",
  landlineTel: "tel:+441902288312",
  email: "Ashleyh27@hotmail.co.uk",
  address: "42 Julie Croft, Coseley, Bilston, WV14 8YT",
  areas: [
    "Bilston",
    "Coseley",
    "Tipton",
    "Sedgley",
    "Wednesbury",
    "Oldbury",
    "West Bromwich",
    "Walsall",
  ],
} as const;

export const windowPackages = [
  { name: "Front Windows Only", price: "£10" },
  { name: "Front & Back Windows", price: "£15" },
] as const;

export const fullMonty = {
  name: "The Full Monty",
  tagline: "Exterior Bundle",
  price: "£260",
  includes: [
    "Gutter emptying",
    "Gutter, fascia & soffit washing",
    "Driveway pressure wash",
    "Full window & frame clean",
  ],
} as const;
