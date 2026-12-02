# e2e test.each line repro

[e2e](https://github.com/e2e-inc/e2e) locates the rows of a `test.each` or `test.for` table at the line of `])(`, the second call, instead of the line `test.each(` opens on. When the rows span several lines, as in the [`test.each` reference](https://github.com/e2e-inc/e2e/blob/main/docs/reference/test.mdx), a `file:line` positional on the `test.each(` line selects nothing.

[`tests/each.e2e.ts`](tests/each.e2e.ts) holds a `test.each` table (line 3), a `test.for` table (line 8), and a plain `test(` written over several lines (line 13). The config uses an engine that opens nothing, so no browser is needed.

```sh
npm install
npx e2e list tests/each.e2e.ts:3
```

Expected: the two `ships ...` rows. On `e2e@0.26.0`:

```text
$ npx e2e list tests/each.e2e.ts:3
NO_TESTS: 5 tests were collected but none is runnable: 5 not declared at a line a positional named: tests/each.e2e.ts:3 names no test (declared at lines 6, 6, 11, 11, 13); pass --pass-with-no-tests to allow this
$ npx e2e list tests/each.e2e.ts:6
tests/each.e2e.ts › ships standard for 5.00 [none]
tests/each.e2e.ts › ships express for 15.00 [none]
$ npx e2e list tests/each.e2e.ts:8
NO_TESTS: 5 tests were collected but none is runnable: 5 not declared at a line a positional named: tests/each.e2e.ts:8 names no test (declared at lines 6, 6, 11, 11, 13); pass --pass-with-no-tests to allow this
$ npx e2e list tests/each.e2e.ts:11
tests/each.e2e.ts › upgrades from Free [none]
tests/each.e2e.ts › upgrades from Pro [none]
$ npx e2e list tests/each.e2e.ts:13
tests/each.e2e.ts › a plain test written over several lines [none]
```

The plain multi-line `test(` is found at the line it opens on (13). The report's `source` for the rows is line 6 and line 11 (`npx e2e list --reporter json tests/each.e2e.ts`).
