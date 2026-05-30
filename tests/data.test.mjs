import assert from "node:assert/strict";
import { buyingContext, chinaContext, clients, examples, field, sections, shifts, vocab, watchouts } from "../src/data.js";

const sectionIds = sections.map((section) => section.id);

assert.equal(field.name, "Digital Design");
assert.equal(sectionIds[0], "start", "Meaning should be first.");
assert.equal(sectionIds[1], "china", "China 2030 Context should come directly after Meaning.");
assert.equal(sectionIds[2], "workflow", "Workflow Guide should come after China context.");
assert.equal(sectionIds.indexOf("buying"), sectionIds.indexOf("clients") + 1, "B2B Buying Context should follow B2B Clients.");
assert.ok(shifts.length >= 12, "Expected at least 12 Digital Design shift cards.");
assert.ok(chinaContext.length >= 8, "Expected substantial China 2030 context notes.");
assert.equal(clients.length, 9, "Expected 9 B2B client types.");
for (const [title, organisation, pressure, design, buyer] of clients) {
  assert.ok(title && organisation && pressure && design && buyer, `Expected complete client card data for ${title || "untitled client"}.`);
}

const appSource = await import("node:fs").then((fs) => fs.readFileSync(new URL("../src/App.jsx", import.meta.url), "utf8"));
assert.ok(appSource.includes("filteredClients.map(([title, organisation, pressure, design, buyer], index)"), "Expected App.jsx to destructure array-based client cards correctly.");
assert.ok(!appSource.includes("client.title"), "App.jsx should not read object-style client fields from array-based client data.");

assert.equal(examples.length, 9, "Expected 9 example cards.");
assert.ok(buyingContext.length >= 9, "Expected at least 9 buying triggers.");
assert.ok(examples.some(([title]) => title.includes("AI-generated content labeling")), "Expected AI labeling example.");
assert.ok(vocab.some(([term]) => term === "AI experience design"), "Expected AI experience design in glossary.");
assert.ok(watchouts.some(([title]) => title === "Calling everything an app"), "Expected app-related watch-out.");

console.log("Digital Design microsite data tests passed.");
