import { Exercise, MuscleGroup } from "@/types";

let idCounter = 0;
function makeExercise(name: string, muscleGroup: MuscleGroup): Exercise {
  idCounter++;
  return { id: `builtin_${idCounter}`, name, muscleGroup, isCustom: false };
}

export const BUILT_IN_EXERCISES: Exercise[] = [
  // ─── CHEST ────────────────────────────────────────────────
  makeExercise("Bench Press", "chest"),
  makeExercise("Incline Bench Press", "chest"),
  makeExercise("Decline Bench Press", "chest"),
  makeExercise("Dumbbell Bench Press", "chest"),
  makeExercise("Incline Dumbbell Press", "chest"),
  makeExercise("Dumbbell Flyes", "chest"),
  makeExercise("Incline Dumbbell Flyes", "chest"),
  makeExercise("Cable Flyes", "chest"),
  makeExercise("Cable Crossovers", "chest"),
  makeExercise("Push-Ups", "chest"),
  makeExercise("Chest Dips", "chest"),
  makeExercise("Machine Chest Press", "chest"),
  makeExercise("Pec Deck", "chest"),
  makeExercise("Landmine Press", "chest"),

  // ─── BACK ─────────────────────────────────────────────────
  makeExercise("Deadlift", "back"),
  makeExercise("Pull-Ups", "back"),
  makeExercise("Chin-Ups", "back"),
  makeExercise("Barbell Rows", "back"),
  makeExercise("Dumbbell Rows", "back"),
  makeExercise("Lat Pulldown", "back"),
  makeExercise("Seated Cable Row", "back"),
  makeExercise("T-Bar Row", "back"),
  makeExercise("Pendlay Rows", "back"),
  makeExercise("Meadow Rows", "back"),
  makeExercise("Chest-Supported Row", "back"),
  makeExercise("Rack Pulls", "back"),
  makeExercise("Straight-Arm Pulldown", "back"),
  makeExercise("Inverted Rows", "back"),
  makeExercise("Cable Pullovers", "back"),

  // ─── SHOULDERS ────────────────────────────────────────────
  makeExercise("Overhead Press", "shoulders"),
  makeExercise("Dumbbell Shoulder Press", "shoulders"),
  makeExercise("Arnold Press", "shoulders"),
  makeExercise("Lateral Raises", "shoulders"),
  makeExercise("Cable Lateral Raises", "shoulders"),
  makeExercise("Front Raises", "shoulders"),
  makeExercise("Face Pulls", "shoulders"),
  makeExercise("Reverse Flyes", "shoulders"),
  makeExercise("Rear Delt Machine", "shoulders"),
  makeExercise("Upright Rows", "shoulders"),
  makeExercise("Machine Shoulder Press", "shoulders"),
  makeExercise("Landmine Lateral Raises", "shoulders"),
  makeExercise("Shrugs", "shoulders"),
  makeExercise("Dumbbell Shrugs", "shoulders"),

  // ─── ARMS ─────────────────────────────────────────────────
  makeExercise("Barbell Curls", "arms"),
  makeExercise("Dumbbell Curls", "arms"),
  makeExercise("Hammer Curls", "arms"),
  makeExercise("Preacher Curls", "arms"),
  makeExercise("Concentration Curls", "arms"),
  makeExercise("Cable Curls", "arms"),
  makeExercise("Incline Dumbbell Curls", "arms"),
  makeExercise("EZ Bar Curls", "arms"),
  makeExercise("Spider Curls", "arms"),
  makeExercise("Tricep Pushdowns", "arms"),
  makeExercise("Overhead Tricep Extension", "arms"),
  makeExercise("Skull Crushers", "arms"),
  makeExercise("Close-Grip Bench Press", "arms"),
  makeExercise("Tricep Dips", "arms"),
  makeExercise("Tricep Kickbacks", "arms"),
  makeExercise("Cable Overhead Extension", "arms"),
  makeExercise("Diamond Push-Ups", "arms"),

  // ─── LEGS ─────────────────────────────────────────────────
  makeExercise("Barbell Squats", "legs"),
  makeExercise("Front Squats", "legs"),
  makeExercise("Goblet Squats", "legs"),
  makeExercise("Hack Squat", "legs"),
  makeExercise("Leg Press", "legs"),
  makeExercise("Romanian Deadlift", "legs"),
  makeExercise("Stiff-Leg Deadlift", "legs"),
  makeExercise("Sumo Deadlift", "legs"),
  makeExercise("Leg Curls", "legs"),
  makeExercise("Leg Extensions", "legs"),
  makeExercise("Lunges", "legs"),
  makeExercise("Walking Lunges", "legs"),
  makeExercise("Bulgarian Split Squats", "legs"),
  makeExercise("Step-Ups", "legs"),
  makeExercise("Hip Thrusts", "legs"),
  makeExercise("Glute Bridges", "legs"),
  makeExercise("Calf Raises", "legs"),
  makeExercise("Seated Calf Raises", "legs"),
  makeExercise("Smith Machine Squats", "legs"),
  makeExercise("Good Mornings", "legs"),
  makeExercise("Cable Glute Kickbacks", "legs"),
  makeExercise("Kettlebell Swings", "legs"),

  // ─── CORE ─────────────────────────────────────────────────
  makeExercise("Plank", "core"),
  makeExercise("Side Plank", "core"),
  makeExercise("Crunches", "core"),
  makeExercise("Bicycle Crunches", "core"),
  makeExercise("Russian Twists", "core"),
  makeExercise("Hanging Leg Raises", "core"),
  makeExercise("Leg Raises", "core"),
  makeExercise("Ab Wheel Rollout", "core"),
  makeExercise("Cable Woodchops", "core"),
  makeExercise("Cable Crunches", "core"),
  makeExercise("Mountain Climbers", "core"),
  makeExercise("Dead Bug", "core"),
  makeExercise("Pallof Press", "core"),
  makeExercise("Dragon Flags", "core"),

  // ─── CARDIO ───────────────────────────────────────────────
  makeExercise("Running", "cardio"),
  makeExercise("Treadmill", "cardio"),
  makeExercise("Cycling", "cardio"),
  makeExercise("Stationary Bike", "cardio"),
  makeExercise("Jump Rope", "cardio"),
  makeExercise("Rowing Machine", "cardio"),
  makeExercise("Stair Climber", "cardio"),
  makeExercise("Battle Ropes", "cardio"),
  makeExercise("Elliptical", "cardio"),
  makeExercise("Swimming", "cardio"),
  makeExercise("Box Jumps", "cardio"),
  makeExercise("Burpees", "cardio"),
];

// ── Exercise template type used by starter / preset routines ───────
type RoutineExerciseTemplate = {
  name: string;
  muscleGroup: MuscleGroup;
  sets: number;
  reps: number;
  weight: number; // lbs – reasonable beginner-intermediate starting weight
};

type RoutineTemplate = {
  name: string;
  emoji?: string;
  exercises: RoutineExerciseTemplate[];
};

// ── Workout-split metadata ────────────────────────────────────────
export type WorkoutSplitId =
  | "start_strong"
  | "build_muscle"
  | "ppl_program"
  | "chest_arms"
  | "ppl"
  | "upper_lower"
  | "bro_split"
  | "full_body"
  | "strength_foundation"
  | "arnold_split"
  | "powerbuilding"
  | "glute_builder"
  | "phul"
  | "lean_athletic"
  | "dumbbell_only"
  | "core_crusher";

