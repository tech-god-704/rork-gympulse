/**
 * Exercises programmed by time rather than by count. Their "reps" number is
 * stored and logged as seconds, so the UI has to say so.
 */
const TIMED = /^(side |high |forearm )?planks?$|^mountain climbers?$|^battle ropes?$|^rowing machine$|^jump rope$|^wall sits?$|^(hollow|dead|l-sit) (body )?(hold|hang)s?$/i;

export function isTimedExercise(name: string): boolean {
  return TIMED.test(name.trim());
}

/** "12" for a counted set, "30s" for a timed one. */
export function formatReps(reps: number | string, name: string): string {
  return isTimedExercise(name) ? `${reps}s` : `${reps}`;
}

/** The noun that goes with the number: "Reps" or "Seconds". */
export function repsLabel(name: string): "Reps" | "Seconds" {
  return isTimedExercise(name) ? "Seconds" : "Reps";
}
