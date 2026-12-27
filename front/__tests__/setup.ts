import "@testing-library/jest-dom/vitest";
import { cleanup } from "@testing-library/react";
import { afterEach, vi } from "vitest";

vi.mock("next/navigation", async () => {
  const { router } = await import("./helpers");

  return {
    useRouter: () => router,
    useSearchParams: () => new URLSearchParams("email=nika@test.com"),
    redirect: vi.fn((url: string) => {
      throw new Error(`redirect ${url}`);
    }),
    notFound: vi.fn(() => {
      throw new Error("not found");
    }),
  };
});

vi.mock("next-auth/react", () => ({
  useSession: () => ({ data: { accessToken: "test-token" } }),
  signIn: vi.fn(),
  signOut: vi.fn(),
}));

HTMLDialogElement.prototype.showModal = function () {
  this.open = true;
};

HTMLDialogElement.prototype.close = function () {
  this.open = false;
  this.dispatchEvent(new Event("close"));
};

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
  vi.clearAllMocks();
  vi.useRealTimers();
});
