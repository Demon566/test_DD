const { registerRoutes } = require("./register-routes.cjs");

const paths = [];
const router = { add(method, path) { paths.push(method + " " + path); } };
registerRoutes({ routes: router });
console.log(paths.join(","));
