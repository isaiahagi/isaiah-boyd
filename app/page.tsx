import { DiscordProfile } from "@/components/discord-profile";
import { MeadowBackground } from "@/components/meadow-background";
import { site } from "@/lib/content";

export default function Home() {
  return (
    <>
      <MeadowBackground />
      <main className="home">
        <h1>{site.name}</h1>
        <DiscordProfile />
      </main>
    </>
  );
}
