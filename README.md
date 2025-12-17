# test-suite

A minimal testing framework for Deno and other JavaScript runtimes.

## Installation

```
import { describe, test, expect, run } from "jsr:@ton-scope/test-suite";
```

## Usage

```
import { describe, test, expect, run } from "jsr:@ton-scope/test-suite";

describe("Arithmetic Operations", () => {
  test("should add numbers", () => {
    expect(2 + 3).toBe(5);
  });
});

run();
```

## Features

- `describe` to group tests
- `test` to define a test case
- `expect(...).toBe(...)` for assertions
- `run` to execute all tests
