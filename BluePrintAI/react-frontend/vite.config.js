import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Standard Vite + React setup. No backend, no extra plugins —
// this project is UI only.
export default defineConfig({
  plugins: [react()],
});