export interface WorkoutSplit {
  id: WorkoutSplitId;
  name: string;
  shortDescription: string;
  daysPerWeek: number;
  /** GymPulse's own programs, shown first in the splits browser. */
  featured?: boolean;
  routines: RoutineTemplate[];
}

// ===================================================================
//  1. PUSH / PULL / LEGS  –  6-day split (3 routines, repeated 2x)
// ===================================================================
const PPL_ROUTINES: RoutineTemplate[] = [
  {
    name: "Push Day",
    emoji: "🔥",
    exercises: [
      { name: "Bench Press", muscleGroup: "chest", sets: 4, reps: 8, weight: 135 },
      { name: "Incline Dumbbell Press", muscleGroup: "chest", sets: 3, reps: 10, weight: 50 },
      { name: "Cable Flyes", muscleGroup: "chest", sets: 3, reps: 12, weight: 30 },
      { name: "Overhead Press", muscleGroup: "shoulders", sets: 4, reps: 8, weight: 95 },
      { name: "Lateral Raises", muscleGroup: "shoulders", sets: 3, reps: 15, weight: 15 },
      { name: "Tricep Pushdowns", muscleGroup: "arms", sets: 3, reps: 12, weight: 40 },
      { name: "Overhead Tricep Extension", muscleGroup: "arms", sets: 3, reps: 12, weight: 30 },
    ],
  },
  {
    name: "Pull Day",
    emoji: "💪",
    exercises: [
      { name: "Barbell Rows", muscleGroup: "back", sets: 4, reps: 8, weight: 135 },
      { name: "Pull-Ups", muscleGroup: "back", sets: 3, reps: 8, weight: 0 },
      { name: "Seated Cable Row", muscleGroup: "back", sets: 3, reps: 10, weight: 120 },
      { name: "Lat Pulldown", muscleGroup: "back", sets: 3, reps: 10, weight: 100 },
      { name: "Face Pulls", muscleGroup: "shoulders", sets: 3, reps: 15, weight: 30 },
      { name: "Barbell Curls", muscleGroup: "arms", sets: 3, reps: 10, weight: 50 },
      { name: "Hammer Curls", muscleGroup: "arms", sets: 3, reps: 12, weight: 25 },
    ],
  },
  {
    name: "Leg Day",
    emoji: "🦵",
    exercises: [
      { name: "Barbell Squats", muscleGroup: "legs", sets: 4, reps: 8, weight: 185 },
      { name: "Romanian Deadlift", muscleGroup: "legs", sets: 3, reps: 10, weight: 135 },
      { name: "Leg Press", muscleGroup: "legs", sets: 3, reps: 12, weight: 270 },
      { name: "Leg Curls", muscleGroup: "legs", sets: 3, reps: 12, weight: 80 },
      { name: "Leg Extensions", muscleGroup: "legs", sets: 3, reps: 12, weight: 90 },
      { name: "Calf Raises", muscleGroup: "legs", sets: 4, reps: 15, weight: 100 },
    ],
  },
];

// ===================================================================
//  2. UPPER / LOWER  –  4-day split (2 routines, repeated 2x)
// ===================================================================
const UPPER_LOWER_ROUTINES: RoutineTemplate[] = [
  {
    name: "Upper Body",
    emoji: "🏋️",
    exercises: [
      { name: "Bench Press", muscleGroup: "chest", sets: 4, reps: 8, weight: 135 },
      { name: "Barbell Rows", muscleGroup: "back", sets: 4, reps: 8, weight: 135 },
      { name: "Overhead Press", muscleGroup: "shoulders", sets: 3, reps: 10, weight: 85 },
      { name: "Lat Pulldown", muscleGroup: "back", sets: 3, reps: 10, weight: 100 },
      { name: "Dumbbell Flyes", muscleGroup: "chest", sets: 3, reps: 12, weight: 30 },
      { name: "Lateral Raises", muscleGroup: "shoulders", sets: 3, reps: 15, weight: 15 },
      { name: "Barbell Curls", muscleGroup: "arms", sets: 3, reps: 10, weight: 50 },
      { name: "Tricep Pushdowns", muscleGroup: "arms", sets: 3, reps: 12, weight: 40 },
    ],
  },
  {
    name: "Lower Body",
    emoji: "🦵",
    exercises: [
      { name: "Barbell Squats", muscleGroup: "legs", sets: 4, reps: 8, weight: 185 },
      { name: "Romanian Deadlift", muscleGroup: "legs", sets: 4, reps: 10, weight: 135 },
      { name: "Leg Press", muscleGroup: "legs", sets: 3, reps: 12, weight: 270 },
      { name: "Leg Curls", muscleGroup: "legs", sets: 3, reps: 12, weight: 80 },
      { name: "Leg Extensions", muscleGroup: "legs", sets: 3, reps: 12, weight: 90 },
      { name: "Hip Thrusts", muscleGroup: "legs", sets: 3, reps: 10, weight: 135 },
      { name: "Calf Raises", muscleGroup: "legs", sets: 4, reps: 15, weight: 100 },
    ],
  },
];

