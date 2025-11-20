# Student Directory Portal

A React app showcasing a student directory with reusable components, nested skill lists, and conditional rendering, built with Vite.

## Live Demo
- **Live Website:** []

## GitHub
- **Repository:** https://github.com/yahyakalvium/student-directory-portal.git

## Components
- **StudentCard.jsx** - Reusable component that accepts props:
  - `name`, `rollNumber`, `course`, `email`, `skills` (array), `isActive` (boolean)
  - Uses `map()` inside the component to render each skill.
  - Displays an "Active" (green) or "Inactive" (gray) badge based on `isActive`.

- **App.jsx** - Contains student arrays for "Active Students" and "Alumni", renders both groups with `map()`, computes and displays directory statistics (total students, active vs alumni, most common skill).

## Features
- Reusable `StudentCard` component.
- Two groups: Active Students (4+) and Alumni (3+).
- Skills displayed as badges using `map()`.
- Unique `key` props for list rendering (roll numbers are used).
- Directory statistics: total, counts, and most common skill.
- Styled layout with header and footer.

## Run Locally
1. Clone the repository:
 ```bash
   git clone https://github.com/yahyakalvium/student-directory-portal.git
   cd student-directory
   ```

2. Install dependencies:
```bash
npm install
```
3. Start dev server:
```bash
npm run dev
```
4. Build for production:
```bash
npm run build
```

## Deployment

I deployed this project to Netlify.