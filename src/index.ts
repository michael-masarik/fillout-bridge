import { Fillout } from "@fillout/api";
import { Worker } from "@notionhq/workers";
import { j } from "@notionhq/workers/schema-builder";

if (!process.env.FILLOUT_API_KEY) {
  throw new Error("Missing Fillout API Key");
}

const fillout = new Fillout(process.env.FILLOUT_API_KEY);

const worker = new Worker();
export default worker;

async function fetchForms() {
  return await fillout.getForms();
}

// Example agent tool that returns a greeting
// Delete this when you're ready to start building your own tools.
worker.tool("fetchForms", {
  title: "Fetch Forms",
  description: "Fetches all forms from fillout",
  schema: j.object({}),
  execute: () => fetchForms(),
});
