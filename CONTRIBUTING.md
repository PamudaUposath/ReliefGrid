# Contributing to ReliefGrid

Thank you for your interest in contributing to ReliefGrid.

## Code of Conduct

Please be respectful and constructive in all interactions.

## Getting Started

1. Fork the repository.
2. Create a feature branch: `git checkout -b feature/my-feature`.
3. Install dependencies: `npm install --legacy-peer-deps`.
4. Make your changes following the guidelines below.
5. Run tests: `npm run test`.
6. Run type checking: `npm run type-check`.
7. Run linting: `npm run lint`.
8. Commit with a clear message.
9. Open a pull request.

## Development Guidelines

- Follow existing TypeScript strict mode conventions.
- Write unit tests for new matching engine logic.
- Do not store secrets in code or `.env` files committed to the repository.
- Follow the database migration rules: never edit applied migrations.
- Respect row-level security — do not add `USING (true)` on private data.
- Translate new user-facing strings into all three languages where possible.

## Translation Contributions

Translation files are in `public/locales/`. Sinhala and Tamil translations are particularly valued. Please note that translations have not been professionally validated.

## Reporting Bugs

For security vulnerabilities, see [SECURITY.md](./SECURITY.md). For other bugs, open a GitHub issue with:
- Steps to reproduce
- Expected vs actual behaviour
- Browser/OS information
