"use client";

import { useState } from "react";
import { Zigzag } from "@/components/ui/zigzag";
import { aboutNote, avatar, extraCard } from "@/content/home";
import { site } from "@/content/site";
import { AvatarCard } from "./avatar-card";
import styles from "./home-hero.module.css";
import { LinkCard } from "./link-card";
import { PortfolioPreview } from "./portfolio-preview";
import { RollingTitle } from "./rolling-title";
import { StackCard } from "./stack-card";

/** Your name behind a grid of frosted cards. Hovering a card swaps the name for its title. */
export function HomeHero() {
  const [hovered, setHovered] = useState<string | null>(null);

  const swapTitle = (title: string) => ({
    onHover: () => setHovered(title),
    onLeave: () => setHovered(null),
  });

  return (
    <main className={styles.hero}>
      <RollingTitle
        name={site.name}
        titles={[
          "About",
          "Portfolio",
          "Contact",
          "Stack",
          extraCard.title,
          avatar.greeting,
        ]}
        waveOn={avatar.greeting}
        active={hovered}
      />
      <div className={styles.grid}>
        <LinkCard
          className={`on-maroon ${styles.about}`}
          title="About"
          href="/about"
          {...swapTitle("About")}
        >
          <p className={styles.note}>{aboutNote}</p>
        </LinkCard>
        <LinkCard
          className={styles.portfolio}
          title="Portfolio"
          href="/portfolio"
          {...swapTitle("Portfolio")}
        >
          <PortfolioPreview />
        </LinkCard>
        <LinkCard
          className={`on-maroon ${styles.contact}`}
          title="Contact"
          href="/contact"
          {...swapTitle("Contact")}
        >
          <Zigzag rows className={styles.stripes} />
        </LinkCard>
        <AvatarCard className={styles.avatar} {...swapTitle(avatar.greeting)} />
        <div className={styles.side}>
          <StackCard className={styles.stack} {...swapTitle("Stack")} />
          <LinkCard
            className={styles.extra}
            title={extraCard.title}
            href={extraCard.href}
            {...swapTitle(extraCard.title)}
          />
        </div>
      </div>
    </main>
  );
}
