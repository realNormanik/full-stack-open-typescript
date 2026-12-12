# Full Stack Open 2026 - Part 9: Patientor Frontend

This project implements the frontend for **Patientor**, a simple medical record application for doctors who handle diagnoses and basic health information for their patients. It is built with **TypeScript**, **React** and **Material UI**, and it uses the Patientor backend. It allows users to:
- View the **list of patients**
- Open the **full information of a single patient** by clicking the patient's name
- See the patient's **entries** together with the descriptions of their diagnosis codes
- View the details of **different entry types** (`HealthCheck`, `OccupationalHealthcare`, `Hospital`)
- **Add new entries** to a patient with a form that makes it hard to enter incorrect values
- Enforce **static typing** and clean code practices using ESLint
- Verify the application with **E2E tests** run locally and in **GitHub Actions**

## 🗂️ Project Structure

The project is organized following the recommended structure for Full Stack Open submissions:

```
frontend/
  ├── public/
  │   └── favicon.ico
  ├── src/
  │   ├── components/
  │   │   ├── AddEntryForm/
  │   │   │   └── index.ts
  │   │   ├── AddPatientModal/
  │   │   │   ├── AddPatientForm.ts
  │   │   │   └── index.ts
  │   │   ├── EntryDetails/
  │   │   │   └── index.ts
  │   │   ├── PatientListPage/
  │   │   │   └── index.ts
  │   │   ├── PatientPage/
  │   │   │   └── index.ts
  │   │   ├── AppLayout.tsx
  │   │   └── HealthRatingBar.tsx
  │   ├── services/
  │   │   ├── diagnoses.ts
  │   │   └── patients.ts
  │   ├── theme/
  │   │   ├── GlobalStyles.tsx
  │   │   ├── index.ts
  │   │   └── ThemeModeProvider.tsx
  │   ├── App.tsx
  │   ├── constants.ts
  │   ├── emotion.ts
  │   ├── main.tsx
  │   ├── types.ts
  │   └── vite-env.d.ts
  ├── .gitignore
  ├── eslint.config.js
  ├── index.html
  ├── package-lock.json
  ├── package.json
  ├── README.md
  ├── tsconfig.json
  ├── tsconfig.node.json
  └── vite.config.ts
```

All course materials for the "Patientor frontend" exercises **9.24.**, **9.26.–9.33.** are located inside the `patientor/frontend` folder. The backend code is kept in `patientor/backend` (see its own README).

## ✅ Exercises Overview

This section summarizes each implemented feature or requirement from the course:

### 9.24: Patientor, step 2

- Created a page for showing a patient's full information
- The patient's information is accessed by clicking the patient's name in the patient list
- The page is available under its own route, handled with **React Router**
- The data is fetched from the `GET /api/patients/:id` endpoint of the backend
- Used **Material UI** components and **Material UI Icons** to represent genders

### 9.26: Patientor, step 4

- Extended the patient's page to list the `date`, `description` and `diagnosisCodes` of the patient's entries
- The `Entry` type definitions were copied from the backend to the frontend

### 9.27: Patientor, step 5

- Diagnoses are fetched from the `GET /api/diagnoses` endpoint and added to the application state
- The diagnosis data is used to show the descriptions for the patients' diagnosis codes

### 9.28: Patientor, step 6

- Extended the entry listing with a new component that shows the rest of the information of an entry, distinguishing the different entry types from each other
- Used **Material UI** icons and components to give each entry type an appropriate look
- The component uses `switch case` based rendering and **exhaustive type checking**, so that no entry type can be forgotten:

```ts
const assertNever = (value: never): never => {
  throw new Error(
    `Unhandled discriminated union member: ${JSON.stringify(value)}`
  );
};
```

### 9.30: Patientor, step 8

- Added a form for adding an entry to a patient, accessible from the patient's page
- At this stage the form supported one entry type, with plain text inputs for all the fields
- After a successful submission the new entry is added to the correct patient and the patient's entries on the patient page are updated
- If the backend rejects the entry (e.g. because of invalid values), a proper error message is shown to the user

