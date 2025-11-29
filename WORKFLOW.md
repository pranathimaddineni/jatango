# Git Workflow Guide

## Overview
This project uses the GitFlow Workflow with the following branches:
- `main`: Production-ready code.
- `develop`: Integration branch for features.
- `feature/*`: Isolated branches for new features or non-urgent bug fixes.
- `hotfix/*`: Emergency fixes for production issues.
- `release/*`: Preparation branches for upcoming releases.

## Branch Guidelines
- **Feature Branches**:
  - Start from: `develop`
  - Naming: `feature/[Jira Issue Key]-short-description`
  - Merge into: `develop`

  #### Example:
  ```bash
  git checkout develop
  git checkout -b feature/add-login
  ```

- **Hotfix Branches**:
  - Start from: main
  - Naming: hotfix/short-description
  - Merge into: main and develop

  #### Example:
  ```bash
  Copy code
  git checkout main
  git checkout -b hotfix/fix-login-crash
  ```

- **Release Branches**:
  - Start From: `develop`
  - Naming: `release/version` (e.g., `release/v1.0.0`)
  - Purpose: The release branch is used to prepare a new production release. This is where final testing, bug fixes, and metadata updates (e.g., version numbers) are completed before deployment.

  #### Example:
  ```bash
  # Switch to the develop branch and ensure it is up to date
  git checkout develop
  git pull origin develop
  
  # Create a release branch from develop
  git checkout -b release/v1.0.0
  
  # Push the release branch to the remote repository
  git push origin release/v1.0.0
  ```

## Workflow Examples
- **Feature Development**:
  - Create a `feature/*` branch from `develop` i.e. `feature/JATANGO-1234-my-exciting-feature`.
    - Feature branches can also be bugs that don't require hot fixes i.e. `feature/JATANGO-4321-fix-contact-page-form`
  - Work on the feature and commit changes.
  - Push the branch and create a pull request to `develop`.
  
- **Hotfix Process**:
  - Create a `hotfix/*` branch from `main` i.e. `hotfix/JATANGO-4567-fix-login`.
  - Fix the issue and test it.
  - Merge into `main` and deploy.
  - Merge into `develop` to ensure consistency.

- **Release Process**:
  - Create a `release/*` branch from `develop`, e.g., `release/v1.0.0`.
    - When a set of features is stable and ready for production, create the release candidate branch
  - Finalize and deploy the release to staging/UAT environment:
    - Fix minor bugs, update version numbers, and perform testing.
  - Merge into `main` to prepare for production deployment.
  - Tag the release in `main` for tracking (e.g., `v1.0.0`).
  - Deploy `main` to the production environment.
  - Merge the release branch into `develop` to ensure all fixes and changes are reflected in future development.
  - Delete the `release/*` branch from both local and remote repositories.

## Best Practices
  - Use meaningful branch names.
  - Test thoroughly before merging.
  - Keep hotfixes focused and minimal.
