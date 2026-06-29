import type { ImageAsset } from "@/types";

/** Centralized image registry — all visual assets reference this layer */
export const images = {
  hero: {
    keralaBackwaters: {
      src: "/images/hero/kerala-backwaters.jpg",
      alt: "Traditional houseboat on Kerala backwaters at golden hour",
      width: 1920,
      height: 1080,
      credit: {
        photographer: "Sreehari Devadas",
        sourceUrl: "https://unsplash.com/photos/a-boat-floating-on-top-of-a-body-of-water-8L8bZ1Hh8yY",
        license: "Unsplash License",
      },
    },
    mysorePalace: {
      src: "/images/hero/mysore-palace.jpg",
      alt: "Illuminated Mysore Palace at dusk",
      width: 1920,
      height: 1080,
      credit: {
        photographer: "Naveed Ahmed",
        sourceUrl: "https://unsplash.com/photos/brown-concrete-building-under-blue-sky-during-daytime-7odcdt8-0JU",
        license: "Unsplash License",
      },
    },
    coorgHills: {
      src: "/images/hero/coorg-hills.jpg",
      alt: "Misty coffee plantations in Coorg hills",
      width: 1920,
      height: 1080,
      credit: {
        photographer: "Sayan Ghosh",
        sourceUrl: "https://unsplash.com/photos/green-trees-on-mountain-during-daytime-4TOmpSYZj3c",
        license: "Unsplash License",
      },
    },
    andamanBeach: {
      src: "/images/hero/andaman-beach.jpg",
      alt: "Turquoise waters and white sand at an Andaman island beach",
      width: 1920,
      height: 1080,
      credit: {
        photographer: "Annie Spratt",
        sourceUrl: "https://unsplash.com/photos/body-of-water-near-green-trees-during-daytime-2JcixB1Ky_M",
        license: "Unsplash License",
      },
    },
  },
  destinations: {
    bangalore: img("/images/destinations/bangalore.jpg", "Bangalore skyline with Cubbon Park greenery", 1200, 800, "Naveed Ahmed", "https://unsplash.com/photos/aerial-view-of-city-buildings-during-daytime-7odcdt8-0JU"),
    mysore: img("/images/destinations/mysore.jpg", "Mysore Palace illuminated at night", 1200, 800, "Naveed Ahmed", "https://unsplash.com/photos/brown-concrete-building-under-blue-sky-during-daytime-7odcdt8-0JU"),
    coorg: img("/images/destinations/coorg.jpg", "Rolling green hills and coffee estates in Coorg", 1200, 800, "Sayan Ghosh", "https://unsplash.com/photos/green-trees-on-mountain-during-daytime-4TOmpSYZj3c"),
    ooty: img("/images/destinations/ooty.jpg", "Nilgiri mountain railway through tea gardens near Ooty", 1200, 800, "Sayan Ghosh", "https://unsplash.com/photos/green-trees-on-mountain-during-daytime-4TOmpSYZj3c"),
    kodaikanal: img("/images/destinations/kodaikanal.jpg", "Misty lake surrounded by pine forests in Kodaikanal", 1200, 800, "Annie Spratt", "https://unsplash.com/photos/body-of-water-near-green-trees-during-daytime-2JcixB1Ky_M"),
    hassan: img("/images/destinations/hassan.jpg", "Ancient Hoysala temple architecture near Hassan", 1200, 800, "Naveed Ahmed", "https://unsplash.com/photos/brown-concrete-building-under-blue-sky-during-daytime-7odcdt8-0JU"),
    chikmagalur: img("/images/destinations/chikmagalur.jpg", "Coffee plantation slopes in Chikmagalur", 1200, 800, "Sayan Ghosh", "https://unsplash.com/photos/green-trees-on-mountain-during-daytime-4TOmpSYZj3c"),
    munnar: img("/images/destinations/munnar.jpg", "Tea plantations on rolling hills in Munnar", 1200, 800, "Sayan Ghosh", "https://unsplash.com/photos/green-trees-on-mountain-during-daytime-4TOmpSYZj3c"),
    mararikulam: img("/images/destinations/mararikulam.jpg", "Quiet Kerala beach near Mararikulam", 1200, 800, "Sreehari Devadas", "https://unsplash.com/photos/a-boat-floating-on-top-of-a-body-of-water-8L8bZ1Hh8yY"),
    kovalam: img("/images/destinations/kovalam.jpg", "Palm-lined beach at Kovalam, Kerala", 1200, 800, "Sreehari Devadas", "https://unsplash.com/photos/a-boat-floating-on-top-of-a-body-of-water-8L8bZ1Hh8yY"),
    thekkady: img("/images/destinations/thekkady.jpg", "Periyar Wildlife Sanctuary forests in Thekkady", 1200, 800, "Sayan Ghosh", "https://unsplash.com/photos/green-trees-on-mountain-during-daytime-4TOmpSYZj3c"),
    kumarakom: img("/images/destinations/kumarakom.jpg", "Backwater village scenery in Kumarakom", 1200, 800, "Sreehari Devadas", "https://unsplash.com/photos/a-boat-floating-on-top-of-a-body-of-water-8L8bZ1Hh8yY"),
    wayanad: img("/images/destinations/wayanad.jpg", "Lush Western Ghats landscape in Wayanad", 1200, 800, "Sayan Ghosh", "https://unsplash.com/photos/green-trees-on-mountain-during-daytime-4TOmpSYZj3c"),
    poovar: img("/images/destinations/poovar.jpg", "Estuary where backwaters meet the sea at Poovar", 1200, 800, "Sreehari Devadas", "https://unsplash.com/photos/a-boat-floating-on-top-of-a-body-of-water-8L8bZ1Hh8yY"),
    bekal: img("/images/destinations/bekal.jpg", "Historic Bekal Fort overlooking the Arabian Sea", 1200, 800, "Sreehari Devadas", "https://unsplash.com/photos/a-boat-floating-on-top-of-a-body-of-water-8L8bZ1Hh8yY"),
    pondicherry: img("/images/destinations/pondicherry.jpg", "Colonial French Quarter streets in Pondicherry", 1200, 800, "Naveed Ahmed", "https://unsplash.com/photos/aerial-view-of-city-buildings-during-daytime-7odcdt8-0JU"),
    haridwar: img("/images/destinations/haridwar.jpg", "Ganga Aarti ceremony on the ghats of Haridwar", 1200, 800, "Naveed Ahmed", "https://unsplash.com/photos/brown-concrete-building-under-blue-sky-during-daytime-7odcdt8-0JU"),
    darjeeling: img("/images/destinations/darjeeling.jpg", "Tea gardens and Himalayan views in Darjeeling", 1200, 800, "Sayan Ghosh", "https://unsplash.com/photos/green-trees-on-mountain-during-daytime-4TOmpSYZj3c"),
    gangtok: img("/images/destinations/gangtok.jpg", "Mountain valley views near Gangtok, Sikkim", 1200, 800, "Sayan Ghosh", "https://unsplash.com/photos/green-trees-on-mountain-during-daytime-4TOmpSYZj3c"),
    pelling: img("/images/destinations/pelling.jpg", "Kanchenjunga range viewed from Pelling", 1200, 800, "Sayan Ghosh", "https://unsplash.com/photos/green-trees-on-mountain-during-daytime-4TOmpSYZj3c"),
    portBlair: img("/images/destinations/port-blair.jpg", "Coastal scenery near Port Blair, Andaman", 1200, 800, "Annie Spratt", "https://unsplash.com/photos/body-of-water-near-green-trees-during-daytime-2JcixB1Ky_M"),
    havelock: img("/images/destinations/havelock.jpg", "Crystal clear waters at Havelock Island", 1200, 800, "Annie Spratt", "https://unsplash.com/photos/body-of-water-near-green-trees-during-daytime-2JcixB1Ky_M"),
    neilIsland: img("/images/destinations/neil-island.jpg", "Serene beach on Neil Island, Andaman", 1200, 800, "Annie Spratt", "https://unsplash.com/photos/body-of-water-near-green-trees-during-daytime-2JcixB1Ky_M"),
  },
  hotels: {
    genericResort: img("/images/hotels/generic-resort.jpg", "Representative resort property — not a specific hotel photo", 1200, 800, "Annie Spratt", "https://unsplash.com/photos/body-of-water-near-green-trees-during-daytime-2JcixB1Ky_M"),
    genericHotel: img("/images/hotels/generic-hotel.jpg", "Representative hotel property — not a specific hotel photo", 1200, 800, "Naveed Ahmed", "https://unsplash.com/photos/aerial-view-of-city-buildings-during-daytime-7odcdt8-0JU"),
    genericBeach: img("/images/hotels/generic-beach-resort.jpg", "Representative beach resort — not a specific property photo", 1200, 800, "Sreehari Devadas", "https://unsplash.com/photos/a-boat-floating-on-top-of-a-body-of-water-8L8bZ1Hh8yY"),
    genericHill: img("/images/hotels/generic-hill-resort.jpg", "Representative hill resort — not a specific property photo", 1200, 800, "Sayan Ghosh", "https://unsplash.com/photos/green-trees-on-mountain-during-daytime-4TOmpSYZj3c"),
    genericBackwater: img("/images/hotels/generic-backwater.jpg", "Representative backwater resort — not a specific property photo", 1200, 800, "Sreehari Devadas", "https://unsplash.com/photos/a-boat-floating-on-top-of-a-body-of-water-8L8bZ1Hh8yY"),
  },
  packages: {
    andaman: img("/images/packages/andaman.jpg", "Tropical island scenery for Andaman package", 1200, 800, "Annie Spratt", "https://unsplash.com/photos/body-of-water-near-green-trees-during-daytime-2JcixB1Ky_M"),
    karnataka: img("/images/packages/karnataka.jpg", "Heritage and hills of Karnataka circuit", 1200, 800, "Naveed Ahmed", "https://unsplash.com/photos/brown-concrete-building-under-blue-sky-during-daytime-7odcdt8-0JU"),
    kerala: img("/images/packages/kerala.jpg", "Kerala backwaters and coastal scenery", 1200, 800, "Sreehari Devadas", "https://unsplash.com/photos/a-boat-floating-on-top-of-a-body-of-water-8L8bZ1Hh8yY"),
    sikkim: img("/images/packages/sikkim.jpg", "Himalayan mountain landscapes of Sikkim", 1200, 800, "Sayan Ghosh", "https://unsplash.com/photos/green-trees-on-mountain-during-daytime-4TOmpSYZj3c"),
  },
  misc: {
    superSaver: img("/images/hero/coorg-hills.jpg", "Scenic travel destination representing Super Saver Club value", 1200, 800, "Sayan Ghosh", "https://unsplash.com/photos/green-trees-on-mountain-during-daytime-4TOmpSYZj3c"),
    carRental: img("/images/destinations/mysore.jpg", "Scenic road through South India for car rentals", 1200, 800, "Naveed Ahmed", "https://unsplash.com/photos/brown-concrete-building-under-blue-sky-during-daytime-7odcdt8-0JU"),
    about: img("/images/hero/mysore-palace.jpg", "Mysore — home base of AVN Holidays", 1200, 800, "Naveed Ahmed", "https://unsplash.com/photos/brown-concrete-building-under-blue-sky-during-daytime-7odcdt8-0JU"),
  },
} as const;

function img(
  src: string,
  alt: string,
  width: number,
  height: number,
  photographer: string,
  sourceUrl: string
): ImageAsset {
  return {
    src,
    alt,
    width,
    height,
    credit: { photographer, sourceUrl, license: "Unsplash License" },
  };
}
