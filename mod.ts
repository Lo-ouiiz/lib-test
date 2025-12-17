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

export function describe(name: string, testFunction: () => void): void {
  const suite: TestSuite = { name, tests: [] };
  suites.push(suite);

  const previousSuite = currentSuite;
  currentSuite = suite;

  testFunction();

  currentSuite = previousSuite;
}

export function test(name: string, testFunction: () => void): void {
  if (!currentSuite) {
    throw new Error("test() must be called inside describe()");
  }

  currentSuite.tests.push({ name, testFunction });
}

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
