var CATS=[
 {id:"cpu",label:"CPU"},{id:"mobo",label:"Motherboard"},{id:"ram",label:"RAM"},
 {id:"gpu",label:"GPU"},{id:"storage",label:"Storage"},{id:"psu",label:"Power Supply"},{id:"case",label:"Case"}
];
var CAT_LABEL={}; CATS.forEach(function(c){CAT_LABEL[c.id]=c.label;});

var PARTS=[
 /* CPU: socket, tdp, score */
 {id:"cpu-i3-12100f",cat:"cpu",name:"Intel Core i3-12100F",specs:"4 cores / 8 threads • 4.3 GHz boost • LGA1700",price:32000,socket:"LGA1700",tdp:58,score:55,badge:"Budget pick"},
 {id:"cpu-r5-5600",cat:"cpu",name:"AMD Ryzen 5 5600",specs:"6 cores / 12 threads • 4.4 GHz boost • AM4",price:38000,socket:"AM4",tdp:65,score:63},
 {id:"cpu-i5-12400f",cat:"cpu",name:"Intel Core i5-12400F",specs:"6 cores / 12 threads • 4.4 GHz boost • LGA1700",price:48000,socket:"LGA1700",tdp:65,score:68},
 {id:"cpu-r5-7600",cat:"cpu",name:"AMD Ryzen 5 7600",specs:"6 cores / 12 threads • 5.1 GHz boost • AM5 • DDR5",price:58000,socket:"AM5",tdp:88,score:80,badge:"Popular"},
 {id:"cpu-i5-14600kf",cat:"cpu",name:"Intel Core i5-14600KF",specs:"14 cores / 20 threads • 5.3 GHz boost • LGA1700",price:88000,socket:"LGA1700",tdp:125,score:90},
 {id:"cpu-r7-7800x3d",cat:"cpu",name:"AMD Ryzen 7 7800X3D",specs:"8 cores / 16 threads • 3D V-Cache • AM5 • best gaming CPU",price:135000,socket:"AM5",tdp:120,score:100,badge:"Gaming king"},
 /* Motherboard: socket, ramType, form */
 {id:"mb-h610m",cat:"mobo",name:"MSI PRO H610M-E DDR4",specs:"LGA1700 • DDR4 • mATX • 1× M.2 slot",price:32000,socket:"LGA1700",ramType:"DDR4",form:"mATX"},
 {id:"mb-b660m",cat:"mobo",name:"ASUS PRIME B660M-A DDR4",specs:"LGA1700 • DDR4 • mATX • 2× M.2 • heatsinks",price:45000,socket:"LGA1700",ramType:"DDR4",form:"mATX"},
 {id:"mb-b550m",cat:"mobo",name:"MSI B550M PRO-VDH WiFi",specs:"AM4 • DDR4 • mATX • WiFi • 2× M.2",price:36000,socket:"AM4",ramType:"DDR4",form:"mATX",badge:"Value"},
 {id:"mb-a620m",cat:"mobo",name:"Gigabyte A620M Gaming X",specs:"AM5 • DDR5 • mATX • 2× M.2",price:46000,socket:"AM5",ramType:"DDR5",form:"mATX"},
 {id:"mb-b650",cat:"mobo",name:"MSI MAG B650 Tomahawk WiFi",specs:"AM5 • DDR5 • ATX • WiFi 6E • 3× M.2",price:58000,socket:"AM5",ramType:"DDR5",form:"ATX",badge:"Popular"},
 {id:"mb-z790",cat:"mobo",name:"ASUS ROG Strix Z790-A Gaming WiFi",specs:"LGA1700 • DDR5 • ATX • overclocking • WiFi 6E",price:82000,socket:"LGA1700",ramType:"DDR5",form:"ATX"},
 /* RAM: ramType */
 {id:"ram-8-ddr4",cat:"ram",name:"8GB DDR4 3200MHz",specs:"Single stick • CL22 • basic desktop use",price:6500,ramType:"DDR4"},
 {id:"ram-16-ddr4",cat:"ram",name:"16GB (2×8) DDR4 3200MHz RGB",specs:"Dual channel • CL16 • RGB heatsink",price:12000,ramType:"DDR4",badge:"Gaming minimum"},
 {id:"ram-32-ddr4",cat:"ram",name:"32GB (2×16) DDR4 3600MHz",specs:"Dual channel • CL18 • streaming + gaming",price:23000,ramType:"DDR4"},
 {id:"ram-16-ddr5",cat:"ram",name:"16GB (2×8) DDR5 5600MHz",specs:"Dual channel • CL36 • next-gen platform",price:18000,ramType:"DDR5"},
 {id:"ram-32-ddr5",cat:"ram",name:"32GB (2×16) DDR5 6000MHz RGB",specs:"Dual channel • CL30 • EXPO/XMP • sweet spot",price:30000,ramType:"DDR5",badge:"Sweet spot"},
 {id:"ram-64-ddr5",cat:"ram",name:"64GB (2×32) DDR5 6000MHz",specs:"Dual channel • CL30 • editing / 3D work",price:58000,ramType:"DDR5"},
 /* GPU: tdp, score, len */
 {id:"gpu-rx580",cat:"gpu",name:"AMD Radeon RX 580 8GB",specs:"8GB GDDR5 • 1080p esports & older AAA",price:35000,tdp:185,score:34,len:240,badge:"Cheapest"},
 {id:"gpu-gtx1660s",cat:"gpu",name:"NVIDIA GTX 1660 Super 6GB",specs:"6GB GDDR6 • solid 1080p gaming",price:58000,tdp:125,score:46,len:229},
 {id:"gpu-rx6600",cat:"gpu",name:"AMD Radeon RX 6600 8GB",specs:"8GB GDDR6 • great 1080p value",price:70000,tdp:132,score:59,len:193,badge:"Value"},
 {id:"gpu-rtx3060",cat:"gpu",name:"NVIDIA RTX 3060 12GB",specs:"12GB GDDR6 • DLSS • ray tracing",price:85000,tdp:170,score:61,len:242},
 {id:"gpu-rtx4060",cat:"gpu",name:"NVIDIA RTX 4060 8GB",specs:"8GB GDDR6 • DLSS 3 Frame Generation • low power",price:105000,tdp:115,score:73,len:240,badge:"Popular"},
 {id:"gpu-rx7800xt",cat:"gpu",name:"AMD Radeon RX 7800 XT 16GB",specs:"16GB GDDR6 • strong 1440p gaming",price:165000,tdp:263,score:86,len:287},
 {id:"gpu-rtx4070s",cat:"gpu",name:"NVIDIA RTX 4070 Super 12GB",specs:"12GB GDDR6X • DLSS 3 • 1440p ultra",price:210000,tdp:220,score:90,len:267},
 {id:"gpu-rtx4080s",cat:"gpu",name:"NVIDIA RTX 4080 Super 16GB",specs:"16GB GDDR6X • 4K gaming beast",price:320000,tdp:320,score:102,len:310,badge:"4K beast"},
 /* Storage */
 {id:"st-512-nvme",cat:"storage",name:"512GB NVMe SSD Gen3",specs:"PCIe 3.0 • up to 3,500 MB/s read",price:11000},
 {id:"st-1tb-nvme",cat:"storage",name:"1TB NVMe SSD Gen4",specs:"PCIe 4.0 • up to 7,300 MB/s read",price:20000,badge:"Recommended"},
 {id:"st-2tb-nvme",cat:"storage",name:"2TB NVMe SSD Gen4",specs:"PCIe 4.0 • up to 7,300 MB/s • big game library",price:40000},
 {id:"st-1tb-sata",cat:"storage",name:"1TB SATA SSD",specs:"2.5-inch • 550 MB/s • budget upgrade",price:17000},
 {id:"st-2tb-hdd",cat:"storage",name:"2TB Hard Drive 7200rpm",specs:"Bulk storage for files & backups",price:16000},
 {id:"st-4tb-nvme",cat:"storage",name:"4TB NVMe SSD Gen4",specs:"PCIe 4.0 • up to 7,400 MB/s • creator storage",price:78000},
 /* PSU: watts */
 {id:"psu-450",cat:"psu",name:"450W 80+ Bronze",specs:"Non-modular • entry-level builds only",price:9000,watts:450},
 {id:"psu-550",cat:"psu",name:"550W 80+ Bronze",specs:"Non-modular • budget gaming",price:12500,watts:550},
 {id:"psu-650",cat:"psu",name:"650W 80+ Gold",specs:"Semi-modular • most gaming builds",price:17000,watts:650,badge:"Recommended"},
 {id:"psu-750",cat:"psu",name:"750W 80+ Gold Modular",specs:"Fully modular • clean cable management",price:23000,watts:750},
 {id:"psu-850",cat:"psu",name:"850W 80+ Gold Modular",specs:"Fully modular • high-end GPU ready",price:30000,watts:850},
 {id:"psu-1000",cat:"psu",name:"1000W 80+ Platinum Modular",specs:"Fully modular • flagship builds",price:42000,watts:1000},
 /* Case: maxForm, maxGpu */
 {id:"case-matx-basic",cat:"case",name:"Compact mATX Case",specs:"mATX / ITX boards • GPU up to 300mm • 2 fans",price:8000,maxForm:"mATX",maxGpu:300},
 {id:"case-matx-glass",cat:"case",name:"mATX Tempered Glass Case RGB",specs:"mATX boards • GPU up to 320mm • 4 RGB fans",price:12000,maxForm:"mATX",maxGpu:320},
 {id:"case-atx-airflow",cat:"case",name:"ATX Airflow Mesh Case",specs:"ATX / mATX boards • GPU up to 360mm • mesh front",price:14000,maxForm:"ATX",maxGpu:360,badge:"Cooling"},
 {id:"case-atx-rgb",cat:"case",name:"ATX RGB Tempered Glass Case",specs:"ATX / mATX boards • GPU up to 380mm • 4 ARGB fans",price:22000,maxForm:"ATX",maxGpu:380},
 {id:"case-dual",cat:"case",name:"Dual-Chamber Showcase Case",specs:"ATX boards • GPU up to 420mm • panoramic glass",price:40000,maxForm:"ATX",maxGpu:420},
 {id:"case-fulltower",cat:"case",name:"Full Tower E-ATX Case",specs:"E-ATX / ATX boards • GPU up to 450mm • max airflow",price:38000,maxForm:"ATX",maxGpu:450}
];

