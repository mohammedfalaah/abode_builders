import { Project, ProjectStory, CinematicReveal, CraftDetail } from "@/types";

export const PROJECTS: Project[] = [
  {
    id: "1",
    slug: "the-earth-house",
    name: "The Earth House",
    tagline: "Rammed earth, raw concrete, and open courtyard sanctuary",
    headline: "A Home Rooted in Nature.",
    category: "Residential",
    categories: ["Residential", "Contemporary"],
    location: "Kochi, Kerala",
    city: "Kochi",
    year: "2024",
    area: "4,850 sq.ft",
    siteFootprint: "24 Cents (10,450 sq.ft)",
    status: "Completed",
    architecturalStyle: "Tropical Contemporary",
    clientType: "Private Residence",
    constructionDuration: "14 Months",
    featured: true,
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1600&auto=format&fit=crop",
    heroImage: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=2400&auto=format&fit=crop",
    gallery: [
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?q=80&w=1800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=1800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?q=80&w=1800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1600585154526-990dced4db0d?q=80&w=1800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?q=80&w=1800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=1800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1600585152220-90363fe7e115?q=80&w=1800&auto=format&fit=crop",
    ],
    overview:
      "The Earth House is an exploration in tactile grounding and tropical passive cooling. Rooted in traditional Kerala courtyard vernacular yet sculpted with razor-sharp modernist geometry, the residence breathes naturally through landscaped internal courts, perforated terracotta screens, and raw board-marked concrete cantilevers.",
    designConcept:
      "Centering around a dual-level sunken tropical courtyard, the home is oriented to capture south-westerly monsoon breezes while sheltering from harsh afternoon sunlight. Earthy tones, teak accents, and locally quarried laterite establish an organic symbiosis with the indigenous greenery.",
    stories: [
      {
        id: "concept",
        number: "01",
        title: "THE CONCEPT",
        subtitle: "Rooted in Topography & Breeze",
        description:
          "The Earth House was conceived not as an object placed onto the land, but as an architectural landform emerging from the soil. The layout responds to the trajectory of the tropical sun and prevailing monsoon winds, carving internal garden voids that naturally ventilate the home throughout the seasons.",
        highlights: [
          "Passive solar orientation minimizing afternoon glare",
          "Sunken wind-catching courtyard promoting cross-ventilation",
          "Continuous thermal chimney effect reducing reliance on HVAC",
        ],
        image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1800&auto=format&fit=crop",
        imageCaption: "Volumetric cantilever floating above native laterite garden",
      },
      {
        id: "architecture",
        number: "02",
        title: "THE ARCHITECTURE",
        subtitle: "Volumetric Precision & Deep Cantilevers",
        description:
          "Sculptural board-marked concrete slabs extend outwards into dramatic 12-foot overhangs, casting deep shade over generous verandahs. Floating bridges traverse the central open courtyard, connecting private family suites with double-height communal gathering spaces while celebrating natural transitions.",
        highlights: [
          "12-foot cantilevered verandahs shielding facades from monsoon rains",
          "Floating steel and teak bridges spanning the central atrium",
          "Recessed pocket sliding glass walls dissolving exterior barriers",
        ],
        image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?q=80&w=1800&auto=format&fit=crop",
        imageCaption: "Double-height interior atrium opening onto internal reflecting pool",
      },
      {
        id: "materials",
        number: "03",
        title: "MATERIALS",
        subtitle: "Tactile Earth, Concrete & Reclaimed Teak",
        description:
          "A deeply honest material palette defines every surface. Stabilized rammed earth extracted directly from the excavation site forms 18-inch thick perimeter walls, paired with raw board-marked concrete, honed basalt stone, and century-old salvaged teakwood louvers that patina gracefully over decades.",
        highlights: [
          "Site-excavated rammed earth walls providing high thermal mass",
          "Cast-in-place pine formwork concrete with deep organic graining",
          "Honed natural basalt with subtle leathered texture underfoot",
          "Century-old salvaged timber louvers filtering tropical glare",
        ],
        image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=1800&auto=format&fit=crop",
        imageCaption: "Tactile junction of raw concrete, earth plaster, and warm teakwood",
      },
      {
        id: "living",
        number: "04",
        title: "LIVING EXPERIENCE",
        subtitle: "Thresholds Dissolving Into Landscape",
        description:
          "Living here is an experience of constant dialogue with nature. Floor-to-ceiling glass tracks disappear entirely into stone pockets, allowing the living lounge to merge seamlessly with shallow reflective lily pools, bird song, and cascading monsoon foliage.",
        highlights: [
          "Zero-threshold transitions between indoor lounge and verandah",
          "Reflective lily pools acting as evaporative cooling reservoirs",
          "Bespoke indirect lighting choreography shifting from dusk to night",
        ],
        image: "https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?q=80&w=1800&auto=format&fit=crop",
        imageCaption: "Evening atmosphere where warm interior lights glow across water",
      },
    ],
    cinematicReveals: [
      {
        quote: "Architecture that embraces natural light.",
        subtext: "Morning sun filtering through hand-crafted teak screens.",
        image: "https://images.unsplash.com/photo-1600585154526-990dced4db0d?q=80&w=2200&auto=format&fit=crop",
      },
      {
        quote: "Materials that age beautifully with time.",
        subtext: "Natural stone, timber, and board-marked concrete patinating in harmony.",
        image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?q=80&w=2200&auto=format&fit=crop",
      },
      {
        quote: "Where modern architecture meets living nature.",
        subtext: "A serene tropical sanctuary built for timeless living.",
        image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=2200&auto=format&fit=crop",
      },
    ],
    craftDetails: [
      {
        title: "Timber Ceiling & Louver Slats",
        tag: "Joinery",
        description: "Salvaged heritage teakwood hand-planed by regional master carpenters.",
        image: "https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?q=80&w=900&auto=format&fit=crop",
      },
      {
        title: "Stabilized Rammed Earth",
        tag: "Thermal Envelope",
        description: "Locally excavated soil pressed into monolithic 18-inch thick cooling walls.",
        image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=900&auto=format&fit=crop",
      },
      {
        title: "Honed Basalt Stone Flooring",
        tag: "Surfaces",
        description: "Volcanic basalt with custom leathered texture and brass movement inlays.",
        image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?q=80&w=900&auto=format&fit=crop",
      },
      {
        title: "Pocket Glazing Tracks",
        tag: "Fenestration",
        description: "Floor-to-ceiling recessed frames completely concealed within stone cavities.",
        image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=900&auto=format&fit=crop",
      },
    ],
    materials: [
      { name: "Exposed Board-Marked Concrete", description: "Cast-in-place with local pine formwork for deep organic graining." },
      { name: "Stabilized Rammed Earth", description: "Thermally massive exterior facades keeping interior temperatures 4°C cooler." },
      { name: "Reclaimed Teak & Teakwood Slats", description: "Salvaged timber ceilings and bespoke louver systems." },
      { name: "Basalt Stone Flooring", description: "Honed natural basalt with subtle leathered texture underfoot." },
    ],
    architecturalDetails: [
      { title: "Passive Microclimate", detail: "Internal lightwell creates natural convection currents throughout all living spaces." },
      { title: "Seamless Fenestration", detail: "Floor-to-ceiling recessed glazing tracks disappearing into pocket stone walls." },
      { title: "Verandah Transition", detail: "12-foot deep cantilevered verandah blending indoor lounge directly into shallow lily pools." },
    ],
    stats: [
      { label: "Built-up Area", value: "4,850 sq.ft" },
      { label: "Site Footprint", value: "24 Cents" },
      { label: "Construction Cycle", value: "14 Months" },
      { label: "Passive Energy", value: "40% Less HVAC Load" },
    ],
  },
  {
    id: "2",
    slug: "villa-serenity",
    name: "Villa Serenity",
    tagline: "Hillside luxury villa cradled by mist and stone terraces",
    headline: "Suspended in Mountain Mist.",
    category: "Villas",
    categories: ["Villas", "Contemporary"],
    location: "Wayanad, Kerala",
    city: "Wayanad",
    year: "2024",
    area: "6,200 sq.ft",
    siteFootprint: "48 Cents (20,900 sq.ft)",
    status: "Completed",
    architecturalStyle: "Modern Alpine Vernacular",
    clientType: "Private Hillside Retreat",
    constructionDuration: "18 Months",
    featured: true,
    image: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?q=80&w=1600&auto=format&fit=crop",
    heroImage: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?q=80&w=2400&auto=format&fit=crop",
    gallery: [
      "https://images.unsplash.com/photo-1613490493576-7fde63acd811?q=80&w=1800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=1800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?q=80&w=1800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1600585152220-90363fe7e115?q=80&w=1800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=1800&auto=format&fit=crop",
    ],
    overview:
      "Perched on a dramatic slope overlooking mist-veiled plantations, Villa Serenity redefines tropical alpine living. Tiered retaining walls carved from indigenous granite anchor floating glass pavilions that open out to sweeping panoramic valley views.",
    designConcept:
      "A dialogue between weight and weightlessness. Heavy stone plinths emerge from the mountain terrain, supporting ultra-slender steel and timber roof planes that seem to hover over the landscape.",
    stories: [
      {
        id: "concept",
        number: "01",
        title: "THE CONCEPT",
        subtitle: "Alpine Contours & Panoramic Sightlines",
        description:
          "Constructed into a 28-degree hillside gradient, Villa Serenity stepped down the terrain in terraces. The architecture steps down naturally to safeguard existing trees while maximizing 270-degree views across the tea plantation valleys.",
        highlights: [
          "Tiered topography integration avoiding mass excavation",
          "Preservation of native high-altitude flora",
          "Unobstructed panoramic mountain sunrise orientation",
        ],
        image: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?q=80&w=1800&auto=format&fit=crop",
        imageCaption: "Terraced mountain villa looking out over tea plantation valleys",
      },
      {
        id: "architecture",
        number: "02",
        title: "THE ARCHITECTURE",
        subtitle: "Stone Plinths & Floating Glass Pavilions",
        description:
          "Heavy granite podiums rooted deep into rock form the base, while upper glass pavilions hover lightly above. Thin steel fascia lines and low-pitched overhanging zinc roofs protect from severe highland monsoons while framing dynamic cloud formations.",
        highlights: [
          "Cantilevered 18-meter infinity lap pool visually blending into valley horizon",
          "Ultra-slender steel structure maximizing transparent envelope",
          "Linear skylight gallery illuminating core stone spine",
        ],
        image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=1800&auto=format&fit=crop",
        imageCaption: "Cantilevered infinity edge pool mirroring the mountain skyline",
      },
      {
        id: "materials",
        number: "03",
        title: "MATERIALS",
        subtitle: "Quarried Granite, Thermo-Ash & Brushed Brass",
        description:
          "Every stone was sourced from local Wayanad quarries and chiseled by hand. Thermo-treated ash timber resists high humidity without chemical varnishes, creating an earthy contrast against matte black structural steel and aged brass fittings.",
        highlights: [
          "85 tonnes of indigenous hand-chiseled fieldstone",
          "Thermal-modified ash decking with natural weather immunity",
          "Double-glazed argon-filled low-E insulated glass",
          "Custom hand-patinated brass hardware",
        ],
        image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?q=80&w=1800&auto=format&fit=crop",
        imageCaption: "Double-height volcanic stone fireplace in primary living gallery",
      },
      {
        id: "living",
        number: "04",
        title: "LIVING EXPERIENCE",
        subtitle: "Cradled by Fire, Fog & Forest",
        description:
          "Evenings at Villa Serenity revolve around the monolithic two-story volcanic stone fireplace. Motorized glass facades slide open completely to allow chilly mountain fog to roll across heated basalt terraces, blurring the line between inside comfort and wild nature.",
        highlights: [
          "Heated interior floors powered by passive solar hydronics",
          "Continuous visual connection to shifting cloudscapes",
          "Acoustic tranquility insulated against mountain wind storms",
        ],
        image: "https://images.unsplash.com/photo-1600585152220-90363fe7e115?q=80&w=1800&auto=format&fit=crop",
        imageCaption: "Evening glow warming the open terrace pavilions",
      },
    ],
    cinematicReveals: [
      {
        quote: "Architecture that embraces natural light.",
        subtext: "Morning mist breaking into golden highland illumination.",
        image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=2200&auto=format&fit=crop",
      },
      {
        quote: "Spaces designed for everyday serenity.",
        subtext: "Cantilevered stone decks suspended above the tea canopy.",
        image: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?q=80&w=2200&auto=format&fit=crop",
      },
      {
        quote: "Where modern architecture meets wild nature.",
        subtext: "An uncompromising testament to hillside craftsmanship.",
        image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?q=80&w=2200&auto=format&fit=crop",
      },
    ],
    craftDetails: [
      {
        title: "Dry-Stack Granite Plinth",
        tag: "Masonry",
        description: "Hand-chiseled boulders laid without visible mortar joints.",
        image: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?q=80&w=900&auto=format&fit=crop",
      },
      {
        title: "Thermo-Treated Ash Deck",
        tag: "Woodwork",
        description: "Rot-resistant exterior decking aging to a refined silver patina.",
        image: "https://images.unsplash.com/photo-1600585152220-90363fe7e115?q=80&w=900&auto=format&fit=crop",
      },
      {
        title: "Minimal Frame Glass Walls",
        tag: "Glazing",
        description: "Structural glass corners offering uninterrupted valley panoramas.",
        image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=900&auto=format&fit=crop",
      },
      {
        title: "Volcanic Fireplace Hearth",
        tag: "Hearth",
        description: "Monolithic two-story volcanic stone chimney acting as the home's thermal heart.",
        image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?q=80&w=900&auto=format&fit=crop",
      },
    ],
    materials: [
      { name: "Wayanad Fieldstone", description: "Hand-chiseled dry-stack retaining walls executed by regional stonemasons." },
      { name: "Thermo-Treated Ash Wood", description: "Weather-resistant exterior decking and soffit paneling." },
      { name: "Double-Glazed Low-E Glass", description: "Floor-to-ceiling panels maximizing morning mountain light." },
      { name: "Brushed Brass Accents", description: "Custom artisanal hardware aging gracefully with the mist." },
    ],
    architecturalDetails: [
      { title: "Infinity Edge Pool", detail: "Cantilevered 18-meter lap pool echoing the horizon line of the tea valley." },
      { title: "Sky-lit Meditation Spine", detail: "Central axial corridor lit by continuous linear skylight casting geometric sunbeams." },
      { title: "Fireplace Core", detail: "Monolithic two-story volcanic stone chimney acting as the home's thermal heart." },
    ],
    stats: [
      { label: "Built-up Area", value: "6,200 sq.ft" },
      { label: "Terrain Elevation", value: "850m MSL" },
      { label: "Construction Cycle", value: "18 Months" },
      { label: "Natural Stone Used", value: "85 Tonnes" },
    ],
  },
  {
    id: "3",
    slug: "the-courtyard-residence",
    name: "The Courtyard Residence",
    tagline: "Reimagined Nalukettu architecture for modern family life",
    headline: "The Courtyard as a Living Heart.",
    category: "Residential",
    categories: ["Residential", "Contemporary"],
    location: "Kozhikode, Kerala",
    city: "Kozhikode",
    year: "2023",
    area: "5,400 sq.ft",
    siteFootprint: "32 Cents (13,900 sq.ft)",
    status: "Completed",
    architecturalStyle: "Reimagined Vernacular",
    clientType: "Multi-Generational Residence",
    constructionDuration: "16 Months",
    featured: true,
    image: "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?q=80&w=1600&auto=format&fit=crop",
    heroImage: "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?q=80&w=2400&auto=format&fit=crop",
    gallery: [
      "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?q=80&w=1800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?q=80&w=1800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1600573472591-ee6b68d14c68?q=80&w=1800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?q=80&w=1800&auto=format&fit=crop",
    ],
    overview:
      "A contemporary homage to Kerala's historic Nalukettu courtyard home. Designed for three generations under one roof, the residence revolves around an open-to-sky central atrium filled with rain trees and a stone water court.",
    designConcept:
      "Re-interpreting ancestral communal living for the 21st century. Sloping terracotta roof forms meet crisp steel frames, allowing monsoon rain to cascade dramatically into the central courtyard.",
    materials: [
      { name: "Clay Wirecut Bricks", description: "Exposed jali masonry walls providing natural cross-ventilation." },
      { name: "Cast Iron & Teak Pillars", description: "Sculptural slender structural columns supporting verandah eaves." },
      { name: "Kota Stone with Brass Inlays", description: "Honed green Kota stone floors with hand-polished brass dividers." },
      { name: "Microcement Wall Finishes", description: "Earthy, breathable natural lime-cement plastered surfaces." },
    ],
    architecturalDetails: [
      { title: "Rain Cascade Chute", detail: "Custom copper spouts channeling monsoon water into a central granite lotus pond." },
      { title: "Bespoke Jali Screens", detail: "Over 8,000 rotated terracotta bricks filtering evening sunlight and offering privacy." },
      { title: "Cross-Ventilation Channels", detail: "Perimeter air intakes drawing cool air through internal garden courtyards." },
    ],
    stats: [
      { label: "Built-up Area", value: "5,400 sq.ft" },
      { label: "Courtyard Core", value: "750 sq.ft" },
      { label: "Construction Cycle", value: "16 Months" },
      { label: "Clay Bricks", value: "24,000 Pcs" },
    ],
  },
  {
    id: "4",
    slug: "urban-haven",
    name: "Urban Haven",
    tagline: "Compact modern residence with inward-looking green sanctuary",
    headline: "An Inward Sanctuary Amid City Rhythms.",
    category: "Residential",
    categories: ["Residential", "Contemporary"],
    location: "Bangalore, Karnataka",
    city: "Bangalore",
    year: "2023",
    area: "3,800 sq.ft",
    siteFootprint: "12 Cents (5,220 sq.ft)",
    status: "Completed",
    architecturalStyle: "Urban Minimalist",
    clientType: "Private Executive Home",
    constructionDuration: "12 Months",
    featured: false,
    image: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?q=80&w=1600&auto=format&fit=crop",
    heroImage: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?q=80&w=2400&auto=format&fit=crop",
    gallery: [
      "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?q=80&w=1800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1600585154526-990dced4db0d?q=80&w=1800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?q=80&w=1800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1800&auto=format&fit=crop",
    ],
    overview:
      "Built on a tight urban plot, Urban Haven turns completely inward. A blank concrete facade shelters the owners from street noise, while the interior unfolds around a three-story vertical bamboo garden and sunken library.",
    designConcept:
      "Creating an oasis of stillness within a buzzing metropolis. Light, air, and foliage drop down through a continuous overhead glass skylight.",
    materials: [
      { name: "Bush-Hammered Concrete", description: "Textured monolithic perimeter walls offering acoustic tranquility." },
      { name: "Smoked European Oak", description: "Warm wide-plank flooring and architectural millwork." },
      { name: "Anodized Charcoal Aluminium", description: "Ultra-slim 20mm sightline sliding glass facades." },
      { name: "Travertine Stone Cladding", description: "Honed silver travertine accents on primary feature walls." },
    ],
    architecturalDetails: [
      { title: "Triple-Height Light Void", detail: "Central vertical garden illuminated by a motorized louvered skylight." },
      { title: "Acoustic Mass Walls", detail: "Perimeter concrete buffer reducing external urban traffic decibels by 85%." },
      { title: "Subterranean Wine Cellar", detail: "Naturally cooled underground cellar encased in raw basalt masonry." },
    ],
    stats: [
      { label: "Built-up Area", value: "3,800 sq.ft" },
      { label: "Site Plot", value: "50 x 70 ft" },
      { label: "Construction Cycle", value: "12 Months" },
      { label: "Daylight Factor", value: "92% Daylit" },
    ],
  },
  {
    id: "5",
    slug: "the-timber-pavilion",
    name: "The Timber Pavilion",
    tagline: "Eco-luxe weekend home blending plantation timber with stone",
    headline: "The Poetry of Timber and Stone.",
    category: "Villas",
    categories: ["Villas", "Contemporary"],
    location: "Munnar, Kerala",
    city: "Munnar",
    year: "2023",
    area: "4,200 sq.ft",
    siteFootprint: "35 Cents (15,240 sq.ft)",
    status: "Completed",
    architecturalStyle: "Tropical Wood Pavilion",
    clientType: "Private Plantation Villa",
    constructionDuration: "14 Months",
    featured: false,
    image: "https://images.unsplash.com/photo-1600573472591-ee6b68d14c68?q=80&w=1600&auto=format&fit=crop",
    heroImage: "https://images.unsplash.com/photo-1600573472591-ee6b68d14c68?q=80&w=2400&auto=format&fit=crop",
    gallery: [
      "https://images.unsplash.com/photo-1600573472591-ee6b68d14c68?q=80&w=1800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1600585152220-90363fe7e115?q=80&w=1800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?q=80&w=1800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1800&auto=format&fit=crop",
    ],
    overview:
      "Nestled among silver oak and cardamom bushes, The Timber Pavilion is an ode to traditional joinery and carbon-negative architecture. Prefabricated timber post-and-beam trusses rest lightly on low-impact concrete footings.",
    designConcept:
      "A lightweight canopy touching the ground gently. Warm wood finishes create an intimate, cocoon-like atmosphere that embraces the mountain cold.",
    materials: [
      { name: "Sustainably Harvested Teak", description: "Kiln-dried plantation teak louvers with natural matte linseed finish." },
      { name: "Oxidized Steel Brackets", description: "Bespoke structural joints crafted by heritage shipwrights." },
      { name: "Riverbed Pebbles & Slate", description: "Hydrological drainage margins filled with polished black river stones." },
    ],
    architecturalDetails: [
      { title: "Floating Foundation", detail: "Elevated structure allowing natural monsoon runoff to flow undisturbed below." },
      { title: "Operable Timber Louvers", detail: "Full-facade wooden screens adjusting dynamically for sun angle and mountain mist." },
      { title: "Solar Hydronic Heating", detail: "Rooftop thermal coils powering radiant in-floor warmth with zero carbon emissions." },
    ],
    stats: [
      { label: "Built-up Area", value: "4,200 sq.ft" },
      { label: "Embodied Carbon", value: "-35 Tonnes Net" },
      { label: "Construction Cycle", value: "14 Months" },
      { label: "Timber Joints", value: "1,200 Hand-fitted" },
    ],
  },
  {
    id: "6",
    slug: "minimalist-zen-loft",
    name: "Minimalist Zen Loft",
    tagline: "Tactile interior architecture rooted in natural stone and microcement",
    headline: "Purity of Space and Light.",
    category: "Interior",
    categories: ["Interior", "Contemporary"],
    location: "Kochi, Kerala",
    city: "Kochi",
    year: "2024",
    area: "3,100 sq.ft",
    siteFootprint: "Penthouse Level (3,100 sq.ft)",
    status: "Completed",
    architecturalStyle: "Warm Minimalist Interior",
    clientType: "Private Loft Residence",
    constructionDuration: "6 Months",
    featured: false,
    image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?q=80&w=1600&auto=format&fit=crop",
    heroImage: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?q=80&w=2400&auto=format&fit=crop",
    gallery: [
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?q=80&w=1800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=1800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?q=80&w=1800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1600585154526-990dced4db0d?q=80&w=1800&auto=format&fit=crop",
    ],
    overview:
      "A whole-floor penthouse interior renovation emphasizing warm minimalism, tactile surfaces, and architectural lighting. Every piece of furniture is bespoke and built-in, sculpting serene spatial continuity.",
    designConcept:
      "Eliminating visual static to cultivate peace. Seamless microcement floors and lime-washed walls establish a soothing canvas for raw timber elements and curated ceramics.",
    materials: [
      { name: "Seamless Warm Microtopping", description: "Jointless earthy floor plane extending across all rooms." },
      { name: "Fluted White Oak Wall Panels", description: "Concealing secret doors, storage, and home automation hubs." },
      { name: "Unlacquered Patina Bronze", description: "Custom tapware and bespoke hand-forged architectural pulls." },
    ],
    architecturalDetails: [
      { title: "Frameless Pivot Portals", detail: "10-foot tall floor-to-ceiling doors with hidden magnetic latches." },
      { title: "Circadian Lighting", detail: "Recessed indirect LED coves shifting in warmth from 2400K to 4000K throughout the day." },
      { title: "Monolithic Kitchen Island", detail: "Single block of leathered Nero Marquina granite acting as culinary sculpture." },
    ],
    stats: [
      { label: "Interior Area", value: "3,100 sq.ft" },
      { label: "Execution Time", value: "6 Months" },
      { label: "Custom Millwork", value: "100% Bespoke" },
    ],
  },
];

