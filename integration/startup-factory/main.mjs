import { createApplication } from "./application.mjs";

function createApplication() {
  return { name: "catalog" };
}

console.log(createApplication().name);
