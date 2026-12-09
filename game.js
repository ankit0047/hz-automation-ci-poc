// Dummy stand-in for a game server's reward calculation.
// Mirrors the shape of the real "mission reward after backgrounding" concern
// flagged in the Hero Zero automation-QA proposal -- NOT real Hero Zero code,
// just something small enough to carry a deliberate, catchable bug.

/**
 * A mission was started `missionDurationSeconds` ago and pays `baseReward`
 * coins once it completes. The player may have backgrounded the app and
 * come back later; the server is the source of truth for elapsed time.
 *
 * Expected (server-authoritative) behavior: once elapsed time reaches the
 * mission duration, the full reward is granted -- exactly once, not scaled
 * down just because the client happened to resume a little late.
 */
function missionReward(baseReward, missionDurationSeconds, elapsedSeconds) {
  if (elapsedSeconds < missionDurationSeconds) {
    return 0;
  }
  // BUG: scales the reward down based on how long the app was backgrounded
  // past completion, instead of just paying the full reward once complete.
  // This is the kind of silent, no-crash timing bug the real proposal's
  // §3 finding #1 worries about.
  const overrun = elapsedSeconds - missionDurationSeconds;
  const penalty = Math.min(overrun / missionDurationSeconds, 1);
  return Math.round(baseReward * (1 - penalty));
}

module.exports = { missionReward };
