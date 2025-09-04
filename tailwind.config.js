/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          50:"#eef9ff",100:"#d9f1ff",200:"#b9e6ff",300:"#8dd7ff",
          400:"#5cc2ff",500:"#2aa7ff",600:"#0a88e6",700:"#006bb8",
          800:"#035991",900:"#084a75"
        }
      },
      boxShadow:{ soft:"0 10px 25px -10px rgb(0 0 0 / 0.25)" },
      fontFamily:{ sans:["Inter","system-ui","Arial","sans-serif"] }
    },
  },
  plugins: [],
}
