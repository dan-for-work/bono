// перечисления FontSize
enum FontSize {
  'XXS' = "12px",
  'XS' = "14px",
  'SMALL' = "16px",
  'STANDART' = "18px",
  'LARGE' = "24px",
  'XL' = "48px",
  'XXL' = "60px",
  '3XL' = "72px",
  '4XL' = "96px",
}

// перечисления LineHeight
enum LineHeight {
  "TIGHT" = "94%",
  "NORMAL" = "135%",
  "LOOSE" = "150%",
  "CAPTIONMOBILE" = "140%",
  "H3DESKTOP" = "130%",
}

/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },  
      colors: {
        // Палитра цветов
        'black30': '#0000004D',
        'lightBlack': '#131314',
        'white60': '#EDF5FF99',
        'gray': '#303236',
        'white30': '#EDF5FF4D',
        'lightGray': '#303236',
        'white20': '#EDF5FF33',
        'white10': '#EDF5FF1A',
        'text': '#85888F',
        'gradientFrom': '#85888F',
        'gradientTo': '#9DA3AB',
      },
      fontSize: {
        /* Мобильные размеры шрифтов */
        'h1': [FontSize.XXL, LineHeight.TIGHT],
        'h2': [FontSize.XL, LineHeight.TIGHT],
        'h3': [FontSize.STANDART, LineHeight.NORMAL],
        'p':  [FontSize.STANDART, LineHeight.NORMAL],
        'body-m': [FontSize.STANDART, LineHeight.NORMAL],
        'body-s': [FontSize.XS, LineHeight.LOOSE],
        'link-m': [FontSize.STANDART, LineHeight.NORMAL],
        'link-s': [FontSize.XS, LineHeight.NORMAL],
        'nav-link': [FontSize.XXL, LineHeight.TIGHT],
        'caption': [FontSize.SMALL, LineHeight.CAPTIONMOBILE],
        'disclaimer': [FontSize.XXS, LineHeight.LOOSE],

        /* Десктопные размеры шрифтов */
        'h1-xl': [FontSize["4XL"], LineHeight.TIGHT],
        'h2-xl': [FontSize["3XL"], LineHeight.TIGHT],
        'h3-xl': [FontSize.LARGE, LineHeight.H3DESKTOP],
        'p-xl':  [FontSize.STANDART, LineHeight.NORMAL],
        'body-m-xl': [FontSize.STANDART, LineHeight.NORMAL],
        'body-s-xl': [FontSize.XS, LineHeight.LOOSE],
        'link-m-xl': [FontSize.STANDART, LineHeight.NORMAL],
        'link-s-xl': [FontSize.XS, LineHeight.NORMAL],
        'nav-link-xl': [FontSize.STANDART, LineHeight.NORMAL],
        'caption-xl': [FontSize.SMALL, LineHeight.LOOSE],
        'disclaimer-xl': [FontSize.XS, LineHeight.LOOSE],
      },
      screens: {
        // Брейкпоинт на 1440px
        xl: '1440px',
      },
      keyframes: {
        // Анимация бегущей строки
        marquee: {
          "0%": { transform: "translateX(0%)" },
          "100%": { transform: "translateX(-50%)" },
        },
        // Анимация опускания шторки меню
        "slide-down": {
          "0%": { transform: "translateY(-100%)" },
          "100%": { transform: "translateY(0)" },
        },
        // Анимация поднятия шторки меню
        "slide-up": {
          "0%": { transform: "translateY(0)" },
          "100%": { transform: "translateY(-100%)" },
        },
        // Анимация появления объекта
        "fade-in": {
          "0%": { opacity: 0, transform: "translateY(-10px)" },
          "100%": { opacity: 1, transform: "translateY(0)" },
        },
        // Анимация исчезания объекта
        "fade-out": {
          "0%": { opacity: 1, transform: "translateY(0)" },
          "100%": { opacity: 0, transform: "translateY(-10px)" },
        },
        "accordion-down": {
          from: { maxHeight: "0", opacity: "0" },
          to: { maxHeight: "500px", opacity: "1" },
        },
        "accordion-up": {
          from: { maxHeight: "500px", opacity: "1" },
          to: { maxHeight: "0", opacity: "0" },
        },
        "rotate-down": {
          from: { transform: "rotate(0deg)" },
          to: { transform: "rotate(180deg)" },
        },
        "rotate-up": {
          from: { transform: "rotate(180deg)" },
          to: { transform: "rotate(0deg)" },
        },
      },
      animation: {
        // 100 секунд для плавности
        marquee: "marquee 100s linear infinite",
        // опускание шторки
        "slide-down": "slide-down 0.4s ease-out forwards",
        // поднятие шторки, чуть дольше чем опускание для корректного исчезновения пунктов меню
        "slide-up": "slide-up 0.8s ease-in forwards",
        // появление
        "fade-in": "fade-in 0.4s ease-out forwards",
        // исчезание
        "fade-out": "fade-out 0.4s ease-in forwards",
        "accordion-down": "accordion-down 0.3s ease-out forwards",
        "accordion-up": "accordion-up 0.3s ease-in forwards",
        "rotate-down": "rotate-down 0.3s ease-out forwards",
        "rotate-up": "rotate-up 0.3s ease-in forwards",
      },

    },
  },
  plugins: [],
}

