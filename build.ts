import StyleDictionary from "style-dictionary";
import type { TransformedToken } from "style-dictionary/types";

const css = (token: TransformedToken) =>
  token.$extensions["com.cantilevr.css"] as {
    name: string;
    selector?: string;
    media?: boolean;
    query?: string;
  };

const camel = (name: string) => name.replace(/-([a-z])/g, (_, c: string) => c.toUpperCase());

const groups = (tokens: TransformedToken[]) => {
  const out: Record<string, Record<string, string>> = {};
  for (const token of tokens) {
    const [group, ...rest] = token.path;
    const values = (out[camel(group)] ??= {});
    values[camel(rest.join("-"))] = String(token.$value);
  }
  return out;
};

StyleDictionary.registerFormat({
  name: "lume/css",
  format: ({ dictionary }) => {
    const blocks = new Map<string, string[]>();
    const queries: string[] = [];
    const media: string[] = [];
    for (const token of dictionary.allTokens) {
      const { name, selector = ":root", media: isMedia, query } = css(token);
      blocks.set(selector, [...(blocks.get(selector) ?? []), `  ${name}: ${token.$value};`]);
      if (query)
        queries.push(`@media ${query} {\n  :root {\n    ${name}: ${token.$value};\n  }\n}\n`);
      if (isMedia) media.push(`@custom-media ${name} (min-width: ${token.$value});\n`);
    }
    return [
      ...[...blocks].map(([selector, lines]) => `${selector} {\n${lines.join("\n")}\n}\n`),
      ...queries,
      media.join(""),
    ]
      .filter(Boolean)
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
        const keys = Object.keys(values).map(
          (key) =>
            `  readonly ${/^[A-Za-z_$][\w$]*$/.test(key) ? key : JSON.stringify(key)}: string`,
        );
        return `export declare const ${group}: {\n${keys.join("\n")}\n}\n`;
      })
      .join("\n"),
});

StyleDictionary.registerFormat({
  name: "lume/tailwind",
  format: ({ dictionary }) => {
    const screens = Object.fromEntries(
      dictionary.allTokens
        .filter((token) => token.path[0] === "breakpoint")
        .map((token) => [token.path.slice(1).join("-"), String(token.$value)]),
    );
    const config = { theme: { extend: { screens } } };
    return `export default {\n  handler() {},\n  config: ${JSON.stringify(config, null, 2).replace(/\n/g, "\n  ")},\n}\n`;
  },
});

const sd = new StyleDictionary({
  source: ["tokens/*.json"],
  usesDtcg: true,
  log: { verbosity: "verbose" },
  platforms: {
    web: {
      transforms: ["name/kebab"],
      buildPath: "dist/",
      files: [
        { destination: "tokens.css", format: "lume/css" },
        { destination: "index.js", format: "lume/js" },
        { destination: "index.d.ts", format: "lume/dts" },
        { destination: "tailwind.js", format: "lume/tailwind" },
      ],
    },
  },
});

await sd.buildAllPlatforms();
