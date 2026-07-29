/// <reference types="vite/client" />

// Several project photos were exported with an uppercase .JPG extension.
// Vite's own ambient types only declare the lowercase '*.jpg', so these
// imports resolve fine at build time but show as type errors in editors
// without this declaration.
declare module "*.JPG" {
  const src: string;
  export default src;
}
