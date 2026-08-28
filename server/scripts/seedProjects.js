import "dotenv/config";
import mongoose from "mongoose";
import { connectDatabase } from "../config/db.js";
import verifiedProjects from "../data/verifiedProjects.js";
import Project from "../models/Project.js";

async function seedProjects() {
  await connectDatabase();
  const titleAliases = {
    "Autonomous Maze Solving Robot": ["Autonomous Maze Navigation Robot"],
  };
  const operations = verifiedProjects.map((project) => ({
    updateOne: {
      filter: { title: { $in: [project.title, ...(titleAliases[project.title] || [])] } },
      update: { $set: project },
      upsert: true,
    },
  }));
  const result = await Project.bulkWrite(operations);
  console.log(
    `Verified projects ready: ${result.upsertedCount} created, ${result.modifiedCount} updated.`,
  );
}

seedProjects()
  .catch((error) => {
    console.error(error.message);
    process.exitCode = 1;
  })
  .finally(() => mongoose.disconnect());
