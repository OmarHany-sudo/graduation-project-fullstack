
import { getDb } from "../api/queries/connection.ts";
import { spareParts, problems, suppliers, inventory, problemPartMapping, categories } from "./schema.ts";
import { sql } from "drizzle-orm";

const db = getDb();

const cats = await db.select({ id: categories.id, name: categories.name }).from(categories);
const catMap = {};
for (const c of cats) catMap[c.name] = c.id;

const pc = await db.select({ count: sql`count(*)` }).from(spareParts);
if (pc[0].count == 0) {
  console.log("Seeding parts...");
  const parts = [];
  const names = [
    ["Engine Oil Filter","EOF-001","Filters","High-quality oil filter","15.99","90915-YZZE1"],
    ["Spark Plug Set","SPK-001","Engine","Iridium spark plugs 4pc","45.99","90919-01247"],
    ["Engine Mount","EMF-001","Engine","Hydraulic engine mount","89.99","12361-0H110"],
    ["Timing Chain Kit","TCK-001","Engine","Complete timing chain set","189.99","13506-22030"],
    ["Brake Pad Front","BPF-001","Brakes","Ceramic front brake pads","59.99","04465-02220"],
    ["Brake Pad Rear","BPR-001","Brakes","Ceramic rear brake pads","54.99","04466-02190"],
    ["Brake Disc Front","BDF-001","Brakes","Ventilated brake disc","79.99","43512-02270"],
    ["Alternator","ALT-001","Electrical","Alternator 120A","249.99","27060-0P161"],
    ["Starter Motor","STM-001","Electrical","Starter motor","199.99","28100-0P080"],
    ["Car Battery","BAT-001","Electrical","12V 60Ah battery","149.99","28800-YZZAE"],
    ["Radiator","RAD-001","Cooling System","Aluminum core radiator","229.99","16400-0P170"],
    ["Water Pump","WP-001","Cooling System","Water pump with gasket","119.99","16100-09461"],
    ["Shock Absorber","SAF-001","Suspension","Gas-charged front shock","119.99","48510-09J20"],
    ["Clutch Kit","CK-001","Transmission","Complete clutch kit","349.99","31210-0P050"],
    ["Catalytic Converter","CC-001","Exhaust","Direct-fit cat converter","499.99","17410-0P040"],
    ["Fuel Pump","FPA-001","Fuel System","Electric fuel pump","249.99","77020-0E040"],
    ["AC Compressor","ACC-001","AC & Heating","AC compressor","399.99","88320-0E040"],
    ["Power Steering Pump","PSP-001","Steering","Power steering pump","249.99","44310-0E030"],
    ["Air Filter","AFIL-001","Filters","Engine air filter","24.99","17801-0P070"],
    ["Cabin Air Filter","CAF-001","Filters","Cabin filter","19.99","87139-0P010"],
    ["O2 Sensor","O2-001","Sensors","Oxygen sensor","94.99","89467-0E040"],
    ["Ignition Coil","IC-001","Electrical","Ignition coil","54.99","90919-02258"],
    ["Thermostat","THM-001","Cooling System","88C thermostat","49.99","16031-0P061"],
    ["Control Arm","CAF-001","Suspension","Lower control arm","149.99","48069-0E040"],
    ["Tie Rod End","TRE-001","Steering","Outer tie rod end","34.99","45046-09675"],
    ["Wheel Bearing","WBF-001","Suspension","Front wheel bearing","129.99","43550-0E040"],
    ["Transmission Filter","TFK-001","Transmission","ATF filter kit","49.99","35303-12050"],
    ["Muffler","MUF-001","Exhaust","Rear muffler","249.99","17430-0E200"],
    ["Headlight Left","HL-L-001","Electrical","Halogen headlight","299.99","81150-0E240"],
    ["Bumper Cover Front","FBC-001","Body Parts","Primed front bumper","399.99","52119-0E919"],
  ];
  for (const [name, pn, cat, desc, price, oem] of names) {
    parts.push({ name, partNumber: pn, categoryId: catMap[cat], description: desc, price, oemNumber: oem });
  }
  for (let i = 0; i < parts.length; i += 15) {
    await db.insert(spareParts).values(parts.slice(i, i + 15));
  }
  console.log(`Seeded ${parts.length} parts`);
}

