import { readFile } from "node:fs/promises";

const contents = await readFile(new URL("./defaults.json", import.meta.url), "utf8");
export const settings = JSON.parse(contents);
