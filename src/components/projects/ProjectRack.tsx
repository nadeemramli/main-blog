"use client";

import { useState } from "react";

import { Rocker, type RockerSide } from "@/components/console";
import { ProjectCard, type ProjectCardProps } from "@/components/ProjectCard";

import styles from "./ProjectRack.module.scss";

interface ProjectRackProps {
  projects: ProjectCardProps[];
}

const sections = ["Tools I use", "What I’m building", "Websites", "Planning", "Retired"];

function sectionFor(project: ProjectCardProps) {
  switch (project.status) {
    case "live":
      return ["teroka-digital", "teroka-by-helios", "teroka-projects"].includes(project.slug)
        ? "Websites"
        : "Tools I use";
    case "archived":
      return "Retired";
    case "planning":
      return "Planning";
    default:
      return "What I’m building";
  }
}

/* ACTIVE = live or in-development; ALL is the default. */
const isActive = (status: ProjectCardProps["status"]) =>
  status === "live" || status === "in-development";

export const ProjectRack = ({ projects }: ProjectRackProps) => {
  const [filter, setFilter] = useState<RockerSide>("a");
  const visible =
    filter === "a" ? projects : projects.filter((p) => isActive(p.status));

  return (
    <div className={styles.rack}>
      <div className={styles.controls}>
        <Rocker
          labelA="All"
          labelB="Active"
          value={filter}
          onChange={setFilter}
          ariaLabel="Filter projects by status"
        />
      </div>
      {visible.length === 0 ? (
        <div className={styles.empty}>No active devices</div>
      ) : (
        sections.map((section) => {
          const entries = visible.filter((project) => sectionFor(project) === section);
          if (!entries.length) return null;
          return (
            <section key={section}>
              <h2 className={styles.heading}>{section}</h2>
              <div className={styles.grid}>
                {entries.map((project) => (
                  <ProjectCard key={project.slug} {...project} />
                ))}
              </div>
            </section>
          );
        })
      )}
    </div>
  );
};
