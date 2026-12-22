/* Build-time HTML for crawlers and a readable first paint before hydration. */
process.env.NODE_ENV = "production";
const fs = require("fs");
const path = require("path");
const babel = require("@babel/core");
const React = require("react");
const { renderToString } = require("react-dom/server");
const sourceRoot = path.resolve(__dirname, "../src") + path.sep;
const previousLoader = require.extensions[".js"];
require.extensions[".js"] = (module, filename) => {
  if (!filename.startsWith(sourceRoot)) return previousLoader(module, filename);
  const { code } = babel.transformSync(fs.readFileSync(filename, "utf8"), {
    filename,
    babelrc: false,
    configFile: false,
    presets: [
      [
        require.resolve("@babel/preset-env"),
        { targets: { node: "current" }, modules: "commonjs" },
      ],
      [require.resolve("@babel/preset-react"), { runtime: "automatic" }],
    ],
  });
  module._compile(code, filename);
};
const App = require("../src/App").default;
const rendered = renderToString(React.createElement(App));
const file = path.resolve(__dirname, "../build/index.html");
const fontCSS = fs
  .readFileSync(
    path.resolve(__dirname, "../public/assets/fonts/site/fonts.css"),
    "utf8",
  )
  .replace(/url\(([^)]+)\)/g, "url(/assets/fonts/site/$1)")
  .replace(/\s+/g, " ");
const html = fs
  .readFileSync(file, "utf8")
  .replace(
    /<link rel="stylesheet" href="\/assets\/fonts\/site\/fonts\.css"\s*\/?>/,
    `<style>${fontCSS}</style>`,
  );
if (!html.includes('<div id="root"></div>'))
  throw new Error("Prerender root was not found.");
fs.writeFileSync(
  file,
  html.replace('<div id="root"></div>', `<div id="root">${rendered}</div>`),
);
console.log(
  "Prerendered portfolio HTML with profile, projects and photography.",
);
