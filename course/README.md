# Full Stack Open 2026 - Part 9: Course Information

This project implements a course information app using **TypeScript**, **React**, and **Vite**. It is built step by step in the course exercises and allows users to:
- See the **name of the course** and all **course parts** with the number of exercises in each part
- View **different kinds of course parts** (basic, group, background and special), each rendered with its own attributes
- See the **total number of exercises** of the whole course
- Enforce **static typing** and clean code practices using ESLint
- Use the app in a **light or dark theme** on both desktop and mobile devices

## 🗂️ Project Structure

The project is organized following the recommended structure for Full Stack Open submissions:

```
course/
  ├── public/
      └── icon.ico
  ├── src/
  │   ├── components/
  │   │   ├── Content.tsx
  │   │   ├── Header.tsx
  │   │   ├── Part.tsx
  │   │   └── Total.tsx
  │   ├── App.tsx
  │   ├── main.tsx
  │   ├── styles.css
  │   └── types.ts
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

All course materials for the "Course" exercises **9.17.–9.18.** are located inside the `course` folder.

## ✅ Exercises Overview

This section summarizes each implemented feature or requirement from the course:

### 🔧 Setup

- Created a TypeScript React app with Vite (`react-ts` template) in the `course` directory
- Selected **ESLint** as the linter
- Removed the unnecessary files (`App.css`, `assets/react.svg`, `public/vite.svg`) and the favicon link to `vite.svg` in `index.html`
- Replaced the contents of `main.tsx` and `App.tsx` with the code given in the exercise

### 9.17: Course, step 1

- Refactored the single `App` component into three components: `Header`, `Content` and `Total`
- All data (`courseName` and `courseParts`) is still kept in the `App` component, which passes it to the other components as props
- Added a type declaration for the props of each component (`HeaderProps`, `ContentProps`, `TotalProps`)
- `Header` renders the name of the course, `Content` renders the names of the parts with their exercise counts, and `Total` renders the total sum of exercises

```tsx
<div>
  <Header name={courseName} />
  <Content courseParts={courseParts} />
  <Total courseParts={courseParts} />
</div>
```

### 9.18: Course, step 2

- Added the course part types to `src/types.ts` and typed `courseParts` as `CoursePart[]`
- Declared the new interface `CoursePartDescription`, which extends `CoursePartBase` and holds the shared `description` attribute, so it was removed from `CoursePartBasic` and `CoursePartBackground`
- Created the `Part` component, which renders all attributes of each kind of course part, and used it in `Content`
- `Part` uses a `switch` on the `kind` attribute with **exhaustive type checking** (an `assertNever` helper in the `default` branch), so a missing case is a compile error
- Added the fourth interface `CoursePartSpecial` (`description`, `requirements` as `string[]`, `kind: "special"`), added it to the `CoursePart` union and added the "Backend development" part to the data
- Added the `special` case to `Part`, which renders the requirements, and the compiler reports no errors

```ts
export type CoursePart =
  | CoursePartBasic
  | CoursePartGroup
  | CoursePartBackground
  | CoursePartSpecial;
```

| Kind         | Rendered attributes                                      |
|--------------|----------------------------------------------------------|
| `basic`      | name, exercise count, description                        |
| `group`      | name, exercise count, group project count                |
| `background` | name, exercise count, description, background material   |
| `special`    | name, exercise count, description, requirements          |

### 🎨 Styling

- Styled with **Tailwind CSS v4** (`tailwindcss` and `@tailwindcss/vite`); all styles are kept in a single `src/index.css`
- Design tokens are defined in `@theme` (oklch colors), the dark theme follows `prefers-color-scheme`, and reusable classes are defined with `@utility`
- Fonts: **Manrope** (headings) and **Source Sans 3** (text), installed from `@fontsource-variable`
- Palette: warm white surfaces with a deep teal accent in the light theme, and slate-teal surfaces with a mint accent in the dark theme
- Mobile support: responsive spacing and font sizes, and long links that wrap instead of overflowing
- Each course part is a card with an exercise count badge; requirements are shown as tags and the total as a highlighted summary bar

## 💻 Installation and Running

Follow these steps to run the project locally:

1. Clone the repository:

```bash
git clone https://github.com/realNormanik/full-stack-open-typescript.git
```

2. Navigate to the project directory:

```bash
cd full-stack-open-typescript/course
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

6. Production build:

```bash
npm run build
```

The app is available at [http://localhost:5173](http://localhost:5173).

## 🚀 Demo

You can view a working version of the project here:
👉 [Vercel](https://vercel.app/)

## 🧠 Notes

- TypeScript's strict mode helps enforce typing discipline early; the props of every component have their own declared types.
- Discriminated unions with a `kind` attribute let TypeScript narrow the type of a course part inside each `case` of the `switch`.
- Exhaustive type checking with `never` turns a forgotten course part kind into a compile error instead of a runtime bug.
- A shared interface (`CoursePartDescription`) removes the duplicated `description` attribute from the other interfaces.