import StyleDictionary from "style-dictionary";
import type { TransformedToken } from "style-dictionary/types";

const css = (token: TransformedToken) =>
  token.$extensions["com.cantilevr.css"] as { name: string; selector?: string };

const camel = (name: string) => name.replace(/-([a-z])/g, (_, c: string) => c.toUpperCase());

const groups = (tokens: TransformedToken[]) => {
  const out: Record<string, Record<string, string>> = {};
  for (const token of tokens) {
    const [group, ...rest] = token.path;
    out[group] ??= {};
    out[group][camel(rest.join("-"))] = token.$value;
  }
  return out;
};

StyleDictionary.registerFormat({
  name: "lume/css",
  format: ({ dictionary }) => {
    const blocks = new Map<string, string[]>();
    for (const token of dictionary.allTokens) {
      const { name, selector = ":root" } = css(token);
      blocks.set(selector, [...(blocks.get(selector) ?? []), `  ${name}: ${token.$value};`]);
    }
    return [...blocks]
      .map(([selector, lines]) => `${selector} {\n${lines.join("\n")}\n}\n`)
      .join("\n");
  },
});

StyleDictionary.registerFormat({
  name: "lume/js",
  format: ({ dictionary }) =>
    Object.entries(groups(dictionary.allTokens))
      .map(([group, values]) => `export const ${group} = ${JSON.stringify(values, null, 2)}\n`)
      .join("\n"),
});

StyleDictionary.registerFormat({
  name: "lume/dts",
  format: ({ dictionary }) =>
    Object.entries(groups(dictionary.allTokens))
      .map(([group, values]) => {
        const keys = Object.keys(values).map((key) => `  readonly ${key}: string`);
        return `export declare const ${group}: {\n${keys.join("\n")}\n}\n`;
      })
      .join("\n"),
});

const sd = new StyleDictionary({
  source: ["tokens/*.json"],
  usesDtcg: true,
  log: { verbosity: "verbose" },
  platforms: {
    web: {
      buildPath: "dist/",
      files: [
        { destination: "tokens.css", format: "lume/css" },
        { destination: "index.js", format: "lume/js" },
        { destination: "index.d.ts", format: "lume/dts" },
      ],
    },
  },
});

await sd.buildAllPlatforms();
