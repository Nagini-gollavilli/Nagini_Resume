# Nagini Gollavilli – Professional Portfolio

[![React](https://img.shields.io/badge/React-UI-61DAFB?logo=react&logoColor=20232A)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-typed-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-build-646CFF?logo=vite&logoColor=white)](https://vite.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-styling-06B6D4?logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)

**Live website:** [document-studio-gollavillinagin.replit.app](https://document-studio-gollavillinagin.replit.app)  
**GitHub repository:** [Nagini-gollavilli/Nagini_Resume](https://github.com/Nagini-gollavilli/Nagini_Resume)

## About the project

A responsive professional portfolio for Nagini Gollavilli, a software developer working across backend systems, AI and workflow automation, and digital marketing technology. The site brings together professional experience, selected software and marketing projects, skills, education, credentials, and contact links.

## Technologies used

- React
- TypeScript
- Vite
- Tailwind CSS
- Lucide React icons
- pnpm workspaces

## Key features

- Responsive layout for desktop and mobile screens
- Light and dark theme toggle
- Dedicated sections for experience, projects, skills, and education
- Project visuals focused on software and analytics screens
- Resume link that opens the portfolio PDF
- Contact form that opens a pre-addressed Gmail draft for review; it does not send messages automatically
- Direct GitHub and LinkedIn profile links

## Portfolio sections

1. Home
2. About
3. Experience
4. Selected software projects
5. Digital marketing projects
6. Skills and tools
7. Education and credentials
8. Contact

## Run locally

### Prerequisites

- Node.js 24
- pnpm

### Setup

From the repository root:

```bash
pnpm install
pnpm --filter @workspace/nagini-portfolio run dev
```

The portfolio source is in `artifacts/nagini-portfolio`. Vite serves the development site using the port configured for this artifact.

### Type-check

Run the workspace type-check from the repository root:

```bash
pnpm run typecheck
```

### Production build

Build the portfolio artifact with its configured environment values:

```bash
PORT=23138 BASE_PATH=/ pnpm --filter @workspace/nagini-portfolio run build
```

The static production output is generated in `artifacts/nagini-portfolio/dist/public`.

## Contact

- **Email:** [gollavilli.nagini@gmail.com](mailto:gollavilli.nagini@gmail.com)
- **LinkedIn:** [linkedin.com/in/gollavilli-nagini-072372389](https://www.linkedin.com/in/gollavilli-nagini-072372389/)
- **GitHub:** [github.com/Nagini-gollavilli](https://github.com/Nagini-gollavilli)

## Privacy

This README contains public portfolio links and does not include API keys, secrets, or credentials.
