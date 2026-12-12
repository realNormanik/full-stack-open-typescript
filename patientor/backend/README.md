# Full Stack Open 2026 - Part 9: Patientor Backend

This project implements the backend for **Patientor**, a simple medical record application for doctors who handle diagnoses and basic health information for their patients. It is built with **TypeScript**, **Node.js** and **Express**, and it supports the existing Patientor frontend. It allows users to:
- Fetch the list of **diagnoses**
- Fetch the list of **patients** (without their sensitive `ssn` field)
- Fetch the details of a **single patient**, including their array of `entries`
- **Add new patients** with validated input
- **Add new entries** (`HealthCheck`, `OccupationalHealthcare`, `Hospital`) to a patient with validated input
- Enforce **static typing** and clean code practices using ESLint
- Verify the API with **API tests** run locally and in **GitHub Actions**

## 🗂️ Project Structure

The project is organized following the recommended structure for Full Stack Open submissions:

```
backend/
  ├── data/
  │   ├── diagnoses.ts
  │   └── patients.ts
  ├── src/
  │   ├── routes/
  │   │   ├── diagnoses.ts
  │   │   └── patients.ts
  │   ├── services/
  │   │   ├── diagnosisService.ts
  │   │   └── patientService.ts
  │   ├── index.ts
  │   ├── middleware.ts
  │   └── types.ts
  ├── .gitignore
  ├── eslint.config.mjs
  ├── package-lock.json
  ├── package.json
  └── tsconfig.json
        
```

All course materials for the "Patientor backend" exercises **9.9.–9.16.**, **9.23.**, **9.25.** and **9.29.** are located inside the `patientor/backend` folder. The frontend code is kept unchanged in `patientor/frontend`.

## ✅ Exercises Overview

This section summarizes each implemented feature or requirement from the course:

### 9.9: Patientor backend, step 1

- Initialized a backend project in `patientor/backend` with `npm init`
- Installed `express`, `typescript`, `@types/express` and `concurrently`
- Set `"type": "module"` in `package.json`
- Configured `tsconfig.json` and `eslint.config.mjs` using the same settings as provided in the course material
- Added the `GET /api/ping` route, which responds with `pong`
- Added npm scripts:
  - `npm run dev` (development): `concurrently "tsc --watch" "node --watch --experimental-transform-types src/index.ts"`
  - `npm start` (production): `node --experimental-transform-types src/index.ts`
  - `npm run lint`: `eslint .`
  - `npm run tsc`: `tsc`

### 9.10: Patientor backend, step 2

- The backend runs on port **3001**, the address the frontend uses (`http://localhost:3001/api`)
- The frontend sends a ping request on startup, which the backend answers with `pong`
- Installed `cors` (and `@types/cors`) so that the frontend, served from a different port, can call the backend

### 9.11: Patientor backend, step 3

- Stored the hardcoded data files `diagnoses.ts` and `patients.ts` in the `data` directory
- Created the `Diagnosis` type in `src/types.ts`; the `latin` field is an optional property:

```ts
export interface Diagnosis {
  code: string;
  name: string;
  latin?: string;
};
```

- Structured the code into meaningfully named directories: `routes` for HTTP handling and `services` for data access
- Added `diagnosisService.ts` with `getDiagnoses`
- Created the `GET /api/diagnoses` route in `routes/diagnoses.ts`
- Enabled the ESLint rule `consistent-type-imports`, so types are imported with `import type`

### 9.12: Patientor backend, step 4

- Created the `Patient` type
- Used the `Omit` utility type to define `NonSensitivePatient`, which excludes the `ssn` field:

```ts
export type NonSensitivePatient = Omit<Patient, "ssn">;
```

- Added `getNonSensitivePatients` to `patientService.ts`, which returns only the allowed fields
- Created the `GET /api/patients` route, which returns `NonSensitivePatient[]`
- Verified in the browser that `ssn` is not included in the response

### 9.13: Patientor backend, step 5

- Installed `uuid` and used `v1 as uuid` to create unique string ids
- Added the `addPatient` function to `patientService.ts`; new patients are stored in runtime memory (nothing is written to a file)
- Created the `POST /api/patients` route, which returns the added patient
- Patients can also be added from the frontend

### 9.14: Patientor backend, step 6

- Refactored the `gender` field to use a const object based type:

```ts
export const Gender = {
  Male: "male",
  Female: "female",
  Other: "other"
} as const;

export type Gender = typeof Gender[keyof typeof Gender];
```

- Added the type predicate `isGender`, used to check that a value is a valid `Gender`:

```ts
export const isGender = (param: string): param is Gender => {
  return Object.values<string>(Gender).includes(param);
};
```

