// @ts-nocheck
import { getDb } from '../api/queries/connection.ts';
import { spareParts, problems, suppliers, inventory, problemPartMapping, categories } from './schema.ts';
import { sql } from 'drizzle-orm';

const db = getDb();

// Get category IDs
const cats = await db.select({ id: categories.id, name: categories.name }).from(categories);
const catMap = {};
for (const c of cats) catMap[c.name] = c.id;

// Check current counts
const [pc, prc, sc, ic] = await Promise.all([
  db.select({ count: sql`count(*)` }).from(spareParts),
  db.select({ count: sql`count(*)` }).from(problems),
  db.select({ count: sql`count(*)` }).from(suppliers),
  db.select({ count: sql`count(*)` }).from(inventory),
]);

console.log(`Current: parts=${pc[0].count}, problems=${prc[0].count}, stores=${sc[0].count}, inventory=${ic[0].count}`);

// Seed parts if empty
if (pc[0].count == 0) {
  console.log("Seeding parts...");
  const parts = [
    { name: "Engine Oil Filter", partNumber: "EOF-001", categoryId: catMap["Filters"], description: "High-quality oil filter", price: "15.99", oemNumber: "90915-YZZE1" },
    { name: "Spark Plug Set", partNumber: "SPK-001", categoryId: catMap["Engine"], description: "Iridium spark plugs 4pc", price: "45.99", oemNumber: "90919-01247" },
    { name: "Engine Mount Front", partNumber: "EMF-001", categoryId: catMap["Engine"], description: "Hydraulic engine mount", price: "89.99", oemNumber: "12361-0H110" },
    { name: "Timing Chain Kit", partNumber: "TCK-001", categoryId: catMap["Engine"], description: "Complete timing chain set", price: "189.99", oemNumber: "13506-22030" },
    { name: "Cylinder Head Gasket", partNumber: "CHG-001", categoryId: catMap["Engine"], description: "MLS head gasket", price: "129.99", oemNumber: "11115-28012" },
    { name: "Piston Ring Set", partNumber: "PRS-001", categoryId: catMap["Engine"], description: "Standard piston rings", price: "79.99", oemNumber: "13011-0P011" },
    { name: "Camshaft Position Sensor", partNumber: "CPS-001", categoryId: catMap["Sensors"], description: "Camshaft position sensor", price: "54.99", oemNumber: "90919-05060" },
    { name: "Crankshaft Position Sensor", partNumber: "CRS-001", categoryId: catMap["Sensors"], description: "Crankshaft position sensor", price: "59.99", oemNumber: "90919-05070" },
    { name: "Valve Cover Gasket", partNumber: "VCG-001", categoryId: catMap["Engine"], description: "Rubber valve cover gasket", price: "34.99", oemNumber: "11213-0P010" },
    { name: "Intake Manifold Gasket", partNumber: "IMG-001", categoryId: catMap["Engine"], description: "Intake manifold gasket set", price: "42.99", oemNumber: "17176-31040" },
    { name: "Oil Pan Gasket", partNumber: "OPG-001", categoryId: catMap["Engine"], description: "Oil pan gasket with sealant", price: "28.99", oemNumber: "12151-0P012" },
    { name: "Engine Oil Pump", partNumber: "EOP-001", categoryId: catMap["Engine"], description: "High-pressure oil pump", price: "149.99", oemNumber: "15100-0P010" },
    { name: "Connecting Rod Bearings", partNumber: "CRB-001", categoryId: catMap["Engine"], description: "Rod bearing set", price: "69.99", oemNumber: "13041-0P011" },
    { name: "Main Bearing Set", partNumber: "MBS-001", categoryId: catMap["Engine"], description: "Main crankshaft bearings", price: "89.99", oemNumber: "11071-0P011" },
    { name: "Throttle Body", partNumber: "TB-001", categoryId: catMap["Engine"], description: "Electronic throttle body", price: "299.99", oemNumber: "22030-0P010" },
    { name: "Mass Air Flow Sensor", partNumber: "MAF-001", categoryId: catMap["Sensors"], description: "MAF sensor", price: "124.99", oemNumber: "22204-0P010" },
    { name: "O2 Sensor Upstream", partNumber: "O2U-001", categoryId: catMap["Sensors"], description: "Pre-cat oxygen sensor", price: "94.99", oemNumber: "89467-0E040" },
    { name: "O2 Sensor Downstream", partNumber: "O2D-001", categoryId: catMap["Sensors"], description: "Post-cat oxygen sensor", price: "89.99", oemNumber: "89465-0E040" },
    { name: "Engine Control Module", partNumber: "ECM-001", categoryId: catMap["Electrical"], description: "Engine control unit", price: "599.99", oemNumber: "89661-0E240" },
    { name: "Knock Sensor", partNumber: "KS-001", categoryId: catMap["Sensors"], description: "Engine knock sensor", price: "64.99", oemNumber: "89615-20090" },
    { name: "Brake Pad Set Front", partNumber: "BPF-001", categoryId: catMap["Brakes"], description: "Ceramic front brake pads", price: "59.99", oemNumber: "04465-02220" },
    { name: "Brake Pad Set Rear", partNumber: "BPR-001", categoryId: catMap["Brakes"], description: "Ceramic rear brake pads", price: "54.99", oemNumber: "04466-02190" },
    { name: "Brake Disc Front", partNumber: "BDF-001", categoryId: catMap["Brakes"], description: "Ventilated brake disc", price: "79.99", oemNumber: "43512-02270" },
    { name: "Brake Disc Rear", partNumber: "BDR-001", categoryId: catMap["Brakes"], description: "Solid brake disc", price: "69.99", oemNumber: "42431-02190" },
    { name: "Brake Caliper FL", partNumber: "BCFL-001", categoryId: catMap["Brakes"], description: "Front left brake caliper", price: "149.99", oemNumber: "47750-02240" },
    { name: "Brake Master Cylinder", partNumber: "BMC-001", categoryId: catMap["Brakes"], description: "Brake master cylinder", price: "199.99", oemNumber: "47201-0E050" },
    { name: "Brake Booster", partNumber: "BB-001", categoryId: catMap["Brakes"], description: "Vacuum brake booster", price: "299.99", oemNumber: "44610-0E040" },
    { name: "Alternator", partNumber: "ALT-001", categoryId: catMap["Electrical"], description: "Alternator 120A", price: "249.99", oemNumber: "27060-0P161" },
    { name: "Starter Motor", partNumber: "STM-001", categoryId: catMap["Electrical"], description: "Starter motor", price: "199.99", oemNumber: "28100-0P080" },
    { name: "Car Battery", partNumber: "BAT-001", categoryId: catMap["Electrical"], description: "12V 60Ah battery", price: "149.99", oemNumber: "28800-YZZAE" },
    { name: "Headlight Assembly L", partNumber: "HL-L-001", categoryId: catMap["Electrical"], description: "Halogen headlight left", price: "299.99", oemNumber: "81150-0E240" },
    { name: "Headlight Assembly R", partNumber: "HL-R-001", categoryId: catMap["Electrical"], description: "Halogen headlight right", price: "299.99", oemNumber: "81110-0E240" },
    { name: "Radiator", partNumber: "RAD-001", categoryId: catMap["Cooling System"], description: "Aluminum core radiator", price: "229.99", oemNumber: "16400-0P170" },
    { name: "Water Pump", partNumber: "WP-001", categoryId: catMap["Cooling System"], description: "Water pump with gasket", price: "119.99", oemNumber: "16100-09461" },
    { name: "Thermostat", partNumber: "THM-001", categoryId: catMap["Cooling System"], description: "88C thermostat housing", price: "49.99", oemNumber: "16031-0P061" },
    { name: "Shock Absorber Front", partNumber: "SAF-001", categoryId: catMap["Suspension"], description: "Gas-charged front shock", price: "119.99", oemNumber: "48510-09J20" },
    { name: "Shock Absorber Rear", partNumber: "SAR-001", categoryId: catMap["Suspension"], description: "Gas-charged rear shock", price: "109.99", oemNumber: "48530-09J20" },
    { name: "Clutch Kit", partNumber: "CK-001", categoryId: catMap["Transmission"], description: "Complete clutch kit", price: "349.99", oemNumber: "31210-0P050" },
    { name: "Catalytic Converter", partNumber: "CC-001", categoryId: catMap["Exhaust"], description: "Direct-fit cat converter", price: "499.99", oemNumber: "17410-0P040" },
    { name: "Fuel Pump Assembly", partNumber: "FPA-001", categoryId: catMap["Fuel System"], description: "Electric fuel pump", price: "249.99", oemNumber: "77020-0E040" },
    { name: "AC Compressor", partNumber: "ACC-001", categoryId: catMap["AC & Heating"], description: "AC compressor", price: "399.99", oemNumber: "88320-0E040" },
    { name: "Power Steering Pump", partNumber: "PSP-001", categoryId: catMap["Steering"], description: "Power steering pump", price: "249.99", oemNumber: "44310-0E030" },
    { name: "Air Filter", partNumber: "AFIL-001", categoryId: catMap["Filters"], description: "Engine air filter", price: "24.99", oemNumber: "17801-0P070" },
    { name: "Cabin Air Filter", partNumber: "CAF-001", categoryId: catMap["Filters"], description: "Cabin filter", price: "19.99", oemNumber: "87139-0P010" },
    { name: "Serpentine Belt", partNumber: "SB-001", categoryId: catMap["Belts & Hoses"], description: "Multi-rib drive belt", price: "34.99", oemNumber: "90916-02565" },
    { name: "Control Arm Front", partNumber: "CAF-001", categoryId: catMap["Suspension"], description: "Lower control arm", price: "149.99", oemNumber: "48069-0E040" },
    { name: "Tie Rod End", partNumber: "TRE-001", categoryId: catMap["Steering"], description: "Outer tie rod end", price: "34.99", oemNumber: "45046-09675" },
    { name: "Wheel Bearing Front", partNumber: "WBF-001", categoryId: catMap["Suspension"], description: "Front wheel bearing", price: "129.99", oemNumber: "43550-0E040" },
    { name: "Transmission Filter", partNumber: "TFK-001", categoryId: catMap["Transmission"], description: "ATF filter kit", price: "49.99", oemNumber: "35303-12050" },
    { name: "Muffler Assembly", partNumber: "MUF-001", categoryId: catMap["Exhaust"], description: "Rear muffler", price: "249.99", oemNumber: "17430-0E200" },
    { name: "Ignition Coil Set", partNumber: "IC-004", categoryId: catMap["Electrical"], description: "Ignition coils 4pc", price: "199.99", oemNumber: "90919-02258-4" },
    { name: "Front Bumper Cover", partNumber: "FBC-001", categoryId: catMap["Body Parts"], description: "Primed front bumper", price: "399.99", oemNumber: "52119-0E919" },
    { name: "Rear Bumper Cover", partNumber: "RBC-001", categoryId: catMap["Body Parts"], description: "Primed rear bumper", price: "349.99", oemNumber: "52159-0E919" },
    { name: "Heater Core", partNumber: "HC-001", categoryId: catMap["Cooling System"], description: "Heater core matrix", price: "179.99", oemNumber: "87107-0E040" },
    { name: "CV Axle Shaft", partNumber: "CV-F-001", categoryId: catMap["Transmission"], description: "CV axle assembly", price: "149.99", oemNumber: "43420-06700" },
    { name: "Steering Rack", partNumber: "SRA-001", categoryId: catMap["Steering"], description: "Power steering rack", price: "599.99", oemNumber: "44250-0E020" },
    { name: "EGR Valve", partNumber: "EGR-001", categoryId: catMap["Exhaust"], description: "EGR valve", price: "199.99", oemNumber: "25620-0P080" },
    { name: "Fuel Injector Set", partNumber: "FI-004", categoryId: catMap["Fuel System"], description: "Fuel injectors 4pc", price: "349.99", oemNumber: "23250-0P090-4" },
    { name: "Exhaust Manifold", partNumber: "EM-001", categoryId: catMap["Exhaust"], description: "Exhaust manifold", price: "299.99", oemNumber: "17140-0P020" },
    { name: "Blower Motor", partNumber: "BM-001", categoryId: catMap["AC & Heating"], description: "HVAC blower motor", price: "149.99", oemNumber: "87103-0E040" },
    { name: "Timing Belt", partNumber: "TBL-001", categoryId: catMap["Belts & Hoses"], description: "Timing belt", price: "89.99", oemNumber: "13568-19066" },
    { name: "Strut Assembly", partNumber: "STR-F-001", categoryId: catMap["Suspension"], description: "Front strut assembly", price: "249.99", oemNumber: "48520-09J20" },
    { name: "Tail Light Left", partNumber: "TL-L-001", categoryId: catMap["Electrical"], description: "LED tail light left", price: "249.99", oemNumber: "81560-0E150" },
    { name: "Tail Light Right", partNumber: "TL-R-001", categoryId: catMap["Electrical"], description: "LED tail light right", price: "249.99", oemNumber: "81550-0E150" },
    { name: "Floor Mat Set", partNumber: "FMS-001", categoryId: catMap["Interior"], description: "Rubber floor mats 4pc", price: "89.99", oemNumber: "PT908-02170" },
    { name: "Coil Spring Front", partNumber: "CSF-001", categoryId: catMap["Suspension"], description: "Front coil spring", price: "89.99", oemNumber: "48131-0E340" },
    { name: "Sway Bar Link", partNumber: "SBLF-001", categoryId: catMap["Suspension"], description: "Stabilizer bar link", price: "24.99", oemNumber: "48820-0E010" },
    { name: "Brake Fluid 1L", partNumber: "BF-001", categoryId: catMap["Brakes"], description: "DOT 4 brake fluid", price: "12.99", oemNumber: "08869-0E011" },
    { name: "Coolant Tank", partNumber: "CET-001", categoryId: catMap["Cooling System"], description: "Coolant reservoir", price: "69.99", oemNumber: "16470-0P060" },
    { name: "Hood Panel", partNumber: "HP-001", categoryId: catMap["Body Parts"], description: "Primed hood panel", price: "499.99", oemNumber: "53301-0E090" },
    { name: "Side Mirror Left", partNumber: "SM-L-001", categoryId: catMap["Body Parts"], description: "Power folding mirror", price: "249.99", oemNumber: "87940-0E200" },
    { name: "AC Condenser", partNumber: "ACD-001", categoryId: catMap["AC & Heating"], description: "AC condenser", price: "249.99", oemNumber: "88460-0E030" },
    { name: "ABS Sensor", partNumber: "ABS-001", categoryId: catMap["Sensors"], description: "Wheel speed sensor", price: "49.99", oemNumber: "89543-0E020" },
    { name: "Coolant Temp Sensor", partNumber: "CTS-001", categoryId: catMap["Sensors"], description: "Temperature sender", price: "29.99", oemNumber: "89422-20010" },
    { name: "Throttle Position Sensor", partNumber: "TPS-001", categoryId: catMap["Sensors"], description: "Throttle sensor", price: "64.99", oemNumber: "89452-0E010" },
    { name: "Parking Brake Cable", partNumber: "PBC-001", categoryId: catMap["Brakes"], description: "Parking brake cable", price: "39.99", oemNumber: "46420-0E030" },
    { name: "Radiator Fan", partNumber: "RFA-001", categoryId: catMap["Cooling System"], description: "Electric cooling fan", price: "199.99", oemNumber: "16363-0P220" },
    { name: "Window Switch", partNumber: "WS-001", categoryId: catMap["Electrical"], description: "Window control switch", price: "89.99", oemNumber: "84820-0E080" },
    { name: "Fuel Pressure Regulator", partNumber: "FPR-001", categoryId: catMap["Fuel System"], description: "Fuel regulator", price: "89.99", oemNumber: "23280-22010" },
    { name: "Seat Cover Set", partNumber: "SCS-001", categoryId: catMap["Interior"], description: "Seat covers", price: "199.99", oemNumber: "PT748-02140" },
    { name: "Door Sill Protector", partNumber: "DSP-001", categoryId: catMap["Interior"], description: "Door sill guards", price: "59.99", oemNumber: "PT922-02140" },
    { name: "Fuse Box", partNumber: "FB-001", categoryId: catMap["Electrical"], description: "Fuse and relay box", price: "179.99", oemNumber: "82620-0E160" },
    { name: "Shift Cable", partNumber: "SC-001", categoryId: catMap["Transmission"], description: "AT shift cable", price: "89.99", oemNumber: "33820-0E080" },
    { name: "Brake Shoe Set Rear", partNumber: "BSR-001", categoryId: catMap["Brakes"], description: "Drum brake shoes", price: "44.99", oemNumber: "04495-0E010" },
    { name: "PS Hose", partNumber: "PSH-001", categoryId: catMap["Belts & Hoses"], description: "Power steering hose", price: "89.99", oemNumber: "44410-0E070" },
    { name: "Trans Mount", partNumber: "TM-001", categoryId: catMap["Transmission"], description: "Transmission mount", price: "69.99", oemNumber: "12371-0P080" },
    { name: "Fuel Filter", partNumber: "FF-001", categoryId: catMap["Fuel System"], description: "Fuel filter housing", price: "129.99", oemNumber: "77024-0E040" },
    { name: "Exhaust Pipe", partNumber: "EP-001", categoryId: catMap["Exhaust"], description: "Resonator pipe", price: "129.99", oemNumber: "17420-0E120" },
    { name: "Brake Drum Rear", partNumber: "BD-001", categoryId: catMap["Brakes"], description: "Rear brake drum", price: "64.99", oemNumber: "42431-0E010" },
    { name: "Radiator Cap", partNumber: "RC-001", categoryId: catMap["Cooling System"], description: "16 PSI radiator cap", price: "14.99", oemNumber: "16401-20353" },
    { name: "ATF Fluid 4L", partNumber: "ATF-001", categoryId: catMap["Transmission"], description: "Synthetic ATF WS", price: "59.99", oemNumber: "00289-ATFWS" },
    { name: "CV Boot Kit", partNumber: "CVB-001", categoryId: catMap["Transmission"], description: "CV boot with clamps", price: "24.99", oemNumber: "04438-0E010" },
    { name: "Seat Belt FL", partNumber: "SBL-001", categoryId: catMap["Interior"], description: "Front seat belt", price: "199.99", oemNumber: "73210-0E010" },
    { name: "Door Handle", partNumber: "DH-001", categoryId: catMap["Body Parts"], description: "Exterior door handle", price: "89.99", oemNumber: "69220-0E010" },
    { name: "O2 Sensor Bank1", partNumber: "O2B1-001", categoryId: catMap["Sensors"], description: "O2 sensor bank 1", price: "94.99", oemNumber: "89467-0E050" },
    { name: "Horn Assembly", partNumber: "HA-001", categoryId: catMap["Electrical"], description: "Dual tone horn", price: "49.99", oemNumber: "86520-0E010" },
    { name: "Wiper Blade Set", partNumber: "WB-001", categoryId: catMap["Body Parts"], description: "Wiper blades pair", price: "34.99", oemNumber: "85222-0E040" },
    { name: "Hood Strut", partNumber: "HS-001", categoryId: catMap["Body Parts"], description: "Hood support strut", price: "29.99", oemNumber: "68950-0E010" },
    { name: "Fuel Tank Cap", partNumber: "FTC-001", categoryId: catMap["Fuel System"], description: "Locking fuel cap", price: "19.99", oemNumber: "77300-0E010" },
    { name: "Speed Sensor", partNumber: "SS-001", categoryId: catMap["Sensors"], description: "Vehicle speed sensor", price: "54.99", oemNumber: "89413-0E010" },
    { name: "AC Evaporator", partNumber: "ACE-001", categoryId: catMap["AC & Heating"], description: "AC evaporator core", price: "299.99", oemNumber: "88501-0E080" },
    { name: "Radiator Hose Upper", partNumber: "RHU-001", categoryId: catMap["Cooling System"], description: "Upper radiator hose", price: "34.99", oemNumber: "16571-0P110" },
    { name: "Radiator Hose Lower", partNumber: "RHL-001", categoryId: catMap["Cooling System"], description: "Lower radiator hose", price: "29.99", oemNumber: "16572-0P110" },
    { name: "Ball Joint Front", partNumber: "BJF-001", categoryId: catMap["Suspension"], description: "Front ball joint", price: "44.99", oemNumber: "43330-0E010" },
    { name: "Trailing Arm", partNumber: "TA-001", categoryId: catMap["Suspension"], description: "Rear trailing arm", price: "119.99", oemNumber: "48710-0E010" },
  ];

  for (let i = 0; i < parts.length; i += 20) {
    const batch = parts.slice(i, i + 20);
    await db.insert(spareParts).values(batch);
    console.log(`  Parts batch ${Math.floor(i / 20) + 1}/${Math.ceil(parts.length / 20)} done`);
  }
  console.log(`Seeded ${parts.length} parts`);
}

