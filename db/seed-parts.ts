// @ts-nocheck
import { getDb } from "../api/queries/connection";
import { spareParts, categories } from "./schema";

async function seedParts() {
  const db = getDb();
  console.log("Seeding spare parts...");

  // Get category IDs
  const cats = await db.select({ id: categories.id, name: categories.name }).from(categories);
  const catMap: Record<string, number> = {};
  for (const c of cats) catMap[c.name] = c.id;

  const parts = [
    // ENGINE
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
    // BRAKES
    { name: "Brake Pad Set (Front)", partNumber: "BPF-001", categoryId: catMap["Brakes"], description: "Ceramic brake pads for front wheels", price: "59.99", oemNumber: "04465-02220" },
    { name: "Brake Pad Set (Rear)", partNumber: "BPR-001", categoryId: catMap["Brakes"], description: "Ceramic brake pads for rear wheels", price: "54.99", oemNumber: "04466-02190" },
    { name: "Brake Disc Rotor (Front)", partNumber: "BDF-001", categoryId: catMap["Brakes"], description: "Ventilated brake disc rotor", price: "79.99", oemNumber: "43512-02270" },
    { name: "Brake Disc Rotor (Rear)", partNumber: "BDR-001", categoryId: catMap["Brakes"], description: "Solid brake disc rotor", price: "69.99", oemNumber: "42431-02190" },
    { name: "Brake Caliper (Front Left)", partNumber: "BCFL-001", categoryId: catMap["Brakes"], description: "Remanufactured brake caliper", price: "149.99", oemNumber: "47750-02240" },
    { name: "Brake Caliper (Front Right)", partNumber: "BCFR-001", categoryId: catMap["Brakes"], description: "Remanufactured brake caliper", price: "149.99", oemNumber: "47730-02240" },
    { name: "Brake Master Cylinder", partNumber: "BMC-001", categoryId: catMap["Brakes"], description: "Brake master cylinder with reservoir", price: "199.99", oemNumber: "47201-0E050" },
    { name: "Brake Booster", partNumber: "BB-001", categoryId: catMap["Brakes"], description: "Vacuum brake booster assembly", price: "299.99", oemNumber: "44610-0E040" },
    { name: "Brake Fluid (1L)", partNumber: "BF-001", categoryId: catMap["Brakes"], description: "DOT 4 synthetic brake fluid", price: "12.99", oemNumber: "08869-0E011" },
    { name: "ABS Sensor (Front Left)", partNumber: "ABS-FL-001", categoryId: catMap["Sensors"], description: "Anti-lock braking system wheel speed sensor", price: "49.99", oemNumber: "89543-0E020" },
    { name: "ABS Sensor (Front Right)", partNumber: "ABS-FR-001", categoryId: catMap["Sensors"], description: "Anti-lock braking system wheel speed sensor", price: "49.99", oemNumber: "89542-0E020" },
    { name: "Brake Hose (Front)", partNumber: "BHF-001", categoryId: catMap["Brakes"], description: "Flexible brake hydraulic hose", price: "24.99", oemNumber: "90947-0E080" },
    { name: "Parking Brake Cable", partNumber: "PBC-001", categoryId: catMap["Brakes"], description: "Rear parking brake cable", price: "39.99", oemNumber: "46420-0E030" },
    { name: "Brake Shoe Set (Rear)", partNumber: "BSR-001", categoryId: catMap["Brakes"], description: "Rear drum brake shoe set", price: "44.99", oemNumber: "04495-0E010" },
    { name: "Brake Drum (Rear)", partNumber: "BD-001", categoryId: catMap["Brakes"], description: "Rear brake drum", price: "64.99", oemNumber: "42431-0E010" },
    // SUSPENSION
    { name: "Shock Absorber (Front)", partNumber: "SAF-001", categoryId: catMap["Suspension"], description: "Gas-charged front shock absorber", price: "119.99", oemNumber: "48510-09J20" },
    { name: "Shock Absorber (Rear)", partNumber: "SAR-001", categoryId: catMap["Suspension"], description: "Gas-charged rear shock absorber", price: "109.99", oemNumber: "48530-09J20" },
    { name: "Strut Assembly (Front Left)", partNumber: "STR-FL-001", categoryId: catMap["Suspension"], description: "Complete strut with coil spring", price: "249.99", oemNumber: "48520-09J20" },
    { name: "Strut Assembly (Front Right)", partNumber: "STR-FR-001", categoryId: catMap["Suspension"], description: "Complete strut with coil spring", price: "249.99", oemNumber: "48510-09J20" },
    { name: "Control Arm (Front Lower Left)", partNumber: "CAFLL-001", categoryId: catMap["Suspension"], description: "Front lower control arm with ball joint", price: "149.99", oemNumber: "48069-0E040" },
    { name: "Control Arm (Front Lower Right)", partNumber: "CAFLR-001", categoryId: catMap["Suspension"], description: "Front lower control arm with ball joint", price: "149.99", oemNumber: "48068-0E040" },
    { name: "Tie Rod End (Outer Left)", partNumber: "TRE-OL-001", categoryId: catMap["Steering"], description: "Outer tie rod end with castle nut", price: "34.99", oemNumber: "45046-09675" },
    { name: "Tie Rod End (Outer Right)", partNumber: "TRE-OR-001", categoryId: catMap["Steering"], description: "Outer tie rod end with castle nut", price: "34.99", oemNumber: "45047-09675" },
    { name: "Sway Bar Link (Front)", partNumber: "SBLF-001", categoryId: catMap["Suspension"], description: "Front stabilizer bar link kit", price: "24.99", oemNumber: "48820-0E010" },
    { name: "Coil Spring (Front)", partNumber: "CSF-001", categoryId: catMap["Suspension"], description: "Heavy-duty front coil spring", price: "89.99", oemNumber: "48131-0E340" },
    { name: "Wheel Bearing (Front)", partNumber: "WBF-001", categoryId: catMap["Suspension"], description: "Front wheel bearing and hub assembly", price: "129.99", oemNumber: "43550-0E040" },
    { name: "Wheel Bearing (Rear)", partNumber: "WBR-001", categoryId: catMap["Suspension"], description: "Rear wheel bearing and hub assembly", price: "119.99", oemNumber: "42450-0E020" },
    // ELECTRICAL
    { name: "Alternator", partNumber: "ALT-001", categoryId: catMap["Electrical"], description: "Remanufactured alternator 120A", price: "249.99", oemNumber: "27060-0P161" },
    { name: "Starter Motor", partNumber: "STM-001", categoryId: catMap["Electrical"], description: "Remanufactured starter motor", price: "199.99", oemNumber: "28100-0P080" },
    { name: "Car Battery (12V 60Ah)", partNumber: "BAT-001", categoryId: catMap["Electrical"], description: "Maintenance-free calcium battery", price: "149.99", oemNumber: "28800-YZZAE" },
    { name: "Headlight Assembly (Left)", partNumber: "HL-L-001", categoryId: catMap["Electrical"], description: "Halogen headlight with motor", price: "299.99", oemNumber: "81150-0E240" },
    { name: "Headlight Assembly (Right)", partNumber: "HL-R-001", categoryId: catMap["Electrical"], description: "Halogen headlight with motor", price: "299.99", oemNumber: "81110-0E240" },
    { name: "Tail Light Assembly (Left)", partNumber: "TL-L-001", categoryId: catMap["Electrical"], description: "LED tail light assembly", price: "249.99", oemNumber: "81560-0E150" },
    { name: "Tail Light Assembly (Right)", partNumber: "TL-R-001", categoryId: catMap["Electrical"], description: "LED tail light assembly", price: "249.99", oemNumber: "81550-0E150" },
    { name: "Ignition Coil (Single)", partNumber: "IC-001", categoryId: catMap["Electrical"], description: "Direct ignition coil", price: "54.99", oemNumber: "90919-02258" },
    { name: "Ignition Coil Set (4pc)", partNumber: "IC-004", categoryId: catMap["Electrical"], description: "Complete ignition coil set", price: "199.99", oemNumber: "90919-02258-4" },
    { name: "Wiring Harness (Engine)", partNumber: "WH-ENG-001", categoryId: catMap["Electrical"], description: "Engine compartment wiring harness", price: "399.99", oemNumber: "82121-0E380" },
    { name: "Fuse Box Assembly", partNumber: "FBA-001", categoryId: catMap["Electrical"], description: "Engine compartment fuse and relay box", price: "179.99", oemNumber: "82620-0E160" },
    { name: "Window Switch (Driver)", partNumber: "WS-DRV-001", categoryId: catMap["Electrical"], description: "Master power window control switch", price: "89.99", oemNumber: "84820-0E080" },
    // COOLING
    { name: "Radiator", partNumber: "RAD-001", categoryId: catMap["Cooling System"], description: "Aluminum core radiator with plastic tanks", price: "229.99", oemNumber: "16400-0P170" },
    { name: "Water Pump", partNumber: "WP-001", categoryId: catMap["Cooling System"], description: "Genuine water pump with gasket", price: "119.99", oemNumber: "16100-09461" },
    { name: "Thermostat", partNumber: "THM-001", categoryId: catMap["Cooling System"], description: "88-degree Celsius thermostat with housing", price: "49.99", oemNumber: "16031-0P061" },
    { name: "Coolant Hose (Upper)", partNumber: "CH-U-001", categoryId: catMap["Cooling System"], description: "Upper radiator coolant hose", price: "34.99", oemNumber: "16571-0P110" },
    { name: "Coolant Hose (Lower)", partNumber: "CH-L-001", categoryId: catMap["Cooling System"], description: "Lower radiator coolant hose", price: "29.99", oemNumber: "16572-0P110" },
    { name: "Coolant Expansion Tank", partNumber: "CET-001", categoryId: catMap["Cooling System"], description: "Coolant reservoir with cap", price: "69.99", oemNumber: "16470-0P060" },
    { name: "Radiator Fan Assembly", partNumber: "RFA-001", categoryId: catMap["Cooling System"], description: "Electric radiator cooling fan with shroud", price: "199.99", oemNumber: "16363-0P220" },
    { name: "Heater Core", partNumber: "HC-001", categoryId: catMap["Cooling System"], description: "Dashboard heater core matrix", price: "179.99", oemNumber: "87107-0E040" },
    { name: "Coolant Temperature Sensor", partNumber: "CTS-001", categoryId: catMap["Sensors"], description: "Engine coolant temperature sender", price: "29.99", oemNumber: "89422-20010" },
    { name: "Radiator Cap", partNumber: "RC-001", categoryId: catMap["Cooling System"], description: "16 PSI pressure radiator cap", price: "14.99", oemNumber: "16401-20353" },
    // TRANSMISSION
    { name: "Clutch Kit", partNumber: "CK-001", categoryId: catMap["Transmission"], description: "Complete clutch kit with disc, pressure plate and bearing", price: "349.99", oemNumber: "31210-0P050" },
    { name: "Transmission Filter Kit", partNumber: "TFK-001", categoryId: catMap["Transmission"], description: "Automatic transmission filter and gasket", price: "49.99", oemNumber: "35303-12050" },
    { name: "Transmission Mount", partNumber: "TM-001", categoryId: catMap["Transmission"], description: "Rubber transmission mount", price: "69.99", oemNumber: "12371-0P080" },
    { name: "CV Axle Shaft (Front Left)", partNumber: "CV-FL-001", categoryId: catMap["Transmission"], description: "Complete CV axle assembly", price: "149.99", oemNumber: "43420-06700" },
    { name: "CV Axle Shaft (Front Right)", partNumber: "CV-FR-001", categoryId: catMap["Transmission"], description: "Complete CV axle assembly", price: "149.99", oemNumber: "43410-06700" },
    { name: "CV Joint Boot Kit", partNumber: "CVB-001", categoryId: catMap["Transmission"], description: "CV boot kit with clamps and grease", price: "24.99", oemNumber: "04438-0E010" },
    { name: "Transmission Fluid (4L)", partNumber: "ATF-001", categoryId: catMap["Transmission"], description: "Synthetic ATF WS fluid", price: "59.99", oemNumber: "00289-ATFWS" },
    { name: "Shift Cable", partNumber: "SC-001", categoryId: catMap["Transmission"], description: "Automatic transmission shift cable", price: "89.99", oemNumber: "33820-0E080" },
    // EXHAUST
    { name: "Catalytic Converter", partNumber: "CC-001", categoryId: catMap["Exhaust"], description: "Direct-fit catalytic converter", price: "499.99", oemNumber: "17410-0P040" },
    { name: "Muffler Assembly", partNumber: "MUF-001", categoryId: catMap["Exhaust"], description: "Rear muffler with tailpipe", price: "249.99", oemNumber: "17430-0E200" },
    { name: "Exhaust Manifold", partNumber: "EM-001", categoryId: catMap["Exhaust"], description: "Cast iron exhaust manifold with gasket", price: "299.99", oemNumber: "17140-0P020" },
    { name: "Oxygen Sensor (Bank 1)", partNumber: "O2-B1-001", categoryId: catMap["Sensors"], description: "Pre-cat oxygen sensor bank 1", price: "94.99", oemNumber: "89467-0E050" },
    { name: "Exhaust Pipe (Center)", partNumber: "EP-C-001", categoryId: catMap["Exhaust"], description: "Center exhaust resonator pipe", price: "129.99", oemNumber: "17420-0E120" },
    { name: "Exhaust Flex Pipe", partNumber: "EFP-001", categoryId: catMap["Exhaust"], description: "Stainless steel flex pipe section", price: "79.99", oemNumber: "17420-0E040" },
    { name: "Exhaust Hanger (Rubber)", partNumber: "EH-001", categoryId: catMap["Exhaust"], description: "Rubber exhaust mount hanger", price: "9.99", oemNumber: "17565-0E010" },
    { name: "EGR Valve", partNumber: "EGR-001", categoryId: catMap["Exhaust"], description: "Exhaust gas recirculation valve", price: "199.99", oemNumber: "25620-0P080" },
  ];

  for (let i = 0; i < parts.length; i += 20) {
    const batch = parts.slice(i, i + 20);
    await db.insert(spareParts).values(batch);
    console.log(`  Inserted batch ${i / 20 + 1} (${batch.length} parts)`);
  }

  console.log(`Seeded ${parts.length} parts`);
}

seedParts().then(() => process.exit(0)).catch((e: Error) => { console.error(e); process.exit(1); });