// ===================================================================
//  3. BRO SPLIT  –  5-day split (5 routines, one muscle group each)
// ===================================================================
const BRO_SPLIT_ROUTINES: RoutineTemplate[] = [
  {
    name: "Chest Day",
    emoji: "🫁",
    exercises: [
      { name: "Bench Press", muscleGroup: "chest", sets: 4, reps: 8, weight: 135 },
      { name: "Incline Dumbbell Press", muscleGroup: "chest", sets: 4, reps: 10, weight: 50 },
      { name: "Cable Flyes", muscleGroup: "chest", sets: 3, reps: 12, weight: 30 },
      { name: "Dumbbell Flyes", muscleGroup: "chest", sets: 3, reps: 12, weight: 30 },
      { name: "Chest Dips", muscleGroup: "chest", sets: 3, reps: 10, weight: 0 },
      { name: "Cable Crossovers", muscleGroup: "chest", sets: 3, reps: 15, weight: 25 },
    ],
  },
  {
    name: "Back Day",
    emoji: "🦍",
    exercises: [
      { name: "Deadlift", muscleGroup: "back", sets: 4, reps: 6, weight: 185 },
      { name: "Pull-Ups", muscleGroup: "back", sets: 4, reps: 8, weight: 0 },
      { name: "Barbell Rows", muscleGroup: "back", sets: 4, reps: 8, weight: 135 },
      { name: "Seated Cable Row", muscleGroup: "back", sets: 3, reps: 10, weight: 120 },
      { name: "Lat Pulldown", muscleGroup: "back", sets: 3, reps: 10, weight: 100 },
      { name: "Straight-Arm Pulldown", muscleGroup: "back", sets: 3, reps: 12, weight: 50 },
    ],
  },
  {
    name: "Shoulder Day",
    emoji: "🎯",
    exercises: [
      { name: "Overhead Press", muscleGroup: "shoulders", sets: 4, reps: 8, weight: 95 },
      { name: "Dumbbell Shoulder Press", muscleGroup: "shoulders", sets: 3, reps: 10, weight: 40 },
      { name: "Lateral Raises", muscleGroup: "shoulders", sets: 4, reps: 15, weight: 15 },
      { name: "Face Pulls", muscleGroup: "shoulders", sets: 3, reps: 15, weight: 30 },
      { name: "Reverse Flyes", muscleGroup: "shoulders", sets: 3, reps: 12, weight: 15 },
      { name: "Shrugs", muscleGroup: "shoulders", sets: 3, reps: 12, weight: 135 },
    ],
  },
  {
    name: "Leg Day",
    emoji: "🦵",
    exercises: [
      { name: "Barbell Squats", muscleGroup: "legs", sets: 4, reps: 8, weight: 185 },
      { name: "Leg Press", muscleGroup: "legs", sets: 4, reps: 10, weight: 270 },
      { name: "Romanian Deadlift", muscleGroup: "legs", sets: 3, reps: 10, weight: 135 },
      { name: "Leg Extensions", muscleGroup: "legs", sets: 3, reps: 12, weight: 90 },
      { name: "Leg Curls", muscleGroup: "legs", sets: 3, reps: 12, weight: 80 },
      { name: "Calf Raises", muscleGroup: "legs", sets: 4, reps: 15, weight: 100 },
    ],
  },
  {
    name: "Arms Day",
    emoji: "💪",
    exercises: [
      { name: "Barbell Curls", muscleGroup: "arms", sets: 3, reps: 10, weight: 50 },
      { name: "Close-Grip Bench Press", muscleGroup: "arms", sets: 3, reps: 10, weight: 95 },
      { name: "Hammer Curls", muscleGroup: "arms", sets: 3, reps: 12, weight: 25 },
      { name: "Skull Crushers", muscleGroup: "arms", sets: 3, reps: 10, weight: 50 },
      { name: "Preacher Curls", muscleGroup: "arms", sets: 3, reps: 12, weight: 40 },
      { name: "Tricep Pushdowns", muscleGroup: "arms", sets: 3, reps: 12, weight: 40 },
      { name: "Concentration Curls", muscleGroup: "arms", sets: 3, reps: 12, weight: 20 },
      { name: "Overhead Tricep Extension", muscleGroup: "arms", sets: 3, reps: 12, weight: 30 },
    ],
  },
];

// ===================================================================
//  4. FULL BODY  –  3-day split (1 routine, performed 3x/week)
// ===================================================================
const FULL_BODY_ROUTINES: RoutineTemplate[] = [
  {
    name: "Full Body Workout",
    emoji: "⚡",
    exercises: [
      { name: "Barbell Squats", muscleGroup: "legs", sets: 4, reps: 8, weight: 185 },
      { name: "Bench Press", muscleGroup: "chest", sets: 4, reps: 8, weight: 135 },
      { name: "Barbell Rows", muscleGroup: "back", sets: 4, reps: 8, weight: 135 },
      { name: "Overhead Press", muscleGroup: "shoulders", sets: 3, reps: 10, weight: 85 },
      { name: "Romanian Deadlift", muscleGroup: "legs", sets: 3, reps: 10, weight: 135 },
      { name: "Lat Pulldown", muscleGroup: "back", sets: 3, reps: 10, weight: 100 },
      { name: "Dumbbell Curls", muscleGroup: "arms", sets: 3, reps: 12, weight: 25 },
      { name: "Tricep Pushdowns", muscleGroup: "arms", sets: 3, reps: 12, weight: 40 },
    ],
  },
];

// ===================================================================
//  5. STRENGTH FOUNDATION  –  3-day split (compound-focused)
// ===================================================================
const STRENGTH_FOUNDATION_ROUTINES: RoutineTemplate[] = [
  {
    name: "Squat Day",
    emoji: "🏋️",
    exercises: [
      { name: "Barbell Squats", muscleGroup: "legs", sets: 5, reps: 5, weight: 205 },
      { name: "Overhead Press", muscleGroup: "shoulders", sets: 5, reps: 5, weight: 95 },
      { name: "Barbell Rows", muscleGroup: "back", sets: 5, reps: 5, weight: 135 },
      { name: "Dumbbell Curls", muscleGroup: "arms", sets: 3, reps: 10, weight: 25 },
    ],
  },
  {
    name: "Bench Day",
    emoji: "🏋️",
    exercises: [
      { name: "Bench Press", muscleGroup: "chest", sets: 5, reps: 5, weight: 155 },
      { name: "Deadlift", muscleGroup: "back", sets: 1, reps: 5, weight: 225 },
      { name: "Lat Pulldown", muscleGroup: "back", sets: 3, reps: 10, weight: 100 },
      { name: "Overhead Tricep Extension", muscleGroup: "arms", sets: 3, reps: 10, weight: 30 },
    ],
  },
  {
    name: "Deadlift Day",
    emoji: "🏋️",
    exercises: [
      { name: "Deadlift", muscleGroup: "back", sets: 5, reps: 5, weight: 245 },
      { name: "Bench Press", muscleGroup: "chest", sets: 5, reps: 5, weight: 135 },
      { name: "Barbell Squats", muscleGroup: "legs", sets: 3, reps: 8, weight: 185 },
      { name: "Face Pulls", muscleGroup: "shoulders", sets: 3, reps: 15, weight: 30 },
    ],
  },
];

// ===================================================================
//  6. ARNOLD SPLIT  –  6-day split (chest/back, shoulders/arms, legs)
// ===================================================================
const ARNOLD_SPLIT_ROUTINES: RoutineTemplate[] = [
  {
    name: "Chest & Back",
    emoji: "💪",
    exercises: [
      { name: "Bench Press", muscleGroup: "chest", sets: 4, reps: 8, weight: 155 },
      { name: "Pull-Ups", muscleGroup: "back", sets: 4, reps: 8, weight: 0 },
      { name: "Incline Dumbbell Press", muscleGroup: "chest", sets: 3, reps: 10, weight: 50 },
      { name: "Barbell Rows", muscleGroup: "back", sets: 4, reps: 8, weight: 135 },
      { name: "Cable Flyes", muscleGroup: "chest", sets: 3, reps: 12, weight: 30 },
      { name: "Seated Cable Row", muscleGroup: "back", sets: 3, reps: 10, weight: 120 },
    ],
  },
  {
    name: "Shoulders & Arms",
    emoji: "💪",
    exercises: [
      { name: "Overhead Press", muscleGroup: "shoulders", sets: 4, reps: 8, weight: 95 },
      { name: "Lateral Raises", muscleGroup: "shoulders", sets: 4, reps: 15, weight: 15 },
      { name: "Barbell Curls", muscleGroup: "arms", sets: 3, reps: 10, weight: 50 },
      { name: "Skull Crushers", muscleGroup: "arms", sets: 3, reps: 10, weight: 50 },
      { name: "Hammer Curls", muscleGroup: "arms", sets: 3, reps: 12, weight: 25 },
      { name: "Tricep Pushdowns", muscleGroup: "arms", sets: 3, reps: 12, weight: 40 },
    ],
  },
  {
    name: "Legs",
    emoji: "🦵",
    exercises: [
      { name: "Barbell Squats", muscleGroup: "legs", sets: 4, reps: 8, weight: 205 },
      { name: "Leg Press", muscleGroup: "legs", sets: 4, reps: 10, weight: 270 },
      { name: "Romanian Deadlift", muscleGroup: "legs", sets: 3, reps: 10, weight: 155 },
      { name: "Leg Extensions", muscleGroup: "legs", sets: 3, reps: 12, weight: 90 },
      { name: "Leg Curls", muscleGroup: "legs", sets: 3, reps: 12, weight: 80 },
      { name: "Calf Raises", muscleGroup: "legs", sets: 4, reps: 15, weight: 100 },
    ],
  },
];

