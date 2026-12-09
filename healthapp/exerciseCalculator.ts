import { parseNumbers } from "./utils.ts";

interface Result {
  periodLength: number;
  trainingDays: number;
  success: boolean;
  rating: number;
  ratingDescription: string;
  target: number;
  average: number;
}

export const calculateExercises = (dailyHours: number[], target: number): Result => {
  const periodLength = dailyHours.length;
  const trainingDays = dailyHours.filter((hours) => hours > 0).length;
  const average = dailyHours.reduce((sum, hours) => sum + hours, 0) / periodLength;
  const success = average >= target;

  let rating: number;
  let ratingDescription: string;

  if (average >= target) {
    rating = 3;
    ratingDescription = "great job, target reached";
  } else if (average >= target * 0.75) {
    rating = 2;
    ratingDescription = "not too bad but could be better";
  } else {
    rating = 1;
    ratingDescription = "bad";
  };

  return {
    periodLength,
    trainingDays,
    success,
    rating,
    ratingDescription,
    target,
    average,
  };
};

if (process.argv[1] === import.meta.filename) {
  try {
    const args = process.argv.slice(2);
    if (args.length < 2) {
      throw new Error(
        "Usage: npm run calculateExercises <target> <day 1 hours> [<day 2 hours> ...]"
      );
    };

    const [target, ...dailyHours] = parseNumbers(args) as [number, ...number[]];

    if (target <= 0) {
      throw new Error("Target must be greater than 0");
    };

    if (dailyHours.some((hours) => hours < 0)) {
      throw new Error("Daily hours cannot be negative");
    };

    console.log(calculateExercises(dailyHours, target));
  } catch (error: unknown) {
    console.error(`Error: ${error instanceof Error ? error.message : "Unknown error"}`);
    process.exit(1);
  };
};
