// @ts-nocheck
import { getDb } from "../api/queries/connection";
import {
  carMakes,
  carModels,
  categories,
  spareParts,
  problems,
  problemPartMapping,
  suppliers,
  inventory,
} from "./schema";

async function seed() {
  const db = getDb();
  console.log("Seeding database...");

  // ─── Car Makes ──────────────────────────────────────────────────
  console.log("Seeding car makes...");
  const makes = await db.insert(carMakes).values([
    { name: "Toyota", country: "Japan" },
    { name: "Honda", country: "Japan" },
    { name: "BMW", country: "Germany" },
    { name: "Mercedes-Benz", country: "Germany" },
    { name: "Ford", country: "USA" },
    { name: "Chevrolet", country: "USA" },
    { name: "Hyundai", country: "South Korea" },
    { name: "Nissan", country: "Japan" },
    { name: "Volkswagen", country: "Germany" },
    { name: "Audi", country: "Germany" },
    { name: "Kia", country: "South Korea" },
    { name: "Mazda", country: "Japan" },
    { name: "Peugeot", country: "France" },
    { name: "Renault", country: "France" },
  ]).$returningId();

  // ─── Car Models ─────────────────────────────────────────────────
  console.log("Seeding car models...");
  const toyotaId = makes[0].id;
  const hondaId = makes[1].id;
  const bmwId = makes[2].id;
  const mercedesId = makes[3].id;
  const fordId = makes[4].id;
  const chevyId = makes[5].id;
  const hyundaiId = makes[6].id;
  const nissanId = makes[7].id;
  const vwId = makes[8].id;
  const audiId = makes[9].id;
  const kiaId = makes[10].id;
  const mazdaId = makes[11].id;
  const peugeotId = makes[12].id;

  await db.insert(carModels).values([
    // Toyota
    { makeId: toyotaId, name: "Corolla", yearFrom: 2010, yearTo: 2025, engineType: "1.8L Inline-4", bodyType: "Sedan" },
    { makeId: toyotaId, name: "Camry", yearFrom: 2010, yearTo: 2025, engineType: "2.5L Inline-4", bodyType: "Sedan" },
    { makeId: toyotaId, name: "RAV4", yearFrom: 2010, yearTo: 2025, engineType: "2.5L Inline-4", bodyType: "SUV" },
    { makeId: toyotaId, name: "Hilux", yearFrom: 2010, yearTo: 2025, engineType: "2.8L Diesel", bodyType: "Pickup" },
    // Honda
    { makeId: hondaId, name: "Civic", yearFrom: 2010, yearTo: 2025, engineType: "1.5L Turbo", bodyType: "Sedan" },
    { makeId: hondaId, name: "Accord", yearFrom: 2010, yearTo: 2025, engineType: "2.0L Turbo", bodyType: "Sedan" },
    { makeId: hondaId, name: "CR-V", yearFrom: 2010, yearTo: 2025, engineType: "1.5L Turbo", bodyType: "SUV" },
    // BMW
    { makeId: bmwId, name: "3 Series", yearFrom: 2010, yearTo: 2025, engineType: "2.0L Turbo", bodyType: "Sedan" },
    { makeId: bmwId, name: "5 Series", yearFrom: 2010, yearTo: 2025, engineType: "3.0L Inline-6", bodyType: "Sedan" },
    { makeId: bmwId, name: "X5", yearFrom: 2010, yearTo: 2025, engineType: "3.0L Inline-6", bodyType: "SUV" },
    // Mercedes
    { makeId: mercedesId, name: "C-Class", yearFrom: 2010, yearTo: 2025, engineType: "2.0L Turbo", bodyType: "Sedan" },
    { makeId: mercedesId, name: "E-Class", yearFrom: 2010, yearTo: 2025, engineType: "3.0L V6", bodyType: "Sedan" },
    { makeId: mercedesId, name: "GLC", yearFrom: 2015, yearTo: 2025, engineType: "2.0L Turbo", bodyType: "SUV" },
    // Ford
    { makeId: fordId, name: "Focus", yearFrom: 2010, yearTo: 2022, engineType: "1.6L Inline-4", bodyType: "Hatchback" },
    { makeId: fordId, name: "Fusion", yearFrom: 2010, yearTo: 2020, engineType: "2.5L Inline-4", bodyType: "Sedan" },
    { makeId: fordId, name: "Explorer", yearFrom: 2010, yearTo: 2025, engineType: "3.5L V6", bodyType: "SUV" },
    // Chevrolet
    { makeId: chevyId, name: "Cruze", yearFrom: 2010, yearTo: 2019, engineType: "1.4L Turbo", bodyType: "Sedan" },
    { makeId: chevyId, name: "Malibu", yearFrom: 2010, yearTo: 2025, engineType: "1.5L Turbo", bodyType: "Sedan" },
    // Hyundai
    { makeId: hyundaiId, name: "Elantra", yearFrom: 2010, yearTo: 2025, engineType: "2.0L Inline-4", bodyType: "Sedan" },
    { makeId: hyundaiId, name: "Tucson", yearFrom: 2010, yearTo: 2025, engineType: "2.5L Inline-4", bodyType: "SUV" },
    { makeId: hyundaiId, name: "Santa Fe", yearFrom: 2010, yearTo: 2025, engineType: "2.5L Inline-4", bodyType: "SUV" },
    // Nissan
    { makeId: nissanId, name: "Sentra", yearFrom: 2010, yearTo: 2025, engineType: "2.0L Inline-4", bodyType: "Sedan" },
    { makeId: nissanId, name: "Altima", yearFrom: 2010, yearTo: 2025, engineType: "2.5L Inline-4", bodyType: "Sedan" },
    { makeId: nissanId, name: "X-Trail", yearFrom: 2010, yearTo: 2025, engineType: "2.5L Inline-4", bodyType: "SUV" },
    // VW
    { makeId: vwId, name: "Golf", yearFrom: 2010, yearTo: 2024, engineType: "1.4L Turbo", bodyType: "Hatchback" },
    { makeId: vwId, name: "Passat", yearFrom: 2010, yearTo: 2022, engineType: "2.0L Turbo", bodyType: "Sedan" },
    { makeId: vwId, name: "Tiguan", yearFrom: 2010, yearTo: 2025, engineType: "2.0L Turbo", bodyType: "SUV" },
    // Audi
    { makeId: audiId, name: "A4", yearFrom: 2010, yearTo: 2025, engineType: "2.0L Turbo", bodyType: "Sedan" },
    { makeId: audiId, name: "Q5", yearFrom: 2010, yearTo: 2025, engineType: "2.0L Turbo", bodyType: "SUV" },
    // Kia
    { makeId: kiaId, name: "Cerato", yearFrom: 2010, yearTo: 2025, engineType: "2.0L Inline-4", bodyType: "Sedan" },
    { makeId: kiaId, name: "Sportage", yearFrom: 2010, yearTo: 2025, engineType: "2.5L Inline-4", bodyType: "SUV" },
    // Mazda
    { makeId: mazdaId, name: "Mazda3", yearFrom: 2010, yearTo: 2025, engineType: "2.5L Inline-4", bodyType: "Sedan" },
    { makeId: mazdaId, name: "CX-5", yearFrom: 2013, yearTo: 2025, engineType: "2.5L Inline-4", bodyType: "SUV" },
    // Peugeot
    { makeId: peugeotId, name: "3008", yearFrom: 2010, yearTo: 2025, engineType: "1.6L Turbo", bodyType: "SUV" },
  ]);

  // ─── Categories ─────────────────────────────────────────────────
  console.log("Seeding categories...");
  const cats = await db.insert(categories).values([
    { name: "Engine", icon: "cog", description: "Engine components and assemblies" },
    { name: "Brakes", icon: "circle-dot", description: "Brake pads, rotors, calipers and hydraulic systems" },
    { name: "Suspension", icon: "arrow-up-down", description: "Shocks, struts, control arms and springs" },
    { name: "Electrical", icon: "zap", description: "Alternators, starters, wiring and sensors" },
    { name: "Cooling System", icon: "droplets", description: "Radiators, water pumps, thermostats and hoses" },
    { name: "Transmission", icon: "settings", description: "Gearboxes, clutches and drivetrain components" },
    { name: "Exhaust", icon: "wind", description: "Exhaust pipes, mufflers and catalytic converters" },
    { name: "Body Parts", icon: "car", description: "Bumpers, fenders, doors and panels" },
    { name: "Interior", icon: "sofa", description: "Seats, dashboards, trim and accessories" },
    { name: "Filters", icon: "filter", description: "Oil, air, fuel and cabin filters" },
    { name: "Belts & Hoses", icon: "link", description: "Timing belts, serpentine belts and hoses" },
    { name: "Sensors", icon: "activity", description: "Oxygen, temperature, pressure and position sensors" },
    { name: "Fuel System", icon: "fuel", description: "Fuel pumps, injectors, tanks and lines" },
    { name: "Steering", icon: "navigation", description: "Power steering pumps, racks and tie rods" },
    { name: "AC & Heating", icon: "thermometer", description: "Compressors, condensers, evaporators and heaters" },
  ]).$returningId();

  const engineCat = cats[0].id;
  const brakesCat = cats[1].id;
  const suspensionCat = cats[2].id;
  const electricalCat = cats[3].id;
  const coolingCat = cats[4].id;
  const transmissionCat = cats[5].id;
  const exhaustCat = cats[6].id;
  const bodyCat = cats[7].id;
  const interiorCat = cats[8].id;
  const filtersCat = cats[9].id;
  const beltsCat = cats[10].id;
  const sensorsCat = cats[11].id;
  const fuelCat = cats[12].id;
  const steeringCat = cats[13].id;
  const acCat = cats[14].id;

  // ─── Spare Parts (100+) ─────────────────────────────────────────
  console.log("Seeding spare parts...");
  const parts = await db.insert(spareParts).values([
    // ENGINE (20 parts)
    { name: "Engine Oil Filter", partNumber: "EOF-001", categoryId: filtersCat, description: "High-quality oil filter for engine protection", price: "15.99", oemNumber: "90915-YZZE1" },
    { name: "Spark Plug Set (4pc)", partNumber: "SPK-001", categoryId: engineCat, description: "Iridium spark plugs for optimal ignition", price: "45.99", oemNumber: "90919-01247" },
    { name: "Engine Mount (Front)", partNumber: "EMF-001", categoryId: engineCat, description: "Hydraulic engine mount reduces vibrations", price: "89.99", oemNumber: "12361-0H110" },
    { name: "Timing Chain Kit", partNumber: "TCK-001", categoryId: engineCat, description: "Complete timing chain set with guides and tensioner", price: "189.99", oemNumber: "13506-22030" },
    { name: "Cylinder Head Gasket", partNumber: "CHG-001", categoryId: engineCat, description: "MLS multi-layer steel head gasket", price: "129.99", oemNumber: "11115-28012" },
    { name: "Piston Ring Set", partNumber: "PRS-001", categoryId: engineCat, description: "Standard size piston rings", price: "79.99", oemNumber: "13011-0P011" },
    { name: "Camshaft Position Sensor", partNumber: "CPS-001", categoryId: sensorsCat, description: "Detects camshaft position for timing control", price: "54.99", oemNumber: "90919-05060" },
    { name: "Crankshaft Position Sensor", partNumber: "CRS-001", categoryId: sensorsCat, description: "Monitors crankshaft rotation speed and position", price: "59.99", oemNumber: "90919-05070" },
    { name: "Valve Cover Gasket", partNumber: "VCG-001", categoryId: engineCat, description: "Rubber valve cover gasket set", price: "34.99", oemNumber: "11213-0P010" },
    { name: "Intake Manifold Gasket", partNumber: "IMG-001", categoryId: engineCat, description: "Intake manifold gasket set", price: "42.99", oemNumber: "17176-31040" },
    { name: "Oil Pan Gasket", partNumber: "OPG-001", categoryId: engineCat, description: "Oil pan gasket with RTV sealant", price: "28.99", oemNumber: "12151-0P012" },
    { name: "Engine Oil Pump", partNumber: "EOP-001", categoryId: engineCat, description: "High-pressure engine oil pump", price: "149.99", oemNumber: "15100-0P010" },
    { name: "Connecting Rod Bearing Set", partNumber: "CRB-001", categoryId: engineCat, description: "Standard size connecting rod bearings", price: "69.99", oemNumber: "13041-0P011" },
    { name: "Main Bearing Set", partNumber: "MBS-001", categoryId: engineCat, description: "Crankshaft main bearing set", price: "89.99", oemNumber: "11071-0P011" },
    { name: "Throttle Body", partNumber: "TB-001", categoryId: engineCat, description: "Electronic throttle body assembly", price: "299.99", oemNumber: "22030-0P010" },
    { name: "Mass Air Flow Sensor", partNumber: "MAF-001", categoryId: sensorsCat, description: "Measures incoming air for fuel injection", price: "124.99", oemNumber: "22204-0P010" },
    { name: "Oxygen Sensor (Upstream)", partNumber: "O2U-001", categoryId: sensorsCat, description: "Pre-catalytic converter O2 sensor", price: "94.99", oemNumber: "89467-0E040" },
    { name: "Oxygen Sensor (Downstream)", partNumber: "O2D-001", categoryId: sensorsCat, description: "Post-catalytic converter O2 sensor", price: "89.99", oemNumber: "89465-0E040" },
    { name: "Engine Control Module", partNumber: "ECM-001", categoryId: electricalCat, description: "Remanufactured engine control unit", price: "599.99", oemNumber: "89661-0E240" },
    { name: "Knock Sensor", partNumber: "KS-001", categoryId: sensorsCat, description: "Detects engine knocking and pre-detonation", price: "64.99", oemNumber: "89615-20090" },

    // BRAKES (15 parts)
    { name: "Brake Pad Set (Front)", partNumber: "BPF-001", categoryId: brakesCat, description: "Ceramic brake pads for front wheels", price: "59.99", oemNumber: "04465-02220" },
    { name: "Brake Pad Set (Rear)", partNumber: "BPR-001", categoryId: brakesCat, description: "Ceramic brake pads for rear wheels", price: "54.99", oemNumber: "04466-02190" },
    { name: "Brake Disc Rotor (Front)", partNumber: "BDF-001", categoryId: brakesCat, description: "Ventilated brake disc rotor", price: "79.99", oemNumber: "43512-02270" },
    { name: "Brake Disc Rotor (Rear)", partNumber: "BDR-001", categoryId: brakesCat, description: "Solid brake disc rotor", price: "69.99", oemNumber: "42431-02190" },
    { name: "Brake Caliper (Front Left)", partNumber: "BCFL-001", categoryId: brakesCat, description: "Remanufactured brake caliper", price: "149.99", oemNumber: "47750-02240" },
    { name: "Brake Caliper (Front Right)", partNumber: "BCFR-001", categoryId: brakesCat, description: "Remanufactured brake caliper", price: "149.99", oemNumber: "47730-02240" },
    { name: "Brake Master Cylinder", partNumber: "BMC-001", categoryId: brakesCat, description: "Brake master cylinder with reservoir", price: "199.99", oemNumber: "47201-0E050" },
    { name: "Brake Booster", partNumber: "BB-001", categoryId: brakesCat, description: "Vacuum brake booster assembly", price: "299.99", oemNumber: "44610-0E040" },
    { name: "Brake Fluid (1L)", partNumber: "BF-001", categoryId: brakesCat, description: "DOT 4 synthetic brake fluid", price: "12.99", oemNumber: "08869-0E011" },
    { name: "ABS Sensor (Front Left)", partNumber: "ABS-FL-001", categoryId: sensorsCat, description: "Anti-lock braking system wheel speed sensor", price: "49.99", oemNumber: "89543-0E020" },
    { name: "ABS Sensor (Front Right)", partNumber: "ABS-FR-001", categoryId: sensorsCat, description: "Anti-lock braking system wheel speed sensor", price: "49.99", oemNumber: "89542-0E020" },
    { name: "Brake Hose (Front)", partNumber: "BHF-001", categoryId: brakesCat, description: "Flexible brake hydraulic hose", price: "24.99", oemNumber: "90947-0E080" },
    { name: "Parking Brake Cable", partNumber: "PBC-001", categoryId: brakesCat, description: "Rear parking brake cable", price: "39.99", oemNumber: "46420-0E030" },
    { name: "Brake Shoe Set (Rear)", partNumber: "BSR-001", categoryId: brakesCat, description: "Rear drum brake shoe set", price: "44.99", oemNumber: "04495-0E010" },
    { name: "Brake Drum (Rear)", partNumber: "BD-001", categoryId: brakesCat, description: "Rear brake drum", price: "64.99", oemNumber: "42431-0E010" },

    // SUSPENSION (12 parts)
    { name: "Shock Absorber (Front)", partNumber: "SAF-001", categoryId: suspensionCat, description: "Gas-charged front shock absorber", price: "119.99", oemNumber: "48510-09J20" },
    { name: "Shock Absorber (Rear)", partNumber: "SAR-001", categoryId: suspensionCat, description: "Gas-charged rear shock absorber", price: "109.99", oemNumber: "48530-09J20" },
    { name: "Strut Assembly (Front Left)", partNumber: "STR-FL-001", categoryId: suspensionCat, description: "Complete strut with coil spring", price: "249.99", oemNumber: "48520-09J20" },
    { name: "Strut Assembly (Front Right)", partNumber: "STR-FR-001", categoryId: suspensionCat, description: "Complete strut with coil spring", price: "249.99", oemNumber: "48510-09J20" },
    { name: "Control Arm (Front Lower Left)", partNumber: "CAFLL-001", categoryId: suspensionCat, description: "Front lower control arm with ball joint", price: "149.99", oemNumber: "48069-0E040" },
    { name: "Control Arm (Front Lower Right)", partNumber: "CAFLR-001", categoryId: suspensionCat, description: "Front lower control arm with ball joint", price: "149.99", oemNumber: "48068-0E040" },
    { name: "Tie Rod End (Outer Left)", partNumber: "TRE-OL-001", categoryId: steeringCat, description: "Outer tie rod end with castle nut", price: "34.99", oemNumber: "45046-09675" },
    { name: "Tie Rod End (Outer Right)", partNumber: "TRE-OR-001", categoryId: steeringCat, description: "Outer tie rod end with castle nut", price: "34.99", oemNumber: "45047-09675" },
    { name: "Sway Bar Link (Front)", partNumber: "SBLF-001", categoryId: suspensionCat, description: "Front stabilizer bar link kit", price: "24.99", oemNumber: "48820-0E010" },
    { name: "Coil Spring (Front)", partNumber: "CSF-001", categoryId: suspensionCat, description: "Heavy-duty front coil spring", price: "89.99", oemNumber: "48131-0E340" },
    { name: "Wheel Bearing (Front)", partNumber: "WBF-001", categoryId: suspensionCat, description: "Front wheel bearing and hub assembly", price: "129.99", oemNumber: "43550-0E040" },
    { name: "Wheel Bearing (Rear)", partNumber: "WBR-001", categoryId: suspensionCat, description: "Rear wheel bearing and hub assembly", price: "119.99", oemNumber: "42450-0E020" },

    // ELECTRICAL (12 parts)
    { name: "Alternator", partNumber: "ALT-001", categoryId: electricalCat, description: "Remanufactured alternator 120A", price: "249.99", oemNumber: "27060-0P161" },
    { name: "Starter Motor", partNumber: "STM-001", categoryId: electricalCat, description: "Remanufactured starter motor", price: "199.99", oemNumber: "28100-0P080" },
    { name: "Car Battery (12V 60Ah)", partNumber: "BAT-001", categoryId: electricalCat, description: "Maintenance-free calcium battery", price: "149.99", oemNumber: "28800-YZZAE" },
    { name: "Headlight Assembly (Left)", partNumber: "HL-L-001", categoryId: electricalCat, description: "Halogen headlight with motor", price: "299.99", oemNumber: "81150-0E240" },
    { name: "Headlight Assembly (Right)", partNumber: "HL-R-001", categoryId: electricalCat, description: "Halogen headlight with motor", price: "299.99", oemNumber: "81110-0E240" },
    { name: "Tail Light Assembly (Left)", partNumber: "TL-L-001", categoryId: electricalCat, description: "LED tail light assembly", price: "249.99", oemNumber: "81560-0E150" },
    { name: "Tail Light Assembly (Right)", partNumber: "TL-R-001", categoryId: electricalCat, description: "LED tail light assembly", price: "249.99", oemNumber: "81550-0E150" },
    { name: "Ignition Coil (Single)", partNumber: "IC-001", categoryId: electricalCat, description: "Direct ignition coil", price: "54.99", oemNumber: "90919-02258" },
    { name: "Ignition Coil Set (4pc)", partNumber: "IC-004", categoryId: electricalCat, description: "Complete ignition coil set", price: "199.99", oemNumber: "90919-02258-4" },
    { name: "Wiring Harness (Engine)", partNumber: "WH-ENG-001", categoryId: electricalCat, description: "Engine compartment wiring harness", price: "399.99", oemNumber: "82121-0E380" },
    { name: "Fuse Box Assembly", partNumber: "FBA-001", categoryId: electricalCat, description: "Engine compartment fuse and relay box", price: "179.99", oemNumber: "82620-0E160" },
    { name: "Window Switch (Driver)", partNumber: "WS-DRV-001", categoryId: electricalCat, description: "Master power window control switch", price: "89.99", oemNumber: "84820-0E080" },

    // COOLING SYSTEM (10 parts)
    { name: "Radiator", partNumber: "RAD-001", categoryId: coolingCat, description: "Aluminum core radiator with plastic tanks", price: "229.99", oemNumber: "16400-0P170" },
    { name: "Water Pump", partNumber: "WP-001", categoryId: coolingCat, description: "Genuine water pump with gasket", price: "119.99", oemNumber: "16100-09461" },
    { name: "Thermostat", partNumber: "THM-001", categoryId: coolingCat, description: "88-degree Celsius thermostat with housing", price: "49.99", oemNumber: "16031-0P061" },
    { name: "Coolant Hose (Upper)", partNumber: "CH-U-001", categoryId: coolingCat, description: "Upper radiator coolant hose", price: "34.99", oemNumber: "16571-0P110" },
    { name: "Coolant Hose (Lower)", partNumber: "CH-L-001", categoryId: coolingCat, description: "Lower radiator coolant hose", price: "29.99", oemNumber: "16572-0P110" },
    { name: "Coolant Expansion Tank", partNumber: "CET-001", categoryId: coolingCat, description: "Coolant reservoir with cap", price: "69.99", oemNumber: "16470-0P060" },
    { name: "Radiator Fan Assembly", partNumber: "RFA-001", categoryId: coolingCat, description: "Electric radiator cooling fan with shroud", price: "199.99", oemNumber: "16363-0P220" },
    { name: "Heater Core", partNumber: "HC-001", categoryId: coolingCat, description: "Dashboard heater core matrix", price: "179.99", oemNumber: "87107-0E040" },
    { name: "Coolant Temperature Sensor", partNumber: "CTS-001", categoryId: sensorsCat, description: "Engine coolant temperature sender", price: "29.99", oemNumber: "89422-20010" },
    { name: "Radiator Cap", partNumber: "RC-001", categoryId: coolingCat, description: "16 PSI pressure radiator cap", price: "14.99", oemNumber: "16401-20353" },

    // TRANSMISSION (8 parts)
    { name: "Clutch Kit", partNumber: "CK-001", categoryId: transmissionCat, description: "Complete clutch kit with disc, pressure plate and bearing", price: "349.99", oemNumber: "31210-0P050" },
    { name: "Transmission Filter Kit", partNumber: "TFK-001", categoryId: transmissionCat, description: "Automatic transmission filter and gasket", price: "49.99", oemNumber: "35303-12050" },
    { name: "Transmission Mount", partNumber: "TM-001", categoryId: transmissionCat, description: "Rubber transmission mount", price: "69.99", oemNumber: "12371-0P080" },
    { name: "CV Axle Shaft (Front Left)", partNumber: "CV-FL-001", categoryId: transmissionCat, description: "Complete CV axle assembly", price: "149.99", oemNumber: "43420-06700" },
    { name: "CV Axle Shaft (Front Right)", partNumber: "CV-FR-001", categoryId: transmissionCat, description: "Complete CV axle assembly", price: "149.99", oemNumber: "43410-06700" },
    { name: "CV Joint Boot Kit", partNumber: "CVB-001", categoryId: transmissionCat, description: "CV boot kit with clamps and grease", price: "24.99", oemNumber: "04438-0E010" },
    { name: "Transmission Fluid (4L)", partNumber: "ATF-001", categoryId: transmissionCat, description: "Synthetic ATF WS fluid", price: "59.99", oemNumber: "00289-ATFWS" },
    { name: "Shift Cable", partNumber: "SC-001", categoryId: transmissionCat, description: "Automatic transmission shift cable", price: "89.99", oemNumber: "33820-0E080" },

    // EXHAUST (8 parts)
    { name: "Catalytic Converter", partNumber: "CC-001", categoryId: exhaustCat, description: "Direct-fit catalytic converter", price: "499.99", oemNumber: "17410-0P040" },
    { name: "Muffler Assembly", partNumber: "MUF-001", categoryId: exhaustCat, description: "Rear muffler with tailpipe", price: "249.99", oemNumber: "17430-0E200" },
    { name: "Exhaust Manifold", partNumber: "EM-001", categoryId: exhaustCat, description: "Cast iron exhaust manifold with gasket", price: "299.99", oemNumber: "17140-0P020" },
    { name: "Oxygen Sensor (Bank 1)", partNumber: "O2-B1-001", categoryId: sensorsCat, description: "Pre-cat oxygen sensor bank 1", price: "94.99", oemNumber: "89467-0E050" },
    { name: "Exhaust Pipe (Center)", partNumber: "EP-C-001", categoryId: exhaustCat, description: "Center exhaust resonator pipe", price: "129.99", oemNumber: "17420-0E120" },
    { name: "Exhaust Flex Pipe", partNumber: "EFP-001", categoryId: exhaustCat, description: "Stainless steel flex pipe section", price: "79.99", oemNumber: "17420-0E040" },
    { name: "Exhaust Hanger (Rubber)", partNumber: "EH-001", categoryId: exhaustCat, description: "Rubber exhaust mount hanger", price: "9.99", oemNumber: "17565-0E010" },
    { name: "EGR Valve", partNumber: "EGR-001", categoryId: exhaustCat, description: "Exhaust gas recirculation valve", price: "199.99", oemNumber: "25620-0P080" },

    // BODY PARTS (8 parts)
    { name: "Front Bumper Cover", partNumber: "FBC-001", categoryId: bodyCat, description: "Primed front bumper cover", price: "399.99", oemNumber: "52119-0E919" },
    { name: "Rear Bumper Cover", partNumber: "RBC-001", categoryId: bodyCat, description: "Primed rear bumper cover", price: "349.99", oemNumber: "52159-0E919" },
    { name: "Front Fender (Left)", partNumber: "FF-L-001", categoryId: bodyCat, description: "Primed front fender panel", price: "299.99", oemNumber: "53812-0E060" },
    { name: "Front Fender (Right)", partNumber: "FF-R-001", categoryId: bodyCat, description: "Primed front fender panel", price: "299.99", oemNumber: "53811-0E060" },
    { name: "Hood Panel", partNumber: "HP-001", categoryId: bodyCat, description: "Primed hood panel assembly", price: "499.99", oemNumber: "53301-0E090" },
    { name: "Trunk Lid", partNumber: "TL-001", categoryId: bodyCat, description: "Primed trunk lid assembly", price: "449.99", oemNumber: "64401-0E060" },
    { name: "Side Mirror (Left)", partNumber: "SM-L-001", categoryId: bodyCat, description: "Power folding side mirror with heater", price: "249.99", oemNumber: "87940-0E200" },
    { name: "Side Mirror (Right)", partNumber: "SM-R-001", categoryId: bodyCat, description: "Power folding side mirror with heater", price: "249.99", oemNumber: "87910-0E200" },

    // INTERIOR (8 parts)
    { name: "Floor Mat Set", partNumber: "FMS-001", categoryId: interiorCat, description: "All-weather rubber floor mats (4pc)", price: "89.99", oemNumber: "PT908-02170" },
    { name: "Seat Cover Set", partNumber: "SCS-001", categoryId: interiorCat, description: "Neoprene waterproof seat covers", price: "199.99", oemNumber: "PT748-02140" },
    { name: "Steering Wheel Cover", partNumber: "SWC-001", categoryId: interiorCat, description: "Leather steering wheel cover", price: "34.99", oemNumber: "PT900-00140" },
    { name: "Dashboard Cover", partNumber: "DC-001", categoryId: interiorCat, description: "Velour dashboard cover protector", price: "44.99", oemNumber: "PT942-0E006" },
    { name: "Door Sill Protector Set", partNumber: "DSP-001", categoryId: interiorCat, description: "Stainless steel door sill guards", price: "59.99", oemNumber: "PT922-02140" },
    { name: "Cargo Tray", partNumber: "CT-001", categoryId: interiorCat, description: "Rubber cargo area liner", price: "79.99", oemNumber: "PT908-02171" },
    { name: "Sun Shade", partNumber: "SS-001", categoryId: interiorCat, description: "Foldable windshield sun shade", price: "24.99", oemNumber: "PT310-00040" },
    { name: "Air Freshener (OEM)", partNumber: "AF-001", categoryId: interiorCat, description: "Original scent cabin air freshener", price: "9.99", oemNumber: "PT296-0E007" },

    // FILTERS (6 parts)
    { name: "Air Filter", partNumber: "AFIL-001", categoryId: filtersCat, description: "Engine air intake filter", price: "24.99", oemNumber: "17801-0P070" },
    { name: "Cabin Air Filter", partNumber: "CAF-001", categoryId: filtersCat, description: "Pollen and dust cabin filter", price: "19.99", oemNumber: "87139-0P010" },
    { name: "Fuel Filter", partNumber: "FFIL-001", categoryId: filtersCat, description: "In-line fuel filter", price: "34.99", oemNumber: "23300-0P020" },
    { name: "Transmission Filter", partNumber: "TFIL-001", categoryId: filtersCat, description: "ATF internal filter", price: "29.99", oemNumber: "35303-12040" },
    { name: "Oil Filter (Performance)", partNumber: "EOF-P-001", categoryId: filtersCat, description: "High-flow racing oil filter", price: "24.99", oemNumber: "90915-20004" },
    { name: "Air Filter (Performance)", partNumber: "AFIL-P-001", categoryId: filtersCat, description: "High-flow K&N style air filter", price: "69.99", oemNumber: "17801-0P071" },

    // BELTS & HOSES (6 parts)
    { name: "Serpentine Belt", partNumber: "SB-001", categoryId: beltsCat, description: "Multi-rib drive belt", price: "34.99", oemNumber: "90916-02565" },
    { name: "Timing Belt", partNumber: "TB-001", categoryId: beltsCat, description: "Rubber timing belt with teeth", price: "89.99", oemNumber: "13568-19066" },
    { name: "Belt Tensioner", partNumber: "BT-001", categoryId: beltsCat, description: "Automatic belt tensioner with pulley", price: "79.99", oemNumber: "16620-0P011" },
    { name: "Idler Pulley", partNumber: "IP-001", categoryId: beltsCat, description: "Smooth idler pulley bearing", price: "39.99", oemNumber: "16603-0P011" },
    { name: "Power Steering Hose (Pressure)", partNumber: "PSH-P-001", categoryId: beltsCat, description: "High-pressure power steering line", price: "89.99", oemNumber: "44410-0E070" },
    { name: "Power Steering Hose (Return)", partNumber: "PSH-R-001", categoryId: beltsCat, description: "Low-pressure power steering return line", price: "54.99", oemNumber: "44416-0E050" },

    // FUEL SYSTEM (6 parts)
    { name: "Fuel Pump Assembly", partNumber: "FPA-001", categoryId: fuelCat, description: "In-tank electric fuel pump module", price: "249.99", oemNumber: "77020-0E040" },
    { name: "Fuel Injector (Single)", partNumber: "FI-001", categoryId: fuelCat, description: "Direct fuel injector nozzle", price: "94.99", oemNumber: "23250-0P090" },
    { name: "Fuel Injector Set (4pc)", partNumber: "FI-004", categoryId: fuelCat, description: "Complete fuel injector set", price: "349.99", oemNumber: "23250-0P090-4" },
    { name: "Fuel Filter Assembly", partNumber: "FFA-001", categoryId: fuelCat, description: "Complete fuel filter housing", price: "129.99", oemNumber: "77024-0E040" },
    { name: "Fuel Pressure Regulator", partNumber: "FPR-001", categoryId: fuelCat, description: "Fuel rail pressure regulator", price: "89.99", oemNumber: "23280-22010" },
    { name: "Throttle Position Sensor", partNumber: "TPS-001", categoryId: sensorsCat, description: "Monitors throttle valve angle", price: "64.99", oemNumber: "89452-0E010" },

    // STEERING (4 parts)
    { name: "Power Steering Pump", partNumber: "PSP-001", categoryId: steeringCat, description: "Hydraulic power steering pump", price: "249.99", oemNumber: "44310-0E030" },
    { name: "Steering Rack Assembly", partNumber: "SRA-001", categoryId: steeringCat, description: "Complete power steering rack with tie rods", price: "599.99", oemNumber: "44250-0E020" },
    { name: "Steering Column Shaft", partNumber: "SCS-001", categoryId: steeringCat, description: "Intermediate steering shaft with U-joint", price: "199.99", oemNumber: "45260-0E010" },
    { name: "Rack and Pinion Bushing", partNumber: "RPB-001", categoryId: steeringCat, description: "Steering rack mount bushing set", price: "49.99", oemNumber: "45517-0E010" },

    // AC & HEATING (5 parts)
    { name: "AC Compressor", partNumber: "ACC-001", categoryId: acCat, description: "Remanufactured AC compressor with clutch", price: "399.99", oemNumber: "88320-0E040" },
    { name: "AC Condenser", partNumber: "ACD-001", categoryId: acCat, description: "Aluminum AC condenser with drier", price: "249.99", oemNumber: "88460-0E030" },
    { name: "AC Evaporator Core", partNumber: "ACE-001", categoryId: acCat, description: "Cabin evaporator core with expansion valve", price: "299.99", oemNumber: "88501-0E080" },
    { name: "Blower Motor", partNumber: "BM-001", categoryId: acCat, description: "HVAC blower motor with fan cage", price: "149.99", oemNumber: "87103-0E040" },
    { name: "Cabin Air Filter (Charcoal)", partNumber: "CAF-C-001", categoryId: acCat, description: "Activated charcoal cabin filter", price: "29.99", oemNumber: "87139-0E011" },
  ]).$returningId();

  // ─── Problems ───────────────────────────────────────────────────
  console.log("Seeding problems...");
  const probs = await db.insert(problems).values([
    { name: "Engine Overheating", description: "Engine temperature rises above normal operating range, causing warning lights and potential engine damage.", symptoms: ["Temperature gauge in red zone", "Steam from hood", "Coolant warning light", "Loss of engine power", "Burning smell"], severity: "critical", affectedSystems: ["Engine", "Cooling System"], estimatedCost: "$200 - $1,500" },
    { name: "Brake Failure / Soft Pedal", description: "Brake pedal feels soft or spongy, requiring more force to stop the vehicle.", symptoms: ["Soft brake pedal", "Longer stopping distance", "Brake fluid leak", "Grinding noise when braking", "Brake warning light"], severity: "critical", affectedSystems: ["Brakes", "Hydraulics"], estimatedCost: "$150 - $800" },
    { name: "Battery Not Charging", description: "Battery fails to hold charge or charging system is not functioning properly.", symptoms: ["Battery warning light", "Dim headlights", "Difficulty starting", "Electrical accessories weak", "Battery dies overnight"], severity: "high", affectedSystems: ["Electrical", "Charging System"], estimatedCost: "$100 - $400" },
    { name: "Transmission Slipping", description: "Transmission fails to engage properly, causing erratic gear changes or loss of power.", symptoms: ["Jerky gear shifts", "High RPM without acceleration", "Delayed engagement", "Transmission fluid leak", "Burning smell"], severity: "high", affectedSystems: ["Transmission", "Drivetrain"], estimatedCost: "$300 - $3,000" },
    { name: "AC Not Cooling", description: "Air conditioning system blows warm air instead of cold.", symptoms: ["Warm air from vents", "AC clutch not engaging", "Refrigerant leak", "Unusual noise from compressor", "Weak airflow"], severity: "medium", affectedSystems: ["AC & Heating", "Electrical"], estimatedCost: "$100 - $1,200" },
    { name: "Steering Vibration", description: "Vibration felt through the steering wheel, especially at highway speeds.", symptoms: ["Wheel shake at speed", "Uneven tire wear", "Pulling to one side", "Vibration under braking", "Loose steering feel"], severity: "medium", affectedSystems: ["Steering", "Suspension", "Wheels"], estimatedCost: "$50 - $600" },
    { name: "Oil Leak", description: "Engine oil leaking from various seals or gaskets, causing low oil levels.", symptoms: ["Oil spots under car", "Burning oil smell", "Low oil warning", "Smoke from engine bay", "Oil on engine components"], severity: "high", affectedSystems: ["Engine", "Seals & Gaskets"], estimatedCost: "$50 - $800" },
    { name: "Engine Misfire", description: "One or more cylinders fail to fire properly, causing rough idle and power loss.", symptoms: ["Rough idle", "Check engine light flashing", "Loss of power", "Poor fuel economy", "Backfiring"], severity: "high", affectedSystems: ["Engine", "Ignition", "Fuel System"], estimatedCost: "$100 - $600" },
    { name: "Suspension Noise", description: "Clunking, squeaking, or rattling noises from the suspension when driving over bumps.", symptoms: ["Clunking over bumps", "Squeaking noise", "Vehicle leans in corners", "Bouncy ride", "Uneven tire wear"], severity: "medium", affectedSystems: ["Suspension", "Steering"], estimatedCost: "$100 - $800" },
    { name: "Excessive Exhaust Smoke", description: "Unusual colored smoke coming from the exhaust pipe indicating engine problems.", symptoms: ["Black smoke", "Blue smoke", "White smoke", "Burning oil smell", "Failed emissions test"], severity: "high", affectedSystems: ["Engine", "Exhaust"], estimatedCost: "$100 - $2,000" },
    { name: "Electrical Short Circuit", description: "Electrical system experiencing shorts causing blown fuses or intermittent failures.", symptoms: ["Blown fuses", "Intermittent lights", "Battery drain", "Burning electrical smell", " accessories not working"], severity: "high", affectedSystems: ["Electrical", "Wiring"], estimatedCost: "$100 - $1,000" },
    { name: "Fuel System Problem", description: "Issues with fuel delivery causing poor performance or stalling.", symptoms: ["Engine stalling", "Poor acceleration", "Hard starting", "Fuel smell", "Check engine light"], severity: "high", affectedSystems: ["Fuel System", "Engine"], estimatedCost: "$100 - $800" },
    { name: "Coolant Leak", description: "Coolant leaking from the cooling system causing overheating risk.", symptoms: ["Puddles under car", "Sweet smell", "Overheating", "Low coolant warning", "White exhaust smoke"], severity: "high", affectedSystems: ["Cooling System", "Engine"], estimatedCost: "$50 - $600" },
    { name: "Worn Clutch", description: "Clutch slipping or difficult to engage gears in manual transmission.", symptoms: ["Clutch slips under load", "High RPM no acceleration", "Hard gear changes", "Clutch pedal vibration", "Burning smell"], severity: "medium", affectedSystems: ["Transmission", "Clutch"], estimatedCost: "$300 - $1,500" },
    { name: "Power Steering Failure", description: "Sudden loss of power steering assistance making steering very heavy.", symptoms: ["Heavy steering", "Whining noise", "Fluid leak", "Steering wheel hard to turn", "PS warning light"], severity: "high", affectedSystems: ["Steering", "Hydraulics"], estimatedCost: "$100 - $800" },
  ]).$returningId();

  // ─── Problem-Part Mappings ──────────────────────────────────────
  console.log("Seeding problem-part mappings...");
  const mappings = [
    // Engine Overheating → Cooling parts
    { problemId: probs[0].id, partId: parts[59].id, notes: "Primary cause of overheating" },  // Radiator
    { problemId: probs[0].id, partId: parts[60].id, notes: "Circulates coolant" },              // Water Pump
    { problemId: probs[0].id, partId: parts[61].id, notes: "Regulates coolant flow" },          // Thermostat
    { problemId: probs[0].id, partId: parts[62].id, notes: "Upper coolant hose" },              // Upper hose
    { problemId: probs[0].id, partId: parts[63].id, notes: "Lower coolant hose" },              // Lower hose
    { problemId: probs[0].id, partId: parts[64].id, notes: "Coolant reservoir" },               // Expansion tank
    { problemId: probs[0].id, partId: parts[66].id, notes: "Heater core leak" },                // Heater core
    { problemId: probs[0].id, partId: parts[67].id, notes: "Monitors temperature" },            // Coolant temp sensor

    // Brake Failure → Brake parts
    { problemId: probs[1].id, partId: parts[20].id, notes: "Worn brake pads" },                 // Front pads
    { problemId: probs[1].id, partId: parts[21].id, notes: "Worn brake pads" },                 // Rear pads
    { problemId: probs[1].id, partId: parts[26].id, notes: "Master cylinder failure" },         // Master cylinder
    { problemId: probs[1].id, partId: parts[27].id, notes: "Brake booster leak" },              // Brake booster
    { problemId: probs[1].id, partId: parts[22].id, notes: "Warped brake rotors" },             // Front rotors
    { problemId: probs[1].id, partId: parts[33].id, notes: "Brake line leak" },                 // Brake hose

    // Battery Not Charging → Electrical
    { problemId: probs[2].id, partId: parts[52].id, notes: "Faulty alternator" },               // Alternator
    { problemId: probs[2].id, partId: parts[53].id, notes: "Faulty starter" },                  // Starter motor
    { problemId: probs[2].id, partId: parts[54].id, notes: "Dead battery" },                    // Battery
    { problemId: probs[2].id, partId: parts[64].id, notes: "Blower motor drain" },              // Blower motor

    // Transmission Slipping → Transmission
    { problemId: probs[3].id, partId: parts[78].id, notes: "Worn clutch" },                     // Clutch kit
    { problemId: probs[3].id, partId: parts[79].id, notes: "Dirty filter" },                    // Trans filter
    { problemId: probs[3].id, partId: parts[84].id, notes: "Low fluid" },                       // ATF fluid
    { problemId: probs[3].id, partId: parts[83].id, notes: "Worn CV joint" },                   // CV boot
    { problemId: probs[3].id, partId: parts[80].id, notes: "Broken mount" },                    // Trans mount

    // AC Not Cooling → AC parts
    { problemId: probs[4].id, partId: parts[128].id, notes: "Failed compressor" },              // AC Compressor
    { problemId: probs[4].id, partId: parts[129].id, notes: "Leaking condenser" },              // AC Condenser
    { problemId: probs[4].id, partId: parts[130].id, notes: "Clogged evaporator" },             // AC Evaporator
    { problemId: probs[4].id, partId: parts[131].id, notes: "Failed blower" },                  // Blower motor
    { problemId: probs[4].id, partId: parts[97].id, notes: "Dirty filter" },                    // Cabin filter

    // Steering Vibration → Steering/Suspension
    { problemId: probs[5].id, partId: parts[44].id, notes: "Worn shock absorbers" },            // Front shocks
    { problemId: probs[5].id, partId: parts[48].id, notes: "Worn tie rods" },                   // Tie rod end
    { problemId: probs[5].id, partId: parts[46].id, notes: "Worn control arm" },                // Control arm
    { problemId: probs[5].id, partId: parts[50].id, notes: "Worn bearings" },                   // Wheel bearing front
    { problemId: probs[5].id, partId: parts[125].id, notes: "Worn rack" },                      // Steering rack

    // Oil Leak → Engine gaskets
    { problemId: probs[6].id, partId: parts[8].id, notes: "Valve cover gasket leak" },          // Valve cover gasket
    { problemId: probs[6].id, partId: parts[10].id, notes: "Oil pan gasket leak" },             // Oil pan gasket
    { problemId: probs[6].id, partId: parts[4].id, notes: "Head gasket leak" },                 // Head gasket
    { problemId: probs[6].id, partId: parts[0].id, notes: "Filter not tight" },                 // Oil filter
    { problemId: probs[6].id, partId: parts[11].id, notes: "Seal failure" },                    // Oil pump

    // Engine Misfire → Ignition/Fuel
    { problemId: probs[7].id, partId: parts[1].id, notes: "Fouled spark plugs" },               // Spark plugs
    { problemId: probs[7].id, partId: parts[55].id, notes: "Weak ignition coils" },             // Ignition coil set
    { problemId: probs[7].id, partId: parts[14].id, notes: "Sensor malfunction" },              // MAF sensor
    { problemId: probs[7].id, partId: parts[121].id, notes: "Clogged injectors" },              // Fuel injectors
    { problemId: probs[7].id, partId: parts[19].id, notes: "False knock detection" },           // Knock sensor

    // Suspension Noise → Suspension
    { problemId: probs[8].id, partId: parts[44].id, notes: "Worn shocks" },                     // Front shocks
    { problemId: probs[8].id, partId: parts[45].id, notes: "Worn shocks" },                     // Rear shocks
    { problemId: probs[8].id, partId: parts[49].id, notes: "Worn sway bar links" },             // Sway bar link
    { problemId: probs[8].id, partId: parts[50].id, notes: "Worn coil springs" },               // Coil spring
    { problemId: probs[8].id, partId: parts[46].id, notes: "Worn bushings" },                   // Control arm

    // Exhaust Smoke → Engine/Exhaust
    { problemId: probs[9].id, partId: parts[85].id, notes: "Clogged converter" },               // Catalytic converter
    { problemId: probs[9].id, partId: parts[16].id, notes: "Rich mixture" },                    // O2 sensor upstream
    { problemId: probs[9].id, partId: parts[87].id, notes: "Exhaust leak" },                    // Exhaust manifold
    { problemId: probs[9].id, partId: parts[17].id, notes: "Sensor failure" },                  // O2 sensor downstream

    // Electrical Short → Electrical
    { problemId: probs[10].id, partId: parts[58].id, notes: "Faulty fuse box" },                // Fuse box
    { problemId: probs[10].id, partId: parts[57].id, notes: "Wiring damage" },                   // Wiring harness
    { problemId: probs[10].id, partId: parts[18].id, notes: "ECU malfunction" },                // ECM
    { problemId: probs[10].id, partId: parts[56].id, notes: "Faulty switch" },                  // Window switch

    // Fuel System → Fuel
    { problemId: probs[11].id, partId: parts[116].id, notes: "Weak fuel pump" },                // Fuel pump
    { problemId: probs[11].id, partId: parts[121].id, notes: "Clogged injectors" },             // Fuel injectors
    { problemId: probs[11].id, partId: parts[118].id, notes: "Clogged filter" },                // Fuel filter assembly
    { problemId: probs[11].id, partId: parts[119].id, notes: "Pressure too low" },              // Fuel pressure regulator

    // Coolant Leak → Cooling
    { problemId: probs[12].id, partId: parts[59].id, notes: "Radiator leak" },                  // Radiator
    { problemId: probs[12].id, partId: parts[62].id, notes: "Hose leak" },                      // Upper hose
    { problemId: probs[12].id, partId: parts[63].id, notes: "Hose leak" },                      // Lower hose
    { problemId: probs[12].id, partId: parts[64].id, notes: "Tank crack" },                     // Expansion tank
    { problemId: probs[12].id, partId: parts[60].id, notes: "Pump seal leak" },                 // Water pump

    // Worn Clutch → Transmission
    { problemId: probs[13].id, partId: parts[78].id, notes: "Worn clutch disc" },               // Clutch kit
    { problemId: probs[13].id, partId: parts[80].id, notes: "Mount vibration" },                // Trans mount
    { problemId: probs[13].id, partId: parts[83].id, notes: "Vibration transfer" },             // CV boot

    // Power Steering Failure → Steering
    { problemId: probs[14].id, partId: parts[124].id, notes: "Failed pump" },                   // PS pump
    { problemId: probs[14].id, partId: parts[125].id, notes: "Internal leak" },                 // Steering rack
    { problemId: probs[14].id, partId: parts[111].id, notes: "Pressure line leak" },            // PS hose pressure
    { problemId: probs[14].id, partId: parts[112].id, notes: "Return line leak" },              // PS hose return
  ];

  await db.insert(problemPartMapping).values(mappings);

  // ─── Suppliers (Stores) ─────────────────────────────────────────
  console.log("Seeding suppliers...");
  const supps = await db.insert(suppliers).values([
    { name: "AutoZone Nasr City", address: "14 Abbas El Akkad St, Nasr City", city: "Cairo", phone: "+20 2 2401 2345", email: "nasrcity@autozone.eg", latitude: "30.0626", longitude: "31.3362", rating: "4.5", reviewCount: 128, openingHours: { mon: "9AM-10PM", tue: "9AM-10PM", wed: "9AM-10PM", thu: "9AM-10PM", fri: "2PM-10PM", sat: "9AM-10PM", sun: "10AM-9PM" } },
    { name: "El Sabaa Auto Parts", address: "45 Talaat Harb St, Downtown", city: "Cairo", phone: "+20 2 2392 8765", email: "info@elsabaa.com", latitude: "30.0451", longitude: "31.2382", rating: "4.3", reviewCount: 89, openingHours: { mon: "8AM-9PM", tue: "8AM-9PM", wed: "8AM-9PM", thu: "8AM-9PM", fri: "Closed", sat: "8AM-9PM", sun: "9AM-8PM" } },
    { name: "Bosch Car Service Maadi", address: "78 Road 9, Maadi", city: "Cairo", phone: "+20 2 2519 3456", email: "maadi@boschcarservice.eg", latitude: "29.9602", longitude: "31.2589", rating: "4.7", reviewCount: 203, openingHours: { mon: "8AM-7PM", tue: "8AM-7PM", wed: "8AM-7PM", thu: "8AM-7PM", fri: "Closed", sat: "8AM-7PM", sun: "Closed" } },
    { name: "Speedy Auto Parts", address: "120 El Haram St, Giza", city: "Giza", phone: "+20 2 3385 6789", email: "haram@speedyparts.eg", latitude: "29.9765", longitude: "31.1313", rating: "4.1", reviewCount: 67, openingHours: { mon: "9AM-11PM", tue: "9AM-11PM", wed: "9AM-11PM", thu: "9AM-11PM", fri: "2PM-11PM", sat: "9AM-11PM", sun: "10AM-10PM" } },
    { name: "Parts Master Alexandria", address: "56 El Horreya Rd, Raml Station", city: "Alexandria", phone: "+20 3 4867 234", email: "raml@partsmaster.eg", latitude: "31.2001", longitude: "29.9187", rating: "4.4", reviewCount: 156, openingHours: { mon: "9AM-10PM", tue: "9AM-10PM", wed: "9AM-10PM", thu: "9AM-10PM", fri: "2PM-10PM", sat: "9AM-10PM", sun: "10AM-9PM" } },
    { name: "Gleem Auto Center", address: "23 Victor Emmanuel St, Gleem", city: "Alexandria", phone: "+20 3 5421 876", email: "gleem@autocenter.eg", latitude: "31.2276", longitude: "29.9612", rating: "4.6", reviewCount: 112, openingHours: { mon: "8AM-8PM", tue: "8AM-8PM", wed: "8AM-8PM", thu: "8AM-8PM", fri: "Closed", sat: "8AM-8PM", sun: "9AM-6PM" } },
    { name: "Mohandessin Spare Parts", address: "34 Sudan St, Mohandessin", city: "Giza", phone: "+20 2 3304 567", email: "moh@spareparts.eg", latitude: "30.0511", longitude: "31.1966", rating: "4.2", reviewCount: 94, openingHours: { mon: "9AM-10PM", tue: "9AM-10PM", wed: "9AM-10PM", thu: "9AM-10PM", fri: "2PM-10PM", sat: "9AM-10PM", sun: "10AM-9PM" } },
    { name: "Delta Auto Supplies", address: "88 El Gomhoreya St, Mansoura", city: "Mansoura", phone: "+20 50 2345 678", email: "info@deltaauto.eg", latitude: "31.0409", longitude: "31.3785", rating: "4.0", reviewCount: 45, openingHours: { mon: "8AM-9PM", tue: "8AM-9PM", wed: "8AM-9PM", thu: "8AM-9PM", fri: "Closed", sat: "8AM-9PM", sun: "9AM-8PM" } },
    { name: "Toyota Genuine Parts", address: "12 Industrial Zone, 6th of October", city: "6th of October", phone: "+20 2 3838 9012", email: "parts@toyotaegypt.com", latitude: "29.9760", longitude: "30.9768", rating: "4.8", reviewCount: 310, openingHours: { mon: "8AM-6PM", tue: "8AM-6PM", wed: "8AM-6PM", thu: "8AM-6PM", fri: "Closed", sat: "8AM-6PM", sun: "Closed" } },
    { name: "Nissan Parts Center", address: "45 El Sheikh Zayed St, 6th of October", city: "6th of October", phone: "+20 2 3837 4567", email: "parts@nissanegypt.com", latitude: "29.9700", longitude: "30.9500", rating: "4.6", reviewCount: 178, openingHours: { mon: "8AM-6PM", tue: "8AM-6PM", wed: "8AM-6PM", thu: "8AM-6PM", fri: "Closed", sat: "8AM-6PM", sun: "Closed" } },
    { name: "European Auto Parts", address: "67 Ahmed Orabi St, Mohandessin", city: "Giza", phone: "+20 2 3345 7890", email: "info@europeanauto.eg", latitude: "30.0550", longitude: "31.2050", rating: "4.3", reviewCount: 134, openingHours: { mon: "9AM-9PM", tue: "9AM-9PM", wed: "9AM-9PM", thu: "9AM-9PM", fri: "2PM-9PM", sat: "9AM-9PM", sun: "10AM-8PM" } },
    { name: "Korean Motors Parts", address: "89 El Nasr Rd, Nasr City", city: "Cairo", phone: "+20 2 2701 3456", email: "parts@koreanmotors.eg", latitude: "30.0580", longitude: "31.3400", rating: "4.4", reviewCount: 98, openingHours: { mon: "9AM-9PM", tue: "9AM-9PM", wed: "9AM-9PM", thu: "9AM-9PM", fri: "2PM-9PM", sat: "9AM-9PM", sun: "10AM-8PM" } },
    { name: "Heliopolis Auto Mall", address: "100 El Marghany St, Heliopolis", city: "Cairo", phone: "+20 2 2418 7654", email: "info@heliopolisauto.eg", latitude: "30.0910", longitude: "31.3230", rating: "4.5", reviewCount: 167, openingHours: { mon: "10AM-11PM", tue: "10AM-11PM", wed: "10AM-11PM", thu: "10AM-11PM", fri: "2PM-11PM", sat: "10AM-11PM", sun: "11AM-10PM" } },
    { name: "Shobra Spare Parts Market", address: "55 Shobra St, Shobra", city: "Cairo", phone: "+20 2 2589 1234", email: "shobra@spareparts.eg", latitude: "30.0710", longitude: "31.2450", rating: "3.9", reviewCount: 234, openingHours: { mon: "7AM-11PM", tue: "7AM-11PM", wed: "7AM-11PM", thu: "7AM-11PM", fri: "7AM-11PM", sat: "7AM-11PM", sun: "8AM-10PM" } },
    { name: "Suez Road Auto Zone", address: "200 Suez Road, Nasr City", city: "Cairo", phone: "+20 2 2678 9012", email: "suezroad@autozone.eg", latitude: "30.0680", longitude: "31.3500", rating: "4.2", reviewCount: 145, openingHours: { mon: "9AM-10PM", tue: "9AM-10PM", wed: "9AM-10PM", thu: "9AM-10PM", fri: "2PM-10PM", sat: "9AM-10PM", sun: "10AM-9PM" } },
    { name: "Smouha Auto Parts", address: "34 Ahmed Zewail St, Smouha", city: "Alexandria", phone: "+20 3 4278 901", email: "smouha@autoparts.eg", latitude: "31.2150", longitude: "29.9420", rating: "4.3", reviewCount: 78, openingHours: { mon: "9AM-9PM", tue: "9AM-9PM", wed: "9AM-9PM", thu: "9AM-9PM", fri: "2PM-9PM", sat: "9AM-9PM", sun: "10AM-8PM" } },
    { name: "Zamalek Car Care", address: "12 Brazil St, Zamalek", city: "Cairo", phone: "+20 2 2737 6543", email: "zamalek@carcare.eg", latitude: "30.0580", longitude: "31.2180", rating: "4.7", reviewCount: 92, openingHours: { mon: "8AM-7PM", tue: "8AM-7PM", wed: "8AM-7PM", thu: "8AM-7PM", fri: "Closed", sat: "8AM-7PM", sun: "Closed" } },
    { name: "Madinaty Auto Center", address: "77 Compounds District, Madinaty", city: "Cairo", phone: "+20 2 2567 8901", email: "madinaty@autocenter.eg", latitude: "30.1070", longitude: "31.3700", rating: "4.5", reviewCount: 56, openingHours: { mon: "9AM-9PM", tue: "9AM-9PM", wed: "9AM-9PM", thu: "9AM-9PM", fri: "2PM-9PM", sat: "9AM-9PM", sun: "10AM-8PM" } },
    { name: "Rehab City Parts", address: "33 Gate 7, Rehab City", city: "Cairo", phone: "+20 2 2601 2345", email: "rehab@cityparts.eg", latitude: "30.0630", longitude: "31.4900", rating: "4.4", reviewCount: 71, openingHours: { mon: "9AM-10PM", tue: "9AM-10PM", wed: "9AM-10PM", thu: "9AM-10PM", fri: "2PM-10PM", sat: "9AM-10PM", sun: "10AM-9PM" } },
    { name: "Fifth Settlement Auto", address: "100 North Teseen St, New Cairo", city: "New Cairo", phone: "+20 2 2618 7654", email: "fifth@settlementauto.eg", latitude: "30.0120", longitude: "31.4350", rating: "4.6", reviewCount: 189, openingHours: { mon: "8AM-10PM", tue: "8AM-10PM", wed: "8AM-10PM", thu: "8AM-10PM", fri: "2PM-10PM", sat: "8AM-10PM", sun: "9AM-9PM" } },
    { name: "Tanta Auto Zone", address: "45 El Gomhoreya St, Tanta", city: "Tanta", phone: "+20 40 3456 789", email: "tanta@autozone.eg", latitude: "30.7865", longitude: "31.0004", rating: "4.1", reviewCount: 38, openingHours: { mon: "9AM-9PM", tue: "9AM-9PM", wed: "9AM-9PM", thu: "9AM-9PM", fri: "2PM-9PM", sat: "9AM-9PM", sun: "10AM-8PM" } },
    { name: "Port Said Marine Parts", address: "12 El Gomhoreya St, Port Said", city: "Port Said", phone: "+20 66 2345 678", email: "portsaid@marineparts.eg", latitude: "31.2565", longitude: "32.2841", rating: "4.0", reviewCount: 29, openingHours: { mon: "8AM-8PM", tue: "8AM-8PM", wed: "8AM-8PM", thu: "8AM-8PM", fri: "Closed", sat: "8AM-8PM", sun: "9AM-7PM" } },
    { name: "Aswan Auto Center", address: "78 Abtal El Tahrir St, Aswan", city: "Aswan", phone: "+20 97 2345 678", email: "aswan@autocenter.eg", latitude: "24.0889", longitude: "32.8998", rating: "3.8", reviewCount: 22, openingHours: { mon: "9AM-8PM", tue: "9AM-8PM", wed: "9AM-8PM", thu: "9AM-8PM", fri: "Closed", sat: "9AM-8PM", sun: "9AM-7PM" } },
    { name: "Luxor Car Parts", address: "23 Karnak St, Luxor", city: "Luxor", phone: "+20 95 2378 901", email: "luxor@carparts.eg", latitude: "25.6872", longitude: "32.6396", rating: "3.9", reviewCount: 18, openingHours: { mon: "9AM-8PM", tue: "9AM-8PM", wed: "9AM-8PM", thu: "9AM-8PM", fri: "Closed", sat: "9AM-8PM", sun: "9AM-7PM" } },
    { name: "Ismailia Speed Parts", address: "55 El Gomhoreya St, Ismailia", city: "Ismailia", phone: "+20 64 2345 678", email: "ismailia@speedparts.eg", latitude: "30.6048", longitude: "32.2723", rating: "4.0", reviewCount: 31, openingHours: { mon: "9AM-9PM", tue: "9AM-9PM", wed: "9AM-9PM", thu: "9AM-9PM", fri: "2PM-9PM", sat: "9AM-9PM", sun: "10AM-8PM" } },
    { name: "Mansoura Auto Mall", address: "100 Gehan St, Mansoura", city: "Mansoura", phone: "+20 50 2341 567", email: "mansoura@automall.eg", latitude: "31.0361", longitude: "31.3615", rating: "4.2", reviewCount: 52, openingHours: { mon: "9AM-10PM", tue: "9AM-10PM", wed: "9AM-10PM", thu: "9AM-10PM", fri: "2PM-10PM", sat: "9AM-10PM", sun: "10AM-9PM" } },
    { name: "Dokki German Auto", address: "16 El Mesaha St, Dokki", city: "Giza", phone: "+20 2 3335 6789", email: "dokki@germanauto.eg", latitude: "30.0395", longitude: "31.2110", rating: "4.5", reviewCount: 87, openingHours: { mon: "9AM-8PM", tue: "9AM-8PM", wed: "9AM-8PM", thu: "9AM-8PM", fri: "Closed", sat: "9AM-8PM", sun: "Closed" } },
    { name: "Hurghada Auto Zone", address: "34 El Nasr Rd, Hurghada", city: "Hurghada", phone: "+20 65 3445 678", email: "hurghada@autozone.eg", latitude: "27.2579", longitude: "33.8116", rating: "4.1", reviewCount: 25, openingHours: { mon: "9AM-9PM", tue: "9AM-9PM", wed: "9AM-9PM", thu: "9AM-9PM", fri: "2PM-9PM", sat: "9AM-9PM", sun: "10AM-8PM" } },
    { name: "Sharm El-Sheikh Car Care", address: "12 Peace Rd, Naama Bay", city: "Sharm El-Sheikh", phone: "+20 69 3660 123", email: "sharm@carcare.eg", latitude: "27.9158", longitude: "34.3300", rating: "4.3", reviewCount: 19, openingHours: { mon: "9AM-9PM", tue: "9AM-9PM", wed: "9AM-9PM", thu: "9AM-9PM", fri: "2PM-9PM", sat: "9AM-9PM", sun: "9AM-9PM" } },
    { name: "Faisal Street Auto Market", address: "200 Faisal St, Giza", city: "Giza", phone: "+20 2 3384 5678", email: "faisal@automarket.eg", latitude: "30.0090", longitude: "31.1900", rating: "4.0", reviewCount: 198, openingHours: { mon: "7AM-12AM", tue: "7AM-12AM", wed: "7AM-12AM", thu: "7AM-12AM", fri: "7AM-12AM", sat: "7AM-12AM", sun: "8AM-11PM" } },
    { name: "Obour City Parts", address: "77 Industrial Zone, Obour City", city: "Qalyubia", phone: "+20 2 4487 6543", email: "obour@cityparts.eg", latitude: "30.2120", longitude: "31.4550", rating: "4.2", reviewCount: 63, openingHours: { mon: "9AM-9PM", tue: "9AM-9PM", wed: "9AM-9PM", thu: "9AM-9PM", fri: "2PM-9PM", sat: "9AM-9PM", sun: "10AM-8PM" } },
  ]).$returningId();

  // ─── Inventory ──────────────────────────────────────────────────
  console.log("Seeding inventory...");
  const inventoryItems = [];
  const priceMultipliers = [0.85, 0.9, 1.0, 1.05, 1.1, 1.15, 1.2, 0.95, 0.88, 1.12];

  for (let s = 0; s < supps.length; s++) {
    const supplierId = supps[s].id;
    // Each store gets a random selection of 20-40 parts
    const numParts = 20 + Math.floor(Math.random() * 20);
    const shuffled = Array.from({ length: parts.length }, (_, i) => i)
      .sort(() => Math.random() - 0.5)
      .slice(0, numParts);

    for (const partIdx of shuffled) {
      const part = parts[partIdx];
      const basePrice = parseFloat(part.price.toString());
      const multiplier = priceMultipliers[s % priceMultipliers.length];
      const storePrice = (basePrice * multiplier * (0.9 + Math.random() * 0.3)).toFixed(2);
      const quantity = Math.floor(Math.random() * 50) + 1;

      inventoryItems.push({
        partId: part.id,
        supplierId,
        quantity,
        price: storePrice,
      });
    }
  }

  // Insert in batches of 100
  const batchSize = 100;
  for (let i = 0; i < inventoryItems.length; i += batchSize) {
    const batch = inventoryItems.slice(i, i + batchSize);
    await db.insert(inventory).values(batch);
  }

  console.log(`Seeded ${inventoryItems.length} inventory items`);
  console.log("Database seeding complete!");
}

seed().catch(console.error);
