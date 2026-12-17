import { Key, Panel } from "@/components/console";
import styles from "./series.module.scss";

export const metadata = {
  title: "The Order Series | Nadeem Ramli",
  description: "A reading guide to my essays on nootropics, training and pharmacology, with notes on what I’m revisiting.",
};

const archive = "https://essays.nadeemramli.com";
const guide = archive + "/2.-Panduan-Ringkas/If-You're-So-Smart,-Why-Are-You-Not";
const chapters = [
  {
    title: "Nootropics",
    description: "Start with how I think about cognitive performance, then read about the compounds I’m studying.",
    essays: [
      ["The Cognitive Architecture", "Productive/Cognitive-Enhancement/Part-1.0---The-Cognitive-Architecture"],
      ["Cognitive Performance Compounds", "Productive/Cognitive-Enhancement/Part-3.0---Cognitive-Performance-Compounds"],
    ],
  },
  {
    title: "Training",
    description: "How I think about a day of training, and how the goal changes when I’m training for athletic performance.",
    essays: [
      ["Structure of a Day", "Fit/Aesthetic-and-Strength/Part-2.0---Structure-of-a-Day"],
      ["What Athleticism Actually Is", "Fit/Athletic/Part-1.0---What-Athleticism-Actually-Is"],
    ],
  },
  {
    title: "Pharmacology",
    description: "The closing essay in the strength series and a closer look at the risks I’m trying to understand.",
    essays: [
      ["Pharmacology", "Fit/Aesthetic-and-Strength/Part-4.0---Pharmacology"],
      ["The Risk Map", "Fit/Performance-Enhancement/Part-3.0---The-Risk-Map"],
    ],
  },
];

export default function OrderSeries() {
  return (
    <div className={styles.page}>
      <header>
        <h1>The Order Series</h1>
        <p>I write these essays to make sense of what I’m testing. I keep track of what I expected, what I observed and what I’d change next time.</p>
        <p><strong>17 December 2026 · In revision</strong><br />
          I’m revisiting these essays as I review my nootropics and pharmacology experiments. The links below open the published versions.
        </p>
      </header>
      {chapters.map(({ title, description, essays }) => (
        <Panel key={title} as="section" padding="lg">
          <h2>{title}</h2>
          <p>{description}</p>
          {essays.map(([label, path]) => (
            <a key={path} className={styles.essay} href={guide + "/" + path}>
              {label}<span aria-hidden="true">↗</span>
            </a>
          ))}
        </Panel>
      ))}
      <div><Key href={archive}>Browse the full essay archive ↗</Key></div>
    </div>
  );
}
