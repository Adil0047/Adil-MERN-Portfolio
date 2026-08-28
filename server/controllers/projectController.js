import Project from "../models/Project.js";
import asyncHandler from "../utils/asyncHandler.js";
import { cleanAssetUrl, cleanText, cleanUrl } from "../utils/clean.js";

function projectPayload(body) {
  return {
    title: cleanText(body.title),
    description: cleanText(body.description),
    category: cleanText(body.category),
    period: cleanText(body.period),
    organization: cleanText(body.organization),
    location: cleanText(body.location),
    contribution: cleanText(body.contribution),
    technologies: (body.technologies || []).map(cleanText).filter(Boolean).slice(0, 20),
    github: cleanUrl(body.github),
    liveDemo: cleanUrl(body.liveDemo),
    image: cleanAssetUrl(body.image),
    imageAlt: cleanText(body.imageAlt),
    media: (body.media || []).slice(0, 8).map((item) => ({
      src: cleanAssetUrl(item.src),
      alt: cleanText(item.alt),
      label: cleanText(item.label),
    })).filter((item) => item.src),
    sourceLabel: cleanText(body.sourceLabel),
    featured: Boolean(body.featured),
  };
}

export const listProjects = asyncHandler(async (request, response) => {
  const projects = await Project.find().sort({ featured: -1, createdAt: -1 }).lean();
  response.json({ projects });
});

export const getProject = asyncHandler(async (request, response) => {
  const project = await Project.findById(request.params.id).lean();
  if (!project) return response.status(404).json({ message: "Project not found" });
  return response.json({ project });
});

export const createProject = asyncHandler(async (request, response) => {
  const project = await Project.create(projectPayload(request.body));
  response.status(201).json({ project });
});

export const updateProject = asyncHandler(async (request, response) => {
  const project = await Project.findByIdAndUpdate(
    request.params.id,
    projectPayload(request.body),
    { new: true, runValidators: true },
  );
  if (!project) return response.status(404).json({ message: "Project not found" });
  return response.json({ project });
});

export const deleteProject = asyncHandler(async (request, response) => {
  const project = await Project.findByIdAndDelete(request.params.id);
  if (!project) return response.status(404).json({ message: "Project not found" });
  return response.status(204).send();
});
