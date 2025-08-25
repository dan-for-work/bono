# 🌐 WIVO Finance Landing (Vite + React + Tailwind)

Современный лендинг для **WIVO Finance** с упором на доступность, скорость и SEO.

## 🚀 Стек технологий
- [Vite](https://vitejs.dev/) — сборка
- [React](https://react.dev/) — UI
- [Tailwind CSS](https://tailwindcss.com/) — стилизация
- [GSAP](https://greensock.com/gsap/) — анимации
- SEO оптимизация: мета-теги, Open Graph, robots.txt, sitemap

## 📂 Структура проекта

```bash
├── src
│   ├── components
│   │   └── icons
│   ├── sections
│   ├── animations
│   └── styles
└── public
    └── images
```

``sections``

Отдельный компонент для каждой секции с грамотной семантикой. Каждая секция обернута в тег ``<section>`` или ``<footer>``, имеет **id**, **aria-labeledby**, **aria-describedby**

Бонус - метрики Lighthouse

![Метрики](/assets/metrics.jpg)

``components``

Отдельные компоненты для важных повторяющихся частей - [хедер](src/components/Header.jsx), [вопросы](src/components/Question.jsx), [картинки](src/components/ResponsiveImage.jsx). Компоненты сделаны по принципам SOLID, имеют понятную структуру и пояснения важных моментов

``styles``

Все общие стили tailwind, включая адаптив - h1, a, p, nav и тд в [typography](src/styles/typography.css), и btn-primary, btn-secondary и тд в [buttons](src/styles/buttons.css)

Для текстовых тегов (``<h1>``, ``<p>``, ``<a>``) стили применяются автоматически, кроме body-m, link-s и тд. Для кнопок нужно ставить классы всегда

``animations``

Gsap анимации, вынесенные в отдельные хуки, что повышает читаемость кода в секциях и компонентах

``icons``

Все иконки, сделанные как react компоненты для большей гибкости настроек (``width``, ``fill``, ``stroke``) и экономии места.

``images``

Каждая картинка импортируется в 8 вариациях - **пк/мобильная** x **x1/x2** x **avif/png**. Все автоматически подтягивается через компонент [ResponsiveImage.jsx](src/components/ResponsiveImage.jsx) (в папке обязательно должны быть **все** 8 вариантов), также картинки разбиты по папкам соответственно их расположению по секциям: [glass-promo](public/images/main/glass) или [phone-screen](public/images/app/phone)

## 📺 Шейдер

В футере есть шейдер React Three Fiber, он виден только при ширине 1440+, описание работы в папке[LensEffect](src/components/LensEffect)

![Демонстрация шейдера](/assets/shader.gif)

## 📲 Деплой

[Netlify](https://glistening-axolotl-a17219.netlify.app/)

## 💻 Инструкции по запуску

```bash
    #Клонировать или скачать репозиторий
    git clone https://github.com/dan-for-work/bono.git

    #Перейти в папку проекта
    cd bono

    #Установить зависимости
    npm install

    #Запустить веб-сервер
    npm run dev
```