// Seed problems if empty
if (prc[0].count == 0) {
  console.log("Seeding problems...");
  const probs = [
    { name: "Engine Overheating", description: "Engine temperature rises above normal range causing warning lights.", symptoms: '["Temperature gauge red","Steam from hood","Coolant warning light","Loss of power","Burning smell"]', severity: "critical", affectedSystems: '["Engine","Cooling System"]', estimatedCost: "$200 - $1,500" },
    { name: "Brake Failure", description: "Brake pedal feels soft requiring more force to stop.", symptoms: '["Soft brake pedal","Longer stopping distance","Brake fluid leak","Grinding noise","Brake warning light"]', severity: "critical", affectedSystems: '["Brakes","Hydraulics"]', estimatedCost: "$150 - $800" },
    { name: "Battery Not Charging", description: "Battery fails to hold charge properly.", symptoms: '["Battery warning light","Dim headlights","Difficulty starting","Weak accessories","Battery dies overnight"]', severity: "high", affectedSystems: '["Electrical","Charging System"]', estimatedCost: "$100 - $400" },
    { name: "Transmission Slipping", description: "Transmission fails to engage causing erratic gear changes.", symptoms: '["Jerky shifts","High RPM no acceleration","Delayed engagement","Fluid leak","Burning smell"]', severity: "high", affectedSystems: '["Transmission","Drivetrain"]', estimatedCost: "$300 - $3,000" },
    { name: "AC Not Cooling", description: "Air conditioning blows warm air instead of cold.", symptoms: '["Warm air from vents","AC clutch not engaging","Refrigerant leak","Unusual noise","Weak airflow"]', severity: "medium", affectedSystems: '["AC & Heating","Electrical"]', estimatedCost: "$100 - $1,200" },
    { name: "Steering Vibration", description: "Vibration felt through steering wheel at highway speeds.", symptoms: '["Wheel shake","Uneven tire wear","Pulling to side","Vibration when braking","Loose steering"]', severity: "medium", affectedSystems: '["Steering","Suspension","Wheels"]', estimatedCost: "$50 - $600" },
    { name: "Oil Leak", description: "Engine oil leaking from seals or gaskets.", symptoms: '["Oil spots under car","Burning oil smell","Low oil warning","Smoke from engine","Oil on components"]', severity: "high", affectedSystems: '["Engine","Seals & Gaskets"]', estimatedCost: "$50 - $800" },
    { name: "Engine Misfire", description: "Cylinders fail to fire causing rough idle and power loss.", symptoms: '["Rough idle","Flashing check engine light","Loss of power","Poor fuel economy","Backfiring"]', severity: "high", affectedSystems: '["Engine","Ignition","Fuel System"]', estimatedCost: "$100 - $600" },
    { name: "Suspension Noise", description: "Clunking or squeaking noises from suspension over bumps.", symptoms: '["Clunking over bumps","Squeaking","Vehicle leans in corners","Bouncy ride","Uneven tire wear"]', severity: "medium", affectedSystems: '["Suspension","Steering"]', estimatedCost: "$100 - $800" },
    { name: "Exhaust Smoke", description: "Unusual colored smoke from exhaust.", symptoms: '["Black smoke","Blue smoke","White smoke","Burning oil smell","Failed emissions"]', severity: "high", affectedSystems: '["Engine","Exhaust"]', estimatedCost: "$100 - $2,000" },
    { name: "Coolant Leak", description: "Coolant leaking causing overheating risk.", symptoms: '["Puddles under car","Sweet smell","Overheating","Low coolant warning","White exhaust smoke"]', severity: "high", affectedSystems: '["Cooling System","Engine"]', estimatedCost: "$50 - $600" },
    { name: "Worn Clutch", description: "Clutch slipping or difficult gear engagement.", symptoms: '["Clutch slips","High RPM no acceleration","Hard gear changes","Pedal vibration","Burning smell"]', severity: "medium", affectedSystems: '["Transmission","Clutch"]', estimatedCost: "$300 - $1,500" },
    { name: "Power Steering Failure", description: "Sudden loss of power steering assistance.", symptoms: '["Heavy steering","Whining noise","Fluid leak","Hard to turn","PS warning light"]', severity: "high", affectedSystems: '["Steering","Hydraulics"]', estimatedCost: "$100 - $800" },
    { name: "Electrical Short", description: "Electrical shorts causing blown fuses.", symptoms: '["Blown fuses","Intermittent lights","Battery drain","Burning smell","Accessories failing"]', severity: "high", affectedSystems: '["Electrical","Wiring"]', estimatedCost: "$100 - $1,000" },
    { name: "Fuel System Problem", description: "Fuel delivery issues causing poor performance.", symptoms: '["Engine stalling","Poor acceleration","Hard starting","Fuel smell","Check engine light"]', severity: "high", affectedSystems: '["Fuel System","Engine"]', estimatedCost: "$100 - $800" },
  ];
  await db.insert(problems).values(probs);
  console.log(`Seeded ${probs.length} problems`);
}

