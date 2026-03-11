import "@testing-library/jest-dom/vitest";

// recharts needs ResizeObserver which doesnt exist in test env
class MockResizeObserver {
  observe() {}
  unobserve() {}
  disconnect() {}
}
globalThis.ResizeObserver = MockResizeObserver as unknown as typeof ResizeObserver;
