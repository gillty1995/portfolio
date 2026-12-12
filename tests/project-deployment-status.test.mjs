import assert from "node:assert/strict";
import { readFileSync, statSync } from "node:fs";
import { createRequire } from "node:module";
import test from "node:test";
import { renderToStaticMarkup } from "react-dom/server";
import { createElement } from "react";
import ts from "typescript";

const require = createRequire(import.meta.url);

function loadTypeScript(path) {
  const source = readFileSync(new URL(path, import.meta.url), "utf8");
  const { outputText } = ts.transpileModule(source, {
    compilerOptions: {
      module: ts.ModuleKind.CommonJS,
      jsx: ts.JsxEmit.ReactJSX,
    },
  });
  const exports = {};
  new Function("exports", "require", outputText)(exports, require);
  return exports;
}

const { projectsData, getVisibleProjectLinks } = loadTypeScript("../src/utils/ProjectData.ts");
const { default: ProjectDeploymentStatus } = loadTypeScript("../src/components/ProjectDeploymentStatus.tsx");
const inactiveUrls = new Map([
  ["RSVPMe", "https://rsvpme.mine.bz/"],
  ["FutbolScores", "https://www.futbolsc.mine.bz/"],
  ["St. Louis Men's Soccer", "https://www.example-stlmenssoccer.mine.bz/"],
  ["Practibot", "https://practibot.mine.bz/"],
  ["FutbolRules", "https://futbolrules.mine.bz/"],
]);

test("only the five paused projects are inactive; saved URLs and repository links survive", () => {
  assert.equal(projectsData.length, 12);
  for (const project of projectsData) {
    const savedLinks = Object.entries(project.links).filter(([, url]) => Boolean(url));
    if (inactiveUrls.has(project.title)) {
      assert.equal(project.deploymentStatus, "inactive", project.title);
      assert.equal(project.links["Live Site"], inactiveUrls.get(project.title));
      assert.deepEqual(
        getVisibleProjectLinks(project),
        savedLinks.filter(([label]) => label !== "Live Site"),
      );
      assert.ok(getVisibleProjectLinks(project).some(([label]) => label.includes("Repository")));
      assert.deepEqual(
        getVisibleProjectLinks({ ...project, deploymentStatus: "active" }),
        savedLinks,
        "reactivation restores the original Live Site link",
      );
    } else {
      assert.equal(project.deploymentStatus, "active", project.title);
      assert.deepEqual(getVisibleProjectLinks(project), savedLinks);
    }
  }
  assert.equal(projectsData.find(({ title }) => title === "Textile Poms").links["Live Site"], "https://textilepoms.com/");
});

test("status text is available for inactive projects and absent for active projects", () => {
  assert.equal(renderToStaticMarkup(createElement(ProjectDeploymentStatus, { status: "active" })), "");
  const markup = renderToStaticMarkup(createElement(ProjectDeploymentStatus, { status: "inactive" }));
  assert.match(markup, /<h3[^>]*>Currently Inactive<\/h3>/);
  assert.match(markup, /demo/);
  assert.match(markup, /source code/);
});

test("every project retains a nonempty local demonstration video", () => {
  for (const project of projectsData) {
    assert.ok(statSync(new URL(`../public${project.videoUrl}`, import.meta.url)).size > 0, project.title);
  }
});
