"use client";

import { useEffect, useState } from "react";
import { projects as cvProjects } from "../data/portfolio";
import { API_URL, apiRequest } from "../lib/api";

const titleAliases = new Map([
  ["autonomous maze navigation robot", "autonomous maze solving robot"],
]);

function canonicalTitle(title) {
  const normalized = String(title || "").toLowerCase();
  return titleAliases.get(normalized) || normalized;
}

function normalizeMedia(media) {
  if (!Array.isArray(media)) return [];
  return media
    .map((item) => (typeof item === "string" ? { src: item } : item))
    .filter((item) => item?.src)
    .map((item) => ({ src: item.src, alt: item.alt || "", label: item.label || "" }));
}

function normalizeProject(project) {
  return {
    id: project._id || project.id,
    title: project.title,
    eyebrow: project.category || project.eyebrow || "Project",
    period: project.period || "",
    organization: project.organization || "",
    location: project.location || "",
    description: project.description,
    contribution: project.contribution || "",
    technologies: project.technologies || [],
    featured: Boolean(project.featured),
    github: project.github || "",
    liveDemo: project.liveDemo || "",
    image: project.image || "",
    imageAlt: project.imageAlt || "",
    media: normalizeMedia(project.media),
    sourceLabel: project.sourceLabel || "",
  };
}

function mergeProjects(apiProjects) {
  const fallbackByTitle = new Map(
    cvProjects.map((project) => [canonicalTitle(project.title), project]),
  );
  const normalizedApiProjects = apiProjects.map((project) => {
    const normalized = normalizeProject(project);
    const fallback = fallbackByTitle.get(canonicalTitle(normalized.title));
    if (!fallback) return normalized;
    return {
      ...fallback,
      ...normalized,
      title: fallback.title,
      technologies: normalized.technologies.length
        ? normalized.technologies
        : fallback.technologies,
      image: normalized.image || fallback.image,
      imageAlt: normalized.imageAlt || fallback.imageAlt,
      media: normalized.media.length ? normalized.media : (fallback.media || []),
      period: normalized.period || fallback.period,
      organization: normalized.organization || fallback.organization,
      location: normalized.location || fallback.location,
      contribution: normalized.contribution || fallback.contribution,
      sourceLabel: normalized.sourceLabel || fallback.sourceLabel,
    };
  });
  const existingTitles = new Set(
    normalizedApiProjects.map((project) => canonicalTitle(project.title)),
  );
  return [
    ...normalizedApiProjects,
    ...cvProjects.filter((project) => !existingTitles.has(canonicalTitle(project.title))),
  ].sort((a, b) => Number(b.featured) - Number(a.featured));
}

export default function useProjects() {
  const [projects, setProjects] = useState(cvProjects);

  useEffect(() => {
    if (!API_URL) return undefined;
    const controller = new AbortController();

    apiRequest("/projects", { signal: controller.signal })
      .then((response) => {
        if (Array.isArray(response.projects)) setProjects(mergeProjects(response.projects));
      })
      .catch((error) => {
        if (error.name !== "AbortError" && error.name !== "TimeoutError") {
          setProjects(cvProjects);
        }
      });

    return () => controller.abort();
  }, []);

  return projects;
}
