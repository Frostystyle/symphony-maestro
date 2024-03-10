import { expect, test } from "bun:test"

import { add } from "add"

test("example unit test", () => {
    expect(add(2, 2)).toBe(4)
});