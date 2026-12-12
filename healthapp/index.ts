import express from "express";
import { calculateBmi } from "./bmiCalculator.ts";
import { calculateExercises } from "./exerciseCalculator.ts";
import { isNotNumber } from "./utils.ts";

const app = express();

app.use(express.json());

app.get("/hello", (_req, res) => {
  res.send("Hello Full Stack!");
});

app.get("/bmi", (req, res) => {
  const { height, weight } = req.query;

  if (
    typeof height !== "string" ||
    typeof weight !== "string" ||
    isNotNumber(height) ||
    isNotNumber(weight) ||
    Number(height) <= 0 ||
    Number(weight) <= 0
  ) {
    res.status(400).json({ error: "malformatted parameters" });
    return;
  };

  res.json({
    weight: Number(weight),
    height: Number(height),
    bmi: calculateBmi(Number(height), Number(weight)),
  });
});

app.post("/exercises", (req, res) => {
  const { daily_exercises, target } = (req.body ?? {}) as {
    daily_exercises?: unknown;
    target?: unknown;
  };

  if (daily_exercises === undefined || target === undefined) {
    res.status(400).json({ error: "parameters missing" });
    return;
  };

  const isNumeric = (value: unknown): boolean =>
    (typeof value === "number" || typeof value === "string") && !isNotNumber(value);

  if (
    !Array.isArray(daily_exercises) ||
    daily_exercises.length === 0 ||
    !daily_exercises.every(isNumeric) ||
    !isNumeric(target)
  ) {
    res.status(400).json({ error: "malformatted parameters" });
    return;
  };

  res.json(calculateExercises(daily_exercises.map(Number), Number(target)));
});

const PORT = 3000;

app.listen(PORT, (error?: Error) => {
  if (error) {
    console.error(`Failed to start server on port ${PORT}:`, error.message);
    process.exit(1);
  };

  console.log(`Server running on port ${PORT}`);
});
