/** Bootstrap ships no types; these declare only the parts we call. */
declare module 'bootstrap/js/dist/collapse' {
  export default class Collapse {
    static getOrCreateInstance(element: Element): Collapse;
    hide(): void;
  }
}

declare module 'bootstrap/js/dist/modal' {
  export default class Modal {
    static getOrCreateInstance(element: Element): Modal;
    show(): void;
  }
}

/** Works through data-bs-* attributes once it is loaded. */
declare module 'bootstrap/js/dist/carousel';
