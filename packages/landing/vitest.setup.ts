import '@testing-library/jest-dom/vitest';

if (typeof window !== 'undefined') {
  const w = window as unknown as Record<string, unknown>;
  if (!w.IntersectionObserver) {
    w.IntersectionObserver = class {
      observe() {}
      unobserve() {}
      disconnect() {}
      takeRecords() {
        return [];
      }
    };
  }
  if (!Element.prototype.scrollTo) {
    Element.prototype.scrollTo = () => undefined;
  }
}
