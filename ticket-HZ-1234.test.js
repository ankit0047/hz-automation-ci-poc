// Ticket HZ-1234: "Mission reward is wrong when the app was backgrounded past
// mission completion." This is the ticket-scoped scenario test the
// automation-QA proposal describes -- a real assertion against expected
// server-authoritative behavior, not just "did it boot."
const assert = require('node:assert');
const { missionReward } = require('./game');

// Mission of 60s, player resumes 120s in (60s past completion) -- reward
// must still be the full amount, not scaled down.
assert.strictEqual(
  missionReward(100, 60, 120),
  100,
  'full reward must be granted once a mission completes, regardless of how late the client resumes'
);

// Also correct right at the completion boundary.
assert.strictEqual(missionReward(100, 60, 60), 100, 'full reward exactly at completion');

// And still nothing before completion.
assert.strictEqual(missionReward(100, 60, 30), 0, 'no reward before completion');

console.log('ticket HZ-1234 scenario test passed');
