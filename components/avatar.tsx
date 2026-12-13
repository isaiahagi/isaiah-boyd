"use client";

import { useEffect, useState } from "react";
import { discordId, site } from "@/lib/content";

type Look = { avatar: string; decoration?: string };

const FALLBACK: Look = { avatar: "/img/profile.png" };

/** The live Discord avatar and avatar decoration, read from Lanyard (https://github.com/Phineas/lanyard). */
export function Avatar() {
  const [look, setLook] = useState<Look>();

  useEffect(() => {
    let gone = false;
    (async () => {
      try {
        const res = await fetch(`https://api.lanyard.rest/v1/users/${discordId}`, { signal: AbortSignal.timeout(5000) });
        const user = (await res.json()).data?.discord_user;
        if (!user?.avatar) throw new Error("no avatar");
        const ext = user.avatar.startsWith("a_") ? "gif" : "png";
        const asset: string | undefined = user.avatar_decoration_data?.asset;
        if (!gone) {
          setLook({
            avatar: `https://cdn.discordapp.com/avatars/${discordId}/${user.avatar}.${ext}?size=512`,
            decoration: asset && `https://cdn.discordapp.com/avatar-decoration-presets/${asset}.png?size=240&passthrough=true`,
          });
        }
      } catch {
        if (!gone) setLook(FALLBACK);
      }
    })();
    return () => {
      gone = true;
    };
  }, []);

  return (
    <div className="avatar">
      {look && (
        <img
          className="face"
          src={look.avatar}
          width={512}
          height={512}
          alt={`${site.name}'s profile picture`}
          onError={() => look.avatar !== FALLBACK.avatar && setLook(FALLBACK)}
        />
      )}
      {look?.decoration && <img className="decor" src={look.decoration} width={240} height={240} alt="" />}
    </div>
  );
}
