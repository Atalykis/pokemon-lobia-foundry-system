/**
 * Resolve a d100 roll-under check against a target value.
 * @param {number} total   The d100 result (1-100).
 * @param {number} target  The stat value to roll under.
 * @returns {"critSuccess"|"success"|"failure"|"critFailure"}
 */
export function resolveOutcome(total, target) {
  const crit = CONFIG.LOBIA.crit;
  if (total <= crit.success) return "critSuccess";
  if (total >= crit.failure) return "critFailure";
  return total <= target ? "success" : "failure";
}

/** Stat-check dice per roll mode; roll-under, so Advantage keeps the lowest die. */
export const ROLL_MODES = Object.freeze({ normal: "1d100", advantage: "2d100kl", disadvantage: "2d100kh" });

export function rollModeFormula(mode) {
  return Object.hasOwn(ROLL_MODES, mode) ? ROLL_MODES[mode] : ROLL_MODES.normal;
}

/** Card line for Advantage/Disadvantage: both dice, the kept one emphasised, the other struck through. */
export function rollModeHtml(roll, mode) {
  if (!Object.hasOwn(ROLL_MODES, mode) || mode === "normal") return "";
  const results = roll.dice?.[0]?.results ?? [];
  const kept = game.i18n.localize("LOBIA.RollMode.kept");
  const dropped = game.i18n.localize("LOBIA.RollMode.dropped");
  const dice = results.map(r => r.discarded || r.active === false
    ? `<s class="lobia-roll-die dropped" title="${dropped}">${r.result}</s>`
    : `<strong class="lobia-roll-die kept" title="${kept}">${r.result}</strong>`).join(" · ");
  return `<div class="lobia-roll-mode mode-${mode}"><span>${game.i18n.localize(`LOBIA.RollMode.${mode}`)}</span>`
    + `<span>${dice}</span></div>`;
}