// ===================================================================
//  7. POWERBUILDING  –  4-day split (strength + hypertrophy hybrid)
// ===================================================================
const POWERBUILDING_ROUTINES: RoutineTemplate[] = [
  {
    name: "Heavy Upper",
    emoji: "⚡",
    exercises: [
      { name: "Bench Press", muscleGroup: "chest", sets: 5, reps: 3, weight: 185 },
      { name: "Barbell Rows", muscleGroup: "back", sets: 5, reps: 3, weight: 165 },
      { name: "Overhead Press", muscleGroup: "shoulders", sets: 4, reps: 5, weight: 105 },
      { name: "Pull-Ups", muscleGroup: "back", sets: 3, reps: 8, weight: 0 },
    ],
  },
  {
    name: "Heavy Lower",
    emoji: "⚡",
    exercises: [
      { name: "Barbell Squats", muscleGroup: "legs", sets: 5, reps: 3, weight: 245 },
      { name: "Deadlift", muscleGroup: "back", sets: 5, reps: 3, weight: 275 },
      { name: "Leg Press", muscleGroup: "legs", sets: 3, reps: 8, weight: 315 },
      { name: "Calf Raises", muscleGroup: "legs", sets: 4, reps: 12, weight: 120 },
    ],
  },
  {
    name: "Volume Upper",
    emoji: "⚡",
    exercises: [
      { name: "Incline Dumbbell Press", muscleGroup: "chest", sets: 4, reps: 10, weight: 55 },
      { name: "Seated Cable Row", muscleGroup: "back", sets: 4, reps: 10, weight: 120 },
      { name: "Lateral Raises", muscleGroup: "shoulders", sets: 4, reps: 15, weight: 15 },
      { name: "Barbell Curls", muscleGroup: "arms", sets: 3, reps: 12, weight: 45 },
      { name: "Tricep Pushdowns", muscleGroup: "arms", sets: 3, reps: 12, weight: 40 },
      { name: "Face Pulls", muscleGroup: "shoulders", sets: 3, reps: 15, weight: 30 },
    ],
  },
  {
    name: "Volume Lower",
    emoji: "⚡",
    exercises: [
      { name: "Romanian Deadlift", muscleGroup: "legs", sets: 4, reps: 10, weight: 155 },
      { name: "Leg Press", muscleGroup: "legs", sets: 4, reps: 12, weight: 250 },
      { name: "Hip Thrusts", muscleGroup: "legs", sets: 3, reps: 12, weight: 155 },
      { name: "Leg Extensions", muscleGroup: "legs", sets: 3, reps: 15, weight: 80 },
      { name: "Leg Curls", muscleGroup: "legs", sets: 3, reps: 15, weight: 70 },
      { name: "Calf Raises", muscleGroup: "legs", sets: 4, reps: 15, weight: 100 },
    ],
  },
];

// ===================================================================
//  GYMPULSE PROGRAMS — share the 26-clip demo library (mocks/exerciseLibrary.ts)
//  Reps are the bottom of each range; double progression builds up from there.
// ===================================================================
const START_STRONG_ROUTINES: RoutineTemplate[] = [
  {
    name: "Full Body A",
    emoji: "🌱",
    exercises: [
      { name: "Leg Press", muscleGroup: "legs", sets: 3, reps: 10, weight: 180 },
      { name: "Bench Press", muscleGroup: "chest", sets: 3, reps: 8, weight: 95 },
      { name: "Lat Pulldown", muscleGroup: "back", sets: 3, reps: 10, weight: 80 },
      { name: "Dumbbell Shoulder Press", muscleGroup: "shoulders", sets: 2, reps: 10, weight: 25 },
      { name: "Leg Curls", muscleGroup: "legs", sets: 2, reps: 12, weight: 50 },
      { name: "Plank", muscleGroup: "core", sets: 3, reps: 30, weight: 0 },
    ],
  },
  {
    name: "Full Body B",
    emoji: "🌱",
    exercises: [
      { name: "Barbell Squats", muscleGroup: "legs", sets: 3, reps: 8, weight: 95 },
      { name: "Incline Dumbbell Press", muscleGroup: "chest", sets: 3, reps: 8, weight: 30 },
      { name: "Seated Cable Row", muscleGroup: "back", sets: 3, reps: 10, weight: 80 },
      { name: "Romanian Deadlift", muscleGroup: "legs", sets: 2, reps: 10, weight: 95 },
      { name: "EZ Bar Curls", muscleGroup: "arms", sets: 2, reps: 10, weight: 40 },
      { name: "Tricep Pushdowns", muscleGroup: "arms", sets: 2, reps: 10, weight: 30 },
    ],
  },
  {
    name: "Full Body C",
    emoji: "🌱",
    exercises: [
      { name: "Leg Press", muscleGroup: "legs", sets: 3, reps: 10, weight: 180 },
      { name: "Bench Press", muscleGroup: "chest", sets: 3, reps: 8, weight: 95 },
      { name: "Dumbbell Rows", muscleGroup: "back", sets: 3, reps: 10, weight: 30 },
      { name: "Walking Lunges", muscleGroup: "legs", sets: 2, reps: 10, weight: 15 },
      { name: "Lateral Raises", muscleGroup: "shoulders", sets: 2, reps: 12, weight: 10 },
      { name: "Cable Crunches", muscleGroup: "core", sets: 3, reps: 12, weight: 50 },
    ],
  },
];

