
export interface ColorSwatch {
  name: string;
  hex?: string; // Optional if we use images, but hex is good for fallback/UI
  imageUrl?: string;
  isDesigner?: boolean;
}

export interface ServiceTemplate {
  name: string;
  description: string;
  manufacturerWarranty: string;
  installerWarranty: string;
  category: 'roofing' | 'gutter' | 'maintenance' | 'addon' | 'membrane';
  imageUrl?: string; // Primary image (kept for backward compatibility, sync with photos[0])
  photos?: string[]; // Gallery of images
  colors?: ColorSwatch[];
  parameters?: string[];
  qrCodeUrl?: string; // Custom QR destination
  manufacturerLogo?: string; // Custom Manufacturer Logo URL
  installerLogo?: string; // Custom Installer Logo URL
  notes?: string; // Project-specific additional notes (Scope Notations)
}

export const DURATION_COLORS: ColorSwatch[] = [
  // Standard Colors
  { name: 'Onyx Black', hex: '#1a1a1a' },
  { name: 'Estate Gray', hex: '#5b5d5f' },
  { name: 'Driftwood', hex: '#7b7166' },
  { name: 'Desert Tan', hex: '#a69074' },
  { name: 'Brownwood', hex: '#4d3a2b' },
  { name: 'Teak', hex: '#5c4a3a' },
  { name: 'Sierra Gray', hex: '#6d7275' },
  { name: 'Chateau Green', hex: '#3d4a3e' },
  { name: 'Terra Cotta', hex: '#8c4b31' },
  { name: 'Harbor Blue', hex: '#3b5166' },
  // Designer Colors
  { name: 'Sand Dune', hex: '#96846b', isDesigner: true },
  { name: 'Summer Harvest', hex: '#8a6e45', isDesigner: true },
  { name: 'Pacific Wave', hex: '#4a6274', isDesigner: true },
  { name: 'Sedona Canyon', hex: '#7a4d3a', isDesigner: true },
  { name: 'Storm Cloud', hex: '#4f555c', isDesigner: true },
  { name: 'Black Sable', hex: '#2c2927', isDesigner: true },
  { name: 'Midnight Plum', hex: '#3b3140', isDesigner: true },
  { name: 'Peppercorn', hex: '#444444', isDesigner: true },
  { name: 'Aged Copper', hex: '#7b5b43', isDesigner: true },
  { name: 'Merlot', hex: '#5c2d2d', isDesigner: true },
];