const prc = await db.select({ count: sql`count(*)` }).from(problems);
if (prc[0].count == 0) {
  console.log("Seeding problems...");
  const probs = [
    { name: "Engine Overheating", description: "Engine temperature rises above normal range.", symptoms: '["Temperature gauge red","Steam from hood","Coolant warning light"]', severity: "critical", affectedSystems: '["Engine","Cooling System"]', estimatedCost: "$200 - $1,500" },
    { name: "Brake Failure", description: "Brake pedal feels soft.", symptoms: '["Soft brake pedal","Longer stopping distance","Brake fluid leak"]', severity: "critical", affectedSystems: '["Brakes","Hydraulics"]', estimatedCost: "$150 - $800" },
    { name: "Battery Not Charging", description: "Battery fails to hold charge.", symptoms: '["Battery warning light","Dim headlights","Difficulty starting"]', severity: "high", affectedSystems: '["Electrical","Charging System"]', estimatedCost: "$100 - $400" },
    { name: "Transmission Slipping", description: "Transmission fails to engage.", symptoms: '["Jerky shifts","High RPM no acceleration","Delayed engagement"]', severity: "high", affectedSystems: '["Transmission","Drivetrain"]', estimatedCost: "$300 - $3,000" },
    { name: "AC Not Cooling", description: "AC blows warm air.", symptoms: '["Warm air from vents","AC clutch not engaging","Refrigerant leak"]', severity: "medium", affectedSystems: '["AC & Heating","Electrical"]', estimatedCost: "$100 - $1,200" },
    { name: "Steering Vibration", description: "Vibration in steering wheel.", symptoms: '["Wheel shake","Uneven tire wear","Pulling to side"]', severity: "medium", affectedSystems: '["Steering","Suspension"]', estimatedCost: "$50 - $600" },
    { name: "Oil Leak", description: "Engine oil leaking.", symptoms: '["Oil spots under car","Burning oil smell","Low oil warning"]', severity: "high", affectedSystems: '["Engine","Seals & Gaskets"]', estimatedCost: "$50 - $800" },
    { name: "Engine Misfire", description: "Cylinders fail to fire.", symptoms: '["Rough idle","Flashing check engine light","Loss of power"]', severity: "high", affectedSystems: '["Engine","Ignition"]', estimatedCost: "$100 - $600" },
    { name: "Suspension Noise", description: "Clunking from suspension.", symptoms: '["Clunking over bumps","Squeaking","Vehicle leans in corners"]', severity: "medium", affectedSystems: '["Suspension","Steering"]', estimatedCost: "$100 - $800" },
    { name: "Coolant Leak", description: "Coolant leaking.", symptoms: '["Puddles under car","Sweet smell","Overheating"]', severity: "high", affectedSystems: '["Cooling System","Engine"]', estimatedCost: "$50 - $600" },
    { name: "Worn Clutch", description: "Clutch slipping.", symptoms: '["Clutch slips","High RPM no acceleration","Hard gear changes"]', severity: "medium", affectedSystems: '["Transmission","Clutch"]', estimatedCost: "$300 - $1,500" },
    { name: "Power Steering Failure", description: "Loss of power steering.", symptoms: '["Heavy steering","Whining noise","Fluid leak"]', severity: "high", affectedSystems: '["Steering","Hydraulics"]', estimatedCost: "$100 - $800" },
    { name: "Electrical Short", description: "Electrical shorts.", symptoms: '["Blown fuses","Intermittent lights","Battery drain"]', severity: "high", affectedSystems: '["Electrical","Wiring"]', estimatedCost: "$100 - $1,000" },
    { name: "Fuel System Problem", description: "Fuel delivery issues.", symptoms: '["Engine stalling","Poor acceleration","Hard starting"]', severity: "high", affectedSystems: '["Fuel System","Engine"]', estimatedCost: "$100 - $800" },
    { name: "Exhaust Smoke", description: "Unusual smoke from exhaust.", symptoms: '["Black smoke","Blue smoke","White smoke"]', severity: "high", affectedSystems: '["Engine","Exhaust"]', estimatedCost: "$100 - $2,000" },
  ];
  await db.insert(problems).values(probs);
  console.log(`Seeded ${probs.length} problems`);
}

