import { parseNumbers } from "./utils.ts";

export const calculateBmi = (height: number, weight: number): string => {
  const bmi = weight / Math.pow(height / 100, 2);

  if (bmi < 16) return "Underweight (Severe thinness)";
  if (bmi < 17) return "Underweight (Moderate thinness)";
  if (bmi < 18.5) return "Underweight (Mild thinness)";
  if (bmi < 25) return "Normal range";
  if (bmi < 30) return "Overweight (Pre-obese)";
  if (bmi < 35) return "Obese (Class I)";
  if (bmi < 40) return "Obese (Class II)";

  return "Obese (Class III)";
};

if (process.argv[1] === import.meta.filename) {
  try {
    const args = process.argv.slice(2);

    if (args.length !== 2) {
      throw new Error("Usage: npm run calculateBmi <height in cm> <weight in kg>");
    };

    const [height, weight] = parseNumbers(args) as [number, number];

    if (height <= 0 || weight <= 0) {
      throw new Error("Height and weight must be greater than 0");
    };

    console.log(calculateBmi(height, weight));
  } catch (error: unknown) {
    console.error(`Error: ${error instanceof Error ? error.message : "Unknown error"}`);
    process.exit(1);
  };
};
