"use client";

import { useEffect, useState } from "react";
import { discord } from "@/lib/content";

type Status = "online" | "idle" | "dnd" | "offline";

type LanyardResponse = {
  success: boolean;
  data?: {
    discord_user: {
      username: string;
      global_name: string | null;
      avatar: string | null;
      avatar_decoration_data: { asset: string } | null;
    };
    discord_status: Status;
  };
};

const statusText: Record<Status, string> = { online: "Online", idle: "Idle", dnd: "Do not disturb", offline: "Offline" };

const cdn = "https://cdn.discordapp.com";

/** My live Discord avatar, decoration, name and status. Links to my profile. */
export function DiscordProfile() {
  const [data, setData] = useState<LanyardResponse["data"]>();

  useEffect(() => {
    const load = () =>
      fetch(`https://api.lanyard.rest/v1/users/${discord.id}`)
        .then((res) => res.json() as Promise<LanyardResponse>)
        .then((body) => body.success && setData(body.data))
        .catch(() => {}); // keep showing the saved profile

    load();
    const timer = setInterval(load, 30_000);
    return () => clearInterval(timer);
  }, []);

  const user = data?.discord_user;
  const username = user?.username ?? discord.username;
  const displayName = user ? (user.global_name ?? user.username) : discord.displayName;
  const avatar = user ? user.avatar : discord.avatar;
  // null means the decoration was taken off, so don't fall back to the saved one
  const decoration = user ? user.avatar_decoration_data?.asset : discord.decoration;
  const status = data?.discord_status;

  return (
    <a className="profile" href={`https://discord.com/users/${discord.id}`}>
      {/* Discord draws decorations at 1.2x the avatar, centered on it */}
      <span className="avatar-wrap">
        <img
          className="avatar"
          src={avatar ? `${cdn}/avatars/${discord.id}/${avatar}.png?size=128` : `${cdn}/embed/avatars/0.png`}
          alt=""
          width={56}
          height={56}
        />
        {decoration && (
          <img
            className="avatar-deco"
            src={`${cdn}/avatar-decoration-presets/${decoration}.png?size=160&passthrough=true`}
            alt=""
            width={67}
            height={67}
          />
        )}
        {status && <i className="dot" data-s={status} />}
      </span>
      <span className="who">
        <strong>{displayName}</strong>
        <span>
          @{username}
          {status && ` · ${statusText[status]}`}
        </span>
      </span>
    </a>
  );
}