const sc = await db.select({ count: sql`count(*)` }).from(suppliers);
if (sc[0].count == 0) {
  console.log("Seeding suppliers...");
  const supps = [
    { name: "AutoZone Nasr City", address: "14 Abbas El Akkad St", city: "Cairo", phone: "+20 2 2401 2345", email: "nasrcity@autozone.eg", latitude: "30.0626", longitude: "31.3362", rating: "4.5", reviewCount: 128, openingHours: '{"mon":"9AM-10PM","tue":"9AM-10PM","wed":"9AM-10PM","thu":"9AM-10PM","fri":"2PM-10PM","sat":"9AM-10PM","sun":"10AM-9PM"}' },
    { name: "El Sabaa Auto Parts", address: "45 Talaat Harb St", city: "Cairo", phone: "+20 2 2392 8765", email: "info@elsabaa.com", latitude: "30.0451", longitude: "31.2382", rating: "4.3", reviewCount: 89, openingHours: '{"mon":"8AM-9PM","tue":"8AM-9PM","wed":"8AM-9PM","thu":"8AM-9PM","fri":"Closed","sat":"8AM-9PM","sun":"9AM-8PM"}' },
    { name: "Bosch Car Service Maadi", address: "78 Road 9 Maadi", city: "Cairo", phone: "+20 2 2519 3456", email: "maadi@boschcarservice.eg", latitude: "29.9602", longitude: "31.2589", rating: "4.7", reviewCount: 203, openingHours: '{"mon":"8AM-7PM","tue":"8AM-7PM","wed":"8AM-7PM","thu":"8AM-7PM","fri":"Closed","sat":"8AM-7PM","sun":"Closed"}' },
    { name: "Speedy Auto Parts", address: "120 El Haram St", city: "Giza", phone: "+20 2 3385 6789", email: "haram@speedyparts.eg", latitude: "29.9765", longitude: "31.1313", rating: "4.1", reviewCount: 67, openingHours: '{"mon":"9AM-11PM","tue":"9AM-11PM","wed":"9AM-11PM","thu":"9AM-11PM","fri":"2PM-11PM","sat":"9AM-11PM","sun":"10AM-10PM"}' },
    { name: "Parts Master Alexandria", address: "56 El Horreya Rd", city: "Alexandria", phone: "+20 3 4867 234", email: "raml@partsmaster.eg", latitude: "31.2001", longitude: "29.9187", rating: "4.4", reviewCount: 156, openingHours: '{"mon":"9AM-10PM","tue":"9AM-10PM","wed":"9AM-10PM","thu":"9AM-10PM","fri":"2PM-10PM","sat":"9AM-10PM","sun":"10AM-9PM"}' },
    { name: "Toyota Genuine Parts", address: "12 Industrial Zone", city: "6th of October", phone: "+20 2 3838 9012", email: "parts@toyotaegypt.com", latitude: "29.9760", longitude: "30.9768", rating: "4.8", reviewCount: 310, openingHours: '{"mon":"8AM-6PM","tue":"8AM-6PM","wed":"8AM-6PM","thu":"8AM-6PM","fri":"Closed","sat":"8AM-6PM","sun":"Closed"}' },
    { name: "Nissan Parts Center", address: "45 El Sheikh Zayed St", city: "6th of October", phone: "+20 2 3837 4567", email: "parts@nissanegypt.com", latitude: "29.9700", longitude: "30.9500", rating: "4.6", reviewCount: 178, openingHours: '{"mon":"8AM-6PM","tue":"8AM-6PM","wed":"8AM-6PM","thu":"8AM-6PM","fri":"Closed","sat":"8AM-6PM","sun":"Closed"}' },
    { name: "European Auto Parts", address: "67 Ahmed Orabi St", city: "Giza", phone: "+20 2 3345 7890", email: "info@europeanauto.eg", latitude: "30.0550", longitude: "31.2050", rating: "4.3", reviewCount: 134, openingHours: '{"mon":"9AM-9PM","tue":"9AM-9PM","wed":"9AM-9PM","thu":"9AM-9PM","fri":"2PM-9PM","sat":"9AM-9PM","sun":"10AM-8PM"}' },
    { name: "Heliopolis Auto Mall", address: "100 El Marghany St", city: "Cairo", phone: "+20 2 2418 7654", email: "info@heliopolisauto.eg", latitude: "30.0910", longitude: "31.3230", rating: "4.5", reviewCount: 167, openingHours: '{"mon":"10AM-11PM","tue":"10AM-11PM","wed":"10AM-11PM","thu":"10AM-11PM","fri":"2PM-11PM","sat":"10AM-11PM","sun":"11AM-10PM"}' },
    { name: "Shobra Parts Market", address: "55 Shobra St", city: "Cairo", phone: "+20 2 2589 1234", email: "shobra@spareparts.eg", latitude: "30.0710", longitude: "31.2450", rating: "3.9", reviewCount: 234, openingHours: '{"mon":"7AM-11PM","tue":"7AM-11PM","wed":"7AM-11PM","thu":"7AM-11PM","fri":"7AM-11PM","sat":"7AM-11PM","sun":"8AM-10PM"}' },
    { name: "Zamalek Car Care", address: "12 Brazil St", city: "Cairo", phone: "+20 2 2737 6543", email: "zamalek@carcare.eg", latitude: "30.0580", longitude: "31.2180", rating: "4.7", reviewCount: 92, openingHours: '{"mon":"8AM-7PM","tue":"8AM-7PM","wed":"8AM-7PM","thu":"8AM-7PM","fri":"Closed","sat":"8AM-7PM","sun":"Closed"}' },
    { name: "Fifth Settlement Auto", address: "100 North Teseen St", city: "New Cairo", phone: "+20 2 2618 7654", email: "fifth@settlementauto.eg", latitude: "30.0120", longitude: "31.4350", rating: "4.6", reviewCount: 189, openingHours: '{"mon":"8AM-10PM","tue":"8AM-10PM","wed":"8AM-10PM","thu":"8AM-10PM","fri":"2PM-10PM","sat":"8AM-10PM","sun":"9AM-9PM"}' },
    { name: "Tanta Auto Zone", address: "45 El Gomhoreya St", city: "Tanta", phone: "+20 40 3456 789", email: "tanta@autozone.eg", latitude: "30.7865", longitude: "31.0004", rating: "4.1", reviewCount: 38, openingHours: '{"mon":"9AM-9PM","tue":"9AM-9PM","wed":"9AM-9PM","thu":"9AM-9PM","fri":"2PM-9PM","sat":"9AM-9PM","sun":"10AM-8PM"}' },
    { name: "Port Said Marine Parts", address: "12 El Gomhoreya St", city: "Port Said", phone: "+20 66 2345 678", email: "portsaid@marineparts.eg", latitude: "31.2565", longitude: "32.2841", rating: "4.0", reviewCount: 29, openingHours: '{"mon":"8AM-8PM","tue":"8AM-8PM","wed":"8AM-8PM","thu":"8AM-8PM","fri":"Closed","sat":"8AM-8PM","sun":"9AM-7PM"}' },
    { name: "Aswan Auto Center", address: "78 Abtal El Tahrir St", city: "Aswan", phone: "+20 97 2345 678", email: "aswan@autocenter.eg", latitude: "24.0889", longitude: "32.8998", rating: "3.8", reviewCount: 22, openingHours: '{"mon":"9AM-8PM","tue":"9AM-8PM","wed":"9AM-8PM","thu":"9AM-8PM","fri":"Closed","sat":"9AM-8PM","sun":"9AM-7PM"}' },
    { name: "Luxor Car Parts", address: "23 Karnak St", city: "Luxor", phone: "+20 95 2378 901", email: "luxor@carparts.eg", latitude: "25.6872", longitude: "32.6396", rating: "3.9", reviewCount: 18, openingHours: '{"mon":"9AM-8PM","tue":"9AM-8PM","wed":"9AM-8PM","thu":"9AM-8PM","fri":"Closed","sat":"9AM-8PM","sun":"9AM-7PM"}' },
    { name: "Ismailia Speed Parts", address: "55 El Gomhoreya St", city: "Ismailia", phone: "+20 64 2345 678", email: "ismailia@speedparts.eg", latitude: "30.6048", longitude: "32.2723", rating: "4.0", reviewCount: 31, openingHours: '{"mon":"9AM-9PM","tue":"9AM-9PM","wed":"9AM-9PM","thu":"9AM-9PM","fri":"2PM-9PM","sat":"9AM-9PM","sun":"10AM-8PM"}' },
    { name: "Mansoura Auto Mall", address: "100 Gehan St", city: "Mansoura", phone: "+20 50 2341 567", email: "mansoura@automall.eg", latitude: "31.0361", longitude: "31.3615", rating: "4.2", reviewCount: 52, openingHours: '{"mon":"9AM-10PM","tue":"9AM-10PM","wed":"9AM-10PM","thu":"9AM-10PM","fri":"2PM-10PM","sat":"9AM-10PM","sun":"10AM-9PM"}' },
    { name: "Dokki German Auto", address: "16 El Mesaha St", city: "Giza", phone: "+20 2 3335 6789", email: "dokki@germanauto.eg", latitude: "30.0395", longitude: "31.2110", rating: "4.5", reviewCount: 87, openingHours: '{"mon":"9AM-8PM","tue":"9AM-8PM","wed":"9AM-8PM","thu":"9AM-8PM","fri":"Closed","sat":"9AM-8PM","sun":"Closed"}' },
    { name: "Hurghada Auto Zone", address: "34 El Nasr Rd", city: "Hurghada", phone: "+20 65 3445 678", email: "hurghada@autozone.eg", latitude: "27.2579", longitude: "33.8116", rating: "4.1", reviewCount: 25, openingHours: '{"mon":"9AM-9PM","tue":"9AM-9PM","wed":"9AM-9PM","thu":"9AM-9PM","fri":"2PM-9PM","sat":"9AM-9PM","sun":"10AM-8PM"}' },
    { name: "Sharm Car Care", address: "12 Peace Rd", city: "Sharm El-Sheikh", phone: "+20 69 3660 123", email: "sharm@carcare.eg", latitude: "27.9158", longitude: "34.3300", rating: "4.3", reviewCount: 19, openingHours: '{"mon":"9AM-9PM","tue":"9AM-9PM","wed":"9AM-9PM","thu":"9AM-9PM","fri":"2PM-9PM","sat":"9AM-9PM","sun":"9AM-9PM"}' },
    { name: "Faisal Auto Market", address: "200 Faisal St", city: "Giza", phone: "+20 2 3384 5678", email: "faisal@automarket.eg", latitude: "30.0090", longitude: "31.1900", rating: "4.0", reviewCount: 198, openingHours: '{"mon":"7AM-12AM","tue":"7AM-12AM","wed":"7AM-12AM","thu":"7AM-12AM","fri":"7AM-12AM","sat":"7AM-12AM","sun":"8AM-11PM"}' },
    { name: "Obour City Parts", address: "77 Industrial Zone", city: "Qalyubia", phone: "+20 2 4487 6543", email: "obour@cityparts.eg", latitude: "30.2120", longitude: "31.4550", rating: "4.2", reviewCount: 63, openingHours: '{"mon":"9AM-9PM","tue":"9AM-9PM","wed":"9AM-9PM","thu":"9AM-9PM","fri":"2PM-9PM","sat":"9AM-9PM","sun":"10AM-8PM"}' },
    { name: "Gleem Auto Center", address: "23 Victor Emmanuel St", city: "Alexandria", phone: "+20 3 5421 876", email: "gleem@autocenter.eg", latitude: "31.2276", longitude: "29.9612", rating: "4.6", reviewCount: 112, openingHours: '{"mon":"8AM-8PM","tue":"8AM-8PM","wed":"8AM-8PM","thu":"8AM-8PM","fri":"Closed","sat":"8AM-8PM","sun":"9AM-6PM"}' },
    { name: "Mohandessin Parts", address: "34 Sudan St", city: "Giza", phone: "+20 2 3304 567", email: "moh@spareparts.eg", latitude: "30.0511", longitude: "31.1966", rating: "4.2", reviewCount: 94, openingHours: '{"mon":"9AM-10PM","tue":"9AM-10PM","wed":"9AM-10PM","thu":"9AM-10PM","fri":"2PM-10PM","sat":"9AM-10PM","sun":"10AM-9PM"}' },
    { name: "Delta Auto Supplies", address: "88 El Gomhoreya St", city: "Mansoura", phone: "+20 50 2345 678", email: "info@deltaauto.eg", latitude: "31.0409", longitude: "31.3785", rating: "4.0", reviewCount: 45, openingHours: '{"mon":"8AM-9PM","tue":"8AM-9PM","wed":"8AM-9PM","thu":"8AM-9PM","fri":"Closed","sat":"8AM-9PM","sun":"9AM-8PM"}' },
    { name: "Smouha Auto Parts", address: "34 Ahmed Zewail St", city: "Alexandria", phone: "+20 3 4278 901", email: "smouha@autoparts.eg", latitude: "31.2150", longitude: "29.9420", rating: "4.3", reviewCount: 78, openingHours: '{"mon":"9AM-9PM","tue":"9AM-9PM","wed":"9AM-9PM","thu":"9AM-9PM","fri":"2PM-9PM","sat":"9AM-9PM","sun":"10AM-8PM"}' },
    { name: "Madinaty Auto Center", address: "77 Compounds District", city: "Cairo", phone: "+20 2 2567 8901", email: "madinaty@autocenter.eg", latitude: "30.1070", longitude: "31.3700", rating: "4.5", reviewCount: 56, openingHours: '{"mon":"9AM-9PM","tue":"9AM-9PM","wed":"9AM-9PM","thu":"9AM-9PM","fri":"2PM-9PM","sat":"9AM-9PM","sun":"10AM-8PM"}' },
    { name: "Rehab City Parts", address: "33 Gate 7 Rehab City", city: "Cairo", phone: "+20 2 2601 2345", email: "rehab@cityparts.eg", latitude: "30.0630", longitude: "31.4900", rating: "4.4", reviewCount: 71, openingHours: '{"mon":"9AM-10PM","tue":"9AM-10PM","wed":"9AM-10PM","thu":"9AM-10PM","fri":"2PM-10PM","sat":"9AM-10PM","sun":"10AM-9PM"}' },
    { name: "Korean Motors Parts", address: "89 El Nasr Rd", city: "Cairo", phone: "+20 2 2701 3456", email: "parts@koreanmotors.eg", latitude: "30.0580", longitude: "31.3400", rating: "4.4", reviewCount: 98, openingHours: '{"mon":"9AM-9PM","tue":"9AM-9PM","wed":"9AM-9PM","thu":"9AM-9PM","fri":"2PM-9PM","sat":"9AM-9PM","sun":"10AM-8PM"}' },
    { name: "Suez Road Auto Zone", address: "200 Suez Road", city: "Cairo", phone: "+20 2 2678 9012", email: "suezroad@autozone.eg", latitude: "30.0680", longitude: "31.3500", rating: "4.2", reviewCount: 145, openingHours: '{"mon":"9AM-10PM","tue":"9AM-10PM","wed":"9AM-10PM","thu":"9AM-10PM","fri":"2PM-10PM","sat":"9AM-10PM","sun":"10AM-9PM"}' },
  ];
  await db.insert(suppliers).values(supps);
  console.log(`Seeded ${supps.length} suppliers`);
}