### 9.31: Patientor, step 9

- Extended the solution so that the form supports all the entry types: `HealthCheck`, `OccupationalHealthcare` and `Hospital`

### 9.32: Patientor, step 10

- Improved the entry creation forms so that it is hard to enter incorrect dates, diagnosis codes and health ratings:
  - dates are picked with an input element of type `date`
  - the health rating is selected with a Material UI `Select`
  - the diagnosis codes are set with a Material UI multiple `Select`

### 9.33: Patientor, the final check

- The whole Patientor application is tested with the E2E tests in the `patientor-tests` directory; the tests expect the frontend to run on port **5173**
- Configured the GitHub Actions workflow `.github/workflows/patientor-e2e-tests.yml` to run on `push` to `main`/`master`:

```yaml
name: Patientor E2E Tests

on:
  push:
    branches: [ main, master ]
```

## 📄 Pages

| Route           | Description                                                        |
|-----------------|--------------------------------------------------------------------|
| `/`             | The list of patients; the name of a patient links to their page.   |
| `/patients/:id` | The full information of a patient, their entries and the entry form. |

### Patient page
- Shows the patient's name, gender icon, `ssn`, occupation and date of birth
- Lists the patient's entries (date, description and the diagnosis codes with their descriptions)
- Shows the details of an entry depending on its type:
  - `HealthCheck` - the health check rating
  - `OccupationalHealthcare` - the employer name and the optional sick leave
  - `Hospital` - the discharge date and criteria
- Contains the form for adding a new entry

### Entry form
- Supports all the entry types
- Common fields: `description`, `date`, `specialist` and the optional `diagnosisCodes`
- Type specific fields: `healthCheckRating`, `employerName` with optional `sickLeave`, or `discharge`
- Errors returned by the backend are shown to the user

## 💻 Installation and Running

Follow these steps to run the project locally:

1. Clone the repository:

```bash
git clone https://github.com/realNormanik/full-stack-open-typescript.git
```

2. Start the backend, which the frontend uses (`http://localhost:3001/api`):

```bash
cd full-stack-open-typescript/patientor/backend
npm install
npm start
```

3. In a new terminal, navigate to the frontend directory:

```bash
cd full-stack-open-typescript/patientor/frontend
```

4. Install the dependencies:

```bash
npm install
```

5. Lint the code:

```bash
npm run lint
```

6. Development mode:

```bash
npm run dev
```

The application is available at [http://localhost:5173](http://localhost:5173).

## 🚀 Demo

You can view a working version of the project here:
👉 [Vercel]()

## 🧪 E2E Tests

The `patientor-tests` directory contains the tests for the whole application. The tests do not start the application themselves and assume that the frontend runs on port **5173** and the backend on port **3001**, so both must be running first.

1. Start the backend in the `patientor/backend` directory:

```bash
npm start
```

2. Start the frontend in the `patientor/frontend` directory:

```bash
npm run dev
```

3. In a new terminal, go to the `patientor-tests` directory and install the dependencies (only before the first run):

```bash
npm install
```

4. Run the tests:

```bash
npm test
```

The same tests are configured to run in GitHub Actions on every push to `main` or `master`.

## 🚀 Demo

You can view a working version of the project here:
👉 [Vercel](https://part9-patientor-frontend.vercel.app/)

## 🧠 Notes

- The `Entry` types are copied from the backend, so the frontend and the backend use the same type definitions.
- `Entry` is a discriminated union, so TypeScript narrows an entry to the correct type based on its `type` field.
- The entry details are rendered with a `switch` statement and an `assertNever` helper, so adding a new entry type without handling it causes a compile-time error.
- Diagnoses are fetched once and stored in the application state, so the descriptions of the diagnosis codes can be shown without extra requests.
- Using date, select and multiple select inputs instead of plain text inputs makes it hard to enter incorrect dates, health ratings and diagnosis codes.
- The backend must be running for the frontend to work, because the frontend fetches all of its data from `http://localhost:3001/api`.