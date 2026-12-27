import { redirect } from "next/navigation";

// Shoot bookings are no longer offered: every Veld and Oak service is delivered online.
export default function Book() {
  redirect("/quote");
}
