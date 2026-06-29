import type { Destination } from "@/types";
import { images } from "./images";

export const destinations: Destination[] = [
  {
    slug: "bangalore",
    name: "Bangalore",
    region: "Karnataka",
    tagline: "Garden City gateway to the South",
    description:
      "Bangalore blends cosmopolitan energy with garden-city calm — tree-lined avenues, craft breweries, and a thriving arts scene sit alongside heritage landmarks like Vidhana Soudha and Lalbagh Botanical Garden. As Karnataka's capital, it is the natural starting point for circuits to Mysore, Coorg, and beyond. AVN Holidays arranges stays and transfers that let you enjoy the city's pace without the planning stress.",
    highlights: ["Lalbagh Botanical Garden", "Cubbon Park", "Bangalore Palace", "Nandi Hills day trip"],
    image: images.destinations.bangalore,
    featured: true,
  },
  {
    slug: "mysore",
    name: "Mysore",
    region: "Karnataka",
    tagline: "City of palaces and sandalwood",
    description:
      "Mysore wears its royal heritage with grace — the illuminated palace, Chamundi Hill, and fragrant sandalwood markets define a city that feels both grand and intimate. AVN Holidays is based here, and we know every lane from Devaraja Market to the lakeside walks. Let us craft a stay that captures Mysore's warmth and its easy access to Hassan, Coorg, and Kabini.",
    highlights: ["Mysore Palace", "Chamundi Hills", "Brindavan Gardens", "St. Philomena's Cathedral"],
    image: images.destinations.mysore,
    featured: true,
  },
  {
    slug: "coorg",
    name: "Coorg",
    region: "Karnataka",
    tagline: "Scotland of India",
    description:
      "Coorg (Kodagu) is a highland escape of coffee estates, misty valleys, and the heady scent of pepper and cardamom on the wind. Trek to Abbey Falls, watch the sunrise from Raja's Seat, or simply sit on a plantation veranda with a filter coffee. AVN's Super Saver Club rates unlock resort stays that feel indulgent yet surprisingly affordable.",
    highlights: ["Coffee plantations", "Abbey Falls", "Raja's Seat", "Dubare Elephant Camp"],
    image: images.destinations.coorg,
    featured: true,
  },
  {
    slug: "ooty",
    name: "Ooty",
    region: "Tamil Nadu",
    tagline: "Queen of the Nilgiris",
    description:
      "Ooty (Udhagamandalam) crowns the Nilgiri Hills with rolling tea gardens, the heritage mountain railway, and a cool climate that has drawn travellers since the Raj era. Boat on Ooty Lake, stroll the botanical gardens, and ride through eucalyptus-lined bends. AVN packages combine Ooty with Mysore or Coorg for a classic South Indian hill-station circuit.",
    highlights: ["Nilgiri Mountain Railway", "Ooty Lake", "Botanical Gardens", "Doddabetta Peak"],
    image: images.destinations.ooty,
    featured: true,
  },
  {
    slug: "kodaikanal",
    name: "Kodaikanal",
    region: "Tamil Nadu",
    tagline: "Princess of hill stations",
    description:
      "Kodaikanal perches on the Palani Hills around a star-shaped lake, ringed by shola forests and eucalyptus groves. The air is crisp, the viewpoints dramatic, and the town retains a gentle, unhurried charm. Coaker's Walk at dawn and Bryant Park in bloom are essentials. AVN connects you with comfortable stays and reliable drivers for the winding ghat roads.",
    highlights: ["Kodaikanal Lake", "Coaker's Walk", "Pillar Rocks", "Berijam Lake"],
    image: images.destinations.kodaikanal,
    featured: true,
  },
  {
    slug: "hassan",
    name: "Hassan",
    region: "Karnataka",
    tagline: "Gateway to Hoysala heritage",
    description:
      "Hassan is the base for exploring some of India's finest temple architecture — Belur and Halebidu's intricately carved Hoysala shrines are within easy reach. The district also offers quiet countryside and access to Shravanabelagola. AVN arranges heritage-focused itineraries with comfortable resort stays in the Hassan belt.",
    highlights: ["Belur Temple", "Halebidu Temple", "Shravanabelagola", "Hoysala architecture"],
    image: images.destinations.hassan,
  },
  {
    slug: "chikmagalur",
    name: "Chikmagalur",
    region: "Karnataka",
    tagline: "Birthplace of Indian coffee",
    description:
      "Chikmagalur is where Indian coffee cultivation began, and the landscape still tells that story — undulating estates, misty Mullayanagiri peaks, and forest trails through the Western Ghats. Adventure seekers and slow travellers alike find their rhythm here. AVN's resort partners include hill retreats perfect for plantation walks and stargazing.",
    highlights: ["Mullayanagiri Peak", "Coffee estates", "Hebbe Falls", "Baba Budangiri"],
    image: images.destinations.chikmagalur,
    featured: true,
  },
  {
    slug: "munnar",
    name: "Munnar",
    region: "Kerala",
    tagline: "Tea country in the clouds",
    description:
      "Munnar's terraced tea gardens climb into the clouds, painting the Western Ghats in impossible shades of green. Eravikulam National Park, Mattupetty Dam, and the quiet charm of plantation bungalows make this one of Kerala's most beloved hill stations. AVN packages weave Munnar into classic Kerala circuits with Thekkady and the backwaters.",
    highlights: ["Tea plantations", "Eravikulam National Park", "Mattupetty Dam", "Top Station"],
    image: images.destinations.munnar,
    featured: true,
  },
  {
    slug: "mararikulam",
    name: "Mararikulam",
    region: "Kerala",
    tagline: "Untouched Kerala coastline",
    description:
      "Mararikulam offers a quieter alternative to busier Kerala beaches — fishing villages, coconut groves, and long stretches of sand where the pace is set by the tide. It pairs beautifully with backwater experiences in nearby Alleppey. AVN secures beach resort rates that bring boutique comfort within reach.",
    highlights: ["Marari Beach", "Village walks", "Ayurveda retreats", "Coastal cuisine"],
    image: images.destinations.mararikulam,
  },
  {
    slug: "kovalam",
    name: "Kovalam",
    region: "Kerala",
    tagline: "Crescent beaches by the Arabian Sea",
    description:
      "Kovalam's three curved beaches — Lighthouse, Hawah, and Samudra — have welcomed travellers for decades. Ayurvedic spas, seafood shacks, and golden sunsets define the experience. As the coastal finale on many Kerala packages, Kovalam offers a relaxed exhale before departure from Thiruvananthapuram.",
    highlights: ["Lighthouse Beach", "Ayurvedic spas", "Sunset views", "Water sports"],
    image: images.destinations.kovalam,
    featured: true,
  },
  {
    slug: "thekkady",
    name: "Thekkady",
    region: "Kerala",
    tagline: "Wild heart of Kerala",
    description:
      "Thekkady is synonymous with Periyar Wildlife Sanctuary — bamboo rafting, spice plantation tours, and the chance to spot elephants along the lake shore. The air carries cardamom and pepper, and the forest feels alive. AVN books jungle lodges and heritage properties that put you close to nature without sacrificing comfort.",
    highlights: ["Periyar Wildlife Sanctuary", "Spice plantations", "Bamboo rafting", "Kathakali performances"],
    image: images.destinations.thekkady,
    featured: true,
  },
  {
    slug: "kumarakom",
    name: "Kumarakom",
    region: "Kerala",
    tagline: "Backwater serenity on Vembanad",
    description:
      "Kumarakom sits on the banks of Vembanad Lake, a labyrinth of canals, bird sanctuaries, and luxurious backwater resorts. Houseboat cruises, village canoe rides, and lazy afternoons on the water define the rhythm. AVN's backwater resort portfolio includes some of Kumarakom's most sought-after addresses.",
    highlights: ["Vembanad Lake", "Bird sanctuary", "Houseboat cruises", "Village life"],
    image: images.destinations.kumarakom,
    featured: true,
  },
  {
    slug: "wayanad",
    name: "Wayanad",
    region: "Kerala",
    tagline: "Green highlands of the Western Ghats",
    description:
      "Wayanad is a tapestry of rainforest, wildlife, and tribal heritage in the northern Kerala hills. Edakkal Caves, Chembra Peak, and misty waterfalls reward explorers, while plantation homestays offer quiet refuge. AVN connects families and honeymooners with resorts nestled in the greenery.",
    highlights: ["Edakkal Caves", "Chembra Peak", "Wildlife sanctuaries", "Plantation stays"],
    image: images.destinations.wayanad,
  },
  {
    slug: "poovar",
    name: "Poovar",
    region: "Kerala",
    tagline: "Where river, lagoon, and sea meet",
    description:
      "Poovar is a rare coastal gem where the Neyyar River estuary meets the Arabian Sea, creating a landscape of golden sand, mangroves, and floating cottages. It feels remote yet lies a short drive from Thiruvananthapuram. AVN arranges island resort stays for travellers seeking solitude at Kerala's southern tip.",
    highlights: ["Estuary cruises", "Golden Beach", "Mangrove forests", "Island resorts"],
    image: images.destinations.poovar,
  },
  {
    slug: "bekal",
    name: "Bekal",
    region: "Kerala",
    tagline: "Fort, coast, and northern calm",
    description:
      "Bekal is dominated by its imposing seaside fort — one of Kerala's largest — overlooking a coastline that remains relatively undiscovered. The Bekal Beach Park and quiet resorts make it ideal for a coastal pause on a Karnataka–Kerala circuit. AVN can combine Bekal with Wayanad or Coorg for a varied itinerary.",
    highlights: ["Bekal Fort", "Bekal Beach", "Backwater estuaries", "Coastal temples"],
    image: images.destinations.bekal,
  },
  {
    slug: "pondicherry",
    name: "Pondicherry",
    region: "Puducherry",
    tagline: "French flair on the Coromandel Coast",
    description:
      "Pondicherry (Puducherry) enchants with mustard-yellow colonial villas, seaside promenades, and a blend of Tamil and French cultures. The old quarter's cafés, Auroville's quiet ambition, and beaches at Paradise and Serenity offer varied moods. AVN includes Pondicherry on South India circuits for a touch of coastal cosmopolitanism.",
    highlights: ["French Quarter", "Promenade Beach", "Auroville", "Sri Aurobindo Ashram"],
    image: images.destinations.pondicherry,
  },
  {
    slug: "haridwar",
    name: "Haridwar",
    region: "Uttarakhand",
    tagline: "Sacred gateway to the Ganges",
    description:
      "Haridwar is where the Ganges leaves the mountains and enters the plains, and the evening Ganga Aarti at Har Ki Pauri is among India's most moving rituals. Pilgrims and travellers alike find spiritual resonance along the ghats. AVN organises Char Dham and Uttarakhand packages with reliable ground support.",
    highlights: ["Ganga Aarti", "Har Ki Pauri", "Mansa Devi Temple", "Rajaji National Park"],
    image: images.destinations.haridwar,
  },
  {
    slug: "darjeeling",
    name: "Darjeeling",
    region: "West Bengal",
    tagline: "Himalayan tea and toy trains",
    description:
      "Darjeeling clings to Himalayan slopes above tea gardens that produce the world's most celebrated leaves. The toy train, Tiger Hill sunrise over Kanchenjunga, and the bustle of Mall Road create an experience unlike any other hill station. AVN's Northeast packages pair Darjeeling with Sikkim for mountain lovers.",
    highlights: ["Tiger Hill sunrise", "Darjeeling Himalayan Railway", "Tea estates", "Peace Pagoda"],
    image: images.destinations.darjeeling,
    featured: true,
  },
  {
    slug: "gangtok",
    name: "Gangtok",
    region: "Sikkim",
    tagline: "Himalayan capital of Sikkim",
    description:
      "Gangtok balances modern Himalayan capital with monastery bells and views of Kanchenjunga on clear days. MG Marg's pedestrian charm, Rumtek Monastery, and access to Tsomgo Lake and Nathula make it the hub for Sikkim exploration. AVN's Sikkim packages cover Gangtok, Lachen, Lachung, and Pelling comprehensively.",
    highlights: ["MG Marg", "Rumtek Monastery", "Tsomgo Lake", "Himalayan views"],
    image: images.destinations.gangtok,
    featured: true,
  },
  {
    slug: "pelling",
    name: "Pelling",
    region: "Sikkim",
    tagline: "Kanchenjunga at your window",
    description:
      "Pelling offers some of Sikkim's finest Kanchenjunga panoramas, along with the ancient Pemayangtse Monastery and the ruins of Rabdentse. The air is thin and the silence profound. AVN includes Pelling on extended Sikkim itineraries for travellers who want mountain views without the trek.",
    highlights: ["Kanchenjunga views", "Pemayangtse Monastery", "Rabdentse ruins", "Khecheopalri Lake"],
    image: images.destinations.pelling,
  },
  {
    slug: "andaman",
    name: "Andaman Islands",
    region: "Andaman & Nicobar",
    tagline: "Emerald archipelago in the Bay of Bengal",
    description:
      "The Andaman Islands offer turquoise waters, coral reefs, and a history etched into Cellular Jail. From Port Blair's harbour to Havelock's Radhanagar Beach and Neil Island's quiet shores, this is India's tropical frontier. AVN's 7-night Andaman packages cover the essential islands with ferry transfers and curated stays.",
    highlights: ["Cellular Jail", "Radhanagar Beach", "Snorkelling & diving", "Island hopping"],
    image: images.destinations.portBlair,
    featured: true,
  },
  {
    slug: "port-blair",
    name: "Port Blair",
    region: "Andaman & Nicobar",
    tagline: "Gateway to the Andamans",
    description:
      "Port Blair is the administrative heart of the Andamans — a harbour town where history at Cellular Jail meets ferry departures to Havelock and Neil. Corbyn's Cove and the Anthropological Museum add depth to your arrival days. AVN handles inter-island logistics so you can focus on the water.",
    highlights: ["Cellular Jail", "Corbyn's Cove", "Ross Island", "Ferry hub"],
    image: images.destinations.portBlair,
    parentSlug: "andaman",
  },
  {
    slug: "havelock",
    name: "Havelock Island",
    region: "Andaman & Nicobar",
    tagline: "Radhanagar and reef paradise",
    description:
      "Havelock (Swaraj Dweep) is home to Radhanagar Beach — regularly ranked among Asia's finest — and vibrant coral reefs at Elephant Beach. Days unfold between snorkelling, sunset walks, and fresh seafood. AVN packages include ferry tickets and beach resort bookings.",
    highlights: ["Radhanagar Beach", "Elephant Beach", "Snorkelling", "Beach resorts"],
    image: images.destinations.havelock,
    parentSlug: "andaman",
  },
  {
    slug: "neil-island",
    name: "Neil Island",
    region: "Andaman & Nicobar",
    tagline: "Slow island living",
    description:
      "Neil Island (Shaheed Dweep) is the Andamans at their most unhurried — bicycle paths, natural rock formations at Laxmanpur, and beaches where you may have the sand to yourself. It is the perfect coda to a Havelock stay. AVN arranges seamless island-hopping.",
    highlights: ["Bharatpur Beach", "Laxmanpur Beach", "Natural Bridge", "Cycling routes"],
    image: images.destinations.neilIsland,
    parentSlug: "andaman",
  },
];

export function getDestinationBySlug(slug: string): Destination | undefined {
  return destinations.find((d) => d.slug === slug);
}

export function getFeaturedDestinations(): Destination[] {
  return destinations.filter((d) => d.featured && !d.parentSlug);
}

export function getTopLevelDestinations(): Destination[] {
  return destinations.filter((d) => !d.parentSlug);
}
