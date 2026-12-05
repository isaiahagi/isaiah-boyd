import { DiscordProfile } from "@/components/discord-profile";
import { site } from "@/lib/content";

export default function Home() {
  return (
    <main>
      <h1>{site.name}</h1>
      <DiscordProfile />
    </main>
  );
}
