import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { createRequire } from "node:module";
import { resolve } from "node:path";
import test from "node:test";
import { compile, createHarness, root } from "./helpers/component-harness.mjs";

const hookSource = readFileSync(resolve(root, "src/app/hooks/usePrefersReducedMotion.ts"), "utf8");
const require = createRequire(import.meta.url);

test("preference subscription updates snapshots and removes its listener", () => {
  const listeners = new Set();
  const query = {
    matches: false,
    addEventListener(type, listener) { assert.equal(type, "change"); listeners.add(listener); },
    removeEventListener(type, listener) { assert.equal(type, "change"); listeners.delete(listener); },
  };
  let store;
  const { usePrefersReducedMotion } = compile(hookSource, () => ({
    useSyncExternalStore: (subscribe, getSnapshot, getServerSnapshot) => {
      store = { subscribe, getSnapshot, getServerSnapshot };
      return getSnapshot();
    },
  }), { window: { matchMedia: (queryText) => {
    assert.equal(queryText, "(prefers-reduced-motion: reduce)");
    return query;
  } } });

  assert.equal(usePrefersReducedMotion(), false);
  assert.equal(store.getServerSnapshot(), false, "SSR keeps the existing normal-motion initial values");
  let notifications = 0;
  const unsubscribe = store.subscribe(() => notifications++);
  query.matches = true;
  listeners.forEach((listener) => listener());
  assert.equal(notifications, 1);
  assert.equal(store.getSnapshot(), true);
  query.matches = false;
  listeners.forEach((listener) => listener());
  assert.equal(store.getSnapshot(), false);
  assert.equal(notifications, 2);
  unsubscribe();
  assert.equal(listeners.size, 0);
});

test("unavailable preference detection selects a static fallback without breaking SSR", () => {
  for (const browser of [undefined, {}]) {
    let store;
    const { usePrefersReducedMotion: readPreference } = compile(hookSource, () => ({
      useSyncExternalStore: (subscribe, getSnapshot, getServerSnapshot) => {
        store = { subscribe, getSnapshot, getServerSnapshot };
        return browser === undefined ? getServerSnapshot() : getSnapshot();
      },
    }), { window: browser });
    assert.equal(readPreference(), browser !== undefined);
    assert.equal(store.getSnapshot(), true);
    assert.doesNotThrow(() => store.subscribe(() => {})());
  }
});

test("reduced-motion menu opens completely and closes without intercepting input", () => {
  const h = createHarness({ reducedMotion: true });
  h.render("Navbar");
  let menu = h.find(({ props }) => props.id === "portfolio-navigation-menu");
  assert.equal(menu.props.animate, "closed");
  assert.equal(menu.props.style.pointerEvents, "none");
  assert.equal(menu.props["aria-hidden"], true);
  h.click("Open navigation menu");
  h.render("Navbar");
  menu = h.find(({ props }) => props.id === "portfolio-navigation-menu");
  assert.equal(menu.props.animate, "open");
  assert.equal(menu.props.style.pointerEvents, "auto");
  assert.equal(menu.props.variants.open.clipPath, "circle(120% at 99% 4%)");
  assert.equal(menu.props.variants.open.transition.duration, 0);
  assert.equal(menu.props.variants.closed.transition.duration, 0);
  assert.ok(h.elements.filter(({ tag }) => tag === "a").every(({ props }) => props.tabIndex === 0));
  h.click("Close");
  h.render("Navbar");
  assert.ok(h.elements.filter(({ tag }) => tag === "a").every(({ props }) => props.tabIndex === -1));
});

test("carousel retains placement targets and supports selection and project details in reduced motion", () => {
  const normal = createHarness();
  const reduced = createHarness({ reducedMotion: true });
  normal.render("FeaturedProjects");
  reduced.render("FeaturedProjects");
  const cards = (h) => h.elements.filter(({ props }) => props.animate?.x !== undefined && props.style?.zIndex !== undefined);
  assert.deepEqual(cards(reduced).map(({ props }) => props.animate), cards(normal).map(({ props }) => props.animate));
  assert.deepEqual(cards(reduced).map(({ props }) => props.style), cards(normal).map(({ props }) => props.style));
  assert.ok(cards(reduced).every(({ props }) => props.transition.duration === 0));
  assert.deepEqual(reduced.elements.filter(({ tag }) => tag === "img").map(({ props }) => [props.src, props.style]), normal.elements.filter(({ tag }) => tag === "img").map(({ props }) => [props.src, props.style]));
  assert.equal(reduced.elements.filter(({ tag }) => tag === "img").length, 3);
  reduced.click("Move Picio to the center");
  reduced.render("FeaturedProjects");
  reduced.click("Open details for Picio");
  assert.match(reduced.render("FeaturedProjects"), /role="dialog"/);
  reduced.click("Next");
  assert.match(reduced.render("FeaturedProjects"), /LeapLogger/);
  reduced.click("Close project details");
  assert.doesNotMatch(reduced.render("FeaturedProjects"), /role="dialog"/);
});

test("reduced-motion contact form stays visible and preserves entered values across preference changes", async () => {
  const h = createHarness({ reducedMotion: true });
  h.render("Contact");
  const reveal = h.find(({ props }) => props["data-motion-reveal"]);
  assert.equal(reveal.props.initial, false);
  assert.deepEqual(reveal.props.animate, { opacity: 1, y: 0 });
  assert.equal(reveal.props.transition.duration, 0);
  h.find(({ props }) => props.id === "email").props.onChange({ target: { value: "reader@example.test" } });
  h.reducedMotion = false;
  assert.match(h.render("Contact"), /reader@example.test/);
  h.reducedMotion = true;
  h.render("Contact");
  await h.find(({ tag }) => tag === "form").props.onSubmit({ preventDefault() {} });
  assert.match(h.render("Contact"), /Message sent/);
});