// Helper functions that guarantee every project has stories, reveals, and craft details
export function getProjectStories(project: Project): ProjectStory[] {
  if (project.stories && project.stories.length > 0) {
    return project.stories;
  }

  return [
    {
      id: "concept",
      number: "01",
      title: "THE CONCEPT",
      subtitle: "Site Harmony & Spatial Orientation",
      description: project.designConcept,
      highlights: [
        "Climate-responsive orientation maximizing daylight",
        "Natural air circulation across internal courtyards",
        "Dialogue with native topography and landscaping",
      ],
      image: project.gallery[0] || project.image,
      imageCaption: "Architectural concept capturing natural tropical light",
    },
    {
      id: "architecture",
      number: "02",
      title: "THE ARCHITECTURE",
      subtitle: "Geometric Clarity & Deep Overhangs",
      description: project.overview,
      highlights: [
        "Recessed fenestrations shielding against direct sun",
        "Cantilevered verandahs extending living spaces outdoors",
        "Volumetric play balancing intimacy and grandeur",
      ],
      image: project.gallery[1] || project.heroImage,
      imageCaption: "Volumetric spatial transitions between living zones",
    },
    {
      id: "materials",
      number: "03",
      title: "MATERIALS",
      subtitle: "Tactile Finishes That Age With Grace",
      description: `Constructed with honest, enduring materials: ${project.materials.map((m) => m.name).join(", ")}. Each chosen for longevity in Kerala's climate and organic patina.`,
      highlights: project.materials.map((m) => `${m.name}: ${m.description}`),
      image: project.gallery[2] || project.image,
      imageCaption: "Tactile materiality curated for natural aging",
    },
    {
      id: "living",
      number: "04",
      title: "LIVING EXPERIENCE",
      subtitle: "Seamless Indoor-Outdoor Living",
      description:
        "Every threshold dissolves into nature. Pocket sliding glass doors, private water features, and sheltered verandahs invite the outdoors into everyday family life.",
      highlights: [
        "Unobstructed views onto lush tropical foliage",
        "Evaporative cooling through water features",
        "Bespoke circadian illumination choreography",
      ],
      image: project.gallery[3] || project.heroImage,
      imageCaption: "Living spaces blending seamlessly with outdoor gardens",
    },
  ];
}

export function getCinematicReveals(project: Project): CinematicReveal[] {
  if (project.cinematicReveals && project.cinematicReveals.length > 0) {
    return project.cinematicReveals;
  }

  return [
    {
      quote: "Architecture that embraces natural light.",
      subtext: "Morning sun filtering through hand-crafted architectural screens.",
      image: project.gallery[0] || project.heroImage,
    },
    {
      quote: "Materials that age beautifully with time.",
      subtext: "Natural stone, timber, and concrete patinating in harmony with the land.",
      image: project.gallery[1] || project.image,
    },
    {
      quote: "Where modern architecture meets living nature.",
      subtext: "A serene sanctuary designed for timeless everyday living.",
      image: project.gallery[2] || project.heroImage,
    },
  ];
}

export function getCraftDetails(project: Project): CraftDetail[] {
  if (project.craftDetails && project.craftDetails.length > 0) {
    return project.craftDetails;
  }

  return project.materials.slice(0, 4).map((m, idx) => ({
    title: m.name,
    tag: idx === 0 ? "Structure" : idx === 1 ? "Envelope" : idx === 2 ? "Joinery" : "Surfaces",
    description: m.description,
    image: project.gallery[idx % project.gallery.length] || project.image,
  }));
}
