# Full Stack Open - TypeScript

This document provides a summary of my learning experience while completing the **[TypeScript](https://courses.mooc.fi/org/uh-cs/courses/full-stack-open-typescript)** part of the **[Full Stack Open](https://fullstackopen.com/en/)** course offered by the University of Helsinki. The course focuses on using TypeScript in full stack development: typing Node.js and Express backends, using TypeScript in React applications, working with an existing codebase, validating data with Zod, and enforcing code quality with ESLint and automated tests. Through hands-on exercises and practical projects, I gained experience in writing well-typed code, building typed APIs and user interfaces, and verifying the result with end-to-end tests run locally and in GitHub Actions.

## 📚 Course Overview

The TypeScript part covers the following topics:

- **TypeScript Basics**: Setting up a TypeScript project, using `tsconfig.json`, type annotations, interfaces and the `noImplicitAny` option.
- **Node.js and Express with TypeScript**: Building typed HTTP endpoints, handling query parameters and request bodies, and structuring a project into modules.
- **Code Quality**: Configuring ESLint with typescript-eslint and fixing all the warnings.
- **Working with an Existing Codebase**: Adding features to existing frontend and backend projects, and structuring code into meaningfully named directories and files.
- **Advanced Types**: Optional properties, utility types such as `Omit`, `Omit` with unions, discriminated unions, const object based types, type predicates and exhaustive type checking.
- **Validation**: Safe parsing and validation of request data with type predicates and Zod.
- **React with TypeScript**: Typing props, state, forms and API calls in React components.
- **Testing and Continuous Integration**: Running automated API and E2E tests and automating them with GitHub Actions.

## 🧠 Skills and Knowledge Acquired

### 🔷 TypeScript Fundamentals

- Set up Node.js projects with TypeScript, `"type": "module"` and a `tsconfig.json` with strict options such as `noImplicitAny`, `noUnusedLocals` and `noImplicitReturns`.
- Wrote a BMI calculator and an exercise calculator, using an `interface` for the result object.
- Read parameters from the command line and handled errors and invalid input appropriately.
- Split the code into TypeScript modules and used `process.argv[1] === import.meta.filename` to run the command-line logic only when a module is executed directly.

### 🚀 Express Backends

- Built Express applications with typed endpoints and npm scripts for development and production mode (`npm run dev`, `npm start`).
- Created the endpoints `hello`, `bmi` (query string parameters) and `exercises` (JSON request body) with proper status codes and error messages such as `malformatted parameters` and `parameters missing`.
- Built the backend of the Patientor application with the routes `/api/ping`, `/api/diagnoses`, `/api/patients`, `/api/patients/:id` and `/api/patients/:id/entries`.
- Configured `cors` so the frontend can use the backend from a different port and generated unique ids with the `uuid` library.
- Structured the backend into `routes`, `services`, `data` and `types` and kept all the data in runtime memory.

### 🛡️ Type Safety and Validation

- Used optional properties, for example for the `latin` field of a diagnosis.
- Used the `Omit` utility type so that sensitive fields such as `ssn` and `entries` are never returned from `GET /api/patients`.
- Refactored the `gender` field to a const object based type and wrote a type predicate to check it at runtime.
- Modelled different patient entries (`HealthCheck`, `OccupationalHealthcare` and `Hospital`) as a discriminated union and used `Omit` with unions to type new entries.
- Validated request bodies with Zod, including a union of literals for the numeric `HealthCheckRating`, which a Zod enum does not support.
- Added middleware that parses requests and responds with `400` and the list of Zod issues for invalid data.
- Enabled the `consistent-type-imports` ESLint rule and used `import type` for types.

### ⚛️ React with TypeScript

- Created Vite applications with TypeScript and typed the props of every component.
- Refactored a course application into the components `Header`, `Content` and `Total`.
- Rendered different course part types with a `Part` component, using `switch case` based rendering and exhaustive type checking so that no case can be forgotten.
- Fetched data from backends, typed the responses and rendered them in React.
- Built forms with the HTML `date` input and radio buttons so that it is hard to enter incorrect values.
- Narrowed Axios errors to show the reason for a failed request to the user.
- Used React Router and Material UI components and icons to build the pages of the Patientor application.

### 🩺 Patientor Frontend

- Created a page showing a patient's full information, reachable by clicking the patient's name.
- Listed the entries of a patient with their dates, descriptions and diagnosis codes.
- Fetched the diagnoses into the application state and showed the descriptions of the diagnosis codes.
- Showed the details of each entry type with a dedicated component and exhaustive type checking.
- Added a form for adding entries of all types, showed the errors returned by the backend and updated the patient's entries after a successful submission.
- Improved the forms with a date picker, a health rating `Select` and a multiple `Select` for the diagnosis codes.

### 🧪 Testing and Continuous Integration

- Ran the Playwright tests for the `healthapp` and the Patientor applications and the API tests for the Patientor backend locally.
- Enabled the GitHub Actions workflows `healthapp-e2e-tests.yml`, `patientor-api-tests.yml` and `patientor-e2e-tests.yml` so that the tests run on every push to `main` or `master`.
- Made sure all the tests pass in the submission repository, as required for the final grading.

### 🛠️ Projects and Exercises

Throughout the TypeScript part, I completed 34 exercises, including:

- **Health App**: A BMI calculator and an exercise calculator, first as command-line programs and then as an Express application with the endpoints `hello`, `bmi` and `exercises`, ESLint and E2E tests.
- **Patientor Backend**: A typed Express and TypeScript backend with endpoints for diagnoses, patients and patient entries, Zod validation, ESLint and API tests in GitHub Actions.
- **Course Information**: A Vite and React application with typed components, discriminated unions and exhaustive type checking.
- **Flight Diaries Frontend**: A React client that lists and adds diary entries, shows backend errors and uses a date input and radio buttons.
- **Patientor Frontend**: A React and Material UI client with a patient page, entry details for all entry types and forms for adding entries.
- **Tests and Submission**: Passing the E2E tests locally and in GitHub, and submitting the GitHub repository with the exercises for grading.

## 📜 Certificate of Completion

By successfully completing the TypeScript part of the Full Stack Open course, I earned the following certificate from the University of Helsinki:

**TypeScript Certificate**: [View Certificate](https://courses.mooc.fi/certificates/validate/r7vpm6qz3s5sktj)

## 🎓 ECTS Credits

The TypeScript part is part of the Full Stack Open course offered by the University of Helsinki. The course provides opportunities to earn ECTS (European Credit Transfer and Accumulation System) credits through completed exercises and examinations.

The TypeScript part contributes to the overall Full Stack Open curriculum, which offers university-level credits upon meeting the applicable course requirements. Detailed information about ECTS credits, enrollment, and examination requirements is available in the [Full Stack Open course materials](https://fullstackopen.com/en/).

## 📌 Conclusion

Completing the TypeScript part has strengthened my understanding of how to build and organize typed full stack applications. Through practical exercises, I gained hands-on experience in configuring TypeScript and ESLint, building typed Express APIs, validating data with Zod, using advanced types such as utility types and discriminated unions, building typed React user interfaces, and verifying application behavior with automated tests and continuous integration.

The knowledge acquired throughout this part has provided me with a solid foundation for building safe, maintainable full stack web applications where the compiler helps to find mistakes before the code is run.