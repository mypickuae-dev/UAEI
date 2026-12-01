export type Property = { id:string; name:string; area:string; type:string; mode:string; beds:number; price:string; yield:string; image:string };
export const properties: Property[] = [
  { id:"ADPI-P001", name:"Saadiyat Cultural Residence", area:"Saadiyat Island", type:"Apartment", mode:"buy", beds:2, price:"AED 2,850,000", yield:"5.1%", image:"/emirates/abu-dhabi/assets/adpi-al-bahar-hero-v1.png" },
  { id:"ADPI-P002", name:"Yas Waterfront Home", area:"Yas Island", type:"Apartment", mode:"buy", beds:1, price:"AED 1,720,000", yield:"5.7%", image:"/emirates/abu-dhabi/assets/hero-clear-v2.png" },
  { id:"ADPI-P003", name:"Al Reem Marina Residence", area:"Al Reem Island", type:"Apartment", mode:"rent", beds:2, price:"AED 145,000 / year", yield:"6.0%", image:"/emirates/abu-dhabi/assets/slide-05.jpg" },
  { id:"ADPI-P004", name:"Hudayriyat Garden Villa", area:"Hudayriyat Island", type:"Villa", mode:"off-plan", beds:4, price:"AED 6,400,000", yield:"4.8%", image:"/emirates/abu-dhabi/assets/slide-09.jpg" },
  { id:"ADPI-P005", name:"Masdar Green Offices", area:"Masdar City", type:"Office", mode:"projects", beds:0, price:"AED 3,950,000", yield:"6.3%", image:"/emirates/abu-dhabi/assets/slide-19.jpg" },
  { id:"ADPI-P006", name:"Al Raha Beach Residence", area:"Al Raha Beach", type:"Apartment", mode:"rent", beds:3, price:"AED 210,000 / year", yield:"5.4%", image:"/emirates/abu-dhabi/assets/slide-11.jpg" }
];

export const services = [
  ["⌂","Buy Property","Discover verified homes"], ["◈","Sell Property","List and manage resale"], ["⚿","Rent","Explore trusted rentals"], ["▥","Invest","Compare market opportunities"],
  ["◆","JV Projects","Review joint ventures"], ["▦","Developer Portal","Mandates and project data"], ["♜","Bank Finance","Readiness and approvals"], ["↗","FX & Rates","Live indicative intelligence"],
  ["◎","Digital Assets","Secure property records"], ["▤","Registration","Identity and ownership"], ["▣","Payments","Escrow visibility"], ["▧","Receipts","Evidence and records"],
  ["♖","Bank Approval","Finance validation"], ["⬡","Escrow Verification","Protected settlement"], ["▰","Documents","One evidence vault"], ["◉","Support","AI and human guidance"]
];
