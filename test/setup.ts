import "@testing-library/jest-dom/vitest";
import { cleanup } from "@testing-library/react";
import { afterEach } from "vitest";

// Each test starts with no rendered UI and no saved follows or bookmarks.
afterEach(() => {
  cleanup();
  window.localStorage.clear();
});
