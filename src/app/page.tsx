import classNames from "classnames";

import { Badge, Gauge, Key, Led, Panel, Reveal, Screen, TiltPanel } from "@/components/console";
import DeviceDockMount from "@/components/home/DeviceDockMount";
import HeroScreen from "@/components/home/HeroScreen";
import { ResourceCarousel } from "@/components/ResourceCarousel";
import { getPosts } from "@/app/utils/utils";
import { getHandheldResources } from "@/app/utils/resources";

import { baseURL, routes } from "@/app/resources";
import { home, person, consoleData } from "@/app/resources/content";

import styles from "./home.module.scss";

export async function generateMetadata() {
  const title = home.title;
  const description = home.description;
  const ogImage = `https://${baseURL}/og/default.png`;

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      type: "website",
      url: `https://${baseURL}`,
      images: [
        {
          url: ogImage,
          alt: title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [ogImage],
    },
  };
}

const FEATURED_SLUG = "learning-with-mermaid-chart";

export default function Home() {
  const featured = getPosts(["src", "app", "projects", "projects"]).find(
    (post) => post.slug === FEATURED_SLUG,
  );

  return (
    <div className={styles.page}>
      {/* Hero IS a console (design.md §6.1, locked). */}
      <section data-rail="CONSOLE">
        <Panel as="div" padding="lg" className={styles.heroShell}>
          <div className={styles.heroGrid}>
            <div className={styles.gaugeModule}>
              <Gauge
                percent={consoleData.focus.gaugePercent}
                label={consoleData.focus.label}
                value={consoleData.focus.value}
              />
            </div>
            <span className={styles.heroDivider} aria-hidden="true" />
            <HeroScreen
              name={person.name}
              roleLine="GROWTH MARKETING → AI DEVELOPMENT"
              timeZone={person.location}
              stats={consoleData.stats}
            />
            <span className={styles.heroDivider} aria-hidden="true" />
            {/* The dock: the 3D reference unit (design.md §5.13). */}
            <DeviceDockMount />
          </div>
          {/* Shipping week strip under the tri-panel (design.md §6.1 v2). */}
          <div className={styles.shippingStrip}>
            <span className={styles.refTitle}>Shipping Week</span>
            <div className={styles.week}>
            {consoleData.shippingWeek.map((d, index) => (
              <div key={index} className={styles.dayCol}>
                <span className={styles.dayLabel}>{d.day}</span>
                <span
                  className={classNames(
                    styles.dayMark,
                    d.mark === "ship" && styles.ship,
                  )}
                />
              </div>
            ))}
            </div>
            <span className={styles.legend}>● ship · ○ build</span>
            <div className={styles.grille} aria-hidden="true" />
          </div>
        </Panel>
        <p className={styles.subline}>{home.subline}</p>
        <div className={styles.actions}>
          <Key variant="primary" href="/order-series">Read the Order Series</Key>
          <Key href="/now">What I’m doing now</Key>
        </div>
      </section>

      {/* What I'm Working On Now — log module (design.md §6.1). */}
      <Reveal>
      <section data-rail="NOW LOG">
        <div className={styles.eyebrow}>SEC.01 — NOW LOG</div>
        <Panel as="div" className={styles.nowModule}>
          <div className={styles.nowHeader}>
            <h2 className={styles.nowTitle}>What I’m Working On Now</h2>
            <Led color="red" pulse label="REC" />
          </div>
          <ul className={styles.log}>
            {consoleData.nowLog.map((line, index) => (
              <li
                key={line.entry}
                className={styles.logLine}
                style={{ "--i": index } as React.CSSProperties}
              >
                <span className={styles.logDate}>{line.date}</span>
                <span aria-hidden="true">▸</span>
                <span>{line.entry}</span>
              </li>
            ))}
          </ul>
          <Key href="/now" className={styles.nowKey}>
            Full Status →
          </Key>
        </Panel>
      </section>
      </Reveal>

      {/* Featured project — large Screen, §6.4 treatment. */}
      {featured && (
        <Reveal>
        <section data-rail="FEATURED">
          <div className={styles.eyebrow}>SEC.02 — FEATURED PROJECT</div>
          <TiltPanel as="div" padding="lg" interactive className={styles.featured}>
            <Screen nodeId="FEATURED" status="live">
              {featured.metadata.images[0] && (
                <img
                  src={featured.metadata.images[0]}
                  alt={featured.metadata.title}
                  className={styles.screenImage}
                  loading="lazy"
                  decoding="async"
                />
              )}
            </Screen>
            <div className={styles.featuredInk}>
              <div className={styles.featuredTitleRow}>
                <h2 className={styles.featuredTitle}>
                  {featured.metadata.title}
                </h2>
                <Badge led="mint">Live</Badge>
              </div>
              <p className={styles.featuredSummary}>
                {featured.metadata.summary}
              </p>
              <Key
                href={`/projects/${featured.slug}`}
                className={styles.featuredKey}
              >
                View project →
              </Key>
            </div>
          </TiltPanel>
        </section>
        </Reveal>
      )}

      {/* Resources rail. */}
      {routes["/resources"] && (
        <Reveal>
        <section data-rail="RESOURCES">
          <div className={styles.eyebrow}>SEC.03 — RESOURCES</div>
          <ResourceCarousel resources={getHandheldResources()} contained={true} />
        </section>
        </Reveal>
      )}
    </div>
  );
}
