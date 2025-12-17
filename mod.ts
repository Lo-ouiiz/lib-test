/**
 * lib-test: Minimal testing framework for Deno and JS runtimes.
 *
 * Provides:
 * - describe(name, fn): group tests
 * - test(name, fn): define a test
 * - expect(value).toBe(expected): assertions
 * - run(): execute all registered tests
 *
 * ## Example
 * 'import { describe, test, expect, run } from "jsr:@lo-ouiiz/lib-test";'
 *
 * 'describe("Arithmetic", () => {'
 * '  test("addition", () => {'
 * '    expect(2 + 2).toBe(4);'
 * '  });'
 * '});'
 *
 * 'run();'
 */

type TestCase = {
  name: string;
  testFunction: () => void;
};

type TestSuite = {
  name: string;
  tests: TestCase[];
};

type Matcher = {
  toBe(expected: unknown): void;
};

const suites: TestSuite[] = [];
let currentSuite: TestSuite | null = null;

/**
 * Groups related tests into a suite.
 * @param name - Name of the test suite
 * @param testFunction - Function containing the tests
 */
export function describe(name: string, testFunction: () => void): void {
  const suite: TestSuite = { name, tests: [] };
  suites.push(suite);

  const previousSuite = currentSuite;
  currentSuite = suite;

  testFunction();

  currentSuite = previousSuite;
}

/**
 * Defines a single test case inside a suite.
 * @param name - Test case name
 * @param testFunction - Implementation of the test
 */
export function test(name: string, testFunction: () => void): void {
  if (!currentSuite) {
    throw new Error("test() must be called inside describe()");
  }

  currentSuite.tests.push({ name, testFunction });
}

/**
 * Creates an assertion object for a value.
 * @param received - Value to assert
 * @returns A matcher object with assertion methods
 */
export function expect(received: unknown): Matcher {
  return {
    toBe(expected: unknown): void {
      if (!Object.is(received, expected)) {
        throw new Error(
          `Expected ${JSON.stringify(received)} to be ${JSON.stringify(expected)}`
        );
      }
    }
  };
}

/**
 * Runs all registered test suites and prints results.
 * Throws an error if any test fails.
 */
export function run(): void {
  let passed = 0;
  let failed = 0;

  for (const suite of suites) {
    console.log(`\n📦 ${suite.name}`);

    for (const test of suite.tests) {
      try {
        test.testFunction();
        console.log(`  ✅ ${test.name}`);
        passed++;
      } catch (error) {
        console.log(`  ❌ ${test.name}`);
        console.error(
          `     ${error instanceof Error ? error.message : error}`
        );
        failed++;
      }
    }
  }

  console.log(`\n✔ ${passed} passed`);
  console.log(`✖ ${failed} failed`);

  if (failed > 0) {
    throw new Error(`${failed} tests failed`);
  }
}
