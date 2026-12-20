// jsdom tidak punya IntersectionObserver, padahal animasi scroll memakainya.
class IntersectionObserverStub {
  observe() {}
  unobserve() {}
  disconnect() {}
}

globalThis.IntersectionObserver = IntersectionObserverStub as unknown as typeof IntersectionObserver
