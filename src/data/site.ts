export const site = {
  name: "Anthony Harris Tennis Academy",
  shortName: "AHTA",
  foundationName: "MATCH Development Foundation",
  tagline: "Make a tennis champion",
  description:
    "A high performance tennis academy at Sea Point Tennis Club, Bantry Bay, Cape Town — developing South Africa's next champions through the MATCH Development Foundation.",
  email: "ahtacademy@gmail.com",
  address: {
    street: "2 Portman Road",
    suburb: "Bantry Bay",
    city: "Cape Town",
    country: "South Africa",
    mapsUrl:
      "https://www.google.com/maps/search/?api=1&query=Sea+Point+Tennis+Club+2+Portman+Road+Bantry+Bay+Cape+Town",
  },
  phone: {
    academy: { display: "+27 72 460 2586", tel: "+27724602586" },
    anthula: { display: "083 5000 600", tel: "+27835000600", whatsapp: "27835000600" },
    anthony: { display: "071 5959 521", tel: "+27715959521", whatsapp: "27715959521" },
  },
  bookingUrl:
    "https://booknplay.co.za/venues/anthony-harris-tennis-academy-seapoint",
  facebook: {
    academy: "https://www.facebook.com/anthonyharristennisacademy/",
    match: "https://www.facebook.com/matchfoundation/",
  },
  // TODO: replace with the foundation's real SnapScan/GivenGain link
  donationUrl: "https://www.snapscan.co.za/",
  stats: {
    internationalTitles: 149,
    since: 2014,
  },
  // TODO: replace with the foundation's real registration details.
  // A Section 18A tax-deductible status is a major selling point for SA corporates.
  registration: {
    npoNumber: "", // e.g. "NPO 123-456"
    pboNumber: "", // e.g. "PBO 9300XXXXX"
    section18A: false, // set true if donations are tax-deductible
  },
  // TODO: replace with a real, current fundraising campaign (or set to null to hide the banner).
  campaign: null as null | {
    title: string;
    description: string;
    goalZar: number;
    raisedZar: number;
    deadline?: string;
  },
  // TODO: replace with the real monthly cost of one funded player.
  playerCosts: [
    { label: "Coaching & court time", zar: 0 },
    { label: "Fitness & physio", zar: 0 },
    { label: "Tournament entry & travel", zar: 0 },
    { label: "Equipment, kit & shoes", zar: 0 },
  ] as { label: string; zar: number }[],
};

export const coaches = [
  { name: "Anthony Harris", role: "Tennis — Head Coach", img: "/images/site/coach-anthony.jpg" },
  { name: "Eitan Adams", role: "Tennis", img: "/images/site/coach-1.jpg", tel: "+27729938090" },
  { name: "Tom Hoppe", role: "Tennis", img: "/images/site/coach-2.jpg" },
  { name: "Duane Dowie", role: "Tennis", img: "/images/site/coach-3.jpg", tel: "+27685910267" },
  { name: "Lance Pierre Du Toit", role: "Tennis", img: "/images/site/coach-5.jpg" },
  { name: "Assy Sebati", role: "Tennis", img: "/images/site/coach-6.jpg", tel: "+27794165933" },
  { name: "Fayaadh Dhansay", role: "Fitness", img: "/images/site/coach-7.jpg" },
  { name: "Bianca Du Plessis", role: "Fitness", img: "/images/site/coach-4.jpg" },
];
