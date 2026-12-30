import { stories } from "../app/data/stories.js";
import { details } from "../app/data/details.js";

const columns = ["slug", "title", "reference", "summary", "subtitle", "body", "science",
  "meaning", "connections", "mystery", "history", "archaeology", "quote", "quote_ref"];

const quote = (value) => (value ? `'${value.replaceAll("'", "''")}'` : "null");

const rows = stories.map((story) => {
  const extra = details[story.slug] ?? {};
  const row = { ...story, ...extra, body: story.text, quote_ref: extra.quoteRef };
  return `(${columns.map((column) => quote(row[column])).join(", ")})`;
});

console.log(`insert into stories (${columns.join(", ")}) values
${rows.join(",\n")}
on conflict (slug) do update set
${columns.slice(1).map((column) => `${column} = excluded.${column}`).join(", ")};`);