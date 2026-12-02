"use client";

import { useEffect, useState } from "react";
import { discord, site } from "@/lib/content";
import { Greeting } from "./greeting";

type LanyardUser = {
  username: string;
  avatar: string | null;
  avatar_decoration_data: { asset: string } | null;
};

type Status = "online" | "idle" | "dnd" | "offline";

type LanyardResponse = {
  success: boolean;
  data?: { discord_user: LanyardUser; discord_status: Status };
};

const statusText: Record<Status, string> = { online: "Online", idle: "Idle", dnd: "Do not disturb", offline: "Offline" };

const cdn = "https://cdn.discordapp.com";

/** The top of the page: my live Discord avatar, decoration and status next to my name. */
export function HeroIdentity() {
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
  const avatar = user ? user.avatar : discord.avatar;
  // null means the decoration was taken off, so don't fall back to the saved one
  const decoration = user ? user.avatar_decoration_data?.asset : discord.decoration;
  const status = data?.discord_status;

  return (
    <>
      {/* Discord draws decorations at 1.2x the avatar, centered on it */}
      <div className="avatar-wrap">
        <img
          className="avatar"
          src={avatar ? `${cdn}/avatars/${discord.id}/${avatar}.png?size=128` : `${cdn}/embed/avatars/0.png`}
          alt={`${site.name} on Discord`}
          width={56}
          height={56}
        />
        {decoration && (
          <img
            className="avatar-deco"
            src={`${cdn}/avatar-decoration-presets/${decoration}.png?size=240&passthrough=true`}
            alt=""
            width={67}
            height={67}
          />
        )}
      </div>
      <div>
        <Greeting />
        <h1 className="name">{site.name}</h1>
        <p className="role">{site.role}</p>
        <p className="status" data-s={status ?? "offline"}>
          <i />
          {status ? statusText[status] : "Discord"} · {username}
        </p>
      </div>
    </>
  );
}
