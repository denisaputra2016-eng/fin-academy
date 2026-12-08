import { fetchPrograms } from "@/lib/supabase";
import { LandingClient } from "@/components/LandingClient";

export default async function HomePage() {
  const programs = await fetchPrograms();
  return <LandingClient programs={programs} />;
}
