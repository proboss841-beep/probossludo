import test from "node:test";
import assert from "node:assert/strict";
import { userSearchConditions } from "../src/utils/userSearch.js";

test("user searches match case-insensitive names and escape regex characters", () => {
  const [name, phone] = userSearchConditions("A.B");

  assert.equal(name.name.test("a.b"), true);
  assert.equal(name.name.test("axb"), false);
  assert.equal(phone.phone.test("123A.B"), true);
});

test("formatted phone searches normalize spaces, punctuation, and the +91 prefix", () => {
  for (const query of ["98765 43210", "98765-43210", "+91 98765 43210"]) {
    const [, phone] = userSearchConditions(query);
    assert.equal(phone.phone.test("9876543210"), true, query);
  }
});

test("empty user searches do not add a filter", () => {
  assert.equal(userSearchConditions("  "), null);
});