const BUILD_MUSCLE_ROUTINES: RoutineTemplate[] = [
  {
    name: "Upper A",
    emoji: "💪",
    exercises: [
      { name: "Bench Press", muscleGroup: "chest", sets: 3, reps: 6, weight: 135 },
      { name: "Lat Pulldown", muscleGroup: "back", sets: 3, reps: 8, weight: 100 },
      { name: "Incline Dumbbell Press", muscleGroup: "chest", sets: 3, reps: 8, weight: 45 },
      { name: "Seated Cable Row", muscleGroup: "back", sets: 3, reps: 8, weight: 100 },
      { name: "Lateral Raises", muscleGroup: "shoulders", sets: 3, reps: 12, weight: 15 },
      { name: "EZ Bar Curls", muscleGroup: "arms", sets: 2, reps: 10, weight: 50 },
      { name: "Tricep Pushdowns", muscleGroup: "arms", sets: 2, reps: 10, weight: 40 },
    ],
  },
  {
    name: "Lower A",
    emoji: "💪",
    exercises: [
      { name: "Barbell Squats", muscleGroup: "legs", sets: 3, reps: 6, weight: 155 },
      { name: "Leg Press", muscleGroup: "legs", sets: 3, reps: 10, weight: 250 },
      { name: "Romanian Deadlift", muscleGroup: "legs", sets: 3, reps: 8, weight: 135 },
      { name: "Leg Extensions", muscleGroup: "legs", sets: 2, reps: 12, weight: 80 },
      { name: "Leg Curls", muscleGroup: "legs", sets: 2, reps: 12, weight: 70 },
      { name: "Calf Raises", muscleGroup: "legs", sets: 3, reps: 12, weight: 100 },
      { name: "Hanging Leg Raises", muscleGroup: "core", sets: 3, reps: 10, weight: 0 },
    ],
  },
  {
    name: "Upper B",
    emoji: "💪",
    exercises: [
      { name: "Incline Dumbbell Press", muscleGroup: "chest", sets: 3, reps: 8, weight: 45 },
      { name: "Dumbbell Rows", muscleGroup: "back", sets: 3, reps: 8, weight: 45 },
      { name: "Dumbbell Shoulder Press", muscleGroup: "shoulders", sets: 3, reps: 8, weight: 35 },
      { name: "Cable Flyes", muscleGroup: "chest", sets: 2, reps: 12, weight: 25 },
      { name: "Face Pulls", muscleGroup: "shoulders", sets: 3, reps: 12, weight: 30 },
      { name: "Hammer Curls", muscleGroup: "arms", sets: 3, reps: 10, weight: 25 },
      { name: "Overhead Tricep Extension", muscleGroup: "arms", sets: 3, reps: 10, weight: 30 },
    ],
  },
  {
    name: "Lower B",
    emoji: "💪",
    exercises: [
      { name: "Romanian Deadlift", muscleGroup: "legs", sets: 3, reps: 6, weight: 155 },
      { name: "Leg Press", muscleGroup: "legs", sets: 3, reps: 10, weight: 250 },
      { name: "Hip Thrusts", muscleGroup: "legs", sets: 3, reps: 8, weight: 135 },
      { name: "Walking Lunges", muscleGroup: "legs", sets: 2, reps: 10, weight: 25 },
      { name: "Leg Curls", muscleGroup: "legs", sets: 3, reps: 10, weight: 70 },
      { name: "Calf Raises", muscleGroup: "legs", sets: 3, reps: 12, weight: 100 },
      { name: "Cable Crunches", muscleGroup: "core", sets: 3, reps: 12, weight: 60 },
    ],
  },
];

const PPL_PROGRAM_ROUTINES: RoutineTemplate[] = [
  {
    name: "Push A — Chest",
    emoji: "🔥",
    exercises: [
      { name: "Bench Press", muscleGroup: "chest", sets: 3, reps: 6, weight: 135 },
      { name: "Incline Dumbbell Press", muscleGroup: "chest", sets: 3, reps: 8, weight: 45 },
      { name: "Dumbbell Shoulder Press", muscleGroup: "shoulders", sets: 3, reps: 8, weight: 35 },
      { name: "Cable Flyes", muscleGroup: "chest", sets: 2, reps: 12, weight: 25 },
      { name: "Lateral Raises", muscleGroup: "shoulders", sets: 3, reps: 12, weight: 15 },
      { name: "Tricep Pushdowns", muscleGroup: "arms", sets: 3, reps: 10, weight: 40 },
    ],
  },
  {
    name: "Pull A — Width",
    emoji: "🔥",
    exercises: [
      { name: "Pull-Ups", muscleGroup: "back", sets: 3, reps: 6, weight: 0 },
      { name: "Lat Pulldown", muscleGroup: "back", sets: 3, reps: 8, weight: 100 },
      { name: "Dumbbell Rows", muscleGroup: "back", sets: 3, reps: 8, weight: 45 },
      { name: "Face Pulls", muscleGroup: "shoulders", sets: 3, reps: 12, weight: 30 },
      { name: "EZ Bar Curls", muscleGroup: "arms", sets: 3, reps: 8, weight: 50 },
      { name: "Hammer Curls", muscleGroup: "arms", sets: 2, reps: 10, weight: 25 },
    ],
  },
  {
    name: "Legs A — Quads",
    emoji: "🔥",
    exercises: [
      { name: "Barbell Squats", muscleGroup: "legs", sets: 3, reps: 6, weight: 155 },
      { name: "Leg Press", muscleGroup: "legs", sets: 3, reps: 10, weight: 250 },
      { name: "Walking Lunges", muscleGroup: "legs", sets: 3, reps: 10, weight: 25 },
      { name: "Leg Extensions", muscleGroup: "legs", sets: 3, reps: 12, weight: 80 },
      { name: "Leg Curls", muscleGroup: "legs", sets: 2, reps: 12, weight: 70 },
      { name: "Calf Raises", muscleGroup: "legs", sets: 4, reps: 10, weight: 100 },
    ],
  },
  {
    name: "Push B — Shoulders",
    emoji: "🔥",
    exercises: [
      { name: "Incline Dumbbell Press", muscleGroup: "chest", sets: 3, reps: 8, weight: 45 },
      { name: "Dumbbell Shoulder Press", muscleGroup: "shoulders", sets: 3, reps: 8, weight: 35 },
      { name: "Bench Press", muscleGroup: "chest", sets: 2, reps: 8, weight: 125 },
      { name: "Lateral Raises", muscleGroup: "shoulders", sets: 4, reps: 12, weight: 15 },
      { name: "Overhead Tricep Extension", muscleGroup: "arms", sets: 3, reps: 10, weight: 30 },
      { name: "Tricep Pushdowns", muscleGroup: "arms", sets: 2, reps: 12, weight: 35 },
    ],
  },
  {
    name: "Pull B — Thickness",
    emoji: "🔥",
    exercises: [
      { name: "Seated Cable Row", muscleGroup: "back", sets: 3, reps: 8, weight: 110 },
      { name: "Dumbbell Rows", muscleGroup: "back", sets: 3, reps: 8, weight: 50 },
      { name: "Lat Pulldown", muscleGroup: "back", sets: 3, reps: 10, weight: 90 },
      { name: "Face Pulls", muscleGroup: "shoulders", sets: 3, reps: 12, weight: 30 },
      { name: "Hammer Curls", muscleGroup: "arms", sets: 3, reps: 8, weight: 30 },
      { name: "EZ Bar Curls", muscleGroup: "arms", sets: 2, reps: 12, weight: 40 },
    ],
  },
  {
    name: "Legs B — Glutes & Hams",
    emoji: "🔥",
    exercises: [
      { name: "Romanian Deadlift", muscleGroup: "legs", sets: 3, reps: 6, weight: 155 },
      { name: "Hip Thrusts", muscleGroup: "legs", sets: 3, reps: 8, weight: 135 },
      { name: "Leg Press", muscleGroup: "legs", sets: 3, reps: 10, weight: 230 },
      { name: "Leg Curls", muscleGroup: "legs", sets: 3, reps: 10, weight: 70 },
      { name: "Walking Lunges", muscleGroup: "legs", sets: 2, reps: 10, weight: 25 },
      { name: "Calf Raises", muscleGroup: "legs", sets: 4, reps: 12, weight: 100 },
      { name: "Hanging Leg Raises", muscleGroup: "core", sets: 3, reps: 10, weight: 0 },
    ],
  },
];

