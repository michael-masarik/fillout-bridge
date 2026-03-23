import { Fillout, FilloutFormMetadata } from "@fillout/api";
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

async function findForm(name: string) {
  const forms = await fillout.getForms();
  const formId = forms.find((f) => f.name === name)?.formId;
  if (!formId) {
    return `No form with a title matching ${name}`;
  }
  const formURL = `https://plumfieldlibrary.fillout.com/t/${formId}`;
  return formURL;
}
async function formsWithContext() {
  const forms = await fillout.getForms();
  const richFormData: FilloutFormMetadata[] = [];
  for (const form of forms) {
    const data = await fillout.getForm(form.formId);
    richFormData.push(data);
  }
  return richFormData;
}

worker.tool("fetchForms", {
  title: "Fetch Forms",
  description: "Fetches all forms from fillout",
  schema: j.object({}),
  execute: () => fetchForms(),
});

worker.tool("getFormLink", {
  title: "Get Form Link",
  description: "Gets a form's link based on its name",
  schema: j.object({
    name: j.string().describe("The name of the form to look for"),
  }),
  execute: ({ name }) => findForm(name),
});

worker.tool("fetchFormsWithContext", {
  title: "Fetch Forms with Context",
  description: "Fetches a list of forms with metadata about each form",
  schema: j.object({}),
  execute: () => formsWithContext(),
});