test("contact failure remains visible with a mocked response and sends no email", async () => {
  const h = createHarness({ reducedMotion: true });
  h.response = { success: false };
  h.render("Contact");
  await h.find(({ tag }) => tag === "form").props.onSubmit({ preventDefault() {} });
  assert.match(h.render("Contact"), /Please try again/);
});

test("music expansion, selection, and album navigation remain functional without reveal delays", () => {
  const h = createHarness({ reducedMotion: true });
  h.render("MusicIntruments");
  h.click("Show more skills ↓");
  assert.match(h.render("MusicIntruments"), /Synthesizer/);
  const instrument = h.find(({ props }) => props["aria-pressed"] === false);
  instrument.props.onClick();
  assert.match(h.render("MusicIntruments"), /I have been playing acoustic and electric guitar/);
  h.reducedMotion = false;
  assert.match(h.render("MusicIntruments"), /aria-pressed="true"/);

  h.reducedMotion = true;
  h.render("Music");
  h.click("Show More");
  assert.match(h.render("Music"), /Dreamer/);
  const expansion = h.find(({ props }) => props.animate?.height === "auto");
  assert.equal(expansion.props.initial, false);
  assert.equal(expansion.props.transition.duration, 0);
  h.click("Show Less");
  assert.doesNotMatch(h.render("Music"), /Dreamer/);
  h.click("Next album");
  assert.match(h.render("Music"), /Easy Beat Tape/);
  h.click("Previous album");
  h.render("Music");
  assert.ok(h.animations.filter(({ viewport }) => viewport).every(({ initial, animate, transition }) => initial === false && animate.opacity === 1 && transition.duration === 0));
});

test("section scrolling stays smooth normally and becomes immediate only in reduced motion", () => {
  for (const reducedMotion of [false, true]) {
    const h = createHarness({ reducedMotion });
    h.render("Hero");
    h.click("Let's talk");
    h.render("MusicSkills");
    h.click("Listen →");
    assert.deepEqual(h.scrolls.map(({ behavior }) => behavior), Array(2).fill(reducedMotion ? "instant" : "smooth"));
  }
});

test("video controls and readiness events remain available under reduced motion", () => {
  const h = createHarness({ reducedMotion: true });
  h.render("FeaturedProjects");
  h.click("Open details for Outgrown");
  h.render("FeaturedProjects");
  h.click("Play demo");
  h.render("FeaturedProjects");
  const video = h.find(({ tag }) => tag === "video");
  assert.equal(video.props.controls, true);
  assert.equal(video.props.autoPlay, true);
  assert.equal(video.props.muted, true);
  video.props.onLoadedData();
  for (const effect of h.effects.filter(({ owner, dependencies }) => owner.endsWith("ProjectModal.tsx") && dependencies?.length === 2)) effect.callback();
  assert.match(h.render("FeaturedProjects"), /visible pointer-events-auto opacity-100/);
  video.props.onError();
  assert.match(h.render("FeaturedProjects"), /Demo unavailable right now/);
  h.click("Show mockup");
  assert.doesNotMatch(h.render("FeaturedProjects"), /<video/);
});

test("reduced-motion skills show a complete headline without starting reveal or scramble work", () => {
  const h = createHarness({ reducedMotion: true });
  h.render("Skills");
  assert.ok(h.find(({ tag, props }) => tag === "span" && props.className === "inline" && props.children?.includes("design and ship AI-powered web and mobile products")));
  assert.ok(h.animations.every(({ transition }) => transition?.repeat !== Infinity));
  for (const effect of h.effects) assert.doesNotThrow(() => effect.callback());
});

test("backgrounds keep static markup without WebGL and do not animate when preference detection is missing", () => {
  for (const name of ["LiquidHeroBackground", "MusicPulseBackground"]) {
    for (const webglAvailable of [false, true]) {
      let effect;
      let paints = 0;
      let frames = 0;
      let refIndex = 0;
      const gl = new Proxy({
        createShader: () => ({}), createProgram: () => ({}), createBuffer: () => ({}),
        getShaderParameter: () => true, getProgramParameter: () => true,
        getAttribLocation: () => 0, getUniformLocation: () => ({}),
        drawArrays: () => paints++,
      }, { get: (target, key) => target[key] ?? (/^[A-Z_]+$/.test(key) ? 0 : () => {}) });
      const refs = [
        { dataset: {}, getBoundingClientRect: () => ({ width: 800, height: 600 }) },
        { getContext: () => webglAvailable ? gl : null },
      ];
      class Observer { observe() {} disconnect() {} }
      const { default: Background } = compile(readFileSync(resolve(root, `src/components/${name}.tsx`), "utf8"), (specifier) => specifier === "react" ? {
        useRef: () => ({ current: refs[refIndex++] }),
        useEffect: (callback) => { effect = callback; },
      } : require(specifier), {
        window: { requestAnimationFrame: () => ++frames, cancelAnimationFrame() {} },
        IntersectionObserver: Observer,
        ResizeObserver: Observer,
      });
      assert.match(Background().props.className, /background/);
      const cleanup = effect();
      assert.equal(frames, 0, "no continuous animation without preference detection");
      assert.equal(paints > 0, webglAvailable);
      if (cleanup) assert.doesNotThrow(cleanup);
    }
  }
});
