# Full Stack Open 2026 - Part 9: Health App

This project implements a simple health-related API using **TypeScript**, **Node.js**, and **Express**. It allows users to:
- Calculate **Body Mass Index (BMI)** using height and weight
- Analyze **exercise habits** compared to a target via a daily log
- Access the same functionalities both **via CLI** and **web API**
- Enforce **static typing** and clean code practices using ESLint
- Verify the API with **end-to-end tests** (Playwright) run locally and in **GitHub Actions**

## 🗂️ Project Structure

The project is organized following the recommended structure for Full Stack Open submissions:

```
.
├── .github/
│   └── workflows/
│       └── healthapp-e2e-tests.yml
├── .gitignore
├── flightdiaries
├── patientor
├── patientor-api-tests
├── patientor-tests
├── healthapp-tests
└── healthapp/
    ├── .gitignore
    ├── bmiCalculator.ts
    ├── eslint.config.mjs
    ├── exerciseCalculator.ts
    ├── index.ts
    ├── package-lock.json
    ├── package.json
    ├── README.md
    ├── tsconfig.json
    └── utils.ts
```

All course materials for the "Health App" exercises **9.1.–9.8.** are located inside the `healthapp` folder.

## ✅ Exercises Overview

This section summarizes each implemented feature or requirement from the course:

### 🔧 Setup

- Initialized Node project inside `healthapp` with `npm init`
- Installed `typescript` as a development dependency
- Set `"type": "module"` in `package.json`
- Created `tsconfig.json` (first with `noImplicitAny` and `noEmit`, later replaced in 9.4)

### 9.1: Body mass index

- Created `calculateBmi(height, weight)` function in `bmiCalculator.ts`
- Calculates BMI (weight / height in meters squared) and returns an interpretation based on the Wikipedia BMI categories:

| BMI         | Message                         |
|-------------|---------------------------------|
| < 16        | Underweight (Severe thinness)   |
| 16 – 16.9   | Underweight (Moderate thinness) |
| 17 – 18.4   | Underweight (Mild thinness)     |
| 18.5 – 24.9 | Normal range                    |
| 25 – 29.9   | Overweight (Pre-obese)          |
| 30 – 34.9   | Obese (Class I)                 |
| 35 – 39.9   | Obese (Class II)                |
| ≥ 40        | Obese (Class III)               |

- Added npm script: `npm run calculateBmi` (typechecks with `tsc`, then runs the file)

### 9.2: Exercise calculator

- Created `calculateExercises(dailyHours, target)` in `exerciseCalculator.ts`
- Returns an object (typed with the `Result` interface) with summary stats:
  - `periodLength` – number of days
  - `trainingDays` – number of days with training
  - `success` – target met?
  - `rating` – 1–3
  - `ratingDescription` – descriptive feedback
  - `target` – the original target
  - `average` – average daily hours
- Rating metric:

| Condition              | Rating | Description                       |
|------------------------|--------|-----------------------------------|
| average ≥ target       | 3      | great job, target reached         |
| average ≥ 75% of target| 2      | not too bad but could be better   |
| otherwise              | 1      | bad                               |

- Added npm script: `npm run calculateExercises`

### 9.3: Command line

- Extended both calculators to accept command-line arguments
- Added `utils.ts` with the helper functions `isNotNumber` and `parseNumbers`, imported with `import { parseNumbers } from './utils.ts'`
- Implemented error handling for:
  - Missing or wrong number of inputs
  - Malformatted inputs (non-numeric values)
  - Invalid values (height, weight and target must be greater than 0, daily hours cannot be negative)
- `exerciseCalculator` accepts inputs of varied lengths: the first argument is the target, all remaining arguments are daily hours
- Example:

```bash
npm run calculateBmi 180 91
npm run calculateExercises 2 1 0 2 4.5 0 3 1 0 4
```

### 9.4: Express

- Installed **Express** (and `@types/express`)
- Created `index.ts` with `/hello` GET route returning `"Hello Full Stack!"`
- Set up:
  - `npm start` (production): `tsc && node index.ts`
  - `npm run dev` (development): `tsc && node --watch index.ts`
- Replaced `tsconfig.json` with stricter compilation options (`noUnusedLocals`, `noUnusedParameters`, `noImplicitReturns`, `noFallthroughCasesInSwitch`, `module: nodenext`, `allowImportingTsExtensions`, ...)

### 9.5: WebBMI

- Exported `calculateBmi` from `bmiCalculator.ts` and imported it into `index.ts` (no code duplication)
- Wrapped CLI parsing in `if (process.argv[1] === import.meta.filename)` so it runs only when the module is executed directly
- Created `/bmi` GET route:
  - Accepts `height` and `weight` as query parameters
  - Returns JSON:
    ```json
    { "weight": 72, "height": 180, "bmi": "Normal range" }
    ```
  - Returns `400` with `{ "error": "malformatted parameters" }` for:
    - Missing parameters
    - Non-numeric inputs
    - Values not greater than 0

### 9.6: Eslint

