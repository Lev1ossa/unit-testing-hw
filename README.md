# Promo Code Unit Testing

## Project Purpose

This project demonstrates unit testing in JavaScript using Mocha and Chai.

The main goal is to verify the behavior of a promo code validation function
using smoke testing, positive and negative testing, boundary value analysis,
equivalence classes, and robustness testing.

## Business Logic

The `validatePromoCode` function validates the format of a promo code entered
by a customer during checkout in an online store.

The function allows the application to reject incorrectly formatted promo
codes before performing further validation.

The function does not check whether a promo code exists, has expired, or
can be applied to a specific order.

## Function Specification

### Input

`validatePromoCode(promoCode)`

- `promoCode` - the value to be validated.

### Output

The function returns a boolean value:

- `true` - the promo code satisfies all business rules.
- `false` - the promo code violates at least one business rule.

### Business Rules

1. The promo code must be a string.
2. The minimum length is 6 characters.
3. The maximum length is 12 characters.
4. Only uppercase Latin letters (A-Z), digits (0-9), and hyphens are allowed.
5. The promo code must not start or end with a hyphen.
6. Consecutive hyphens are not allowed.
7. Invalid data types must be rejected without throwing an exception.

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

The test suite contains 21 automated unit tests divided into two main groups:
Smoke Testing and Domain Testing.

### Smoke Testing

Three tests verify the basic functionality:

- Acceptance of a valid promo code.
- Rejection of lowercase letters.
- Rejection of a short promo code.

### Domain Testing

Domain testing includes 18 tests divided into four categories.

#### Positive Testing

Two tests verify valid input:

- Promo code containing only digits.
- Promo code containing separated hyphens.

#### Negative Testing

Six tests verify invalid input:

- Empty string.
- Spaces.
- Forbidden characters.
- Leading hyphen.
- Trailing hyphen.
- Consecutive hyphens.

#### Boundary Value Analysis

Six tests verify the minimum and maximum allowed lengths.

| Length | Expected Output |
| ------ | --------------- |
| 5      | `false`         |
| 6      | `true`          |
| 7      | `true`          |
| 11     | `true`          |
| 12     | `true`          |
| 13     | `false`         |

Both boundaries and their neighboring values are tested.

#### Robustness Testing

Four tests verify that invalid data types are rejected without throwing
exceptions:

- Number.
- Null.
- Undefined.
- Array.

## Testing Techniques

### Equivalence Class Partitioning

Input values are divided into valid and invalid equivalence classes
based on their length, character composition, format, and data type.

### Lifecycle Hooks

The `beforeEach` hook initializes a valid promo code before every
negative test.

Each negative test modifies the initial value to violate a specific
business rule.

This ensures that every negative test starts with the same input
and does not depend on previous tests.

### Dynamic Test Generation

Negative tests, boundary tests, and robustness tests are generated
dynamically from arrays of test cases using `forEach`.

This approach reduces code duplication and makes the test suite easier
to maintain and extend.

## Technologies

- JavaScript (ES Modules)
- Node.js
- Mocha
- Chai
- npm
- Git

## Project Structure

```text
hw1/
├── src/
│   └── validatePromoCode.js
├── test/
│   └── validatePromoCode.test.js
├── .gitignore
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

## Running Tests

Run all unit tests:

```bash
npm test
```

Run only smoke tests:

```bash
npm test -- --grep "Smoke testing"
```

Run only domain tests:

```bash
npm test -- --grep "Domain testing"
```

Run only boundary tests:

```bash
npm test -- --grep "Boundary value analysis"
```

Run only robustness tests:

```bash
npm test -- --grep "Robustness testing"
```

## Expected Test Results

| Test Category           | Number of Tests |
| ----------------------- | --------------- |
| Smoke Testing           | 3               |
| Positive Testing        | 2               |
| Negative Testing        | 6               |
| Boundary Value Analysis | 6               |
| Robustness Testing      | 4               |
| Total                   | 21              |

All 21 tests are expected to pass.
