/** Run with:  bun run test */
import { formatReps, isTimedExercise, repsLabel } from "@/utils/exerciseKinds";
import { WORKOUT_SPLITS } from "@/mocks/exercises";

let pass = 0;
let fail = 0;
const check = (name: string, ok: boolean, detail?: unknown) => {
  if (ok) pass++;
  else { fail++; console.log(`  FAIL ${name}`, detail ?? ""); }
};

for (const n of ["Plank", "Side Plank", "side planks", " Mountain Climbers ", "Battle Ropes", "Rowing Machine", "Jump Rope"]) {
  check(`${n} is timed`, isTimedExercise(n));
}
// Names that merely contain a timed word are still counted.
for (const n of ["Barbell Rows", "Seated Cable Row", "Rope Triceps Pushdown", "Plank Row", "Dead Bug", "Deadlift", "Walking Lunges", "Box Jumps"]) {
  check(`${n} is counted`, !isTimedExercise(n));
}
check("timed format", formatReps(30, "Side Plank") === "30s");
check("counted format", formatReps(12, "Bench Press") === "12");
check("labels", repsLabel("Plank") === "Seconds" && repsLabel("Squats") === "Reps");

// A built-in program's timed sets are seconds, so a value that looks like a rep count is a data mistake.
for (const split of WORKOUT_SPLITS) {
  for (const routine of split.routines) {
    for (const ex of routine.exercises) {
      if (isTimedExercise(ex.name)) check(`${split.id} / ${ex.name} is programmed in seconds`, ex.reps >= 20, ex.reps);
      else check(`${split.id} / ${ex.name} is programmed in reps`, ex.reps <= 25, ex.reps);
    }
  }
}

console.log(`exerciseKinds: ${pass} passed, ${fail} failed`);
if (fail > 0) process.exit(1);
