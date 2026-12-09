// Baseline "it boots" smoke test -- the kind of shallow check today's manual,
// checklist-based QA process (see the automation-QA proposal) tends to run.
// It does NOT catch the backgrounding-reward bug on purpose, to demonstrate
// why a deeper, ticket-scoped assertion is needed.
const assert = require('node:assert');
const { missionReward } = require('./game');

assert.strictEqual(missionReward(100, 60, 30), 0, 'no reward before mission completes');

console.log('smoke test passed');
