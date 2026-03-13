import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        canvas: "#060816",
        ink: "#f5f1e8",
        ember: "#ff8a00",
        cyan: "#4ef2e0",
        rose: "#ff4d8d",
        storm: "#11182c",
        mist: "#95a3c7"
      },
      boxShadow: {
        glow: "0 0 0 1px rgba(255,255,255,0.08), 0 28px 90px rgba(8, 12, 29, 0.45)",
        neon: "0 0 40px rgba(78, 242, 224, 0.18)"
      },
      backgroundImage: {
        noise:
          "radial-gradient(circle at 20% 20%, rgba(255,138,0,0.18), transparent 25%), radial-gradient(circle at 80% 0%, rgba(78,242,224,0.14), transparent 28%), radial-gradient(circle at 50% 80%, rgba(255,77,141,0.14), transparent 32%)"
      }
    }
  },
  plugins: []
};

export default config;