const ic = await db.select({ count: sql`count(*)` }).from(inventory);
if (ic[0].count == 0) {
  console.log("Seeding inventory...");
  const allParts = await db.select({ id: spareParts.id, price: spareParts.price }).from(spareParts);
  const allSupps = await db.select({ id: suppliers.id }).from(suppliers);
  const items = [];
  for (const sup of allSupps) {
    const shuffled = [...allParts].sort(() => Math.random() - 0.5).slice(0, 12);
    for (const part of shuffled) {
      const basePrice = parseFloat(part.price.toString());
      const price = (basePrice * (0.85 + Math.random() * 0.3)).toFixed(2);
      items.push({ partId: part.id, supplierId: sup.id, quantity: Math.floor(Math.random() * 50) + 1, price });
    }
  }
  for (let i = 0; i < items.length; i += 100) {
    await db.insert(inventory).values(items.slice(i, i + 100));
  }
  console.log(`Seeded ${items.length} inventory items`);
}

const mc = await db.select({ count: sql`count(*)` }).from(problemPartMapping);
if (mc[0].count == 0) {
  console.log("Seeding mappings...");
  const allProblems = await db.select({ id: problems.id }).from(problems);
  const allParts = await db.select({ id: spareParts.id }).from(spareParts);
  const mappings = [];
  for (const prob of allProblems) {
    const shuffled = [...allParts].sort(() => Math.random() - 0.5).slice(0, 4);
    for (const part of shuffled) {
      mappings.push({ problemId: prob.id, partId: part.id, notes: `Related to problem ${prob.id}` });
    }
  }
  await db.insert(problemPartMapping).values(mappings);
  console.log(`Seeded ${mappings.length} mappings`);
}

console.log("Seed complete!");