- Typed the data in `data/patients.ts` as `Patient[]`, so the `gender` values are checked against `Gender`
- Added safe parsing and validation of the `POST /api/patients` request body

### 9.15: Patientor backend, step 7

- Installed **Zod** and defined `NewPatientSchema` in `src/types.ts`:

```ts
export const NewPatientSchema = z.object({
  name: z.string(),
  dateOfBirth: z.iso.date(),
  ssn: z.string(),
  gender: z.string().refine(isGender, { error: "Invalid gender" }),
  occupation: z.string()
});

export type NewPatient = z.infer<typeof NewPatientSchema>;
```

- `Patient` extends `NewPatient` with an `id`
- Added the `newPatientParser` middleware in `src/middleware.ts`; it parses `req.body` with the schema and replaces it with the parsed result, so unknown fields are dropped
- Added the `errorMiddleware`, which responds with `400` and the list of Zod issues for invalid requests
- Both middlewares are used in `routes/patients.ts`

### 9.16: Checkup

- The backend runs on port **3001**, as expected by the tests in `patientor-api-tests`
- Configured the GitHub Actions workflow `.github/workflows/patientor-api-tests.yml` to run on `push` to `main`/`master`:

```yaml
name: Patientor API Tests

on:
  push:
    branches: [ main, master ]
```

### 9.23: Patientor, step 1

- Added the endpoint `GET /api/patients/:id`, which returns all of the information of a single patient, including the `entries` array (still empty for all the patients at this stage)
- Expanded the backend types with an `Entry` type and the `entries` field in `Patient`:

```ts
// eslint-disable-next-line @typescript-eslint/no-empty-object-type
export interface Entry {
}

export interface Patient {
  id: string;
  name: string;
  ssn: string;
  occupation: string;
  gender: Gender;
  dateOfBirth: string;
  entries: Entry[];
}

export type NonSensitivePatient = Omit<Patient, "ssn" | "entries">;
```

- `NonSensitivePatient` now also omits `entries`, so `GET /api/patients` still returns only the basic, non-sensitive fields
- The data in `data/patients.ts` was extended with an empty `entries` array for every patient

### 9.25: Patientor, step 3

- Defined the types `OccupationalHealthcareEntry` and `HospitalEntry` so that they conform to the new example data
- The entry types share common fields (`id`, `description`, `date`, `specialist`, optional `diagnosisCodes`) and are distinguished by the `type` field, so `Entry` became a discriminated union of the particular entry types
- `diagnosisCodes` refer to the ICD-10 `code` values returned from `/api/diagnoses`
- Ensured that the backend returns the entries properly from the route of an individual patient (`GET /api/patients/:id`), with the types used properly in the backend

### 9.29: Patientor, step 7

- Added the endpoint `POST /api/patients/:id/entries`, through which an entry can be added to a patient
- The backend supports all kinds of entries (`HealthCheck`, `OccupationalHealthcare` and `Hospital`) and checks that at least all required fields are given for each type
- Used the `Omit` utility type with unions to define the type of a new entry (an entry without an `id`)
- Defined the `HealthCheckRating` as a const object:

```ts
export const HealthCheckRating = {
  Healthy: 0,
  LowRisk: 1,
  HighRisk: 2,
  CriticalRisk: 3,
} as const;
```

- Because a Zod enum does not support number values, the rating is validated with a Zod union of literals:

```ts
z.union([
  z.literal(HealthCheckRating.Healthy),
  z.literal(HealthCheckRating.LowRisk),
  z.literal(HealthCheckRating.HighRisk),
  z.literal(HealthCheckRating.CriticalRisk),
])
```

- It is assumed that only correct diagnosis code values are sent to the backend

## 📬 API Endpoints

| Method | Endpoint          | Description                                          |
|--------|-------------------|------------------------------------------------------|
| GET    | `/api/ping`       | Returns `pong`.                                      |
| GET    | `/api/diagnoses`  | Returns all diagnoses.                               |
| GET    | `/api/patients`   | Returns all patients without the `ssn` field.        |
| GET    | `/api/patients/:id` | Returns all information of one patient, including `entries`. |
| POST   | `/api/patients`   | Validates and adds a new patient.                    |
| POST   | `/api/patients/:id/entries` | Validates and adds a new entry to a patient. |

### GET /api/ping
- **Response**:

  ```
  pong
  ```

### GET /api/diagnoses
- **Response**:

  ```json
  [
    {
      "code": "M24.2",
      "name": "Disorder of ligament",
      "latin": "Morbositas ligamenti"
    }
  ]
  ```

  The `latin` field is optional and is present only in some diagnoses.