var PREBUILTS=[
 {name:"Budget Build",desc:"1080p esports + everyday gaming without breaking the bank.",
  parts:{cpu:"cpu-i3-12100f",mobo:"mb-h610m",ram:"ram-16-ddr4",gpu:"gpu-rx580",storage:"st-512-nvme",psu:"psu-550",case:"case-matx-basic"}},
 {name:"Gaming Build",desc:"The sweet spot — smooth 1080p ultra and capable 1440p with DLSS 3.",
  parts:{cpu:"cpu-r5-7600",mobo:"mb-b650",ram:"ram-32-ddr5",gpu:"gpu-rtx4060",storage:"st-1tb-nvme",psu:"psu-650",case:"case-atx-airflow"}},
 {name:"Pro Build",desc:"1440p ultra / entry 4K monster with the best gaming CPU.",
  parts:{cpu:"cpu-r7-7800x3d",mobo:"mb-b650",ram:"ram-32-ddr5",gpu:"gpu-rtx4070s",storage:"st-2tb-nvme",psu:"psu-850",case:"case-dual"}}
];
var AUTO_TEMPLATES=[
 {max:170000,parts:PREBUILTS[0].parts},
 {max:230000,parts:{cpu:"cpu-r5-5600",mobo:"mb-b550m",ram:"ram-16-ddr4",gpu:"gpu-rx6600",storage:"st-1tb-nvme",psu:"psu-650",case:"case-atx-airflow"}},
 {max:340000,parts:PREBUILTS[1].parts},
 {max:470000,parts:{cpu:"cpu-r5-7600",mobo:"mb-b650",ram:"ram-32-ddr5",gpu:"gpu-rtx4070s",storage:"st-2tb-nvme",psu:"psu-850",case:"case-atx-rgb"}},
 {max:9999999,parts:PREBUILTS[2].parts}
];
var GAMES={
 gta:{label:"GTA V",mult:1.55,cap:185},
 valorant:{label:"Valorant",mult:4.6,cap:540},
 pubg:{label:"PUBG: Battlegrounds",mult:2.05,cap:300},
 fortnite:{label:"Fortnite",mult:2.45,cap:360}
};

