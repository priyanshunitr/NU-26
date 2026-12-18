<p align="center">
  <h3 align="center">Project Armin</h3>

  <p align="center">
    Next.js web application monorepo managed with Turborepo and pnpm.
    <br />
    <br />
    <a href="https://github.com/dsc-nitr/Project-Armin/issues">Report Bugs</a>
    ·
    <a href="https://github.com/dsc-nitr/Project-Armin/issues">Add Features</a>
  </p>
</p>

<!-- TABLE OF CONTENTS -->
<details open="open">
  <summary>Table of Contents</summary>
  <ol>
    <li>
      <a href="#about-the-project">About The Project</a>
      <ul>
        <li><a href="#built-with">Built With</a></li>
      </ul>
    </li>
    <li>
      <a href="#getting-started">Getting Started</a>
      <ul>
        <li><a href="#prerequisites">Prerequisites</a></li>
        <li><a href="#running-the-project">Running the project</a></li>
        <li><a href="#project-structure">Project Structure</a></li>
      </ul>
    </li>
    <li><a href="#scripts">Scripts</a></li>
  </ol>
</details>

## About The Project

Project Armin is a Next.js web application structured as a Turborepo + pnpm monorepo with shared UI components, shared TypeScript types and Zod schemas, and unified linting, formatting, and TypeScript configurations.

### Built With

- [React 19](https://react.dev/) - Frontend library
- [Next.js 16](https://nextjs.org/) - React framework
- [TypeScript 5](https://www.typescriptlang.org/) - Type safety
- [Tailwind CSS 4](https://tailwindcss.com/) - Styling
- [Turborepo](https://turbo.build/repo) - Monorepo build system
- [pnpm](https://pnpm.io/) - Package manager
- [Zod](https://zod.dev/) - Schema validation
- [ESLint](https://eslint.org/) & [Prettier](https://prettier.io/) - Linting and formatting
- [Husky](https://typicode.github.io/husky/) & [lint-staged](https://github.com/lint-staged/lint-staged) - Pre-commit hooks

## Getting Started

To set up the project locally, follow the steps below.

### Prerequisites

- [Node.js](https://nodejs.org/en/download/) (version 18 or higher)
- [pnpm](https://pnpm.io/installation) (version 10.25.0)

```sh
# Using Corepack (recommended)
corepack enable
corepack prepare pnpm@10.25.0 --activate

# Verify versions
node --version
pnpm --version
```

### Running the project

This is a monorepo managed with Turborepo and pnpm workspaces. Use **pnpm** rather than npm or yarn.

```sh
# Install dependencies
pnpm install

# Run the web app in development mode (http://localhost:3000)
pnpm dev

# Or run the web app directly via filter
pnpm --filter web dev
```

### Project Structure

```text
Project-Armin/
├── .husky/                   # Git pre-commit hooks
├── .vscode/                  # Editor workspace settings
├── apps/
│   └── web/                  # Main web application (Next.js)
├── packages/
│   ├── eslint-config/        # Shared ESLint flat configs
│   ├── shared-types/         # Shared TypeScript types & Zod schemas
│   ├── typescript-config/    # Shared TypeScript configs
│   └── ui/                   # Shared UI components
├── eslint.config.js          # Root ESLint configuration
├── pnpm-workspace.yaml       # pnpm workspace definition
└── turbo.json                # Turborepo pipeline configuration
```

## Scripts

```sh
# Start development server
pnpm dev

# Build for production
pnpm build

# Lint all packages
pnpm lint

# Type check all packages
pnpm typecheck

# Format code with Prettier
pnpm format

# Check formatting without writing
pnpm format:check
```
