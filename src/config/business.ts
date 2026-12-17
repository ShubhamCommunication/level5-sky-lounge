export const BUSINESS_INFO = {
  brandName: "Level 5 Sky Lounge",
  legalName: "LEVEL 5",
  tradeName: "LEVEL 5",
  constitution: "Partnership",
  gstNumber: "19AALFL2254J1Z0",
  gstRegistrationDate: "23/04/2026",
  tagline: "Great Food. Epic Vibes.",
  phoneDisplay: "+91 98300 73751",
  whatsappNumber: "919830073751",
  email: "[Official Business Email – Pending Setup]",
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "https://level5-sky-lounge.vercel.app",
  principalAddress: {
    label: "Principal Place of Business (Registered Office)",
    line1: "Room No. 13/1A, Building No. 24, Netaji Subhas Road",
    line2: "Kolkata, West Bengal - 700001",
    full: "Room No. 13/1A, Building No. 24, Netaji Subhas Road, Kolkata, West Bengal - 700001",
  },
  loungeAddress: {
    label: "Rooftop Café & Lounge (Additional Place of Business)",
    line1: "Roof top, Block no. 15, L R Dag Nos. 6720 and 6721, Regent Star Mall, 9KG T Road",
    line2: "Ward No. 5 under Uttarpara, Uttarpara Kotrung, Hooghly, West Bengal - 712232",
    short: "Regent Star Mall (Roof Top), 9KG T Road, Uttarpara, Hooghly, West Bengal - 712232",
    full: "Roof top, Block no. 15, L R Dag Nos. 6720 and 6721, Regent Star Mall, 9KG T Road, Ward No. 5 under Uttarpara, Uttarpara Kotrung, Hooghly, West Bengal - 712232",
    mapsSearchUrl:
      "https://www.google.com/maps/search/?api=1&query=Regent+Star+Mall+9KG+T+Road+Uttarpara+Hooghly+West+Bengal+712232",
  },
  social: {
    facebook: "https://www.facebook.com/share/1ACuFGqAy2/",
    instagram: "https://www.instagram.com/level5skylounge?hvrq=MWFmMGIwaDBrdXZkag==",
  },
  djNightsSchedule: "Every Friday, Saturday & Sunday",
  operatingHoursNote: "[Daily Operating Hours – To Be Updated]",
} as const;