const CHEST_ARMS_ROUTINES: RoutineTemplate[] = [
  {
    name: "Chest & Triceps",
    emoji: "💥",
    exercises: [
      { name: "Bench Press", muscleGroup: "chest", sets: 4, reps: 6, weight: 135 },
      { name: "Incline Dumbbell Press", muscleGroup: "chest", sets: 3, reps: 8, weight: 45 },
      { name: "Cable Flyes", muscleGroup: "chest", sets: 3, reps: 12, weight: 25 },
      { name: "Tricep Pushdowns", muscleGroup: "arms", sets: 3, reps: 10, weight: 40 },
      { name: "Overhead Tricep Extension", muscleGroup: "arms", sets: 3, reps: 10, weight: 30 },
    ],
  },
  {
    name: "Back & Biceps",
    emoji: "💥",
    exercises: [
      { name: "Lat Pulldown", muscleGroup: "back", sets: 3, reps: 8, weight: 100 },
      { name: "Seated Cable Row", muscleGroup: "back", sets: 3, reps: 8, weight: 100 },
      { name: "Dumbbell Rows", muscleGroup: "back", sets: 2, reps: 10, weight: 45 },
      { name: "EZ Bar Curls", muscleGroup: "arms", sets: 3, reps: 8, weight: 50 },
      { name: "Hammer Curls", muscleGroup: "arms", sets: 3, reps: 10, weight: 25 },
      { name: "Face Pulls", muscleGroup: "shoulders", sets: 2, reps: 15, weight: 25 },
    ],
  },
  {
    name: "Chest & Arms Pump",
    emoji: "💥",
    exercises: [
      { name: "Incline Dumbbell Press", muscleGroup: "chest", sets: 3, reps: 8, weight: 45 },
      { name: "Bench Press", muscleGroup: "chest", sets: 3, reps: 8, weight: 125 },
      { name: "Cable Flyes", muscleGroup: "chest", sets: 2, reps: 12, weight: 25 },
      { name: "EZ Bar Curls", muscleGroup: "arms", sets: 3, reps: 10, weight: 45 },
      { name: "Tricep Pushdowns", muscleGroup: "arms", sets: 3, reps: 10, weight: 40 },
      { name: "Hammer Curls", muscleGroup: "arms", sets: 2, reps: 12, weight: 25 },
      { name: "Overhead Tricep Extension", muscleGroup: "arms", sets: 2, reps: 12, weight: 25 },
    ],
  },
  {
    name: "Legs & Shoulders",
    emoji: "💥",
    exercises: [
      { name: "Barbell Squats", muscleGroup: "legs", sets: 3, reps: 6, weight: 155 },
      { name: "Romanian Deadlift", muscleGroup: "legs", sets: 3, reps: 8, weight: 135 },
      { name: "Leg Press", muscleGroup: "legs", sets: 3, reps: 10, weight: 250 },
      { name: "Dumbbell Shoulder Press", muscleGroup: "shoulders", sets: 3, reps: 8, weight: 35 },
      { name: "Lateral Raises", muscleGroup: "shoulders", sets: 3, reps: 12, weight: 15 },
      { name: "Calf Raises", muscleGroup: "legs", sets: 3, reps: 12, weight: 100 },
    ],
  },
];

// ===================================================================
//  GLUTE BUILDER  –  4 days, lower-body / glute focus
// ===================================================================
const GLUTE_BUILDER_ROUTINES: RoutineTemplate[] = [
  {
    name: "Glutes & Hamstrings",
    emoji: "🍑",
    exercises: [
      { name: "Hip Thrusts", muscleGroup: "legs", sets: 4, reps: 8, weight: 135 },
      { name: "Romanian Deadlift", muscleGroup: "legs", sets: 3, reps: 10, weight: 95 },
      { name: "Bulgarian Split Squats", muscleGroup: "legs", sets: 3, reps: 10, weight: 20 },
      { name: "Cable Glute Kickbacks", muscleGroup: "legs", sets: 3, reps: 15, weight: 20 },
      { name: "Leg Curls", muscleGroup: "legs", sets: 3, reps: 12, weight: 50 },
      { name: "Glute Bridges", muscleGroup: "legs", sets: 2, reps: 20, weight: 0 },
    ],
  },
  {
    name: "Upper Body Sculpt",
    emoji: "✨",
    exercises: [
      { name: "Dumbbell Bench Press", muscleGroup: "chest", sets: 3, reps: 10, weight: 30 },
      { name: "Lat Pulldown", muscleGroup: "back", sets: 3, reps: 10, weight: 70 },
      { name: "Arnold Press", muscleGroup: "shoulders", sets: 3, reps: 10, weight: 20 },
      { name: "Chest-Supported Row", muscleGroup: "back", sets: 3, reps: 12, weight: 25 },
      { name: "Cable Lateral Raises", muscleGroup: "shoulders", sets: 3, reps: 15, weight: 10 },
      { name: "Cable Curls", muscleGroup: "arms", sets: 2, reps: 12, weight: 30 },
      { name: "Tricep Pushdowns", muscleGroup: "arms", sets: 2, reps: 12, weight: 30 },
    ],
  },
  {
    name: "Glutes & Quads",
    emoji: "🍑",
    exercises: [
      { name: "Goblet Squats", muscleGroup: "legs", sets: 4, reps: 10, weight: 40 },
      { name: "Hip Thrusts", muscleGroup: "legs", sets: 3, reps: 12, weight: 115 },
      { name: "Step-Ups", muscleGroup: "legs", sets: 3, reps: 10, weight: 20 },
      { name: "Walking Lunges", muscleGroup: "legs", sets: 3, reps: 12, weight: 20 },
      { name: "Leg Extensions", muscleGroup: "legs", sets: 2, reps: 15, weight: 50 },
      { name: "Good Mornings", muscleGroup: "legs", sets: 2, reps: 12, weight: 45 },
    ],
  },
  {
    name: "Core & Conditioning",
    emoji: "⚡",
    exercises: [
      { name: "Kettlebell Swings", muscleGroup: "legs", sets: 4, reps: 15, weight: 35 },
      { name: "Dead Bug", muscleGroup: "core", sets: 3, reps: 10, weight: 0 },
      { name: "Pallof Press", muscleGroup: "core", sets: 3, reps: 12, weight: 20 },
      { name: "Russian Twists", muscleGroup: "core", sets: 3, reps: 20, weight: 10 },
      { name: "Side Plank", muscleGroup: "core", sets: 2, reps: 30, weight: 0 },
      { name: "Mountain Climbers", muscleGroup: "core", sets: 3, reps: 30, weight: 0 },
    ],
  },
];