// Seed suppliers if empty
if (sc[0].count == 0) {
  console.log("Seeding suppliers...");
  const supps = [
    { name: "AutoZone Nasr City", address: "14 Abbas El Akkad St", city: "Cairo", phone: "+20 2 2401 2345", email: "nasrcity@autozone.eg", latitude: "30.0626", longitude: "31.3362", rating: "4.5", reviewCount: 128, openingHours: '{"mon":"9AM-10PM","tue":"9AM-10PM","wed":"9AM-10PM","thu":"9AM-10PM","fri":"2PM-10PM","sat":"9AM-10PM","sun":"10AM-9PM"}' },
    { name: "El Sabaa Auto Parts", address: "45 Talaat Harb St", city: "Cairo", phone: "+20 2 2392 8765", email: "info@elsabaa.com", latitude: "30.0451", longitude: "31.2382", rating: "4.3", reviewCount: 89, openingHours: '{"mon":"8AM-9PM","tue":"8AM-9PM","wed":"8AM-9PM","thu":"8AM-9PM","fri":"Closed","sat":"8AM-9PM","sun":"9AM-8PM"}' },
    { name: "Bosch Car Service Maadi", address: "78 Road 9 Maadi", city: "Cairo", phone: "+20 2 2519 3456", email: "maadi@boschcarservice.eg", latitude: "29.9602", longitude: "31.2589", rating: "4.7", reviewCount: 203, openingHours: '{"mon":"8AM-7PM","tue":"8AM-7PM","wed":"8AM-7PM","thu":"8AM-7PM","fri":"Closed","sat":"8AM-7PM","sun":"Closed"}' },
    { name: "Speedy Auto Parts", address: "120 El Haram St", city: "Giza", phone: "+20 2 3385 6789", email: "haram@speedyparts.eg", latitude: "29.9765", longitude: "31.1313", rating: "4.1", reviewCount: 67, openingHours: '{"mon":"9AM-11PM","tue":"9AM-11PM","wed":"9AM-11PM","thu":"9AM-11PM","fri":"2PM-11PM","sat":"9AM-11PM","sun":"10AM-10PM"}' },
    { name: "Parts Master Alexandria", address: "56 El Horreya Rd", city: "Alexandria", phone: "+20 3 4867 234", email: "raml@partsmaster.eg", latitude: "31.2001", longitude: "29.9187", rating: "4.4", reviewCount: 156, openingHours: '{"mon":"9AM-10PM","tue":"9AM-10PM","wed":"9AM-10PM","thu":"9AM-10PM","fri":"2PM-10PM","sat":"9AM-10PM","sun":"10AM-9PM"}' },
    { name: "Gleem Auto Center", address: "23 Victor Emmanuel St Gleem", city: "Alexandria", phone: "+20 3 5421 876", email: "gleem@autocenter.eg", latitude: "31.2276", longitude: "29.9612", rating: "4.6", reviewCount: 112, openingHours: '{"mon":"8AM-8PM","tue":"8AM-8PM","wed":"8AM-8PM","thu":"8AM-8PM","fri":"Closed","sat":"8AM-8PM","sun":"9AM-6PM"}' },
    { name: "Mohandessin Spare Parts", address: "34 Sudan St", city: "Giza", phone: "+20 2 3304 567", email: "moh@spareparts.eg", latitude: "30.0511", longitude: "31.1966", rating: "4.2", reviewCount: 94, openingHours: '{"mon":"9AM-10PM","tue":"9AM-10PM","wed":"9AM-10PM","thu":"9AM-10PM","fri":"2PM-10PM","sat":"9AM-10PM","sun":"10AM-9PM"}' },
    { name: "Toyota Genuine Parts", address: "12 Industrial Zone", city: "6th of October", phone: "+20 2 3838 9012", email: "parts@toyotaegypt.com", latitude: "29.9760", longitude: "30.9768", rating: "4.8", reviewCount: 310, openingHours: '{"mon":"8AM-6PM","tue":"8AM-6PM","wed":"8AM-6PM","thu":"8AM-6PM","fri":"Closed","sat":"8AM-6PM","sun":"Closed"}' },
    { name: "Nissan Parts Center", address: "45 El Sheikh Zayed St", city: "6th of October", phone: "+20 2 3837 4567", email: "parts@nissanegypt.com", latitude: "29.9700", longitude: "30.9500", rating: "4.6", reviewCount: 178, openingHours: '{"mon":"8AM-6PM","tue":"8AM-6PM","wed":"8AM-6PM","thu":"8AM-6PM","fri":"Closed","sat":"8AM-6PM","sun":"Closed"}' },
    { name: "European Auto Parts", address: "67 Ahmed Orabi St", city: "Giza", phone: "+20 2 3345 7890", email: "info@europeanauto.eg", latitude: "30.0550", longitude: "31.2050", rating: "4.3", reviewCount: 134, openingHours: '{"mon":"9AM-9PM","tue":"9AM-9PM","wed":"9AM-9PM","thu":"9AM-9PM","fri":"2PM-9PM","sat":"9AM-9PM","sun":"10AM-8PM"}' },
    { name: "Korean Motors Parts", address: "89 El Nasr Rd", city: "Cairo", phone: "+20 2 2701 3456", email: "parts@koreanmotors.eg", latitude: "30.0580", longitude: "31.3400", rating: "4.4", reviewCount: 98, openingHours: '{"mon":"9AM-9PM","tue":"9AM-9PM","wed":"9AM-9PM","thu":"9AM-9PM","fri":"2PM-9PM","sat":"9AM-9PM","sun":"10AM-8PM"}' },
    { name: "Heliopolis Auto Mall", address: "100 El Marghany St", city: "Cairo", phone: "+20 2 2418 7654", email: "info@heliopolisauto.eg", latitude: "30.0910", longitude: "31.3230", rating: "4.5", reviewCount: 167, openingHours: '{"mon":"10AM-11PM","tue":"10AM-11PM","wed":"10AM-11PM","thu":"10AM-11PM","fri":"2PM-11PM","sat":"10AM-11PM","sun":"11AM-10PM"}' },
    { name: "Shobra Parts Market", address: "55 Shobra St", city: "Cairo", phone: "+20 2 2589 1234", email: "shobra@spareparts.eg", latitude: "30.0710", longitude: "31.2450", rating: "3.9", reviewCount: 234, openingHours: '{"mon":"7AM-11PM","tue":"7AM-11PM","wed":"7AM-11PM","thu":"7AM-11PM","fri":"7AM-11PM","sat":"7AM-11PM","sun":"8AM-10PM"}' },
    { name: "Suez Road Auto Zone", address: "200 Suez Road", city: "Cairo", phone: "+20 2 2678 9012", email: "suezroad@autozone.eg", latitude: "30.0680", longitude: "31.3500", rating: "4.2", reviewCount: 145, openingHours: '{"mon":"9AM-10PM","tue":"9AM-10PM","wed":"9AM-10PM","thu":"9AM-10PM","fri":"2PM-10PM","sat":"9AM-10PM","sun":"10AM-9PM"}' },
    { name: "Smouha Auto Parts", address: "34 Ahmed Zewail St", city: "Alexandria", phone: "+20 3 4278 901", email: "smouha@autoparts.eg", latitude: "31.2150", longitude: "29.9420", rating: "4.3", reviewCount: 78, openingHours: '{"mon":"9AM-9PM","tue":"9AM-9PM","wed":"9AM-9PM","thu":"9AM-9PM","fri":"2PM-9PM","sat":"9AM-9PM","sun":"10AM-8PM"}' },
    { name: "Zamalek Car Care", address: "12 Brazil St", city: "Cairo", phone: "+20 2 2737 6543", email: "zamalek@carcare.eg", latitude: "30.0580", longitude: "31.2180", rating: "4.7", reviewCount: 92, openingHours: '{"mon":"8AM-7PM","tue":"8AM-7PM","wed":"8AM-7PM","thu":"8AM-7PM","fri":"Closed","sat":"8AM-7PM","sun":"Closed"}' },
    { name: "Madinaty Auto Center", address: "77 Compounds District", city: "Cairo", phone: "+20 2 2567 8901", email: "madinaty@autocenter.eg", latitude: "30.1070", longitude: "31.3700", rating: "4.5", reviewCount: 56, openingHours: '{"mon":"9AM-9PM","tue":"9AM-9PM","wed":"9AM-9PM","thu":"9AM-9PM","fri":"2PM-9PM","sat":"9AM-9PM","sun":"10AM-8PM"}' },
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
  ];
  await db.insert(suppliers).values(supps);
  console.log(`Seeded ${supps.length} suppliers`);
}

