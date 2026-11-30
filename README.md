# Promo Code Unit Testing

## Project Purpose

This project demonstrates JavaScript unit testing and automated
quality control using Mocha, Chai, Babel, ESLint, c8, Husky,
Mochawesome, and GitHub Actions.

Practice Task 1 focuses on unit testing techniques.
Practice Task 2 extends the project with test infrastructure,
code coverage, and automated quality checks.

## Business Logic

The `validatePromoCode` function validates the format of a promo
code entered by a customer during checkout in an online store.

The function does not check whether a promo code exists,
has expired, or can be applied to a specific order.

## Function Specification

### Input

`validatePromoCode(promoCode)`

- `promoCode` - the value to be validated.

### Output

- `true` - the promo code satisfies all business rules.
- `false` - the promo code violates at least one business rule.

### Business Rules

1. The promo code must be a string.
2. The minimum length is 6 characters.
3. The maximum length is 12 characters.
4. Only uppercase Latin letters (A-Z), digits (0-9), and
   hyphens are allowed.
5. The promo code must not start or end with a hyphen.
6. Consecutive hyphens are not allowed.
7. Invalid data types must be rejected without throwing
   an exception.

### Examples

| Input          | Expected Output | Description         |
| -------------- | --------------- | ------------------- |
| `"SUMMER25"`   | `true`          | Valid promo code    |
| `"12345678"`   | `true`          | Digits only         |
| `"SALE-20-26"` | `true`          | Separated hyphens   |
| `"summer25"`   | `false`         | Lowercase letters   |
| `"VIP1"`       | `false`         | Too short           |
| `"SALE 2026"`  | `false`         | Contains a space    |
| `"SALE--2026"` | `false`         | Consecutive hyphens |
| `""`           | `false`         | Empty string        |
| `12345678`     | `false`         | Invalid data type   |
| `null`         | `false`         | Invalid data type   |

## Test Suite

The test suite contains 31 automated unit tests.

| Test Category           | Number of Tests |
| ----------------------- | --------------: |
| Smoke Testing           |               3 |
| Positive Testing        |               4 |
| Negative Testing        |              10 |
| Boundary Value Analysis |               6 |
| Robustness Testing      |               8 |
| Total                   |              31 |

Practice Task 2 adds 10 tests to the original test suite.

The additional tests cover valid hyphenated promo codes at
length boundaries, whitespace characters, non-Latin letters,
Unicode dashes, and additional invalid data types.

## Testing Techniques

- Smoke testing.
- Positive and negative testing.
- Equivalence class partitioning.
- Boundary value analysis.
- Robustness testing.
- Dynamic test generation.

The `beforeEach` hook initializes a valid promo code before
each negative test.

Parameterized test cases reduce code duplication and make
the test suite easier to maintain and extend.

## Technologies

| Tool           | Purpose                                 |
| -------------- | --------------------------------------- |
| JavaScript     | Application and test implementation     |
| Node.js        | JavaScript runtime                      |
| Mocha          | Unit test framework                     |
| Chai           | Assertion library                       |
| Babel          | JavaScript and ES Module transformation |
| Mochawesome    | HTML test reporting                     |
| ESLint         | Static code analysis                    |
| c8             | Code coverage measurement               |
| Husky          | Git pre-commit checks                   |
| GitHub Actions | Automated linting and testing           |

Source and test files use ES Module syntax.
Babel transforms ES Modules into CommonJS at runtime
using `@babel/register`.

## Project Structure

```text
unit-testing-hw/
├── .github/
│   └── workflows/
│       └── ci.yml
├── .husky/
│   └── pre-commit
├── src/
│   └── validatePromoCode.js
├── test/
│   └── validatePromoCode.test.js
├── .c8rc.json
├── .gitignore
├── babel.config.js
├── eslint.config.js
├── package.json
├── package-lock.json
└── README.md
```

## Installation

Node.js 22.12.0 or later is required.

Install project dependencies:

```bash
npm ci
```

Husky is initialized automatically by the prepare script.

## Available Scripts

| Command                  | Description                                    |
| ------------------------ | ---------------------------------------------- |
| `npm test`               | Run all unit tests and generate an HTML report |
| `npm run lint`           | Check the project for code quality issues      |
| `npm run lint:fix`       | Automatically fix supported lint issues        |
| `npm run coverage`       | Run tests and generate coverage reports        |
| `npm run coverage:check` | Validate coverage thresholds                   |
| `npm run prepare`        | Initialize Husky Git hooks                     |

## Running Specific Tests

Run smoke tests:

```bash
npm test -- --grep "Smoke testing"
```

Run domain tests:

```bash
npm test -- --grep "Domain testing"
```

Run boundary tests:

```bash
npm test -- --grep "Boundary value analysis"
```

Run robustness tests:

```bash
npm test -- --grep "Robustness testing"
```

## Test Reports

Run all tests:

```bash
npm test
```

The Mochawesome HTML report is generated at:

`reports/mochawesome.html`

## Code Coverage

Generate coverage reports:

```bash
npm run coverage
```

Validate coverage thresholds:

```bash
npm run coverage:check
```

Coverage is measured for all JavaScript files in `src/`.

### Coverage Results

| Metric     | Required | Actual |
| ---------- | -------: | -----: |
| Statements |        - |   100% |
| Lines      |      80% |   100% |
| Functions  |      80% |   100% |
| Branches   |      80% |   100% |

The HTML coverage report is generated at:

`coverage/index.html`

The coverage check fails if any required metric is below 80%.

## Pre-commit Checks

Husky automatically runs the following commands before commits:

```bash
npm run lint && npm run test
```

A commit is blocked if linting or unit testing fails.

## GitHub Actions CI/CD

The workflow is defined in `.github/workflows/ci.yml`.

It runs automatically on pushes to any branch and when
a pull request is opened, updated, or reopened.

The workflow consists of two sequential jobs:

1. Lint - runs ESLint.
2. Test - runs unit tests, generates coverage reports,
   and validates coverage thresholds.

Both jobs use Node.js 22 and install dependencies with `npm ci`.

The Test job runs only if the Lint job succeeds.
A failed check causes the workflow to fail.

Test and coverage reports are available as workflow artifacts
under the name `test-reports` for 30 days.

Workflow results are available in the Actions tab of the
GitHub repository.

## Expected Results

- All 31 unit tests pass.
- ESLint reports zero errors and warnings.
- Lines, functions, and branches coverage is at least 80%.
- Husky blocks commits containing lint or test errors.
- Both GitHub Actions jobs pass.

Generated reports, coverage files, and dependencies
are excluded from the Git repository.
