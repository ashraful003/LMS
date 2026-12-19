// Vercel's entry for the API: every request goes through the compiled Nest app (see src/serverless.ts).
// "npm run build" must have run first; vercel.json does that.
const { default: handler } = require('../dist/src/serverless');

module.exports = handler;
