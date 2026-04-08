/** @type {import('tailwindcss').Config} */
export default {

content: [

"./index.html",

"./src/**/*.{js,ts,jsx,tsx}",

],

theme: {

extend: {

colors:{
primary:"#22d3ee",
glass:"rgba(255,255,255,0.08)"
},

boxShadow:{
glass:"0 8px 32px rgba(0,0,0,0.37)"
}

},

},

plugins: [],

}