- Installed `eslint`, `@eslint/js`, `typescript-eslint` and `@stylistic/eslint-plugin`
- Added `eslint.config.mjs` with type-checked rules (`recommendedTypeChecked`), semicolons enforced, `no-explicit-any` and `no-unsafe-assignment` set to `error`, unused variables prefixed with `_` allowed
- Added npm script: `npm run lint`
- Fixed all linting errors in the codebase
- `typescript-eslint` does not yet support TypeScript 7, so the project uses TypeScript `~6.0.0`

### 9.7: WebExercises

- Exported `calculateExercises` from `exerciseCalculator.ts` and imported it into `index.ts`
- Added `express.json()` middleware to parse the request body
- Created `/exercises` POST route:
  - Accepts JSON body:
    ```json
    {
      "daily_exercises": [1, 0, 2, 0, 3, 0, 2.5],
      "target": 2.5
    }
    ```
  - Returns result object like the CLI version
  - Returns `400` with the appropriate error message:
    - `{ "error": "parameters missing" }` – body, `daily_exercises` or `target` is missing
    - `{ "error": "malformatted parameters" }` – values are not numbers (or convertible to numbers), `daily_exercises` is not a non-empty array

### 9.8: Checkup

- The app runs on port **3000**, as expected by the tests in `healthapp-tests`
- Verified the Playwright tests locally (`npm start` in `healthapp`, then `npm test` in `healthapp-tests`)
- Configured the GitHub Actions workflow `.github/workflows/healthapp-e2e-tests.yml` to run on `push` to `main`/`master`
- The workflow runs on `ubuntu-24.04` (Playwright does not support Chromium on the newer `ubuntu-latest` image) and waits until the server responds before running the tests

## 📬 API Endpoints

| Method | Endpoint                    | Description                                |
|--------|-----------------------------|--------------------------------------------|
| GET    | `/hello`                    | Returns greeting string.                   |
| GET    | `/bmi?height=180&weight=72` | Returns BMI classification.                |
| POST   | `/exercises`                | Returns exercise statistics for a period.  |

### GET /bmi
- **Query parameters**: `height` (cm), `weight` (kg)

- **Response**:

  ```json
  {
    "weight": 72,
    "height": 180,
    "bmi": "Normal range"
  }
  ```

- **Error** (`400`):

  ```json
  {
    "error": "malformatted parameters"
  }
  ```

### POST /exercises
- **Request Body**:

  ```json
  {
    "daily_exercises": [1, 0, 2, 0, 3, 0, 2.5],
    "target": 2.5
  }
  ```

- **Response**:

  ```json
  {
    "periodLength": 7,
    "trainingDays": 4,
    "success": false,
    "rating": 1,
    "ratingDescription": "bad",
    "target": 2.5,
    "average": 1.2142857142857142
  }
  ```

- **Errors** (`400`):

  ```json
  { "error": "parameters missing" }
  ```

  ```json
  { "error": "malformatted parameters" }
  ```

## 💻 Installation and Running

Follow these steps to run the project locally:

1. Clone the repository:

```bash
git clone https://github.com/realNormanik/full-stack-open-typescript.git
```

2. Navigate to the project directory:

```bash
cd full-stack-open-typescript/healthapp
```

3. Install the dependencies:

```bash
npm install
```

4. Run BMI calculator (CLI):

```bash
npm run calculateBmi 180 91
```

5. Run Exercise calculator (CLI):

```bash
npm run calculateExercises 2 1 0 2 4.5 0 3 1 0 4
```

6. Lint the code:

```bash
npm run lint
```

7. Development mode:

```bash
npm run dev
```

8. Production mode:

```bash
npm start
```

The server is available at [http://localhost:3000](http://localhost:3000).

## 🧪 End-to-End Tests

The `healthapp-tests` directory contains Playwright tests for the API. The tests do not start the server themselves, so the app must be running first.

1. Start the app in the `healthapp` directory:

```bash
npm start
```

2. In a new terminal, go to the `healthapp-tests` directory and install the dependencies (only before the first run):

```bash
npm install
npx playwright install
```

3. Run the tests:

```bash
npm test
```

The same tests run automatically in GitHub Actions on every push to `main` or `master`.

## 🚀 Demo

You can view a working version of the project here:
👉 [Vercel](https://part9-bmi-calculator.vercel.app/)

## 🧠 Notes

- TypeScript's `noImplicitAny` helps enforce strict typing discipline early.
- Node.js runs `.ts` files directly (type stripping), so no `ts-node` is needed; `tsc` is used only for typechecking (`noEmit`).
- Using `process.argv[1] === import.meta.filename` prevents CLI input parsing during module imports (crucial for server compatibility).
- Proper input validation with type guards improves both CLI and HTTP interface stability.
- Express 5 leaves `req.body` undefined when no body is sent, so it has to be handled explicitly.
- Without an explicit `any`, the request body is cast to a type with `unknown` fields, so no `eslint-disable` comments are needed.
- `ubuntu-latest` can move to an OS version that Playwright does not support yet, so the workflow pins `ubuntu-24.04`.