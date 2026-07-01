// @ts-nocheck
import { getDb } from "../api/queries/connection";
import { spareParts, problems, suppliers, inventory, problemPartMapping, categories } from "./schema";
import { sql } from "drizzle-orm";

async function seed() {
  const db = getDb();

  // Check what already exists
  const partsCount = await db.select({ count: sql<number>`count(*)` }).from(spareParts);
  const probsCount = await db.select({ count: sql<number>`count(*)` }).from(problems);
  const suppsCount = await db.select({ count: sql<number>`count(*)` }).from(suppliers);

  console.log("Existing: parts=" + partsCount[0].count + ", problems=" + probsCount[0].count + ", suppliers=" + suppsCount[0].count);

  // Get category IDs
  const cats = await db.select({ id: categories.id, name: categories.name }).from(categories);
  const catMap: Record<string, number> = {};
  for (const c of cats) catMap[c.name] = c.id;

  // ─── Seed Parts if empty ─────────────────────────────────────
  if (partsCount[0].count === 0) {
    console.log("Seeding spare parts...");
    const parts = [
      { name: "Engine Oil Filter", partNumber: "EOF-001", categoryId: catMap["Filters"], description: "High-quality oil filter for engine protection", price: "15.99", oemNumber: "90915-YZZE1" },
      { name: "Spark Plug Set (4pc)", partNumber: "SPK-001", categoryId: catMap["Engine"], description: "Iridium spark plugs for optimal ignition", price: "45.99", oemNumber: "90919-01247" },
      { name: "Engine Mount (Front)", partNumber: "EMF-001", categoryId: catMap["Engine"], description: "Hydraulic engine mount reduces vibrations", price: "89.99", oemNumber: "12361-0H110" },
      { name: "Timing Chain Kit", partNumber: "TCK-001", categoryId: catMap["Engine"], description: "Complete timing chain set with guides and tensioner", price: "189.99", oemNumber: "13506-22030" },
      { name: "Cylinder Head Gasket", partNumber: "CHG-001", categoryId: catMap["Engine"], description: "MLS multi-layer steel head gasket", price: "129.99", oemNumber: "11115-28012" },
      { name: "Piston Ring Set", partNumber: "PRS-001", categoryId: catMap["Engine"], description: "Standard size piston rings", price: "79.99", oemNumber: "13011-0P011" },
      { name: "Camshaft Position Sensor", partNumber: "CPS-001", categoryId: catMap["Sensors"], description: "Detects camshaft position for timing control", price: "54.99", oemNumber: "90919-05060" },
      { name: "Crankshaft Position Sensor", partNumber: "CRS-001", categoryId: catMap["Sensors"], description: "Monitors crankshaft rotation speed and position", price: "59.99", oemNumber: "90919-05070" },
      { name: "Valve Cover Gasket", partNumber: "VCG-001", categoryId: catMap["Engine"], description: "Rubber valve cover gasket set", price: "34.99", oemNumber: "11213-0P010" },
      { name: "Intake Manifold Gasket", partNumber: "IMG-001", categoryId: catMap["Engine"], description: "Intake manifold gasket set", price: "42.99", oemNumber: "17176-31040" },
      { name: "Oil Pan Gasket", partNumber: "OPG-001", categoryId: catMap["Engine"], description: "Oil pan gasket with RTV sealant", price: "28.99", oemNumber: "12151-0P012" },
      { name: "Engine Oil Pump", partNumber: "EOP-001", categoryId: catMap["Engine"], description: "High-pressure engine oil pump", price: "149.99", oemNumber: "15100-0P010" },
      { name: "Connecting Rod Bearing Set", partNumber: "CRB-001", categoryId: catMap["Engine"], description: "Standard size connecting rod bearings", price: "69.99", oemNumber: "13041-0P011" },
      { name: "Main Bearing Set", partNumber: "MBS-001", categoryId: catMap["Engine"], description: "Crankshaft main bearing set", price: "89.99", oemNumber: "11071-0P011" },
      { name: "Throttle Body", partNumber: "TB-001", categoryId: catMap["Engine"], description: "Electronic throttle body assembly", price: "299.99", oemNumber: "22030-0P010" },
      { name: "Mass Air Flow Sensor", partNumber: "MAF-001", categoryId: catMap["Sensors"], description: "Measures incoming air for fuel injection", price: "124.99", oemNumber: "22204-0P010" },
      { name: "Oxygen Sensor (Upstream)", partNumber: "O2U-001", categoryId: catMap["Sensors"], description: "Pre-catalytic converter O2 sensor", price: "94.99", oemNumber: "89467-0E040" },
      { name: "Oxygen Sensor (Downstream)", partNumber: "O2D-001", categoryId: catMap["Sensors"], description: "Post-catalytic converter O2 sensor", price: "89.99", oemNumber: "89465-0E040" },
      { name: "Engine Control Module", partNumber: "ECM-001", categoryId: catMap["Electrical"], description: "Remanufactured engine control unit", price: "599.99", oemNumber: "89661-0E240" },
      { name: "Knock Sensor", partNumber: "KS-001", categoryId: catMap["Sensors"], description: "Detects engine knocking and pre-detonation", price: "64.99", oemNumber: "89615-20090" },
      { name: "Brake Pad Set (Front)", partNumber: "BPF-001", categoryId: catMap["Brakes"], description: "Ceramic brake pads for front wheels", price: "59.99", oemNumber: "04465-02220" },
      { name: "Brake Pad Set (Rear)", partNumber: "BPR-001", categoryId: catMap["Brakes"], description: "Ceramic brake pads for rear wheels", price: "54.99", oemNumber: "04466-02190" },
      { name: "Brake Disc Rotor (Front)", partNumber: "BDF-001", categoryId: catMap["Brakes"], description: "Ventilated brake disc rotor", price: "79.99", oemNumber: "43512-02270" },
      { name: "Brake Disc Rotor (Rear)", partNumber: "BDR-001", categoryId: catMap["Brakes"], description: "Solid brake disc rotor", price: "69.99", oemNumber: "42431-02190" },
      { name: "Brake Master Cylinder", partNumber: "BMC-001", categoryId: catMap["Brakes"], description: "Brake master cylinder with reservoir", price: "199.99", oemNumber: "47201-0E050" },
      { name: "Brake Booster", partNumber: "BB-001", categoryId: catMap["Brakes"], description: "Vacuum brake booster assembly", price: "299.99", oemNumber: "44610-0E040" },
      { name: "Alternator", partNumber: "ALT-001", categoryId: catMap["Electrical"], description: "Remanufactured alternator 120A", price: "249.99", oemNumber: "27060-0P161" },
      { name: "Starter Motor", partNumber: "STM-001", categoryId: catMap["Electrical"], description: "Remanufactured starter motor", price: "199.99", oemNumber: "28100-0P080" },
      { name: "Car Battery (12V 60Ah)", partNumber: "BAT-001", categoryId: catMap["Electrical"], description: "Maintenance-free calcium battery", price: "149.99", oemNumber: "28800-YZZAE" },
      { name: "Radiator", partNumber: "RAD-001", categoryId: catMap["Cooling System"], description: "Aluminum core radiator with plastic tanks", price: "229.99", oemNumber: "16400-0P170" },
      { name: "Water Pump", partNumber: "WP-001", categoryId: catMap["Cooling System"], description: "Genuine water pump with gasket", price: "119.99", oemNumber: "16100-09461" },
      { name: "Thermostat", partNumber: "THM-001", categoryId: catMap["Cooling System"], description: "88-degree Celsius thermostat with housing", price: "49.99", oemNumber: "16031-0P061" },
      { name: "Shock Absorber (Front)", partNumber: "SAF-001", categoryId: catMap["Suspension"], description: "Gas-charged front shock absorber", price: "119.99", oemNumber: "48510-09J20" },
      { name: "Clutch Kit", partNumber: "CK-001", categoryId: catMap["Transmission"], description: "Complete clutch kit with disc, pressure plate and bearing", price: "349.99", oemNumber: "31210-0P050" },
      { name: "Catalytic Converter", partNumber: "CC-001", categoryId: catMap["Exhaust"], description: "Direct-fit catalytic converter", price: "499.99", oemNumber: "17410-0P040" },
      { name: "Fuel Pump Assembly", partNumber: "FPA-001", categoryId: catMap["Fuel System"], description: "In-tank electric fuel pump module", price: "249.99", oemNumber: "77020-0E040" },
      { name: "AC Compressor", partNumber: "ACC-001", categoryId: catMap["AC & Heating"], description: "Remanufactured AC compressor with clutch", price: "399.99", oemNumber: "88320-0E040" },
      { name: "Power Steering Pump", partNumber: "PSP-001", categoryId: catMap["Steering"], description: "Hydraulic power steering pump", price: "249.99", oemNumber: "44310-0E030" },
      { name: "Air Filter", partNumber: "AFIL-001", categoryId: catMap["Filters"], description: "Engine air intake filter", price: "24.99", oemNumber: "17801-0P070" },
      { name: "Cabin Air Filter", partNumber: "CAF-001", categoryId: catMap["Filters"], description: "Pollen and dust cabin filter", price: "19.99", oemNumber: "87139-0P010" },
      { name: "Serpentine Belt", partNumber: "SB-001", categoryId: catMap["Belts & Hoses"], description: "Multi-rib drive belt", price: "34.99", oemNumber: "90916-02565" },
      { name: "Headlight Assembly (Left)", partNumber: "HL-L-001", categoryId: catMap["Electrical"], description: "Halogen headlight with motor", price: "299.99", oemNumber: "81150-0E240" },
      { name: "Brake Caliper (Front)", partNumber: "BCF-001", categoryId: catMap["Brakes"], description: "Remanufactured brake caliper", price: "149.99", oemNumber: "47750-02240" },
      { name: "Control Arm (Front Lower)", partNumber: "CAF-001", categoryId: catMap["Suspension"], description: "Front lower control arm with ball joint", price: "149.99", oemNumber: "48069-0E040" },
      { name: "Tie Rod End", partNumber: "TRE-001", categoryId: catMap["Steering"], description: "Outer tie rod end with castle nut", price: "34.99", oemNumber: "45046-09675" },
      { name: "Wheel Bearing (Front)", partNumber: "WBF-001", categoryId: catMap["Suspension"], description: "Front wheel bearing and hub assembly", price: "129.99", oemNumber: "43550-0E040" },
      { name: "Transmission Filter Kit", partNumber: "TFK-001", categoryId: catMap["Transmission"], description: "Automatic transmission filter and gasket", price: "49.99", oemNumber: "35303-12050" },
      { name: "Muffler Assembly", partNumber: "MUF-001", categoryId: catMap["Exhaust"], description: "Rear muffler with tailpipe", price: "249.99", oemNumber: "17430-0E200" },
      { name: "Ignition Coil Set (4pc)", partNumber: "IC-004", categoryId: catMap["Electrical"], description: "Complete ignition coil set", price: "199.99", oemNumber: "90919-02258-4" },
      { name: "Front Bumper Cover", partNumber: "FBC-001", categoryId: catMap["Body Parts"], description: "Primed front bumper cover", price: "399.99", oemNumber: "52119-0E919" },
      { name: "Rear Bumper Cover", partNumber: "RBC-001", categoryId: catMap["Body Parts"], description: "Primed rear bumper cover", price: "349.99", oemNumber: "52159-0E919" },
      { name: "Heater Core", partNumber: "HC-001", categoryId: catMap["Cooling System"], description: "Dashboard heater core matrix", price: "179.99", oemNumber: "87107-0E040" },
      { name: "CV Axle Shaft (Front)", partNumber: "CV-F-001", categoryId: catMap["Transmission"], description: "Complete CV axle assembly", price: "149.99", oemNumber: "43420-06700" },
      { name: "Steering Rack Assembly", partNumber: "SRA-001", categoryId: catMap["Steering"], description: "Complete power steering rack with tie rods", price: "599.99", oemNumber: "44250-0E020" },
      { name: "EGR Valve", partNumber: "EGR-001", categoryId: catMap["Exhaust"], description: "Exhaust gas recirculation valve", price: "199.99", oemNumber: "25620-0P080" },
      { name: "Fuel Injector Set (4pc)", partNumber: "FI-004", categoryId: catMap["Fuel System"], description: "Complete fuel injector set", price: "349.99", oemNumber: "23250-0P090-4" },
      { name: "Exhaust Manifold", partNumber: "EM-001", categoryId: catMap["Exhaust"], description: "Cast iron exhaust manifold with gasket", price: "299.99", oemNumber: "17140-0P020" },
      { name: "Blower Motor", partNumber: "BM-001", categoryId: catMap["AC & Heating"], description: "HVAC blower motor with fan cage", price: "149.99", oemNumber: "87103-0E040" },
      { name: "Timing Belt", partNumber: "TBL-001", categoryId: catMap["Belts & Hoses"], description: "Rubber timing belt with teeth", price: "89.99", oemNumber: "13568-19066" },
      { name: "Strut Assembly (Front)", partNumber: "STR-F-001", categoryId: catMap["Suspension"], description: "Complete strut with coil spring", price: "249.99", oemNumber: "48520-09J20" },
      { name: "Tail Light Assembly (Left)", partNumber: "TL-L-001", categoryId: catMap["Electrical"], description: "LED tail light assembly", price: "249.99", oemNumber: "81560-0E150" },
      { name: "Floor Mat Set", partNumber: "FMS-001", categoryId: catMap["Interior"], description: "All-weather rubber floor mats (4pc)", price: "89.99", oemNumber: "PT908-02170" },
      { name: "Coil Spring (Front)", partNumber: "CSF-001", categoryId: catMap["Suspension"], description: "Heavy-duty front coil spring", price: "89.99", oemNumber: "48131-0E340" },
      { name: "Sway Bar Link (Front)", partNumber: "SBLF-001", categoryId: catMap["Suspension"], description: "Front stabilizer bar link kit", price: "24.99", oemNumber: "48820-0E010" },
      { name: "Brake Fluid (1L)", partNumber: "BF-001", categoryId: catMap["Brakes"], description: "DOT 4 synthetic brake fluid", price: "12.99", oemNumber: "08869-0E011" },
      { name: "Coolant Expansion Tank", partNumber: "CET-001", categoryId: catMap["Cooling System"], description: "Coolant reservoir with cap", price: "69.99", oemNumber: "16470-0P060" },
      { name: "Hood Panel", partNumber: "HP-001", categoryId: catMap["Body Parts"], description: "Primed hood panel assembly", price: "499.99", oemNumber: "53301-0E090" },
      { name: "Side Mirror (Left)", partNumber: "SM-L-001", categoryId: catMap["Body Parts"], description: "Power folding side mirror with heater", price: "249.99", oemNumber: "87940-0E200" },
      { name: "AC Condenser", partNumber: "ACD-001", categoryId: catMap["AC & Heating"], description: "Aluminum AC condenser with drier", price: "249.99", oemNumber: "88460-0E030" },
      { name: "ABS Sensor", partNumber: "ABS-001", categoryId: catMap["Sensors"], description: "Anti-lock braking system wheel speed sensor", price: "49.99", oemNumber: "89543-0E020" },
      { name: "Coolant Temperature Sensor", partNumber: "CTS-001", categoryId: catMap["Sensors"], description: "Engine coolant temperature sender", price: "29.99", oemNumber: "89422-20010" },
      { name: "Throttle Position Sensor", partNumber: "TPS-001", categoryId: catMap["Sensors"], description: "Monitors throttle valve angle", price: "64.99", oemNumber: "89452-0E010" },
      { name: "Parking Brake Cable", partNumber: "PBC-001", categoryId: catMap["Brakes"], description: "Rear parking brake cable", price: "39.99", oemNumber: "46420-0E030" },
      { name: "Radiator Fan Assembly", partNumber: "RFA-001", categoryId: catMap["Cooling System"], description: "Electric radiator cooling fan with shroud", price: "199.99", oemNumber: "16363-0P220" },
      { name: "Window Switch (Driver)", partNumber: "WS-DRV-001", categoryId: catMap["Electrical"], description: "Master power window control switch", price: "89.99", oemNumber: "84820-0E080" },
      { name: "Fuel Pressure Regulator", partNumber: "FPR-001", categoryId: catMap["Fuel System"], description: "Fuel rail pressure regulator", price: "89.99", oemNumber: "23280-22010" },
      { name: "Seat Cover Set", partNumber: "SCS-001", categoryId: catMap["Interior"], description: "Neoprene waterproof seat covers", price: "199.99", oemNumber: "PT748-02140" },
      { name: "Door Sill Protector Set", partNumber: "DSP-001", categoryId: catMap["Interior"], description: "Stainless steel door sill guards", price: "59.99", oemNumber: "PT922-02140" },
      { name: "Fuse Box Assembly", partNumber: "FBA-001", categoryId: catMap["Electrical"], description: "Engine compartment fuse and relay box", price: "179.99", oemNumber: "82620-0E160" },
      { name: "Shift Cable", partNumber: "SC-001", categoryId: catMap["Transmission"], description: "Automatic transmission shift cable", price: "89.99", oemNumber: "33820-0E080" },
      { name: "Brake Shoe Set (Rear)", partNumber: "BSR-001", categoryId: catMap["Brakes"], description: "Rear drum brake shoe set", price: "44.99", oemNumber: "04495-0E010" },
      { name: "Power Steering Hose", partNumber: "PSH-001", categoryId: catMap["Belts & Hoses"], description: "High-pressure power steering line", price: "89.99", oemNumber: "44410-0E070" },
      { name: "Transmission Mount", partNumber: "TM-001", categoryId: catMap["Transmission"], description: "Rubber transmission mount", price: "69.99", oemNumber: "12371-0P080" },
      { name: "Fuel Filter Assembly", partNumber: "FFA-001", categoryId: catMap["Fuel System"], description: "Complete fuel filter housing", price: "129.99", oemNumber: "77024-0E040" },
      { name: "Muffler Assembly (Center)", partNumber: "MUF-C-001", categoryId: catMap["Exhaust"], description: "Center exhaust resonator pipe", price: "129.99", oemNumber: "17420-0E120" },
      { name: "Brake Drum (Rear)", partNumber: "BD-001", categoryId: catMap["Brakes"], description: "Rear brake drum", price: "64.99", oemNumber: "42431-0E010" },
      { name: "Radiator Cap", partNumber: "RC-001", categoryId: catMap["Cooling System"], description: "16 PSI pressure radiator cap", price: "14.99", oemNumber: "16401-20353" },
      { name: "Transmission Fluid (4L)", partNumber: "ATF-001", categoryId: catMap["Transmission"], description: "Synthetic ATF WS fluid", price: "59.99", oemNumber: "00289-ATFWS" },
      { name: "CV Joint Boot Kit", partNumber: "CVB-001", categoryId: catMap["Transmission"], description: "CV boot kit with clamps and grease", price: "24.99", oemNumber: "04438-0E010" },
      { name: "Seat Belt (Front Left)", partNumber: "SBL-FL-001", categoryId: catMap["Interior"], description: "Front left seat belt assembly", price: "199.99", oemNumber: "73210-0E010" },
      { name: "Door Handle (Outer Left)", partNumber: "DH-OL-001", categoryId: catMap["Body Parts"], description: "Exterior door handle with lock", price: "89.99", oemNumber: "69220-0E010" },
      { name: "Oxygen Sensor (Bank 1)", partNumber: "O2-B1-001", categoryId: catMap["Sensors"], description: "Pre-cat oxygen sensor bank 1", price: "94.99", oemNumber: "89467-0E050" },
      { name: "Horn Assembly", partNumber: "HA-001", categoryId: catMap["Electrical"], description: "Dual tone horn assembly", price: "49.99", oemNumber: "86520-0E010" },
      { name: "Wiper Blade Set", partNumber: "WB-001", categoryId: catMap["Body Parts"], description: "Front windshield wiper blades (pair)", price: "34.99", oemNumber: "85222-0E040" },
      { name: "Shock Absorber (Rear)", partNumber: "SAR-001", categoryId: catMap["Suspension"], description: "Gas-charged rear shock absorber", price: "109.99", oemNumber: "48530-09J20" },
      { name: "Wheel Bearing (Rear)", partNumber: "WBR-001", categoryId: catMap["Suspension"], description: "Rear wheel bearing and hub assembly", price: "119.99", oemNumber: "42450-0E020" },
      { name: "Windshield Washer Pump", partNumber: "WWP-001", categoryId: catMap["Electrical"], description: "Windshield washer fluid pump", price: "29.99", oemNumber: "85330-0E010" },
    ];

    for (let i = 0; i < parts.length; i += 25) {
      const batch = parts.slice(i, i + 25);
      await db.insert(spareParts).values(batch);
      console.log(`  Parts batch ${Math.floor(i / 25) + 1}/$\{Math.ceil(parts.length / 25)} done`);
    }
    console.log(`Seeded ${parts.length} parts`);
  }

  // ─── Seed Problems if empty ──────────────────────────────────
  if (probsCount[0].count === 0) {
    console.log("Seeding problems...");
    const probs = [
      { name: "Engine Overheating", description: "Engine temperature rises above normal operating range, causing warning lights and potential engine damage.", symptoms: '["Temperature gauge in red zone","Steam from hood","Coolant warning light","Loss of engine power","Burning smell"]', severity: "critical" as const, affectedSystems: '["Engine","Cooling System"]', estimatedCost: "$200 - $1,500" },
      { name: "Brake Failure / Soft Pedal", description: "Brake pedal feels soft or spongy, requiring more force to stop the vehicle.", symptoms: '["Soft brake pedal","Longer stopping distance","Brake fluid leak","Grinding noise when braking","Brake warning light"]', severity: "critical" as const, affectedSystems: '["Brakes","Hydraulics"]', estimatedCost: "$150 - $800" },
      { name: "Battery Not Charging", description: "Battery fails to hold charge or charging system is not functioning properly.", symptoms: '["Battery warning light","Dim headlights","Difficulty starting","Electrical accessories weak","Battery dies overnight"]', severity: "high" as const, affectedSystems: '["Electrical","Charging System"]', estimatedCost: "$100 - $400" },
      { name: "Transmission Slipping", description: "Transmission fails to engage properly, causing erratic gear changes or loss of power.", symptoms: '["Jerky gear shifts","High RPM without acceleration","Delayed engagement","Transmission fluid leak","Burning smell"]', severity: "high" as const, affectedSystems: '["Transmission","Drivetrain"]', estimatedCost: "$300 - $3,000" },
      { name: "AC Not Cooling", description: "Air conditioning system blows warm air instead of cold.", symptoms: '["Warm air from vents","AC clutch not engaging","Refrigerant leak","Unusual noise from compressor","Weak airflow"]', severity: "medium" as const, affectedSystems: '["AC & Heating","Electrical"]', estimatedCost: "$100 - $1,200" },
      { name: "Steering Vibration", description: "Vibration felt through the steering wheel, especially at highway speeds.", symptoms: '["Wheel shake at speed","Uneven tire wear","Pulling to one side","Vibration under braking","Loose steering feel"]', severity: "medium" as const, affectedSystems: '["Steering","Suspension","Wheels"]', estimatedCost: "$50 - $600" },
      { name: "Oil Leak", description: "Engine oil leaking from various seals or gaskets, causing low oil levels.", symptoms: '["Oil spots under car","Burning oil smell","Low oil warning","Smoke from engine bay","Oil on engine components"]', severity: "high" as const, affectedSystems: '["Engine","Seals & Gaskets"]', estimatedCost: "$50 - $800" },
      { name: "Engine Misfire", description: "One or more cylinders fail to fire properly, causing rough idle and power loss.", symptoms: '["Rough idle","Check engine light flashing","Loss of power","Poor fuel economy","Backfiring"]', severity: "high" as const, affectedSystems: '["Engine","Ignition","Fuel System"]', estimatedCost: "$100 - $600" },
      { name: "Suspension Noise", description: "Clunking, squeaking, or rattling noises from the suspension when driving over bumps.", symptoms: '["Clunking over bumps","Squeaking noise","Vehicle leans in corners","Bouncy ride","Uneven tire wear"]', severity: "medium" as const, affectedSystems: '["Suspension","Steering"]', estimatedCost: "$100 - $800" },
      { name: "Excessive Exhaust Smoke", description: "Unusual colored smoke coming from the exhaust pipe indicating engine problems.", symptoms: '["Black smoke","Blue smoke","White smoke","Burning oil smell","Failed emissions test"]', severity: "high" as const, affectedSystems: '["Engine","Exhaust"]', estimatedCost: "$100 - $2,000" },
      { name: "Coolant Leak", description: "Coolant leaking from the cooling system causing overheating risk.", symptoms: '["Puddles under car","Sweet smell","Overheating","Low coolant warning","White exhaust smoke"]', severity: "high" as const, affectedSystems: '["Cooling System","Engine"]', estimatedCost: "$50 - $600" },
      { name: "Worn Clutch", description: "Clutch slipping or difficult to engage gears in manual transmission.", symptoms: '["Clutch slips under load","High RPM no acceleration","Hard gear changes","Clutch pedal vibration","Burning smell"]', severity: "medium" as const, affectedSystems: '["Transmission","Clutch"]', estimatedCost: "$300 - $1,500" },
      { name: "Power Steering Failure", description: "Sudden loss of power steering assistance making steering very heavy.", symptoms: '["Heavy steering","Whining noise","Fluid leak","Steering wheel hard to turn","PS warning light"]', severity: "high" as const, affectedSystems: '["Steering","Hydraulics"]', estimatedCost: "$100 - $800" },
      { name: "Electrical Short Circuit", description: "Electrical system experiencing shorts causing blown fuses or intermittent failures.", symptoms: '["Blown fuses","Intermittent lights","Battery drain","Burning electrical smell","Accessories not working"]', severity: "high" as const, affectedSystems: '["Electrical","Wiring"]', estimatedCost: "$100 - $1,000" },
      { name: "Fuel System Problem", description: "Issues with fuel delivery causing poor performance or stalling.", symptoms: '["Engine stalling","Poor acceleration","Hard starting","Fuel smell","Check engine light"]', severity: "high" as const, affectedSystems: '["Fuel System","Engine"]', estimatedCost: "$100 - $800" },
    ];
    await db.insert(problems).values(probs);
    console.log(`Seeded ${probs.length} problems`);
  }

  // ─── Seed Suppliers if empty ─────────────────────────────────
  if (suppsCount[0].count === 0) {
    console.log("Seeding suppliers...");
    const supps = [
      { name: "AutoZone Nasr City", address: "14 Abbas El Akkad St, Nasr City", city: "Cairo", phone: "+20 2 2401 2345", email: "nasrcity@autozone.eg", latitude: "30.0626", longitude: "31.3362", rating: "4.5", reviewCount: 128, openingHours: '{"mon":"9AM-10PM","tue":"9AM-10PM","wed":"9AM-10PM","thu":"9AM-10PM","fri":"2PM-10PM","sat":"9AM-10PM","sun":"10AM-9PM"}' },
      { name: "El Sabaa Auto Parts", address: "45 Talaat Harb St, Downtown", city: "Cairo", phone: "+20 2 2392 8765", email: "info@elsabaa.com", latitude: "30.0451", longitude: "31.2382", rating: "4.3", reviewCount: 89, openingHours: '{"mon":"8AM-9PM","tue":"8AM-9PM","wed":"8AM-9PM","thu":"8AM-9PM","fri":"Closed","sat":"8AM-9PM","sun":"9AM-8PM"}' },
      { name: "Bosch Car Service Maadi", address: "78 Road 9, Maadi", city: "Cairo", phone: "+20 2 2519 3456", email: "maadi@boschcarservice.eg", latitude: "29.9602", longitude: "31.2589", rating: "4.7", reviewCount: 203, openingHours: '{"mon":"8AM-7PM","tue":"8AM-7PM","wed":"8AM-7PM","thu":"8AM-7PM","fri":"Closed","sat":"8AM-7PM","sun":"Closed"}' },
      { name: "Speedy Auto Parts", address: "120 El Haram St, Giza", city: "Giza", phone: "+20 2 3385 6789", email: "haram@speedyparts.eg", latitude: "29.9765", longitude: "31.1313", rating: "4.1", reviewCount: 67, openingHours: '{"mon":"9AM-11PM","tue":"9AM-11PM","wed":"9AM-11PM","thu":"9AM-11PM","fri":"2PM-11PM","sat":"9AM-11PM","sun":"10AM-10PM"}' },
      { name: "Parts Master Alexandria", address: "56 El Horreya Rd, Raml Station", city: "Alexandria", phone: "+20 3 4867 234", email: "raml@partsmaster.eg", latitude: "31.2001", longitude: "29.9187", rating: "4.4", reviewCount: 156, openingHours: '{"mon":"9AM-10PM","tue":"9AM-10PM","wed":"9AM-10PM","thu":"9AM-10PM","fri":"2PM-10PM","sat":"9AM-10PM","sun":"10AM-9PM"}' },
      { name: "Gleem Auto Center", address: "23 Victor Emmanuel St, Gleem", city: "Alexandria", phone: "+20 3 5421 876", email: "gleem@autocenter.eg", latitude: "31.2276", longitude: "29.9612", rating: "4.6", reviewCount: 112, openingHours: '{"mon":"8AM-8PM","tue":"8AM-8PM","wed":"8AM-8PM","thu":"8AM-8PM","fri":"Closed","sat":"8AM-8PM","sun":"9AM-6PM"}' },
      { name: "Mohandessin Spare Parts", address: "34 Sudan St, Mohandessin", city: "Giza", phone: "+20 2 3304 567", email: "moh@spareparts.eg", latitude: "30.0511", longitude: "31.1966", rating: "4.2", reviewCount: 94, openingHours: '{"mon":"9AM-10PM","tue":"9AM-10PM","wed":"9AM-10PM","thu":"9AM-10PM","fri":"2PM-10PM","sat":"9AM-10PM","sun":"10AM-9PM"}' },
      { name: "Delta Auto Supplies", address: "88 El Gomhoreya St, Mansoura", city: "Mansoura", phone: "+20 50 2345 678", email: "info@deltaauto.eg", latitude: "31.0409", longitude: "31.3785", rating: "4.0", reviewCount: 45, openingHours: '{"mon":"8AM-9PM","tue":"8AM-9PM","wed":"8AM-9PM","thu":"8AM-9PM","fri":"Closed","sat":"8AM-9PM","sun":"9AM-8PM"}' },
      { name: "Toyota Genuine Parts", address: "12 Industrial Zone, 6th of October", city: "6th of October", phone: "+20 2 3838 9012", email: "parts@toyotaegypt.com", latitude: "29.9760", longitude: "30.9768", rating: "4.8", reviewCount: 310, openingHours: '{"mon":"8AM-6PM","tue":"8AM-6PM","wed":"8AM-6PM","thu":"8AM-6PM","fri":"Closed","sat":"8AM-6PM","sun":"Closed"}' },
      { name: "Nissan Parts Center", address: "45 El Sheikh Zayed St, 6th of October", city: "6th of October", phone: "+20 2 3837 4567", email: "parts@nissanegypt.com", latitude: "29.9700", longitude: "30.9500", rating: "4.6", reviewCount: 178, openingHours: '{"mon":"8AM-6PM","tue":"8AM-6PM","wed":"8AM-6PM","thu":"8AM-6PM","fri":"Closed","sat":"8AM-6PM","sun":"Closed"}' },
      { name: "European Auto Parts", address: "67 Ahmed Orabi St, Mohandessin", city: "Giza", phone: "+20 2 3345 7890", email: "info@europeanauto.eg", latitude: "30.0550", longitude: "31.2050", rating: "4.3", reviewCount: 134, openingHours: '{"mon":"9AM-9PM","tue":"9AM-9PM","wed":"9AM-9PM","thu":"9AM-9PM","fri":"2PM-9PM","sat":"9AM-9PM","sun":"10AM-8PM"}' },
      { name: "Korean Motors Parts", address: "89 El Nasr Rd, Nasr City", city: "Cairo", phone: "+20 2 2701 3456", email: "parts@koreanmotors.eg", latitude: "30.0580", longitude: "31.3400", rating: "4.4", reviewCount: 98, openingHours: '{"mon":"9AM-9PM","tue":"9AM-9PM","wed":"9AM-9PM","thu":"9AM-9PM","fri":"2PM-9PM","sat":"9AM-9PM","sun":"10AM-8PM"}' },
      { name: "Heliopolis Auto Mall", address: "100 El Marghany St, Heliopolis", city: "Cairo", phone: "+20 2 2418 7654", email: "info@heliopolisauto.eg", latitude: "30.0910", longitude: "31.3230", rating: "4.5", reviewCount: 167, openingHours: '{"mon":"10AM-11PM","tue":"10AM-11PM","wed":"10AM-11PM","thu":"10AM-11PM","fri":"2PM-11PM","sat":"10AM-11PM","sun":"11AM-10PM"}' },
      { name: "Shobra Spare Parts Market", address: "55 Shobra St, Shobra", city: "Cairo", phone: "+20 2 2589 1234", email: "shobra@spareparts.eg", latitude: "30.0710", longitude: "31.2450", rating: "3.9", reviewCount: 234, openingHours: '{"mon":"7AM-11PM","tue":"7AM-11PM","wed":"7AM-11PM","thu":"7AM-11PM","fri":"7AM-11PM","sat":"7AM-11PM","sun":"8AM-10PM"}' },
      { name: "Suez Road Auto Zone", address: "200 Suez Road, Nasr City", city: "Cairo", phone: "+20 2 2678 9012", email: "suezroad@autozone.eg", latitude: "30.0680", longitude: "31.3500", rating: "4.2", reviewCount: 145, openingHours: '{"mon":"9AM-10PM","tue":"9AM-10PM","wed":"9AM-10PM","thu":"9AM-10PM","fri":"2PM-10PM","sat":"9AM-10PM","sun":"10AM-9PM"}' },
      { name: "Smouha Auto Parts", address: "34 Ahmed Zewail St, Smouha", city: "Alexandria", phone: "+20 3 4278 901", email: "smouha@autoparts.eg", latitude: "31.2150", longitude: "29.9420", rating: "4.3", reviewCount: 78, openingHours: '{"mon":"9AM-9PM","tue":"9AM-9PM","wed":"9AM-9PM","thu":"9AM-9PM","fri":"2PM-9PM","sat":"9AM-9PM","sun":"10AM-8PM"}' },
      { name: "Zamalek Car Care", address: "12 Brazil St, Zamalek", city: "Cairo", phone: "+20 2 2737 6543", email: "zamalek@carcare.eg", latitude: "30.0580", longitude: "31.2180", rating: "4.7", reviewCount: 92, openingHours: '{"mon":"8AM-7PM","tue":"8AM-7PM","wed":"8AM-7PM","thu":"8AM-7PM","fri":"Closed","sat":"8AM-7PM","sun":"Closed"}' },
      { name: "Madinaty Auto Center", address: "77 Compounds District, Madinaty", city: "Cairo", phone: "+20 2 2567 8901", email: "madinaty@autocenter.eg", latitude: "30.1070", longitude: "31.3700", rating: "4.5", reviewCount: 56, openingHours: '{"mon":"9AM-9PM","tue":"9AM-9PM","wed":"9AM-9PM","thu":"9AM-9PM","fri":"2PM-9PM","sat":"9AM-9PM","sun":"10AM-8PM"}' },
      { name: "Rehab City Parts", address: "33 Gate 7, Rehab City", city: "Cairo", phone: "+20 2 2601 2345", email: "rehab@cityparts.eg", latitude: "30.0630", longitude: "31.4900", rating: "4.4", reviewCount: 71, openingHours: '{"mon":"9AM-10PM","tue":"9AM-10PM","wed":"9AM-10PM","thu":"9AM-10PM","fri":"2PM-10PM","sat":"9AM-10PM","sun":"10AM-9PM"}' },
      { name: "Fifth Settlement Auto", address: "100 North Teseen St, New Cairo", city: "New Cairo", phone: "+20 2 2618 7654", email: "fifth@settlementauto.eg", latitude: "30.0120", longitude: "31.4350", rating: "4.6", reviewCount: 189, openingHours: '{"mon":"8AM-10PM","tue":"8AM-10PM","wed":"8AM-10PM","thu":"8AM-10PM","fri":"2PM-10PM","sat":"8AM-10PM","sun":"9AM-9PM"}' },
      { name: "Tanta Auto Zone", address: "45 El Gomhoreya St, Tanta", city: "Tanta", phone: "+20 40 3456 789", email: "tanta@autozone.eg", latitude: "30.7865", longitude: "31.0004", rating: "4.1", reviewCount: 38, openingHours: '{"mon":"9AM-9PM","tue":"9AM-9PM","wed":"9AM-9PM","thu":"9AM-9PM","fri":"2PM-9PM","sat":"9AM-9PM","sun":"10AM-8PM"}' },
      { name: "Port Said Marine Parts", address: "12 El Gomhoreya St, Port Said", city: "Port Said", phone: "+20 66 2345 678", email: "portsaid@marineparts.eg", latitude: "31.2565", longitude: "32.2841", rating: "4.0", reviewCount: 29, openingHours: '{"mon":"8AM-8PM","tue":"8AM-8PM","wed":"8AM-8PM","thu":"8AM-8PM","fri":"Closed","sat":"8AM-8PM","sun":"9AM-7PM"}' },
      { name: "Aswan Auto Center", address: "78 Abtal El Tahrir St, Aswan", city: "Aswan", phone: "+20 97 2345 678", email: "aswan@autocenter.eg", latitude: "24.0889", longitude: "32.8998", rating: "3.8", reviewCount: 22, openingHours: '{"mon":"9AM-8PM","tue":"9AM-8PM","wed":"9AM-8PM","thu":"9AM-8PM","fri":"Closed","sat":"9AM-8PM","sun":"9AM-7PM"}' },
      { name: "Luxor Car Parts", address: "23 Karnak St, Luxor", city: "Luxor", phone: "+20 95 2378 901", email: "luxor@carparts.eg", latitude: "25.6872", longitude: "32.6396", rating: "3.9", reviewCount: 18, openingHours: '{"mon":"9AM-8PM","tue":"9AM-8PM","wed":"9AM-8PM","thu":"9AM-8PM","fri":"Closed","sat":"9AM-8PM","sun":"9AM-7PM"}' },
      { name: "Ismailia Speed Parts", address: "55 El Gomhoreya St, Ismailia", city: "Ismailia", phone: "+20 64 2345 678", email: "ismailia@speedparts.eg", latitude: "30.6048", longitude: "32.2723", rating: "4.0", reviewCount: 31, openingHours: '{"mon":"9AM-9PM","tue":"9AM-9PM","wed":"9AM-9PM","thu":"9AM-9PM","fri":"2PM-9PM","sat":"9AM-9PM","sun":"10AM-8PM"}' },
      { name: "Mansoura Auto Mall", address: "100 Gehan St, Mansoura", city: "Mansoura", phone: "+20 50 2341 567", email: "mansoura@automall.eg", latitude: "31.0361", longitude: "31.3615", rating: "4.2", reviewCount: 52, openingHours: '{"mon":"9AM-10PM","tue":"9AM-10PM","wed":"9AM-10PM","thu":"9AM-10PM","fri":"2PM-10PM","sat":"9AM-10PM","sun":"10AM-9PM"}' },
      { name: "Dokki German Auto", address: "16 El Mesaha St, Dokki", city: "Giza", phone: "+20 2 3335 6789", email: "dokki@germanauto.eg", latitude: "30.0395", longitude: "31.2110", rating: "4.5", reviewCount: 87, openingHours: '{"mon":"9AM-8PM","tue":"9AM-8PM","wed":"9AM-8PM","thu":"9AM-8PM","fri":"Closed","sat":"9AM-8PM","sun":"Closed"}' },
      { name: "Hurghada Auto Zone", address: "34 El Nasr Rd, Hurghada", city: "Hurghada", phone: "+20 65 3445 678", email: "hurghada@autozone.eg", latitude: "27.2579", longitude: "33.8116", rating: "4.1", reviewCount: 25, openingHours: '{"mon":"9AM-9PM","tue":"9AM-9PM","wed":"9AM-9PM","thu":"9AM-9PM","fri":"2PM-9PM","sat":"9AM-9PM","sun":"10AM-8PM"}' },
      { name: "Sharm El-Sheikh Car Care", address: "12 Peace Rd, Naama Bay", city: "Sharm El-Sheikh", phone: "+20 69 3660 123", email: "sharm@carcare.eg", latitude: "27.9158", longitude: "34.3300", rating: "4.3", reviewCount: 19, openingHours: '{"mon":"9AM-9PM","tue":"9AM-9PM","wed":"9AM-9PM","thu":"9AM-9PM","fri":"2PM-9PM","sat":"9AM-9PM","sun":"9AM-9PM"}' },
      { name: "Faisal Street Auto Market", address: "200 Faisal St, Giza", city: "Giza", phone: "+20 2 3384 5678", email: "faisal@automarket.eg", latitude: "30.0090", longitude: "31.1900", rating: "4.0", reviewCount: 198, openingHours: '{"mon":"7AM-12AM","tue":"7AM-12AM","wed":"7AM-12AM","thu":"7AM-12AM","fri":"7AM-12AM","sat":"7AM-12AM","sun":"8AM-11PM"}' },
      { name: "Obour City Parts", address: "77 Industrial Zone, Obour City", city: "Qalyubia", phone: "+20 2 4487 6543", email: "obour@cityparts.eg", latitude: "30.2120", longitude: "31.4550", rating: "4.2", reviewCount: 63, openingHours: '{"mon":"9AM-9PM","tue":"9AM-9PM","wed":"9AM-9PM","thu":"9AM-9PM","fri":"2PM-9PM","sat":"9AM-9PM","sun":"10AM-8PM"}' },
    ];
    await db.insert(suppliers).values(supps);
    console.log(`Seeded ${supps.length} suppliers`);
  }

  // ─── Seed Inventory ──────────────────────────────────────────
  const invCount = await db.select({ count: sql<number>`count(*)` }).from(inventory);
  if (invCount[0].count === 0) {
    console.log("Seeding inventory...");
    const allParts = await db.select({ id: spareParts.id, price: spareParts.price }).from(spareParts);
    const allSupps = await db.select({ id: suppliers.id }).from(suppliers);

    const items = [];
    for (const sup of allSupps) {
      const numParts = 15 + Math.floor(Math.random() * 20);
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

  // ─── Seed Problem Part Mappings ─────────────────────────────
  const mapCount = await db.select({ count: sql<number>`count(*)` }).from(problemPartMapping);
  if (mapCount[0].count === 0) {
    console.log("Seeding problem-part mappings...");
    const allProblems = await db.select({ id: problems.id }).from(problems);
    const allParts = await db.select({ id: spareParts.id }).from(spareParts);

    const mappings = [];
    for (const prob of allProblems) {
      const numParts = 3 + Math.floor(Math.random() * 5);
      const shuffled = [...allParts].sort(() => Math.random() - 0.5).slice(0, numParts);
      for (const part of shuffled) {
        mappings.push({ problemId: prob.id, partId: part.id, notes: `Related to ${prob.id}` });
      }
    }
    await db.insert(problemPartMapping).values(mappings);
    console.log(`Seeded ${mappings.length} mappings`);
  }

  console.log("Seed complete!");
}

seed().then(() => process.exit(0)).catch((e: Error) => { console.error(e); process.exit(1); });
