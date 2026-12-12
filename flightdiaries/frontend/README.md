# Full Stack Open 2026 - Part 9: Flight Diaries Frontend

This project implements a frontend for Ilari's flight diaries using **TypeScript**, **React**, and **Vite**. It talks to the existing Express backend from the previous chapter and allows users to:
- Browse all **flight diary entries** fetched from the backend
- **Add new entries** with a date picker and radio buttons for weather and visibility
- See the **reason for the failure** when the backend rejects a new entry
- Enforce **static typing** and clean code practices using ESLint
- Use the app in a **light or dark theme** on both desktop and mobile devices

## 🗂️ Project Structure

The project is organized following the recommended structure for Full Stack Open submissions:

```
frontend/
├── public/
│   └── favicon.ico
├── src/
│   ├── App.tsx
│   ├── index.css
│   ├── main.tsx
│   ├── types.ts
│   └── services/
│       └── diaryService.ts
├── .gitignore
├── eslint.config.js
├── index.html
├── package-lock.json
├── package.json
├── README.md
├── tsconfig.app.json
├── tsconfig.json
├── tsconfig.node.json
└── vite.config.ts
```

All course materials for the "Flight diaries" exercises **9.19.–9.22.** are located inside the `flightdiaries/frontend` folder. The backend in `flightdiaries/backend` was already implemented in the previous chapter.

## ✅ Exercises Overview

This section summarizes each implemented feature or requirement from the course:

### 🔧 Setup

- Created a TypeScript React app with Vite (`react-ts` template) inside `flightdiaries/frontend`
- Installed **axios** for communication with the backend
- Replaced the default linter with **ESLint** (`eslint`, `@eslint/js`, `typescript-eslint`, `eslint-plugin-react-hooks`, `eslint-plugin-react-refresh`)
- Added `eslint.config.js` with type-checked rules (`recommendedTypeChecked`), `no-explicit-any` and `no-unsafe-assignment` set to `error`
- Added npm script: `npm run lint`
- `typescript-eslint` does not yet support TypeScript 7, so the project uses TypeScript `^6.0.2` (the same as the backend)

### 9.19: Flight diaries, step 1

- Created the types in `src/types.ts`: `DiaryEntry` and `NonSensitiveDiaryEntry` (an entry without the comment, because `GET /api/diaries` does not return it)
- Created `getAllDiaries()` in `src/services/diaryService.ts`, which fetches the entries with axios and a typed response (`axios.get<NonSensitiveDiaryEntry[]>`)
- Rendered the fetched entries in `App.tsx` (date, weather and visibility)
- The network tab shows that the backend runs on port **3000** while Vite serves the app on port **5173**, so a direct request from the browser would be blocked by CORS. The hint was solved with a **proxy** in `vite.config.ts`, which forwards `/api` to `http://localhost:3000`, so the backend does not need any changes

```ts
server: {
  proxy: {
    "/api": "http://localhost:3000",
  },
},
```

### 9.20: Flight diaries, step 2

- Added `createDiary(object)` to `diaryService.ts`, which sends `POST /api/diaries` and returns the created `DiaryEntry`
- Added the `NewDiaryEntry` type (an entry without `id`)
- Added a form with controlled inputs for date, visibility, weather and comment
- After a successful request the new entry is added to the list and the form is reset

### 9.21: Flight diaries, step 3

- Added the `notification` state and showed it above the form when the request fails
- Narrowed the error with `axios.isAxiosError` in the `getErrorMessage` helper, so no `any` is needed
- The backend responds with `400` and a list of validation issues, which are formatted as `path: message`:

```json
{
  "error": [
    { "path": ["weather"], "message": "Invalid option: expected one of ..." }
  ]
}
```

- The notification is cleared on the next submit. If `error` is a plain string it is shown as is, otherwise the Axios error message (or `Unknown error`) is used

### 9.22: Flight diaries, step 4

- The date is set with `<input type="date">`
- Weather and visibility are set with **radio buttons** generated from the allowed values
- Added `Weather` and `Visibility` to `src/types.ts` as `as const` objects with derived union types (the same approach as in the backend), and used them in `DiaryEntry`
- The state is typed as `Weather` and `Visibility` with the defaults `sunny` and `great`, so an invalid value can never be sent
- `onChange` of each radio button is a closure over the value from `.map()`, so no type casting or ESLint exceptions are needed
- The app stays well-typed and there are no ESLint errors and no rules ignored

### 🎨 Styling

- Styled with **Tailwind CSS v4** (`tailwindcss` and `@tailwindcss/vite`); all styles are kept in a single `src/index.css`
- Design tokens are defined in `@theme` (oklch colors), the dark theme follows `prefers-color-scheme`, and reusable classes are defined with `@utility`
- Fonts: **Sora** (headings) and **Inter** (text), installed from `@fontsource-variable`
- Mobile support: 16 px form fields (no zoom on iOS), touch targets of at least 44 px, full-width submit button and smaller spacing on narrow screens
- Each weather option and each entry has an emoji matching the weather (☀️ 🌧️ ☁️ ⛈️ 💨)

## 📬 API Endpoints

The frontend uses the following endpoints of the flight diaries backend:

| Method | Endpoint       | Description                                  |
|--------|----------------|----------------------------------------------|
| GET    | `/api/diaries` | Returns all diary entries (without comments).|
| POST   | `/api/diaries` | Creates a new diary entry.                   |

### GET /api/diaries

- **Response**:

  ```json
  [
    {
      "id": 1,
      "date": "2017-01-01",
      "weather": "rainy",
      "visibility": "poor"
    }
  ]
  ```

### POST /api/diaries

- **Request Body**:

  ```json
  {
    "date": "2017-01-01",
    "weather": "rainy",
    "visibility": "poor",
    "comment": "Pretty scary flight, I'm glad I'm alive"
  }
  ```

- **Response**: the created entry with its `id`

- **Error** (`400`): a list of validation issues

  ```json
  {
    "error": [
      { "path": ["date"], "message": "Invalid ISO date" }
    ]
  }
  ```

## 💻 Installation and Running

Follow these steps to run the project locally:

1. Clone the repository:

```bash
git clone https://github.com/realNormanik/full-stack-open-typescript.git
```

2. Start the backend (port 3000):

```bash
cd full-stack-open-typescript/flightdiaries/backend
npm install
npm run dev
```

3. In a new terminal, navigate to the frontend directory:

```bash
cd full-stack-open-typescript/flightdiaries/frontend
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

7. Production build:

```bash
npm run build
```

The app is available at [http://localhost:5173](http://localhost:5173). The backend must be running, because Vite proxies all `/api` requests to `http://localhost:3000`.

## 🚀 Demo

You can view a working version of the project here:
👉 [Vercel](https://part9-flightdiaries-frontend.vercel.app/)

## 🧠 Notes

- TypeScript's strict mode helps enforce typing discipline early; all API responses are typed with generics (`axios.get<T>`, `axios.post<T>`).
- A Vite proxy avoids CORS problems without changing the backend. The network tab is the quickest way to notice such a problem.
- Narrowing the error with `axios.isAxiosError` gives typed access to `error.response` without using `any`.
- `as const` objects with derived union types keep the allowed values in one place and let the radio buttons be generated from them.
- `typescript-eslint` supports only TypeScript below 6.1, so TypeScript is pinned to `^6.0.2`.