// Seed inventory if empty
if (ic[0].count == 0) {
  console.log("Seeding inventory...");
  const allParts = await db.select({ id: spareParts.id, price: spareParts.price }).from(spareParts);
  const allSupps = await db.select({ id: suppliers.id }).from(suppliers);

  const items = [];
  for (const sup of allSupps) {
    const numParts = Math.min(15 + Math.floor(Math.random() * 20), allParts.length);
    const shuffled = [...allParts].sort(() => Math.random() - 0.5).slice(0, numParts);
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

// Seed problem-part mappings if empty
const mapCount = await db.select({ count: sql`count(*)` }).from(problemPartMapping);
if (mapCount[0].count == 0) {
  console.log("Seeding problem-part mappings...");
  const allProblems = await db.select({ id: problems.id }).from(problems);
  const allParts = await db.select({ id: spareParts.id }).from(spareParts);

  const mappings = [];
  for (const prob of allProblems) {
    const numParts = 3 + Math.floor(Math.random() * 5);
    const shuffled = [...allParts].sort(() => Math.random() - 0.5).slice(0, numParts);
    for (const part of shuffled) {
      mappings.push({ problemId: prob.id, partId: part.id, notes: `Related to problem ${prob.id}` });
    }
  }
  await db.insert(problemPartMapping).values(mappings);
  console.log(`Seeded ${mappings.length} mappings`);
}

console.log("\n=== All seeding complete! ===");
