import { formatColones, formatHours, parseSavingsNumber, savingsEstimate } from "./savingsEstimate";

test("savings math uses only the visitor's inputs", () => {
  expect(
    savingsEstimate({ dailyHours: 2, daysPerMonth: 20, hourlyValue: 10, recoverablePercent: 50 })
  ).toEqual({ hoursPerMonth: 20, monthlyValue: 200, annualValue: 2400 });
  expect(formatHours(20)).toBe("20");
  expect(formatHours(1.25)).toBe("1.3");
});

test("blank, invalid, negative, and percent over 100 do not invent a result", () => {
  expect(parseSavingsNumber("")).toBeNull();
  expect(parseSavingsNumber("—")).toBeNull();
  expect(parseSavingsNumber("-2")).toBeNull();
  expect(parseSavingsNumber("1,5")).toBe(1.5);
  expect(
    savingsEstimate({ dailyHours: 1, daysPerMonth: 1, hourlyValue: 1, recoverablePercent: 101 })
  ).toBeNull();
  expect(
    savingsEstimate({ dailyHours: -1, daysPerMonth: 1, hourlyValue: 1, recoverablePercent: 10 })
  ).toBeNull();
});

test("colones formatting is only a function of the calculated number", () => {
  expect(formatColones(200)).toMatch(/200/);
  expect(formatColones(200)).toMatch(/₡|CRC/);
});
