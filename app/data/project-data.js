/* =====================================================================
   SANCTUM WAVES - PROJECT DATA
   This is the ONLY file you need to edit when project facts change.
   Open it in Notepad, change the text between the quotes, save, reopen
   START-HERE.html.

   RULE: every fact carries where it came from.
     src: "p.30"   = page 30 of the brochure (Sanctum_CTB-V4 Low Res, 24 Jul 2026)
     status: "verified"     printed in the brochure
             "confirm"      not in the brochure, or unclear - ask the developer
             "illustrative" drawn for visualisation only
   Never put prices, availability, offers or possession dates here unless
   the developer has confirmed them in writing.
   ===================================================================== */
window.SW_PROJECT = {
  name: "Sanctum Waves",
  developer: "Arun Developers",
  tagline: "Escape the ordinary",
  subtitle: "3 & 2 BHK residences at prime Ravet",
  version: "1.2",
  updated: "23 Dec 2026",
  brochure: "Sanctum_CTB-V4 (Low Res), 40 pages, dated 24 Jul 2026",

  contact: {
    address: "Survey No. 206/1 at Ravet, Haveli, Pune, 412 101",
    phone: "+91 84465 00500",
    web: "www.arundevelopers.com",
    rera: "P52100078503",
    reraSite: "https://maharera.mahaonline.gov.in",
    entity: "Redevelopment project undertaken by M/S City Ethernal LLP",
    src: "p.40"
  },

  floors: 13,                       // "13 floors residential towers", p.11
  startFloor: 7,

  /* Which two wings stand next to Ravet Village Road: "AB" or "CD".
     The brochure does not say, so "AB" is an assumption. If the developer says C and D,
     write "CD": the 3D building, the views and the landmark names all swap over. */
  roadSide: "AB",

  /* flat number on every typical floor -> apartment type */
  wings: {
    A: { src: "p.30", areaTable: true,  flats: { 1: "716", 2: "799",  3: "799",  4: "818", 5: "818", 6: "1092", 7: "1092", 8: "716" } },
    B: { src: "p.31", areaTable: true,  flats: { 1: "716", 2: "1092", 3: "1092", 4: "818", 5: "818", 6: "799",  7: "799",  8: "716" } },
    C: { src: "p.32", areaTable: false, flats: { 1: "716", 2: "799",  3: "799",  4: "818", 5: "818", 6: "1092", 7: "1092", 8: "716" } },
    D: { src: "p.33", areaTable: false, flats: { 1: "716", 2: "1092", 3: "1092", 4: "818", 5: "818", 6: "799",  7: "799",  8: "716" } }
  },

  /* areas in sq ft exactly as printed in the brochure tables (p.30 and p.31).
     Wings C and D have no area table in the brochure: only the usable area in the flat label. */
  types: {
    "716":  { bhk: 2, code: "2 BHK (O)", carpet: 636, deck: 60,  dry: 20, usable: 716,  baths: 2, balconies: 1,
              plan: "unit-716-plan", own: true },      /* furnished plan made for this presentation, not from the brochure */
    "799":  { bhk: 2, code: "2 BHK (U)", carpet: 709, deck: 72,  dry: 18, usable: 799,  baths: 2, balconies: 1, handed: "A2 B6",
              plan: "unit-799-plan",  cut: "unit-799-cut",  planSrc: "p.35", cutSrc: "p.36" },
    "818":  { bhk: 2, code: "2 BHK (U)", carpet: 728, deck: 72,  dry: 18, usable: 818,  baths: 2, balconies: 1,
              plan: "unit-818-plan", own: true },      /* furnished plan made for this presentation, not from the brochure */
    "1092": { bhk: 3, code: "3 BHK",     carpet: 922, deck: 145, dry: 25, usable: 1092, baths: 3, balconies: 3, handed: "A7 B3",
              plan: "unit-1092-plan", cut: "unit-1092-cut", planSrc: "p.37", cutSrc: "p.38" }
  },

  /* room sizes exactly as printed on the wing plans (p.30-33).
     v  = size printed for most flats of this type
     by = flats where the brochure prints a different size, e.g. "A5 B4" means Wing A flat 5 and Wing B flat 4
     "?" = the print cannot be read. The app then says "Ask the developer" */
  rooms: {
    "716": [
      { n: "Living",          v: "10'0\" x 14'0\"" },
      { n: "Balcony",         v: "9'11\" x 6'0\"" },
      { n: "Master bedroom",  v: "10'0\" x 12'7\"" },
      { n: "Wardrobe",        v: "1'11\" x 4'9\"" },
      { n: "Bedroom",         v: "10'0\" x 10'6\"" },
      { n: "Kitchen",         v: "7'7\" x 7'0\"",  by: { "C1 C8 D1 D8": "8'6\" x 7'0\"" } },
      { n: "Dining",          v: "2'10\" x 7'9\"", by: { "C1 C8 D1 D8": "3'5\" x 7'9\"" } },
      { n: "Dry balcony",     v: "4'3\" x 5'3\"" },
      { n: "Toilet",          v: "6'10\" x 5'2\"" },
      { n: "Toilet",          v: "5'2\" x 7'2\"",  by: { "C1 C8 D8": "4'6\" x 5'6\"", "D1": "4'6\" x 5'2\"" } },
      { n: "Entrance lobby",  v: "4'10\" x 4'9\"", by: { "A8": "4'9\" x 4'10\"", "C1 C8 D1 D8": "?" } }
    ],
    "799": [
      { n: "Living",          v: "12'1\" x 14'0\"" },
      { n: "Balcony",         v: "12'1\" x 6'0\"" },
      { n: "Master bedroom",  v: "11'4\" x 12'10\"" },
      { n: "Wardrobe",        v: "1'11\" x 6'7\"" },
      { n: "Bedroom",         v: "10'10\" x 10'6\"" },
      { n: "Kitchen",         v: "9'4\" x 7'0\"" },
      { n: "Dining",          v: "2'6\" x 8'4\"",  by: { "B7 C2 D7": "2'6\" x 8'3\"" } },
      { n: "Dry balcony",     v: "5'0\" x 4'7\"" },
      { n: "Toilet",          v: "8'0\" x 5'0\"" },
      { n: "Toilet",          v: "4'6\" x 5'6\"" },
      { n: "Entrance lobby",  v: "5'1\" x 4'10\"" }
    ],
    "818": [
      { n: "Living",          v: "12'1\" x 14'0\"" },
      { n: "Balcony",         v: "12'1\" x 6'0\"" },
      { n: "Master bedroom",  v: "12'4\" x 12'10\"" },
      { n: "Wardrobe",        v: "1'11\" x 7'11\"" },
      { n: "Bedroom",         v: "11'0\" x 10'6\"", by: { "A5 B4 C5 D4": "11'2\" x 10'6\"" } },
      { n: "Kitchen",         v: "9'7\" x 7'0\"",   by: { "A5 B4 C5 D4": "9'4\" x 7'0\"" } },
      { n: "Dining",          v: "3'1\" x 8'4\"",   by: { "A4": "3'1\" x 8'3\"", "A5": "2'6\" x 8'3\"", "B4 C5 D4": "2'6\" x 8'4\"" } },
      { n: "Dry balcony",     v: "4'5\" x 5'0\"" },
      { n: "Toilet",          v: "8'0\" x 5'0\"" },
      { n: "Toilet",          v: "4'6\" x 5'6\"" },
      { n: "Entrance lobby",  v: "5'1\" x 4'10\"" }
    ],
    "1092": [
      { n: "Living",            v: "12'2\" x 14'5\"" },
      { n: "Living balcony",    v: "12'2\" x 6'0\"" },
      { n: "Master bedroom 1",  v: "14'4\" x 10'6\"" },
      { n: "Master bedroom 2",  v: "10'6\" x 14'0\"" },
      { n: "Bedroom",           v: "10'10\" x 10'6\"" },
      { n: "Bedroom balcony",   v: "6'4\" x 5'9\"" },
      { n: "Bedroom balcony",   v: "6'4\" x 5'8\"" },
      { n: "Kitchen",           v: "8'8\" x 8'0\"" },
      { n: "Dining",            v: "1'7\" x 8'9\"" },
      { n: "Dry balcony",       v: "5'3\" x 5'7\"" },
      { n: "Toilet",            v: "6'3\" x 6'0\"" },
      { n: "Toilet",            v: "6'3\" x 6'0\"" },
      { n: "Toilet",            v: "5'3\" x 7'8\"", by: { "C6 C7 D2 D3": "5'3\" x 6'4\"" } },
      { n: "Entrance lobby",    v: "4'11\" x 4'4\"" }
    ]
  },
  roomNote: "Sizes as printed on the brochure floor plans. Dimensions are of unfinished to unfinished surfaces and may vary due to finishing items like plaster, gypsum, dado etc.",

  /* project highlights printed in the brochure */
  highlights: [
    { v: "60,000+", u: "sq ft",  t: "of amenities",            src: "p.11" },
    { v: "60%",     u: "",       t: "open space",              src: "p.11" },
    { v: "43,000",  u: "sq ft",  t: "skydeck retreat",         src: "p.10" },
    { v: "10,000",  u: "sq ft",  t: "green lawn",              src: "p.10" },
    { v: "6,500+",  u: "sq ft",  t: "boat club",               src: "p.10" },
    { v: "40+",     u: "",       t: "onboard delights",        src: "p.10" },
    { v: "3",       u: "",       t: "signature decks",         src: "p.10" },
    { v: "13",      u: "floors", t: "residential towers",      src: "p.11" }
  ],
  why: [
    "3 level amenities from 1 to 60 years", "Covered rooftop experiences", "4 balconies in 3 BHK",
    "Elite entrance lobby & drop-off", "Dedicated amenities for both the clusters", "Dedicated driver's room",
    "Additional wardrobe space", "Uniform ocean line elevation"
  ],
  whySrc: "p.10-11",

  /* gallery: real brochure pictures. kind "render" = developer's artistic impression, "mood" = lifestyle photograph */
  gallery: [
    { id: "aerial",    t: "Rooftop from the air",            d: "Three voyages. Endless experiences.",                               src: "p.16", kind: "render" },
    { id: "clubhouse", t: "Clubhouse \"On Board\"",          d: "Your private island. Cruise lifestyle redefined.",                 src: "p.19-20", kind: "render" },
    { id: "sitout",    t: "Sit-out & party area",            d: "Parents' sit-out, trellis floral tunnel, kitty party area, BBQ and food serving counter", src: "p.17", kind: "render" },
    { id: "gym",       t: "Open air gym",                    d: "Multipurpose lawn, futsal, box cricket sky plex, open air gym",    src: "p.18", kind: "render" },
    { id: "play",      t: "Children's play area",            d: "",                                                                  src: "p.23", kind: "render" },
    { id: "court",     t: "Play court",                      d: "",                                                                  src: "p.24", kind: "render" },
    { id: "yoga",      t: "Yoga & aerobics",                 d: "",                                                                  src: "p.22", kind: "render" },
    { id: "lobby",     t: "Lobby entrance",                  d: "",                                                                  src: "p.21", kind: "render" },
    { id: "lawn",      t: "Multipurpose lawn",               d: "",                                                                  src: "p.25", kind: "mood" },
    { id: "jogging",   t: "Walkway & jogging track",         d: "",                                                                  src: "p.25", kind: "mood" },
    { id: "trellis",   t: "Trellis & floral tunnel",         d: "",                                                                  src: "p.26", kind: "mood" },
    { id: "cabana",    t: "Cabana, family & party area",     d: "",                                                                  src: "p.26", kind: "mood" },
    { id: "hero-day",     t: "The towers by day",            d: "Designed to sail above the ordinary",                               src: "p.13", kind: "render" },
    { id: "hero-evening", t: "The towers in the evening",    d: "Every voyage begins with a view",                                   src: "p.12", kind: "render" },
    { id: "hero-river",   t: "From the river side",          d: "Prime Ravet, Pune's fastest-evolving address",                      src: "p.8",  kind: "render" }
  ],

  /* travel-time rings exactly as printed on p.6. No distances are given in the brochure, so none are shown. */
  nearby: {
    src: "p.6",
    rings: [
      { min: 5,  places: ["Akurdi Railway Station", "Mumbai-Pune Expressway", "D-Mart Ravet", "GG International School", "Podar Jumbo School", "Basket Bridge", "Pradikarn"] },
      { min: 10, places: ["Durga Tekdi", "Elpro City Square", "Iskcon Temple", "Phoenix Mall of the Millennium", "Aditya Birla Memorial Hospital", "Mukai Chowk", "D.Y. Patil School & University"] },
      { min: 15, places: ["Talegaon Toll Naka", "Pune-Bengaluru Highway Connectivity", "Hinjawadi IT Hub", "Baner-Balewadi Business Corridor", "Balewadi High Street", "MCA International Stadium"] }
    ]
  },

  specifications: {
    src: "p.28",
    groups: [
      { t: "Structure",            i: ["Earthquake resisting RCC structure with aluminium formwork"] },
      { t: "Flooring",             i: ["600 mm x 1200 mm vitrified tiles in living, kitchen & children bedroom", "600 mm x 1200 mm matt finished tiles in all toilets"] },
      { t: "Doors & frames",       i: ["Decorative laminated main door with digital lock", "Laminate finish for internal doors"] },
      { t: "Windows",              i: ["Powder coated aluminium sliding window with mosquito net", "Granite sill for windows", "Clear 4 mm glass (Asahi/Modi or equivalent brand)", "Safety grills for all windows"] },
      { t: "Kitchen",              i: ["Granite platform with stainless steel sink", "Designer dado tiles", "Provision for water purifier"] },
      { t: "Bathroom & toilets",   i: ["Hindware/Cera or equivalent brand for sanitary ware", "Jaquar/Cera or equivalent brand for CP fittings", "Provision for geyser"] },
      { t: "Electrification",      i: ["Legrand/Schindler or equivalent brand for switches", "Provision for inverter, washing machine, refrigerator", "Provision for AC", "TV point in living & master bedroom", "Common area electricity sourced from solar power"] },
      { t: "Security",             i: ["Video door phone & intercom facility", "Bio-metric door access in parking lobby", "Gated community with grand entry gate & exit gate", "CCTV in common area & WiFi in basement"] },
      { t: "Wall & paint",         i: ["Weather shield paint for external walls", "OBD for internal walls"] },
      { t: "Power back-up & extras", i: ["DG back-up for lifts & common areas", "Sewage treatment plant", "Rainwater harvesting", "Organic waste converter"] }
    ]
  },

  /* CONTENT AUDIT - shown in the app under "Sources" and in docs/content-audit.html */
  audit: {
    verified: [
      { t: "Project name, developer, tagline, 2 & 3 BHK at Ravet", src: "p.1" },
      { t: "13 residential floors; 4 wings A, B, C, D; 8 flats on a typical floor", src: "p.11, p.30-33" },
      { t: "Flat number, type, RERA carpet, deck, dry balcony and usable carpet area for wings A and B", src: "p.30-31" },
      { t: "Usable area of every flat in wings C and D (printed on the flat label)", src: "p.32-33" },
      { t: "Room sizes for every flat on all four wing plans, except the entrance lobby of flats 1 and 8 in wings C and D", src: "p.30-33" },
      { t: "Direction of the flats: balconies open to the west (top of plan) and east (bottom), from the compass on the plans", src: "p.30-33" },
      { t: "Furnished plan and cut-section of the 799 sq ft 2 BHK and the 1092 sq ft 3 BHK", src: "p.35-38" },
      { t: "Amenity names, amenity pictures and the headline figures (60,000+ sq ft, 60% open space and others)", src: "p.10-26" },
      { t: "Specifications", src: "p.28" },
      { t: "Travel-time rings: 5, 10 and 15 minutes", src: "p.6" },
      { t: "Address, phone, website, MahaRERA number P52100078503, project entity", src: "p.40" }
    ],
    confirm: [
      { t: "Which two wings stand next to Ravet Village Road. The brochure does not label the wings on the site plan (p.15). The app assumes A and B. One setting, roadSide in the data file, changes it to C and D.", why: "Changes the view shown for every flat" },
      { t: "RERA carpet / deck / dry balcony split for wings C and D. The brochure prints no area table on p.32-33 and a few kitchen, dining and toilet sizes differ from wings A and B.", why: "The app shows the usable area only" },
      { t: "Possible misprints: Wing D flat 1 toilet reads 4'6\" x 5'2\" while its mirror flat 8 reads 4'6\" x 5'6\"; the larger bedroom is labelled \"Bedroom\" in Wing A flats 1, 2 and Wing C flats 1, 2 but \"M.Bedroom\" in the mirror flats; \"Pradikarn\" on the travel-time page (p.6) is probably Pradhikaran; the switch brand \"Schindler\" (p.28) is probably Schneider.", why: "Shown exactly as printed" },
      { t: "Entrance lobby size of flats 1 and 8 in wings C and D. The print is too blurred to read in the brochure file supplied.", why: "The app says \"Ask the developer\"" },
      { t: "Apartment numbering on the doors (for example 704). The brochure gives only flat numbers 1 to 8 per floor.", why: "The app says \"Floor 7, Flat 4\"" },
      { t: "Floor-to-floor height and height of the podium. Assumed 2.95 m per floor with the first residential floor 6.6 m above ground.", why: "Affects how high each view is" },
      { t: "\"4 balconies in 3 BHK\" (p.11): the plan shows three balconies plus one dry balcony.", why: "Wording to be agreed" },
      { t: "Furnished plan and cut-section for the 716 and 818 sq ft homes are not in the brochure.", why: "The app shows a furnished plan made for this presentation, marked as artist's impression" },
      { t: "Refuge floors, parking levels, and whether every floor from 1 to 13 follows the typical plan.", why: "Not stated in the brochure" },
      { t: "Room sizes that do not match the drawing. For the 716 sq ft homes, wings C and D print kitchen 8'6\" x 7'0\", dining 3'5\" x 7'9\" and common toilet 4'6\" x 5'6\", but the drawing is the same as in wings A and B, which print 7'7\", 2'10\" and 5'2\" x 7'2\". The common toilet of the 1092 sq ft homes is 5'3\" x 7'8\" in A and B and 5'3\" x 6'4\" in C and D.", why: "Walk inside shows the printed size and marks it; the picture follows the drawing" },
      { t: "Clear ceiling height, door and window heights and the finished floor of the master bedroom. The plans on p.30-31 show a wood look there, p.32-33 and the furnished plans show tiles, and the specifications (p.28) do not list it.", why: "Walk inside uses 2.8 m ceilings, usual door and window heights, and tiles" },
      { t: "Prices, offers, availability, possession date and construction status.", why: "Deliberately not shown anywhere" }
    ],
    illustrative: [
      { t: "All \"View from home\" pictures. They are computer-generated from a 3D model built by tracing the brochure plans. Actual view may differ.", src: "" },
      { t: "All \"Walk inside\" pictures. The rooms are built to the sizes printed in the brochure. Ceiling height, door and window heights, wall thickness, furniture, kitchen, bathroom fittings, colours and daylight are examples. Actual home may differ.", src: "" },
      { t: "Surroundings: positions of roads, river, bridge and building outlines come from open map data (OpenStreetMap contributors / Overture Maps). Building heights, colours, trees, people and vehicles are estimated.", src: "" },
      { t: "Surroundings are shown finished and tidy. Open land next to the project may be built on in future.", src: "" },
      { t: "Furniture, decor, lighting and finishes inside the homes are suggestions and not part of the standard offering.", src: "" },
      { t: "3D building model: proportions traced from the plans and elevations, not from construction drawings.", src: "" }
    ]
  },

  disclaimer: "Artist's impression of the completed project. Actual view, finishes and surroundings may differ.",
  legal: "The perspective images are artistic impressions / schematic representations of the project. Many items shown in the images are not included in the standard offering and are only an indication of how the units can be used. (Brochure p.40)",
  mapCredit: "Map data (c) OpenStreetMap contributors, Overture Maps Foundation. Ground colours: contains modified Copernicus Sentinel data 2025. Heights and landscaping illustrative."
};