function totalOf(sel){var t=0;CATS.forEach(function(c){var p=partById(sel[c.id]);if(p)t+=p.price;});return t;}
function estWatts(sel){
 var cpu=partById(sel.cpu),gpu=partById(sel.gpu);
 if(!cpu&&!gpu)return 0;
 return (cpu&&cpu.tdp?cpu.tdp:65)+(gpu&&gpu.tdp?gpu.tdp:0)+90;
}
function checkCompat(sel){
 var out=[],cpu=partById(sel.cpu),mb=partById(sel.mobo),ram=partById(sel.ram),
     gpu=partById(sel.gpu),psu=partById(sel.psu),cs=partById(sel.case);
 if(cpu&&mb&&cpu.socket&&mb.socket&&cpu.socket!==mb.socket)
   out.push({sev:"err",msg:"CPU socket mismatch: "+cpu.name+" is "+cpu.socket+" but the motherboard is "+mb.socket+". They will not fit together."});
 if(ram&&mb&&ram.ramType&&mb.ramType&&ram.ramType!==mb.ramType)
   out.push({sev:"err",msg:"RAM mismatch: you picked "+ram.ramType+" RAM but the motherboard only supports "+mb.ramType+"."});
 if(mb&&cs&&mb.form==="ATX"&&cs.maxForm==="mATX")
   out.push({sev:"err",msg:"Case too small: an ATX motherboard does not fit in an mATX case. Pick an ATX case or an mATX board."});
 if(gpu&&cs&&gpu.len&&cs.maxGpu&&gpu.len>cs.maxGpu)
   out.push({sev:"err",msg:"GPU too long: this card is "+gpu.len+"mm but the case only fits up to "+cs.maxGpu+"mm."});
 var watts=estWatts(sel);
 if(psu&&watts){
   var rec=Math.ceil(watts*1.4/50)*50;
   if(psu.watts<watts)
     out.push({sev:"err",msg:"PSU too weak: estimated draw is ~"+watts+"W but the power supply is only "+psu.watts+"W. Pick at least "+rec+"W."});
   else if(psu.watts<rec)
     out.push({sev:"warn",msg:"PSU is cutting it close: estimated draw ~"+watts+"W on a "+psu.watts+"W unit. "+rec+"W is recommended for safe headroom."});
 }
 if(cpu&&gpu&&cpu.score&&gpu.score&&cpu.score<gpu.score*0.62)
   out.push({sev:"warn",msg:"Possible CPU bottleneck: this CPU may hold back such a powerful GPU in some games."});
 return out;
}
function estimateFPS(sel,gameKey){
 var cpu=partById(sel.cpu),gpu=partById(sel.gpu);
 if(!cpu||!gpu||!cpu.score||!gpu.score)return null;
 var g=GAMES[gameKey];
 var cpuFactor=Math.min(1,cpu.score/(gpu.score*0.88));
 var fps=Math.round(gpu.score*g.mult*(0.55+0.45*cpuFactor));
 return Math.min(fps,g.cap);
}
function fpsLabel(fps){
 if(fps>=240)return"Esports ready — ultra smooth";
 if(fps>=144)return"High refresh — excellent";
 if(fps>=90)return"Very smooth";
 if(fps>=60)return"Smooth 60+ FPS";
 if(fps>=40)return"Playable — lower some settings";
 return"Struggling — upgrade GPU/CPU";
}
function tierFor(b){
 if(b<150000)return{name:"Entry level",note:"Esports titles and older games at 1080p. A full new gaming PC usually starts around PKR 140,000 in Pakistan."};
 if(b<230000)return{name:"Budget gaming",note:"Solid 1080p gaming — Valorant, PUBG, Fortnite and GTA V run great."};
 if(b<340000)return{name:"Gaming sweet spot",note:"1080p ultra / 1440p high with a modern DDR5 platform."};
 if(b<450000)return{name:"High-end",note:"1440p ultra with ray tracing and plenty of storage."};
 return{name:"Flagship",note:"4K gaming, streaming and heavy editing — no compromises."};
}
