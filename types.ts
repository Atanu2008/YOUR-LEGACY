export interface UserInput {
  name: string;
  age: number;
  photo: File | null;
}

export interface GeneratedImage {
  age: number;
  src: string;
}

export interface OriginalImage {
    name: string;
    age: number;
    src: string;
}

// Fix: Add global type definition for html2canvas to fix TypeScript errors.
declare global {
  interface Window {
    html2canvas: any;
  }
}
