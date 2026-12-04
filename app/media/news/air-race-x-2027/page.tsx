import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { airRaceX2027Announcement as story } from "@/lib/news";

const photo = "/images/race-reports/2026-race-3/race3-hero.jpg";
const photoAlt = "Team 77 with the Edge 540 during the 2026 AIR RACE X season";

export const metadata: Metadata = {
  title: story.title,
  description: story.text,
  alternates: { canonical: story.href },
  openGraph: {
    type: "article",
    siteName: "Flying Davidson",
    title: story.title,
    description: story.text,
    url: story.href,
    images: [{ url: photo, alt: photoAlt }],
  },
  twitter: {
    card: "summary_large_image",
    title: story.title,
    description: story.text,
    images: [photo],
  },
};

export default function AirRaceX2027NewsPage() {
  return (
    <main className="bg-black text-white">
      <article>
        <header className="relative isolate flex min-h-svh items-end overflow-hidden">
          <Image src={photo} alt={photoAlt} fill preload sizes="100vw" className="-z-20 object-cover object-center" />
          <div className="absolute inset-0 -z-10 bg-linear-to-t from-black via-black/75 to-black/25" />
          <div className="mx-auto w-full max-w-7xl px-6 pt-36 pb-14 md:px-16 md:pb-24">
            <Link href="/media/news" className="text-sm text-white/80 underline underline-offset-4">Back to news</Link>
            <p className="mt-8 mb-4 text-xs font-semibold tracking-[0.25em] text-[#62d6aa] uppercase">Team 77 News / AIR RACE X</p>
            <h1 className="max-w-5xl text-4xl leading-[1.03] font-black tracking-tight text-balance uppercase italic sm:text-6xl lg:text-7xl">{story.title}</h1>
            <time dateTime="2026-12-04" className="mt-6 block text-sm text-white/75">{story.date}</time>
          </div>
        </header>
        <div className="mx-auto max-w-3xl space-y-7 px-6 py-14 text-lg leading-8 text-white/80 md:py-20">
          <p>Patrick Davidson will race for a third consecutive AIR RACE X championship in 2027. In its 26 November announcement, the series named four returning pilots. South Africa’s No. 77 joins Yoshihide Muroya, Martin Šonka and Aarron Deliu on the grid.</p>
          <p>The opening rounds in June and July will use the format Team 77 knows well. Patrick will fly in South Africa while his rivals fly the same course from their own bases. He won the 2026 title in that format after finishing level with Muroya on points and taking the championship on race wins.</p>
          <h2 className="pt-4 text-3xl font-bold text-white">Two live races in the United States</h2>
          <p>In November the pilots will gather at one US venue for the final two rounds. For the first time in AIR RACE X, they will all fly the same physical course between inflatable pylons. The organisers have yet to confirm the venue and exact dates.</p>
          <blockquote className="border-l-2 border-[#62d6aa] pl-5 text-xl text-white">
            <p>“There’s a big target on our backs, and the goal is a third consecutive title.”</p>
            <footer className="mt-2 text-sm text-white/70">Patrick Davidson, Team 77</footer>
          </blockquote>
          <a href="https://airracex.com/news/news-12/" className="inline-block text-[#62d6aa] underline underline-offset-4">Read the official AIR RACE X announcement</a>
        </div>
      </article>
    </main>
  );
}
