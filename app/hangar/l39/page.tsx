import type { Metadata } from "next";

import { getGalleryImages } from "@/lib/media/getGalleryImages";

import AircraftPageClient from "./AircraftPageClient";
import { aircraft, videos } from "./data";

const title = "Aero L-39 Albatros Jet Trainer | Patrick Davidson";
const description =
  "See Patrick Davidson fly the Aero L-39 Albatros. Watch flight videos, browse the photo gallery and explore the military jet trainer powered by an Ivchenko AI-25TL.";

export const metadata: Metadata = {
  alternates: { canonical: "/hangar/l39" },
  title: { absolute: title },
  description,
  openGraph: {
    type: "website",
    locale: "en_ZA",
    siteName: "Flying Davidson",
    url: "/hangar/l39",
    title,
    description,
    images: [{ url: aircraft.hero, alt: aircraft.name }],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: [aircraft.hero],
  },
};

export default function L39Page() {
  const gallery = getGalleryImages("images/hangar/l39/gallery");

  return (
    <AircraftPageClient
      aircraft={aircraft}
      gallery={gallery}
      videos={videos}
    />
  );
}
