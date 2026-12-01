export type Property = { id:string; name:string; area:string; type:string; mode:string; beds:number; price:string; yield:string; image:string; imagePosition?:string };
export const properties: Property[] = [
  { id:"DPI-P001", name:"Downtown Residence", area:"Downtown Dubai", type:"Apartment", mode:"buy", beds:2, price:"AED 2,450,000", yield:"5.2%", image:"/emirates/dubai/assets/dpi-dubai-hero-v3.png", imagePosition:"70% 40%" },
  { id:"DPI-P002", name:"Marina Bay Home", area:"Dubai Marina", type:"Apartment", mode:"buy", beds:1, price:"AED 1,560,000", yield:"5.8%", image:"/emirates/dubai/assets/hero-clear-v2.png", imagePosition:"55% 55%" },
  { id:"DPI-P003", name:"JVC Garden Home", area:"Jumeirah Village Circle", type:"Apartment", mode:"rent", beds:2, price:"AED 110,000 / year", yield:"6.3%", image:"/emirates/dubai/assets/dpi-dubai-hero-v3.png", imagePosition:"35% 70%" },
  { id:"DPI-P004", name:"Dubai Hills Villa", area:"Dubai Hills Estate", type:"Villa", mode:"off-plan", beds:4, price:"AED 7,300,000", yield:"4.8%", image:"/emirates/dubai/assets/hero-clear-v2.png", imagePosition:"25% 60%" },
  { id:"DPI-P005", name:"Business Bay Tower", area:"Business Bay", type:"Office", mode:"projects", beds:0, price:"AED 3,950,000", yield:"6.1%", image:"/emirates/dubai/assets/dpi-dubai-hero-v3.png", imagePosition:"80% 35%" },
  { id:"DPI-P006", name:"Palm Jumeirah Residence", area:"Palm Jumeirah", type:"Apartment", mode:"rent", beds:3, price:"AED 320,000 / year", yield:"5.4%", image:"/emirates/dubai/assets/hero-clear-v2.png", imagePosition:"75% 45%" },
  { id:"DPI-P007", name:"Dubai Creek Harbour Home", area:"Dubai Creek Harbour", type:"Apartment", mode:"buy", beds:2, price:"AED 2,850,000", yield:"5.6%", image:"/emirates/dubai/assets/dpi-dubai-hero-v3.png", imagePosition:"60% 50%" },
  { id:"DPI-P008", name:"City Walk Residence", area:"City Walk", type:"Apartment", mode:"buy", beds:3, price:"AED 4,150,000", yield:"5.2%", image:"/emirates/dubai/assets/hero-clear-v2.png", imagePosition:"40% 45%" },
  { id:"DPI-P009", name:"Arabian Ranches Garden Villa", area:"Arabian Ranches", type:"Villa", mode:"buy", beds:5, price:"AED 8,100,000", yield:"4.5%", image:"/emirates/dubai/assets/dpi-dubai-hero-v3.png", imagePosition:"20% 65%" },
  { id:"DPI-P010", name:"Bluewaters Island Residence", area:"Bluewaters Island", type:"Apartment", mode:"buy", beds:2, price:"AED 4,420,000", yield:"5.3%", image:"/emirates/dubai/assets/hero-clear-v2.png", imagePosition:"65% 50%" },
  { id:"DPI-P011", name:"Expo City Sustainable Townhouse", area:"Expo City Dubai", type:"Villa", mode:"buy", beds:3, price:"AED 3,680,000", yield:"6.1%", image:"/emirates/dubai/assets/dpi-dubai-hero-v3.png", imagePosition:"45% 55%" },
  { id:"DPI-P012", name:"Dubai Marina Skyline Residence", area:"Dubai Marina", type:"Apartment", mode:"buy", beds:2, price:"AED 2,950,000", yield:"5.9%", image:"/emirates/dubai/assets/hero-clear-v2.png", imagePosition:"80% 50%" }
];

export const services = [
  ["⌂","Buy Property","Discover verified homes"], ["◈","Sell Property","List and manage resale"], ["⚿","Rent","Explore trusted rentals"], ["▥","Invest","Compare market opportunities"],
  ["◆","JV Projects","Review joint ventures"], ["▦","Developer Portal","Mandates and project data"], ["♜","Bank Finance","Readiness and approvals"], ["↗","FX & Rates","Live indicative intelligence"],
  ["◎","Digital Assets","Secure property records"], ["▤","Registration","Identity and ownership"], ["▣","Payments","Escrow visibility"], ["▧","Receipts","Evidence and records"],
  ["♖","Bank Approval","Finance validation"], ["⬡","Escrow Verification","Protected settlement"], ["▰","Documents","One evidence vault"], ["◉","Support","AI and human guidance"]
];
