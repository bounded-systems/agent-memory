import { test } from "node:test";
import assert from "node:assert/strict";
import { escapeLike } from "../src/memory.ts";

test("escapeLike leaves an ordinary word unchanged", () => {
  assert.equal(escapeLike("keeper"), "keeper");
});

test("escapeLike escapes percent, underscore and the backslash escape character", () => {
  assert.equal(escapeLike("%"), "\\%");
  assert.equal(escapeLike("_"), "\\_");
  assert.equal(escapeLike("\\"), "\\\\");
  assert.equal(escapeLike("50%_off\\x"), "50\\%\\_off\\\\x");
});