// ===================================================================
//  PHUL  –  Power Hypertrophy Upper Lower, 4 days
// ===================================================================
const PHUL_ROUTINES: RoutineTemplate[] = [
  {
    name: "Power Upper",
    emoji: "🏋️",
    exercises: [
      { name: "Bench Press", muscleGroup: "chest", sets: 4, reps: 5, weight: 165 },
      { name: "Barbell Rows", muscleGroup: "back", sets: 4, reps: 5, weight: 145 },
      { name: "Overhead Press", muscleGroup: "shoulders", sets: 3, reps: 6, weight: 95 },
      { name: "Pull-Ups", muscleGroup: "back", sets: 3, reps: 6, weight: 0 },
      { name: "Close-Grip Bench Press", muscleGroup: "arms", sets: 3, reps: 8, weight: 125 },
      { name: "Barbell Curls", muscleGroup: "arms", sets: 3, reps: 8, weight: 65 },
    ],
  },
  {
    name: "Power Lower",
    emoji: "🦵",
    exercises: [
      { name: "Barbell Squats", muscleGroup: "legs", sets: 4, reps: 5, weight: 205 },
      { name: "Deadlift", muscleGroup: "back", sets: 3, reps: 5, weight: 245 },
      { name: "Leg Press", muscleGroup: "legs", sets: 3, reps: 10, weight: 270 },
      { name: "Leg Curls", muscleGroup: "legs", sets: 3, reps: 8, weight: 70 },
      { name: "Calf Raises", muscleGroup: "legs", sets: 4, reps: 10, weight: 135 },
    ],
  },
  {
    name: "Hypertrophy Upper",
    emoji: "💪",
    exercises: [
      { name: "Incline Bench Press", muscleGroup: "chest", sets: 4, reps: 10, weight: 115 },
      { name: "Pec Deck", muscleGroup: "chest", sets: 3, reps: 12, weight: 90 },
      { name: "Seated Cable Row", muscleGroup: "back", sets: 4, reps: 10, weight: 110 },
      { name: "T-Bar Row", muscleGroup: "back", sets: 3, reps: 10, weight: 70 },
      { name: "Arnold Press", muscleGroup: "shoulders", sets: 3, reps: 10, weight: 30 },
      { name: "Incline Dumbbell Curls", muscleGroup: "arms", sets: 3, reps: 12, weight: 20 },
      { name: "Tricep Dips", muscleGroup: "arms", sets: 3, reps: 10, weight: 0 },
    ],
  },
  {
    name: "Hypertrophy Lower",
    emoji: "🔥",
    exercises: [
      { name: "Front Squats", muscleGroup: "legs", sets: 4, reps: 8, weight: 135 },
      { name: "Hack Squat", muscleGroup: "legs", sets: 3, reps: 10, weight: 180 },
      { name: "Romanian Deadlift", muscleGroup: "legs", sets: 3, reps: 10, weight: 155 },
      { name: "Bulgarian Split Squats", muscleGroup: "legs", sets: 3, reps: 10, weight: 30 },
      { name: "Leg Extensions", muscleGroup: "legs", sets: 3, reps: 15, weight: 70 },
      { name: "Seated Calf Raises", muscleGroup: "legs", sets: 4, reps: 15, weight: 70 },
    ],
  },
];

// ===================================================================
//  LEAN & ATHLETIC  –  3 days, strength + conditioning finishers
// ===================================================================
const LEAN_ATHLETIC_ROUTINES: RoutineTemplate[] = [
  {
    name: "Athletic Lower",
    emoji: "⚡",
    exercises: [
      { name: "Goblet Squats", muscleGroup: "legs", sets: 3, reps: 12, weight: 45 },
      { name: "Romanian Deadlift", muscleGroup: "legs", sets: 3, reps: 10, weight: 115 },
      { name: "Walking Lunges", muscleGroup: "legs", sets: 3, reps: 12, weight: 25 },
      { name: "Box Jumps", muscleGroup: "cardio", sets: 4, reps: 6, weight: 0 },
      { name: "Kettlebell Swings", muscleGroup: "legs", sets: 3, reps: 15, weight: 35 },
      { name: "Mountain Climbers", muscleGroup: "core", sets: 3, reps: 30, weight: 0 },
    ],
  },
  {
    name: "Athletic Upper",
    emoji: "⚡",
    exercises: [
      { name: "Dumbbell Bench Press", muscleGroup: "chest", sets: 3, reps: 10, weight: 40 },
      { name: "Pull-Ups", muscleGroup: "back", sets: 3, reps: 8, weight: 0 },
      { name: "Dumbbell Shoulder Press", muscleGroup: "shoulders", sets: 3, reps: 10, weight: 30 },
      { name: "Dumbbell Rows", muscleGroup: "back", sets: 3, reps: 10, weight: 40 },
      { name: "Diamond Push-Ups", muscleGroup: "arms", sets: 2, reps: 12, weight: 0 },
      { name: "Battle Ropes", muscleGroup: "cardio", sets: 4, reps: 30, weight: 0 },
    ],
  },
  {
    name: "Full-Body Burn",
    emoji: "🔥",
    exercises: [
      { name: "Deadlift", muscleGroup: "back", sets: 3, reps: 6, weight: 185 },
      { name: "Step-Ups", muscleGroup: "legs", sets: 3, reps: 10, weight: 25 },
      { name: "Push-Ups", muscleGroup: "chest", sets: 3, reps: 15, weight: 0 },
      { name: "Burpees", muscleGroup: "cardio", sets: 3, reps: 10, weight: 0 },
      { name: "Rowing Machine", muscleGroup: "cardio", sets: 4, reps: 60, weight: 0 },
      { name: "Ab Wheel Rollout", muscleGroup: "core", sets: 3, reps: 10, weight: 0 },
    ],
  },
];

// ===================================================================
//  DUMBBELL ONLY  –  3 days, home / hotel friendly
// ===================================================================
const DUMBBELL_ONLY_ROUTINES: RoutineTemplate[] = [
  {
    name: "DB Full Body A",
    emoji: "🏠",
    exercises: [
      { name: "Goblet Squats", muscleGroup: "legs", sets: 4, reps: 10, weight: 45 },
      { name: "Dumbbell Bench Press", muscleGroup: "chest", sets: 4, reps: 10, weight: 45 },
      { name: "Dumbbell Rows", muscleGroup: "back", sets: 3, reps: 10, weight: 45 },
      { name: "Dumbbell Shoulder Press", muscleGroup: "shoulders", sets: 3, reps: 10, weight: 30 },
      { name: "Hammer Curls", muscleGroup: "arms", sets: 2, reps: 12, weight: 25 },
      { name: "Dead Bug", muscleGroup: "core", sets: 3, reps: 10, weight: 0 },
    ],
  },
  {
    name: "DB Full Body B",
    emoji: "🏠",
    exercises: [
      { name: "Bulgarian Split Squats", muscleGroup: "legs", sets: 3, reps: 10, weight: 30 },
      { name: "Romanian Deadlift", muscleGroup: "legs", sets: 3, reps: 10, weight: 50 },
      { name: "Incline Dumbbell Press", muscleGroup: "chest", sets: 3, reps: 10, weight: 40 },
      { name: "Chest-Supported Row", muscleGroup: "back", sets: 3, reps: 12, weight: 35 },
      { name: "Lateral Raises", muscleGroup: "shoulders", sets: 3, reps: 15, weight: 15 },
      { name: "Russian Twists", muscleGroup: "core", sets: 3, reps: 20, weight: 15 },
    ],
  },
  {
    name: "DB Full Body C",
    emoji: "🏠",
    exercises: [
      { name: "Step-Ups", muscleGroup: "legs", sets: 3, reps: 10, weight: 30 },
      { name: "Walking Lunges", muscleGroup: "legs", sets: 3, reps: 12, weight: 30 },
      { name: "Arnold Press", muscleGroup: "shoulders", sets: 3, reps: 10, weight: 30 },
      { name: "Dumbbell Rows", muscleGroup: "back", sets: 3, reps: 12, weight: 45 },
      { name: "Incline Dumbbell Curls", muscleGroup: "arms", sets: 2, reps: 12, weight: 20 },
      { name: "Diamond Push-Ups", muscleGroup: "arms", sets: 2, reps: 12, weight: 0 },
    ],
  },
];

