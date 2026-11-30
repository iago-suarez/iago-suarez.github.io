import fs from "fs";
import path from "path";
import crypto from "crypto";
import { render } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import Home from "./pages/Home";

const referenceRoot = path.join(process.cwd(), "new_look");
// The optional source export is only needed for these design comparison tests.
const referenceFile = fs.existsSync(path.join(referenceRoot, "BlueWebSanSerif.htm"))
  ? "BlueWebSanSerif.htm"
  : null;
const reference = referenceFile ? new DOMParser().parseFromString(
  fs.readFileSync(path.join(referenceRoot, referenceFile), "utf8"),
  "text/html",
) : null;
const assets = reference ? path.join(
  referenceRoot,
  "BlueWebSanSerif_files",
) : null;
const parityTest = reference ? test : test.skip;
const ids = [
  "top",
  "about",
  "publications",
  "education",
  "teaching",
  "presentations",
  "awards",
  "projects",
  "contact",
];
const normalize = (text) => text.replace(/\s+/g, " ").trim();

beforeEach(() => {
  window.IntersectionObserver = jest.fn(() => ({
    observe: jest.fn(),
    disconnect: jest.fn(),
  }));
});

for (const id of ids) {
  parityTest(`preserves reference content and images: ${id}`, () => {
    const { container } = render(
      <MemoryRouter>
        <Home />
      </MemoryRouter>,
    );
    const expected = reference.getElementById(id).cloneNode(true);
    // Section labels and spacing were deliberately removed after the reference.
    if (id !== "top") {
      expected.querySelectorAll("span.font-label.uppercase.tracking-widest")
        .forEach(label => label.remove());
    }
    const actual = container.querySelector(`#${id}`);
    if (id === "contact") {
      expected.querySelector("h2").textContent = "Contact";
    }
    if (id === "top") {
      expected.querySelector("img").alt = "Iago Suárez at a viewpoint overlooking the landscape";
    }
    expect(normalize(actual.textContent)).toBe(normalize(expected.textContent));
    const design = (element) =>
      [element, ...element.querySelectorAll("*")].map((node) => ({
        tag: node.tagName,
        image: node.getAttribute("alt"),
      }));
    expect(design(actual)).toEqual(design(expected));
  });
}

parityTest("reused content images are byte identical to the supplied design", () => {
  const hash = (file) =>
    crypto.createHash("sha256").update(fs.readFileSync(file)).digest("hex");
  for (const image of reference.querySelectorAll("main img:not(#top img)")) {
    const filename = image.getAttribute("src").split("/").pop();
    const migrated = filename.startsWith("c4b767")
      ? "coastal-hero.jpeg"
      : filename.replace(/\.[a-f0-9]{20}(?=\.)/, "");
    expect(hash(path.join(process.cwd(), "src/images", migrated))).toBe(
      hash(path.join(assets, filename)),
    );
  }
});
