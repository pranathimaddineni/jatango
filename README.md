# Infinity Web
Infinity is the primary frontend web application for Jatango.

## Technologies
- React v17
- Next.js v11
- Apollo Client v3
- Emotion v11
- Typescript v4.2
- GraphQL Codegen v2
- i18next v11

## Scripts
### `codegen`
Generates typescript definitions from the graphql schema `graphql/schema.graphqls` and any GraphQL queries/mutations located in `graphql`.

### `dev`
Starts the Next.js development server.

### `build`
Builds a production version of the application.

### `start`
Starts the cached production build.

### `lint`
Runs ESLint on the whole repository.

## Folder Structure
```
.
├── .next                   # Cached build files for the Next.js server (ignored)
├── graphql                 # All GraphQL source files
│   ├── fragments           # Common GraphQL fragment documents
│   ├── mutations           # GraphQL mutation documents
│   ├── queries             # GraphQL query documents
│   ├── subscriptions       # GraphQL subscription documents
│   └── schema.graphqls     # The GraphQL schema downloaded from the API server
├── public                  # Public Next.js assets to serve
│   ├── icons               # Icons for PWA apps and favicons
│   ├── locales             # i18next locales for internationalized pages
│   ├── browserconfig.xml   # The browser configuration for old MS Edge
│   └── manifest.json       # The PWA application manifest
├── src                     # All source files
│   ├── api                 # GraphQL hooks and functions for accessing the API
│   │   └── __generated__   # All generated type definitions for GraphQL queries/mutations
│   ├── components          # Standard reusable components for the application
│   ├── img                 # All images or SVG files imported by components
│   ├── layouts             # Standard screen layouts for pages
│   ├── lib                 # Library functions and utilities
│   │   ├── hooks           # Common hooks used throughout the application
│   │   ├── types           # Shared type definitions
│   │   ├── utils           # Standard utility functions
│   │   ├── apollo.ts       # The Apollo Client configuration
│   │   ├── auth.ts         # Authentication utility functions
│   │   └── cache.ts        # The Apollo Client in-memory cache configuration
│   ├── pages               # All pages in the application
│   └── ssr                 # Utilities and decorators for Server-Side Rendering
├── test                    # All tests in the project
├── .babelrc                # The Babel configuration for the project
├── .dockerignore           # Docker ignore file for deplying with docker
├── .env                    # The environment file
├── .gitattributes          # Git attributes file
├── .gitignore              # The gitignore file
├── .graphqlconfig          # GraphQL configuration for IDE plugins
├── .npmrc.docker           # npmrc file for docker builds
├── codegen.yml             # The GraphQL Codegen configuration
├── cypress.json            # Cypress configuration for testing
├── Dockerfile              # The Dockerfile
├── i18next.d.ts            # Type definitions for i18next TypeScript integration
├── jest.config.js          # The Jest testing configuration
├── next.config.js          # The Next.js server configuration
├── next-env.d.ts           # Next.js type definitions
├── next-i18next.config.js  # The next-i18next configuration
├── package.json            # The main package.json file
├── README.md               # The README file
├── template.env            # The .env file template
├── tsconfig.json           # THe primary tsconfig file
└── yarn.lock               # Yarn lockfile
```