// ===================================================================
//  CORE CRUSHER  –  3 short core sessions (add to any plan)
// ===================================================================
const CORE_CRUSHER_ROUTINES: RoutineTemplate[] = [
  {
    name: "Core: Stability",
    emoji: "🧱",
    exercises: [
      { name: "Dead Bug", muscleGroup: "core", sets: 3, reps: 10, weight: 0 },
      { name: "Pallof Press", muscleGroup: "core", sets: 3, reps: 12, weight: 20 },
      { name: "Side Plank", muscleGroup: "core", sets: 3, reps: 30, weight: 0 },
      { name: "Plank", muscleGroup: "core", sets: 3, reps: 45, weight: 0 },
    ],
  },
  {
    name: "Core: Strength",
    emoji: "🧱",
    exercises: [
      { name: "Hanging Leg Raises", muscleGroup: "core", sets: 3, reps: 10, weight: 0 },
      { name: "Ab Wheel Rollout", muscleGroup: "core", sets: 3, reps: 8, weight: 0 },
      { name: "Cable Crunches", muscleGroup: "core", sets: 3, reps: 15, weight: 50 },
      { name: "Russian Twists", muscleGroup: "core", sets: 3, reps: 20, weight: 15 },
    ],
  },
  {
    name: "Core: Burn",
    emoji: "🔥",
    exercises: [
      { name: "Mountain Climbers", muscleGroup: "core", sets: 4, reps: 30, weight: 0 },
      { name: "Russian Twists", muscleGroup: "core", sets: 3, reps: 20, weight: 10 },
      { name: "Dead Bug", muscleGroup: "core", sets: 3, reps: 12, weight: 0 },
      { name: "Burpees", muscleGroup: "cardio", sets: 3, reps: 8, weight: 0 },
    ],
  },
];

// ── All splits in one exportable collection ───────────────────────
export const WORKOUT_SPLITS: WorkoutSplit[] = [
  {
    id: "start_strong",
    featured: true,
    name: "Start Strong",
    shortDescription: "3 days per week — beginner full-body program, 35–45 min",
    daysPerWeek: 3,
    routines: START_STRONG_ROUTINES,
  },
  {
    id: "build_muscle",
    featured: true,
    name: "Build Muscle",
    shortDescription: "4 days per week — upper/lower hypertrophy, 45–60 min",
    daysPerWeek: 4,
    routines: BUILD_MUSCLE_ROUTINES,
  },
  {
    id: "ppl_program",
    featured: true,
    name: "Push Pull Legs",
    shortDescription: "6 days per week — intermediate/advanced hypertrophy, 50–70 min",
    daysPerWeek: 6,
    routines: PPL_PROGRAM_ROUTINES,
  },
  {
    id: "chest_arms",
    featured: true,
    name: "Chest & Arms Accelerator",
    shortDescription: "4 days per week — upper-body specialization, 40–55 min",
    daysPerWeek: 4,
    routines: CHEST_ARMS_ROUTINES,
  },
  {
    id: "glute_builder",
    featured: true,
    name: "Glute Builder",
    shortDescription: "4 days per week — glute & leg focus with upper-body tone, 45–55 min",
    daysPerWeek: 4,
    routines: GLUTE_BUILDER_ROUTINES,
  },
  {
    id: "lean_athletic",
    featured: true,
    name: "Lean & Athletic",
    shortDescription: "3 days per week — strength plus conditioning finishers to get lean, 45 min",
    daysPerWeek: 3,
    routines: LEAN_ATHLETIC_ROUTINES,
  },
  {
    id: "phul",
    featured: true,
    name: "PHUL Power & Size",
    shortDescription: "4 days per week — heavy power days plus pump days, 60–75 min",
    daysPerWeek: 4,
    routines: PHUL_ROUTINES,
  },
  {
    id: "dumbbell_only",
    featured: true,
    name: "Dumbbell Only",
    shortDescription: "3 days per week — full body with just dumbbells, home or hotel, 40 min",
    daysPerWeek: 3,
    routines: DUMBBELL_ONLY_ROUTINES,
  },
  {
    id: "core_crusher",
    featured: true,
    name: "Core Crusher",
    shortDescription: "3 days per week — 15-minute core sessions to add to any plan",
    daysPerWeek: 3,
    routines: CORE_CRUSHER_ROUTINES,
  },
  {
    id: "ppl",
    name: "Push / Pull / Legs",
    shortDescription: "6 days per week — each routine performed twice",
    daysPerWeek: 6,
    routines: PPL_ROUTINES,
  },
  {
    id: "upper_lower",
    name: "Upper / Lower",
    shortDescription: "4 days per week — each routine performed twice",
    daysPerWeek: 4,
    routines: UPPER_LOWER_ROUTINES,
  },
  {
    id: "bro_split",
    name: "Bro Split",
    shortDescription: "5 days per week — one muscle group per day",
    daysPerWeek: 5,
    routines: BRO_SPLIT_ROUTINES,
  },
  {
    id: "full_body",
    name: "Full Body",
    shortDescription: "3 days per week — same workout each session",
    daysPerWeek: 3,
    routines: FULL_BODY_ROUTINES,
  },
  {
    id: "strength_foundation",
    name: "Strength Foundation",
    shortDescription: "3 days per week — heavy compound lifts (5x5 style)",
    daysPerWeek: 3,
    routines: STRENGTH_FOUNDATION_ROUTINES,
  },
  {
    id: "arnold_split",
    name: "Arnold Split",
    shortDescription: "6 days per week — chest/back, shoulders/arms, legs",
    daysPerWeek: 6,
    routines: ARNOLD_SPLIT_ROUTINES,
  },
  {
    id: "powerbuilding",
    name: "Powerbuilding",
    shortDescription: "4 days per week — strength + hypertrophy hybrid",
    daysPerWeek: 4,
    routines: POWERBUILDING_ROUTINES,
  },
];

// ── Legacy export used by onboarding (defaults to PPL) ────────────
export const STARTER_ROUTINES = PPL_ROUTINES;

// ── Quick-tap routine name suggestions for the create modal ───────
export const ROUTINE_NAME_SUGGESTIONS = [
  "Push Day",
  "Pull Day",
  "Leg Day",
  "Upper Body",
  "Lower Body",
  "Chest Day",
  "Back Day",
  "Shoulder Day",
  "Arms Day",
  "Full Body",
  "Cardio",
  "Core & Abs",
];

// ── Emoji palette for routine customization ───────────────────────
export const ROUTINE_EMOJI_OPTIONS = [
  "🔥", "💪", "🦵", "⚡", "🏆", "🎯", "🏋️", "🦍",
  "💥", "🫁", "🧱", "🚀", "⭐", "🌟", "💎", "🏅",
  "🥇", "🔱", "👊", "✊", "🤸", "🧘", "🏃", "🚴",
  "💣", "🔰", "❤️‍🔥", "🩵", "💜", "🖤",
];
