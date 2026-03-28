/// <reference types="vite/client" />

// Declare the virtual figma:asset module so TypeScript doesn't complain
declare module 'figma:asset/*' {
  const src: string;
  export default src;
}
