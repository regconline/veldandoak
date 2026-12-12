import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import { PageHero } from "@/components/PageHero";
import { BookingForm } from "@/components/BookingForm";
import { getBookedDates, getPackages } from "@/lib/data";

export const metadata: Metadata = pageMeta({ title: "Book a Session", description: "Request a booking date with VELD AND OAK for a photography or video shoot. Requests stay pending until we approve them in writing.", path: "/book" });
export const dynamic = "force-dynamic";

export default async function Book() {
  const [booked, packages] = await Promise.all([getBookedDates(), getPackages()]);
  return (
    <>
      <PageHero eyebrow="Book a session" title="Request your date." text="Send your preferred date and details. We confirm availability and approve the booking in writing." />
      <section className="py-16"><div className="container-x max-w-4xl"><BookingForm booked={booked} packageNames={packages.filter((p) => p.category !== "retainer").map((p) => p.name)} /></div></section>
    </>
  );
}
