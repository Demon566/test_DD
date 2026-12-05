import { config } from "./config.mjs";
import { defaultName } from "./constants.mjs";

export const serviceName = defaultName;

export function createService() {
  return { name: config.serviceName };
}
