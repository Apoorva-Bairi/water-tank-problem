
const test = require("node:test");
const assert = require("node:assert/strict");
const { calculateWater } = require("./water");

test("Assignment example returns 18 units", () => {
  const result = calculateWater(
    [0, 4, 0, 0, 0, 6, 0, 6, 4, 0]
  );

  assert.equal(result.total, 18);

  assert.deepEqual(
    result.water,
    [0, 0, 4, 4, 4, 0, 6, 0, 0, 0]
  );
});

test("Empty input returns zero", () => {
  assert.equal(calculateWater([]).total, 0);
});

test("Single block returns zero", () => {
  assert.equal(calculateWater([5]).total, 0);
});

test("Two blocks cannot trap water", () => {
  assert.equal(calculateWater([3, 5]).total, 0);
});

test("Ascending heights return zero", () => {
  assert.equal(calculateWater([1, 2, 3, 4]).total, 0);
});

test("Descending heights return zero", () => {
  assert.equal(calculateWater([4, 3, 2, 1]).total, 0);
});

test("Equal heights return zero", () => {
  assert.equal(calculateWater([4, 4, 4]).total, 0);
});

test("Simple valley traps three units", () => {
  assert.equal(calculateWater([3, 0, 3]).total, 3);
});

test("Multiple valleys trap six units", () => {
  assert.equal(
    calculateWater([0, 1, 0, 2, 1, 0, 1, 3, 2, 1, 2, 1]).total,
    6
  );
});

test("Reject negative heights", () => {
  assert.throws(() => calculateWater([2, -1, 3]));
});

test("Reject decimal heights", () => {
  assert.throws(() => calculateWater([2, 1.5, 3]));
});

test("Reject non-numeric heights", () => {
  assert.throws(() => calculateWater([2, "3", 4]));
});

test("Reject non-array input", () => {
  assert.throws(() => calculateWater(null));
});