### GET /api/patients
- **Response**:

  ```json
  [
    {
      "id": "d2773336-f723-11e9-8f0b-362b9e155667",
      "name": "John McClane",
      "dateOfBirth": "1986-07-09",
      "gender": "male",
      "occupation": "New york city cop"
    }
  ]
  ```

### GET /api/patients/:id
- **Response**: all information of a single patient, including the `entries` array (empty until entries are added):

  ```json
  {
    "id": "d2773336-f723-11e9-8f0b-362b9e155667",
    "name": "John McClane",
    "dateOfBirth": "1986-07-09",
    "ssn": "090786-122X",
    "gender": "male",
    "occupation": "New york city cop",
    "entries": []
  }
  ```

### POST /api/patients
- **Request Body**:

  ```json
  {
    "name": "Test Person",
    "dateOfBirth": "2000-01-01",
    "ssn": "010101-123A",
    "gender": "other",
    "occupation": "Developer"
  }
  ```

  `gender` must be one of `male`, `female` or `other`, and `dateOfBirth` must be a valid ISO date (`YYYY-MM-DD`).

- **Response**:

  ```json
  {
    "id": "dc716250-f408-11f1-84d2-dd9427f4213f",
    "name": "Test Person",
    "dateOfBirth": "2000-01-01",
    "ssn": "010101-123A",
    "gender": "other",
    "occupation": "Developer"
  }
  ```

- **Error** (`400`), a list of Zod issues, for example:

  ```json
  {
    "error": [
      {
        "code": "custom",
        "path": ["gender"],
        "message": "Invalid gender"
      }
    ]
  }
  ```

### POST /api/patients/:id/entries
- **Request Body**: an entry without an `id`. The required fields depend on the `type` of the entry (`HealthCheck`, `OccupationalHealthcare` or `Hospital`); every entry needs `description`, `date`, `specialist` and `type`, and may have `diagnosisCodes`. For example:

  ```json
  {
    "type": "HealthCheck",
    "description": "Yearly control visit.",
    "date": "2026-01-02",
    "specialist": "MD House",
    "healthCheckRating": 1
  }
  ```

  `healthCheckRating` must be one of `0`, `1`, `2` or `3`.

- **Response**: the added entry with a generated `id`.
- **Error** (`400`): a list of Zod issues when required fields are missing or invalid.

## 💻 Installation and Running

Follow these steps to run the project locally:

1. Clone the repository:

```bash
git clone https://github.com/realNormanik/full-stack-open-typescript.git
```

2. Navigate to the backend directory:

```bash
cd full-stack-open-typescript/patientor/backend
```

3. Install the dependencies:

```bash
npm install
```

4. Lint the code:

```bash
npm run lint
```

5. Development mode:

```bash
npm run dev
```

6. Production mode:

```bash
npm start
```

The server is available at [http://localhost:3001](http://localhost:3001).

7. (Optional) Run the frontend, which uses the backend:

```bash
cd ../frontend
npm install
npm run dev
```

## 🧪 API Tests

The `patientor-api-tests` directory contains tests for the backend API. The tests do not start the server themselves and assume that the backend runs on port **3001**, so the app must be running first.

1. Start the backend in the `patientor/backend` directory:

```bash
npm start
```

2. In a new terminal, go to the `patientor-api-tests` directory and install the dependencies (only before the first run):

```bash
npm install
```

3. Run the tests:

```bash
npm test
```

The same tests run automatically in GitHub Actions on every push to `main` or `master`.

## 🧠 Notes

- Node.js runs `.ts` files directly (`--experimental-transform-types`), so no `ts-node` is needed; `tsc` is used only for typechecking (`noEmit`).
- Because of that, `npm start` does not run `tsc`; use `npm run tsc` or `npm run lint` to check the types.
- `npm run dev` runs `tsc --watch` next to `node --watch`, so type errors are reported while the server restarts on every change.
- Files are imported with the `.ts` extension, which is allowed by `allowImportingTsExtensions` in `tsconfig.json`.
- The `Omit` utility type guarantees that `ssn` is never part of the data returned by `GET /api/patients`.
- The `Gender` const object is used instead of an enum; the same object is the source of both the type and the runtime values checked by `isGender`.
- Zod's `refine` with a type predicate narrows the inferred `gender` type from `string` to `Gender`.
- Replacing `req.body` with the parsed result means the route handler only sees validated data.
- New patients are kept in runtime memory only, so they disappear when the server restarts.
- The `Entry` type is a discriminated union, so TypeScript narrows an entry to the correct type based on its `type` field.
- `Omit` does not distribute over unions, so a separate omit-with-unions helper type is used for the type of a new entry.
- `HealthCheckRating` is a const object, and since a Zod enum does not support numbers, it is validated with a union of literals.
- `cors` is needed because the frontend and the backend run on different ports.