export const SERVICE_TEMPLATES: ServiceTemplate[] = [
  // --- ROOFING ---
  {
    name: "O.C. DURATION - ROOFING PACKAGE",
    imageUrl: "https://images.unsplash.com/photo-1632759162444-142340324838?q=80&w=1200&auto=format&fit=crop", 
    photos: ["https://images.unsplash.com/photo-1632759162444-142340324838?q=80&w=1200&auto=format&fit=crop"],
    colors: DURATION_COLORS,
    description: `Premium roofing solution featuring Owens Corning Duration shingles with vibrant Designer color options. This system delivers commercial-grade durability built for the toughest Western weather and is backed by our Lifetime No-Leak Guarantee and 50-Year Material Warranty. It is engineered for lasting value across homes, businesses, and multifamily properties.

RHIVE CORE COMMITMENT & GUARANTEE
LIABILITY INSURANCE:
$2M General Aggregate, $1M Personal & ADV Injury This policy meets all state and contractual requirements, providing robust coverage for property protection during all project phases.

WORKERS COMPENSATION:
Certified RHIVE workers with full workers' compensation coverage. Safety is non-negotiable

LICENSE & CERTIFICATES:
RHIVE maintains all required state and manufacturer licensing and certifications for valid system installation and warranties.

BUILDING PERMIT:
Complete permit management for every full roof project, secured and managed by RHIVE, unless otherwise specified in the scope of work (e.g., government contracts, prepaid permitting, etc.).

PROJECT MANAGER:
Dedicated Project Manager overseeing all site logistics, certified quality inspections, comprehensive cleanup, and required project documentation.

DUMPSTER & WASTE MANAGEMENT:
Cost included for disposal of all estimated layers, debris, and waste. Includes placement and management of dumpster and ground tarps.

TEAR-OFF:
Full removal of all existing roofing material down to the decking. Any additional layers will be photographed and communicated to the homeowner for unmatched transparency.

DECKING INSPECTION:
Certification inspection of all roof surface decking. Non-compliant wood quoted with homeowner approval.

DECKING:
Up to 100 sq ft of 7/16 OSB Decking replacement included.

CAP NAILS:
Water-sealing, electro-galvanized ring shank cap nails installed to securely adhere underlayment against high winds.

COIL NAILS:
Electro-galvanized coil nails installed with 6 nails per shingle (utilizing SureNail Technology) for superior wind resistance.

DRIP METAL:
28 G Steel drip edge installed on the entire perimeter per manufacturer specifications for clean water diversion.

ICE & WATER SHIELD:
Owens Corning WeatherLock® waterproofing membrane installed in all leak-prone areas (eaves and valleys). Installation meets IRC code (24" past warm wall) and includes a RHIVE minimum of 6 feet of coverage at all eaves for superior, double-layer protection.

UNDERLAYMENT:
Owens Corning ProArmor: A high-performance synthetic underlayment installed on the entire non-covered roof field as a secondary water-shedding barrier per system specifications.

STARTER STRIP SHINGLES:
Owens Corning Starter Strip Plus: A specialized shingle installed on all eaves for a straight edge and an effective perimeter seal against high winds.

FIELD SHINGLES:
Owens Corning Duration Series Shingles: 50-Year Preferred Protection Shingles featuring SureNail Technology, 130 MPH Wind Rating, and guaranteed StreakGuard™ Algae Resistance 25YR. Includes all standard and Designer color options.

PIPE FLASHINGS:
Full Metal Pipe Jacks for lifetime longevity - all jackets replaced, sealed, and painted.

FLASHING:
28 G Steel used for all penetrations: L-Metal for headwalls, and Step Flashing (woven) to meet and often exceed IRC height/lap requirements at sidewalls. New flashing is 4 in×4 in×8 in to maximize coverage.

VENTILATION:
Balanced Ventsure System: Exhaust uses Sky Runner LTE or 4-Foot Strip Ridge Vent (for high NFVA). Intake is via soffit or deck-mount air for non-soffit roofs. (Turbines used only for hipped roofs; all turtle vents are permanently canceled and replaced by the balanced system.)

Owens Corning ProEdge Hip & Ridge Shingles: Provides an architectural, high-profile look while delivering enhanced system performance and 130 mph wind resistance on all hips and ridges.

CLEAR UV-RATED SEALANT:
High-performance, UV-rated sealant applied on all pipe jacks and penetration locations. This superior material is designed for long-term maintenance, significantly reducing the need for pipe jack replacement.

ROOF CEMENT:
Asphalt-based cement used only as a supplemental adhesive or sealant for cut shingle edges and manufacturer-specified locations.

SITE LOGISTICS & FINAL CLEANUP:
Comprehensive magnetic sweep of the entire property, end-of-shift debris removal, and final site inspection to ensure no waste remains.

CERTIFICATE OF COMPLETION:
Issued upon final inspection, this Certificate formally confirms project completion and activates all manufacturer and workmanship warranties.

COMPLIMENTARY MAINTENANCE INSPECTIONS:
A complimentary, scheduled system check provided upon request. Schedule: Annual for the first two years, then biennial (every other year) until year 15, then annual thereafter. Purpose: Focuses on proactive maintenance, checking all pipe seals and flashing integrity, and identifying any maintenance requirements or debris to ensure system longevity.

NOTE ON SUBSTITUTIONS: RHIVE Construction may substitute materials with those of the same kind and quality only if the specified material is unavailable and will ensure all manufacturer warranty requirements remain fully intact.`,
    manufacturerWarranty: "Owens Corning Preferred Protection (Total System): Includes 50 years of non-prorated material and labor coverage for manufacturing defects, 10 years of workmanship coverage, 130 MPH wind resistance, and 25 years of algae resistance.",
    installerWarranty: "RHIVE Installer No-Leak Guarantee - covers all roof repairs for leaks caused by improper installation.",
    category: 'roofing',
    manufacturerLogo: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c2/Owens_Corning_logo.svg/512px-Owens_Corning_logo.svg.png",
    installerLogo: "https://i.imgur.com/EyBDHoK.png"
  },
  {
    name: "FLEX - ROOFING PACKAGE",
    imageUrl: "https://images.unsplash.com/photo-1516592653372-b71569420556?auto=format&fit=crop&q=80&w=1200",
    photos: ["https://images.unsplash.com/photo-1516592653372-b71569420556?auto=format&fit=crop&q=80&w=1200"],
    description: "Premium, high-performance solution featuring Owens Corning Duration FLEX® shingles. Engineered with specialized polymer-modified asphalt for superior flexibility and Class 4 Impact Rated for extreme weather protection. Secured by our Lifetime No-Leak Guarantee.",
    manufacturerWarranty: "Owens Corning Preferred Protection: Includes 50 years of non-prorated material and labor coverage, 10 years of workmanship, and Class 4 Hail & Impact Resistance (Industry's highest rating).",
    installerWarranty: "RHIVE Installer No-Leak Guarantee - Ultimate storm-ready installation assurance.",
    category: 'roofing',
    manufacturerLogo: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c2/Owens_Corning_logo.svg/512px-Owens_Corning_logo.svg.png",
    installerLogo: "https://i.imgur.com/EyBDHoK.png"
  },
  {
    name: "DESIGNER - ROOFING PACKAGE",
    imageUrl: "https://i.imgur.com/oXo7QfA.jpeg",
    photos: ["https://i.imgur.com/oXo7QfA.jpeg"],
    description: "Transform your home with GAF Woodland® Designer Shingles. Delivering unparalleled curb appeal and a stunning dimensional, heavy-duty aesthetic mimicking classic wood shake. Engineered for beauty and enduring resilience.",
    manufacturerWarranty: "GAF System Plus® Limited Warranty: 50 years non-prorated material & labor, 10 years workmanship (GAF Certified), 130 MPH wind rating, and 25 years StainGuard® Algae Protection.",
    installerWarranty: "RHIVE Installer No-Leak Guarantee - Premium architectural installation excellence.",
    category: 'roofing'
  },
  {
    name: "PREMIUM DESIGNER - ROOFING PACKAGE",
    imageUrl: "https://i.imgur.com/oXo7QfA.jpeg",
    photos: ["https://i.imgur.com/oXo7QfA.jpeg"],
    description: "Indulge in the ultimate dimensional presence with GAF Grand Sequoia® Designer Shingles. Featuring an extra-large, multi-layered profile for an unmatched, bespoke wood-shake aesthetic. The pinnacle of style and lasting defense.",
    manufacturerWarranty: "GAF System Plus® Limited Warranty: 50 years non-prorated material & labor, 10 years workmanship, 130 MPH wind resistance, and 25 years StainGuard® Algae Protection.",
    installerWarranty: "RHIVE Installer No-Leak Guarantee - The definitive high-profile architectural solution.",
    category: 'roofing'
  },

  // --- MEMBRANE ---
  {
    name: "GAF TPO 60 mil - ROOFING PACKAGE",
    imageUrl: "https://i.imgur.com/oXo7QfA.jpeg",
    photos: ["https://i.imgur.com/oXo7QfA.jpeg"],
    description: "RHIVE's Standard commercial membrane solution featuring GAF EverGuard® 60 mil TPO. Highly reflective, Energy Star rated, and fusion heat-welded for monolithic, watertight performance.",
    manufacturerWarranty: "GAF System Pledge™ Roof Guarantee: Comprehensive NDL (No Dollar Limit) liability coverage for leaks caused by material defects or workmanship errors. \n* 20-Year Term.\n* Covers both material and labor.\n* Backed by GAF's financial strength.\n* See full details: gaf.com/warranties",
    installerWarranty: "RHIVE Installer No-Leak Guarantee.",
    category: 'membrane',
    manufacturerLogo: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/52/GAF_logo.svg/200px-GAF_logo.svg.png",
    installerLogo: "https://i.imgur.com/EyBDHoK.png"
  },
  {
    name: "GAF PVC 60 mil - ROOFING PACKAGE",
    imageUrl: "https://i.imgur.com/oXo7QfA.jpeg",
    photos: ["https://i.imgur.com/oXo7QfA.jpeg"],
    description: "RHIVE's Premium commercial PVC solution featuring GAF EverGuard® PVC. Engineered for superior chemical resistance and high reflectivity. Ideal for commercial applications requiring maximum durability and fire resistance.",
    manufacturerWarranty: "GAF EverGuard® PVC System Limited Warranty: 20-Year Non-Prorated Material and Labor coverage. High resistance to chemicals and industrial pollutants.",
    installerWarranty: "RHIVE Installer No-Leak Guarantee.",
    category: 'membrane',
    manufacturerLogo: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/52/GAF_logo.svg/200px-GAF_logo.svg.png",
    installerLogo: "https://i.imgur.com/EyBDHoK.png"
  },

  // --- GUTTER ---
  {
    name: "5” K-STYLE GUTTER SYSTEM",
    imageUrl: "https://images.unsplash.com/photo-1516455590571-18256e5bb9ff?q=80&w=1200&auto=format&fit=crop",
    photos: ["https://images.unsplash.com/photo-1516455590571-18256e5bb9ff?q=80&w=1200&auto=format&fit=crop"],
    description: "Standard gutter solution engineered for optimal drainage and curb appeal. Heavy-gauge, continuous 5-inch K-Style aluminum trough custom-formed on-site.",
    manufacturerWarranty: "N/A",
    installerWarranty: "N/A",
    category: 'gutter'
  },

  // --- ADD-ONS & MAINTENANCE ---
  {
    name: "HEAT TRACE - ICE MANAGEMENT SYSTEM",
    category: 'addon',
    description: "Proactive Ice Defense & Structural Protection. This system is engineered to actively prevent the formation of destructive ice dams and heavy icicles along your roof eaves and valleys.",
    manufacturerWarranty: "N/A",
    installerWarranty: "N/A",
    imageUrl: "https://images.unsplash.com/photo-1518098268026-4e14d6aae881?auto=format&fit=crop&q=80&w=800",
    photos: ["https://images.unsplash.com/photo-1518098268026-4e14d6aae881?auto=format&fit=crop&q=80&w=800"]
  },
  {
    name: "BIRD DETERRENT SYSTEM",
    category: 'addon',
    description: "Proactive Bird Damage Prevention. A durable, non-harmful barrier system installed to prevent birds from landing, roosting, and nesting in the quoted areas.",
    manufacturerWarranty: "N/A",
    installerWarranty: "N/A",
    imageUrl: "https://images.unsplash.com/photo-1589133446663-888e5b61e095?auto=format&fit=crop&q=80&w=800",
    photos: ["https://images.unsplash.com/photo-1589133446663-888e5b61e095?auto=format&fit=crop&q=80&w=800"]
  },
  {
    name: "ROOFLINE VEGETATION MANAGEMENT",
    category: 'maintenance',
    description: "Strategic Structural Protection and Warranty Compliance. Safely cut and clear all vegetation (branches, vines, brush) that touches or overhangs your roof, fascia, or gutters.",
    manufacturerWarranty: "N/A",
    installerWarranty: "N/A",
    imageUrl: "https://images.unsplash.com/photo-1596719627702-861c8c5055d7?auto=format&fit=crop&q=80&w=800",
    photos: ["https://images.unsplash.com/photo-1596719627702-861c8c5055d7?auto=format&fit=crop&q=80&w=800"]
  },
  {
    name: "PIPE FLASHING REPLACEMENT",
    category: 'maintenance',
    description: "Critical Penetration Defense Upgrade. Surgical replacement of existing, failing pipe boots/jacks, restoration of shingle integrity around the penetration, and application of a long-term sealant.",
    manufacturerWarranty: "N/A",
    installerWarranty: "N/A",
    imageUrl: "https://images.unsplash.com/photo-1632759162444-142340324838?auto=format&fit=crop&q=80&w=800",
    photos: ["https://images.unsplash.com/photo-1632759162444-142340324838?auto=format&fit=crop&q=80&w=800"]
  },
  {
    name: "PIPE FLASHING RESEAL",
    category: 'maintenance',
    description: "Proactive Leak Defense Extension. Targeted maintenance service designed to extend the service life of your existing pipe flashings (pipe jacks/vents).",
    manufacturerWarranty: "N/A",
    installerWarranty: "N/A",
    imageUrl: "https://images.unsplash.com/photo-1632759162444-142340324838?auto=format&fit=crop&q=80&w=800",
    photos: ["https://images.unsplash.com/photo-1632759162444-142340324838?auto=format&fit=crop&q=80&w=800"]
  },
  {
    name: "EMERGENCY TARPING (PITCHED ROOFS)",
    category: 'maintenance',
    description: "Immediate Defense: Critical Damage Containment. Rapid-response service engineered to provide an immediate, temporary seal against water infiltration.",
    manufacturerWarranty: "N/A",
    installerWarranty: "N/A",
    imageUrl: "https://images.unsplash.com/photo-1569420790675-9c869970c67e?auto=format&fit=crop&q=80&w=800",
    photos: ["https://images.unsplash.com/photo-1569420790675-9c869970c67e?auto=format&fit=crop&q=80&w=800"]
  },
  {
    name: "EMERGENCY MEMBRANE REPAIR (FLAT ROOFS)",
    category: 'maintenance',
    description: "Immediate Defense: Critical Membrane Containment. Rapid-response service engineered to provide an immediate, temporary, and robust seal against water infiltration caused by breaches in flat roof membranes.",
    manufacturerWarranty: "N/A",
    installerWarranty: "N/A",
    imageUrl: "https://images.unsplash.com/photo-1628135899986-905c48b2512f?auto=format&fit=crop&q=80&w=800",
    photos: ["https://images.unsplash.com/photo-1628135899986-905c48b2512f?auto=format&fit=crop&q=80&w=800"]
  },
  {
    name: "SHINGLE REPAIR & REPLACEMENT",
    category: 'maintenance',
    description: "Surgical Repair & Water-Shedding Integrity. Provides a permanent solution for localized shingle damage by surgically replacing missing, cracked, or compromised shingles.",
    manufacturerWarranty: "N/A",
    installerWarranty: "N/A",
    imageUrl: "https://images.unsplash.com/photo-1632759162444-142340324838?auto=format&fit=crop&q=80&w=800",
    photos: ["https://images.unsplash.com/photo-1632759162444-142340324838?auto=format&fit=crop&q=80&w=800"]
  },
  {
    name: "ROOF DEBRIS REMOVAL",
    category: 'maintenance',
    description: "Proactive Maintenance for Peak Performance & Longevity. Critical maintenance service engineered to clear all organic and inorganic debris from the roof surface.",
    manufacturerWarranty: "N/A",
    installerWarranty: "N/A",
    imageUrl: "https://images.unsplash.com/photo-1622325350325-116035129683?auto=format&fit=crop&q=80&w=800",
    photos: ["https://images.unsplash.com/photo-1622325350325-116035129683?auto=format&fit=crop&q=80&w=800"]
  },
  {
    name: "ROOF REPAIR",
    category: 'maintenance',
    description: "Comprehensive repair service to restore water-shedding capability. Includes identification of leak sources, removal of compromised materials, and installation of compatible replacement components.",
    manufacturerWarranty: "Material Specific",
    installerWarranty: "RHIVE 1-Year Repair Warranty",
    imageUrl: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?q=80&w=1200&auto=format&fit=crop", 
    photos: ["https://images.unsplash.com/photo-1504307651254-35680f356dfd?q=80&w=1200&auto=format&fit=crop"]
  },
  {
    name: "CUSTOM SERVICE",
    description: "Enter technical scope of work for this specific service protocol here...",
    manufacturerWarranty: "Material Specific",
    installerWarranty: "RHIVE 1-Year Service Warranty",
    category: 'maintenance'
  }
];
