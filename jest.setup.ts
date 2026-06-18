import "@testing-library/jest-dom";
import { TextEncoder, TextDecoder } from "util";

// jsdom no expone TextEncoder/TextDecoder, que React Router v7 necesita.
Object.assign(global, { TextEncoder, TextDecoder });

// jsdom no implementa matchMedia, que react-hot-toast usa internamente.
Object.defineProperty(window, "matchMedia", {
  writable: true,
  value: (query: string) => ({
    matches: false,
    media: query,
    onchange: null,
    addEventListener: () => {},
    removeEventListener: () => {},
    addListener: () => {},
    removeListener: () => {},
    dispatchEvent: () => false,
  }),
});
