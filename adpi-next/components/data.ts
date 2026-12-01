export type Property = { id:string; name:string; area:string; type:string; mode:string; beds:number; price:string; yield:string; image:string; imagePosition?:string };
export const properties: Property[] = [
  { id:"ADPI-P001", name:"Saadiyat Cultural Residence", area:"Saadiyat Island", type:"Apartment", mode:"buy", beds:2, price:"AED 2,850,000", yield:"5.1%", image:"/emirates/abu-dhabi/assets/adpi-property-locations-sprite-v1.png", imagePosition:"0% 0%" },
  { id:"ADPI-P002", name:"Yas Waterfront Home", area:"Yas Island", type:"Apartment", mode:"buy", beds:1, price:"AED 1,720,000", yield:"5.7%", image:"/emirates/abu-dhabi/assets/adpi-property-locations-sprite-v1.png", imagePosition:"100% 100%" },
  { id:"ADPI-P003", name:"Al Reem Marina Residence", area:"Al Reem Island", type:"Apartment", mode:"rent", beds:2, price:"AED 145,000 / year", yield:"6.0%", image:"/emirates/abu-dhabi/assets/adpi-property-locations-sprite-v1.png", imagePosition:"100% 100%" },
  { id:"ADPI-P004", name:"Hudayriyat Garden Villa", area:"Hudayriyat Island", type:"Villa", mode:"off-plan", beds:4, price:"AED 6,400,000", yield:"4.8%", image:"/emirates/abu-dhabi/assets/adpi-property-locations-sprite-v1.png", imagePosition:"100% 0%" },
  { id:"ADPI-P005", name:"Masdar Green Offices", area:"Masdar City", type:"Office", mode:"projects", beds:0, price:"AED 3,950,000", yield:"6.3%", image:"/emirates/abu-dhabi/assets/adpi-property-locations-sprite-v1.png", imagePosition:"50% 100%" },
  { id:"ADPI-P006", name:"Al Raha Beach Residence", area:"Al Raha Beach", type:"Apartment", mode:"rent", beds:3, price:"AED 210,000 / year", yield:"5.4%", image:"/emirates/abu-dhabi/assets/adpi-property-locations-sprite-v1.png", imagePosition:"0% 100%" },
  { id:"ADPI-P007", name:"Al Maryah Waterfront Apartment", area:"Al Maryah Island", type:"Apartment", mode:"buy", beds:2, price:"AED 3,250,000", yield:"5.6%", image:"/emirates/abu-dhabi/assets/adpi-property-locations-sprite-v1.png", imagePosition:"0% 0%" },
  { id:"ADPI-P008", name:"Corniche Sea View Residence", area:"Abu Dhabi Corniche", type:"Apartment", mode:"buy", beds:3, price:"AED 4,150,000", yield:"5.2%", image:"/emirates/abu-dhabi/assets/adpi-property-locations-sprite-v1.png", imagePosition:"50% 0%" },
  { id:"ADPI-P009", name:"Khalifa City Garden Villa", area:"Khalifa City", type:"Villa", mode:"buy", beds:5, price:"AED 7,800,000", yield:"4.5%", image:"/emirates/abu-dhabi/assets/adpi-property-locations-sprite-v1.png", imagePosition:"100% 0%" },
  { id:"ADPI-P010", name:"Al Raha Canal Residence", area:"Al Raha Beach", type:"Apartment", mode:"buy", beds:2, price:"AED 2,420,000", yield:"5.8%", image:"/emirates/abu-dhabi/assets/adpi-property-locations-sprite-v1.png", imagePosition:"0% 100%" },
  { id:"ADPI-P011", name:"Masdar Sustainable Townhouse", area:"Masdar City", type:"Villa", mode:"buy", beds:3, price:"AED 3,680,000", yield:"6.1%", image:"/emirates/abu-dhabi/assets/adpi-property-locations-sprite-v1.png", imagePosition:"50% 100%" },
  { id:"ADPI-P012", name:"Al Reem Skyline Residence", area:"Al Reem Island", type:"Apartment", mode:"buy", beds:2, price:"AED 2,950,000", yield:"5.9%", image:"/emirates/abu-dhabi/assets/adpi-property-locations-sprite-v1.png", imagePosition:"100% 100%" }
];

export const services = [
  ["⌂","Buy Property","Discover verified homes"], ["◈","Sell Property","List and manage resale"], ["⚿","Rent","Explore trusted rentals"], ["▥","Invest","Compare market opportunities"],
  ["◆","JV Projects","Review joint ventures"], ["▦","Developer Portal","Mandates and project data"], ["♜","Bank Finance","Readiness and approvals"], ["↗","FX & Rates","Live indicative intelligence"],
  ["◎","Digital Assets","Secure property records"], ["▤","Registration","Identity and ownership"], ["▣","Payments","Escrow visibility"], ["▧","Receipts","Evidence and records"],
  ["♖","Bank Approval","Finance validation"], ["⬡","Escrow Verification","Protected settlement"], ["▰","Documents","One evidence vault"], ["◉","Support","AI and human guidance"]
];
