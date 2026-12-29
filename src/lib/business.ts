// Single source for FAB Windows & Gutters' contact details, services and prices.
export const business = {
  name: "FAB Windows & Gutters",
  shortName: "FAB Windows",
  whatsappUrl: "https://wa.me/447940542152",
  mobileDisplay: "07940 542152",
  mobileIntl: "+44 7940 542152",
  mobileTel: "tel:+447940542152",
  landlineDisplay: "01902 288312",
  landlineTel: "tel:+441902288312",
  email: "Ashleyh27@hotmail.co.uk",
  addressLines: ["42 Julie Croft", "Coseley, Bilston"],
  postcode: "WV14 8YT",
  country: "UK",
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
  { name: "Front Windows Only", price: "£10", note: "Glass, frames & sills" },
  {
    name: "Front & Back Windows",
    price: "£15",
    note: "Complete house exterior window clean",
  },
] as const;

export const fullMonty = {
  name: "Full Monty",
  tagline: "Exterior Bundle",
  price: "£260",
  cta: "Claim £260 Bundle on WhatsApp",
  includes: [
    "Full gutter emptying",
    "Gutter, fascia & soffit washing",
    "Deep driveway pressure wash",
    "Full window & frame clean",
  ],
} as const;

export const trustPoints = [
  "5.0/5 Google Rating & 100% 5-Star Customer Feedback",
  "Public Liability Insured",
  "Member of the Gutter Cleaning Association",
  "Before & After Photo Proof Sent on Every Gutter Job",
  "Day-Before SMS Reminder Texts",
] as const;
