import { formatMinute, formatName, formatScore } from "./02-format";

describe("formatMinute", () => {
  it("formats a plain minute", () => {
    expect(formatMinute(45)).toBe("45'");
  });

  it("adds added time", () => {
    expect(formatMinute(45, 2)).toBe("45+2'");
  });

  it("hides zero added time", () => {
    expect(formatMinute(90, 0)).toBe("90'");
  });
});

describe("formatScore", () => {
  it("uses '-' by default", () => {
    expect(formatScore(2, 1)).toBe("2-1");
  });

  it("accepts a custom separator", () => {
    expect(formatScore(2, 1, " : ")).toBe("2 : 1");
  });
});

describe("formatName", () => {
  it("shows the full name by default", () => {
    expect(formatName("Ana", "Morgan")).toBe("Ana Morgan");
  });

  it("shortens the first name when asked", () => {
    expect(formatName("Ana", "Morgan", true)).toBe("A. Morgan");
  });
});
