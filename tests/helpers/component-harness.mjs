import { readFileSync } from "node:fs";
import { createRequire } from "node:module";
import { resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import ts from "typescript";

const require = createRequire(import.meta.url);
export const root = fileURLToPath(new URL("../../", import.meta.url));

export function compile(source, requireModule, globals = {}) {
  const { outputText } = ts.transpileModule(source, {
    compilerOptions: { module: ts.ModuleKind.CommonJS, jsx: ts.JsxEmit.ReactJSX },
  });
  const exports = {};
  new Function("exports", "require", ...Object.keys(globals), outputText)(
    exports, requireModule, ...Object.values(globals),
  );
  return exports;
}

export function textOf(node) {
  if (node == null || typeof node === "boolean") return "";
  if (Array.isArray(node)) return node.map(textOf).join("");
  if (typeof node === "object") return textOf(node.props?.children);
  return String(node);
}

// Component-state and Motion-prop checks, not a browser/layout emulator.
export function createHarness({ reducedMotion = false, readSource = (path) => readFileSync(path, "utf8") } = {}) {
  const harness = { reducedMotion, menuOpen: false, animations: [], elements: [], effects: [], scrolls: [], routes: [], search: "", response: { success: true } };
  const cache = new Map();
  const states = new Map();
  let owner;
  let stateIndex;
  const hooks = {
    ...React,
    memo: (component) => component,
    useState(initial) {
      const key = `${owner}:${stateIndex++}`;
      if (!states.has(key)) states.set(key, typeof initial === "function" ? initial() : initial);
      return [states.get(key), (next) => states.set(key, typeof next === "function" ? next(states.get(key)) : next)];
    },
    useRef: (current) => ({ current }),
    useMemo: (callback) => callback(),
    useCallback: (callback) => callback,
    useEffect: (callback, dependencies) => harness.effects.push({ owner, callback, dependencies }),
  };
  const animationKeys = ["initial", "animate", "exit", "transition", "variants", "whileHover", "whileTap", "whileInView", "viewport", "layout", "layoutId"];
  const motionCache = new Map();
  const motion = new Proxy({}, {
    get(_, tag) {
      if (!motionCache.has(tag)) motionCache.set(tag, (props) => {
        harness.elements.push({ tag, props });
        const animation = { tag };
        const htmlProps = { ...props };
        for (const key of animationKeys) {
          if (props[key] !== undefined) animation[key] = props[key];
          delete htmlProps[key];
        }
        delete htmlProps.onUpdate;
        harness.animations.push(animation);
        return React.createElement(tag, htmlProps);
      });
      return motionCache.get(tag);
    },
  });
  function collect(node) {
    if (Array.isArray(node)) return node.forEach(collect);
    if (!React.isValidElement(node)) return;
    if (typeof node.type === "string") harness.elements.push({ tag: node.type, props: node.props });
    collect(node.props.children);
  }
  const browser = {
    matchMedia: () => ({ matches: false }),
    setTimeout: (callback) => { callback(); return 1; },
    history: { replaceState() {} },
    location: { pathname: "/", hash: "" },
  };
  const document = { getElementById: (id) => ({ scrollIntoView: (options) => harness.scrolls.push({ id, ...options }) }) };
  function load(path) {
    if (cache.has(path)) return cache.get(path);
    const exports = compile(readSource(path), (specifier) => {
      if (specifier === "react") return hooks;
      if (specifier === "framer-motion") return { motion, AnimatePresence: ({ children }) => children, useReducedMotion: () => harness.reducedMotion, useInView: () => true };
      if (specifier.endsWith("usePrefersReducedMotion")) return { usePrefersReducedMotion: () => harness.reducedMotion };
      if (specifier.endsWith("NavContext")) return { useNav: () => ({ isOpen: harness.menuOpen, toggleMenu: () => { harness.menuOpen = !harness.menuOpen; } }) };
      if (specifier === "next/navigation") return {
        usePathname: () => "/",
        useSearchParams: () => new URLSearchParams(harness.search),
        useRouter: () => ({ push: (url) => harness.routes.push(url), replace() {} }),
      };
      if (specifier === "next/link") return { default: (props) => {
        harness.elements.push({ tag: "a", props });
        return React.createElement("a", props);
      } };
      if (specifier === "next/image") return { default: ({ fill, priority, ...props }) => {
        void fill; void priority;
        harness.elements.push({ tag: "img", props });
        return React.createElement("img", props);
      } };
      if (/\/(LiquidHeroBackground|MusicPulseBackground)$/.test(specifier)) return { default: () => null };
      if (specifier.startsWith("@/") || specifier.startsWith(".")) {
        const target = specifier.startsWith("@/") ? resolve(root, "src", specifier.slice(2)) : resolve(dirname(path), specifier);
        return load(`${target}${target.includes("/utils/") ? ".ts" : ".tsx"}`);
      }
      return require(specifier);
    }, { window: browser, document, fetch: async () => ({ json: async () => harness.response }) });
    if (typeof exports.default === "function") {
      const Component = exports.default;
      exports.default = (props) => {
        const previousOwner = owner;
        const previousIndex = stateIndex;
        owner = path;
        stateIndex = 0;
        const result = Component(props);
        owner = previousOwner;
        stateIndex = previousIndex;
        collect(result);
        return result;
      };
    }
    cache.set(path, exports);
    return exports;
  }
  harness.render = (name, props = {}) => {
    harness.animations = [];
    harness.elements = [];
    harness.effects = [];
    return renderToStaticMarkup(React.createElement(load(resolve(root, `src/components/${name}.tsx`)).default, props));
  };
  harness.find = (predicate) => harness.elements.find(predicate);
  harness.click = (label) => {
    const element = harness.find(({ props }) => typeof props.onClick === "function" && (props["aria-label"] === label || textOf(props.children).trim() === label));
    if (!element) throw new Error(`No clickable element: ${label}`);
    return element.props.onClick({ preventDefault() {}, stopPropagation() {} });
  };
  return harness;
}
