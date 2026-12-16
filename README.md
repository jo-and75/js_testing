# js_testing 
# Testing Practice

Five small JavaScript functions, each written test-first with [Jest](https://jestjs.io/). This is the "Testing Basics" project from [The Odin Project](https://www.theodinproject.com/) JavaScript course.

The goal was to practise the loop of writing tests, watching them fail, and then writing just enough code to make them pass.

## What's included

| Function | What it does | Example |
|---|---|---|
| `capitalize(str)` | Returns the string with its first character capitalized | `capitalize('alpha')` → `'Alpha'` |
| `reverseString(str)` | Returns the string reversed | `reverseString('abc')` → `'cba'` |
| `calculator` | Object with `add`, `subtract`, `multiply` and `divide`, each taking two numbers | `calculator.add(2, 3)` → `5` |
| `caesarCipher(str, shift)` | Shifts each letter by `shift`, wrapping from `z` to `a`, preserving case, leaving non-letters alone | `caesarCipher('Hello, World!', 3)` → `'Khoor, Zruog!'` |
| `analyzeArray(arr)` | Returns `average`, `min`, `max` and `length` of an array of numbers | `analyzeArray([1, 8, 3, 4, 2, 6])` → `{ average: 4, min: 1, max: 8, length: 6 }` |

## Project structure

```
.
├── src/
│   ├── capitalize.js
│   ├── reverseString.js
│   ├── calculator.js
│   ├── caesarCipher.js
│   └── analyzeArray.js
├── test/
│   ├── capitalize.test.js
│   ├── reverseString.test.js
│   ├── calculator.test.js
│   ├── caesarCipher.test.js
│   └── analyzeArray.test.js
├── babel.config.js
└── package.json
```
<!-- Adjust the file names above to match your repo. -->

## Getting started

```bash
git clone <your-repo-url>
cd <your-repo-folder>
npm install
```

## Running the tests

```bash
npm test                          # run every test file
npm test -- capitalize            # run only files whose path matches "capitalize"
npm test -- --watch               # re-run on every save
npm test -- -t "empty string"     # run only tests whose name matches
```
<!-- Check that "test": "jest" is in the scripts section of package.json. -->

## Why Babel is here

My source files use ES module syntax (`import` and `export`), but Jest's own support for ES modules is still experimental. Babel (through `babel-jest` and `@babel/preset-env`) converts the code to CommonJS before Jest runs it, so I can keep writing normal `import` and `export` statements.


## What I learned

- **How a Jest test is built.** `test(name, fn)` defines one case, `expect(value)` wraps what I'm checking, and a matcher decides pass or fail by throwing when it isn't satisfied. `describe` groups the tests for one function so the output reads clearly.
- **Choosing the right matcher matters.** I used `toMatch` first, and three tests passed against a function that always returned `'alpha'`, because `toMatch` with a string checks whether the text is *contained* in the result. Switching to `toBe` made the tests exact. Objects and arrays need `toEqual`, since two separate objects with the same contents are not identical.
- **Check that a test can fail.** Running the suite against a deliberately wrong function before writing the real one shows whether the tests are checking anything.
- **Test names should describe the rule**, not the input. The name is what you see when a test fails.
- **Edge cases are decisions.** Empty strings, leading spaces, non-letter characters, and invalid input all need a deliberate answer, and the tests are where those answers get written down.
- **Relative import paths** are resolved from the folder of the file containing the import. After I moved my code into `src/` and my tests into `test/`, the import in the tests had to become `../src/...`.
- **Only public functions need tests.** For `caesarCipher`, any helper functions are covered by testing the final function.

## Tech

- JavaScript (ES modules)
- [Jest](https://jestjs.io/) for testing
- [Babel](https://babeljs.io/) to convert ES modules for Jest