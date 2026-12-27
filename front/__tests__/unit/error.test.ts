import { describe, expect, it } from "vitest";
import { getErrorMessage } from "@/lib/error";
import { createApiError } from "../helpers";

const DEFAULT_MESSAGE = "Something went wrong, please try again!";

describe("getErrorMessage", () => {
  it("returns the message from the backend", () => {
    expect(getErrorMessage(createApiError(404, "User not found!"))).toBe(
      "User not found!",
    );
  });

  it("returns the default message when there is no backend message", () => {
    expect(getErrorMessage(createApiError(500))).toBe(DEFAULT_MESSAGE);
    expect(getErrorMessage(new Error("Network Error"))).toBe(DEFAULT_MESSAGE);
  });
});
