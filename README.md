# Next.js & Formspree Template

A simple and modern contact form built with Next.js and integrated with [Formspree](https://formspree.io) for easy form submission handling.

## Overview

This project provides a ready-to-use contact form template with client-side validation and Formspree integration. It's designed to be a clean, minimal example that developers can use as a reference or starting point for their own projects.

### Features

- Clean and responsive contact form UI
- Client-side form validation (required fields and email format)
- Formspree integration for backend form handling

## Tech Stack

- **Framework**: Next.js 16
- **Runtime**: React 19
- **Language**: TypeScript
- **Form Service**: @formspree/react

## Project Structure

```
next-formspree-template/
├── app/
│   ├── components/
│   │   └── ContactForm.tsx   # Contact form component with validation
│   ├── favicon.ico           # Site favicon
│   ├── globals.css           # Global styles
│   ├── layout.tsx            # Root layout
│   └── page.tsx              # Home page
├── public/                   # Static assets
├── .env.example              # Environment variables example
├── next.config.ts            # Next.js configuration
├── package.json              # Dependencies and scripts
└── tsconfig.json             # TypeScript configuration
```

## Getting Started

### Prerequisites

- Node.js 18.x or later

### Installation

1. Clone the repository:

```bash
git clone <repository-url>
cd next-formspree-template
```

2. Install dependencies:

```bash
npm install
```

3. Set up environment variables:

```bash
cp .env.example .env.local
```

4. Edit `.env.local` and add your Formspree form ID:

```
NEXT_PUBLIC_FORM=your_form_id
```

### Formspree Setup

1. Go to [Formspree](https://formspree.io) and create an account
2. Create a new form
3. Copy your form ID (e.g., `xabcdefg`)
4. Add the form ID to your `.env.local` file

### Development

Start the development server:

```bash
npm run dev
```

### Production Build

Build for production:

```bash
npm run build
```

## Configuration

### Static Export

This project is configured for static export. The `next.config.ts` includes:

```typescript
const nextConfig: NextConfig = {
  output: "export",
};
```

This generates a fully static site, ready for deployment to any static hosting service.

## License

MIT

## One-Click Deployment

[![Deploy with EdgeOne Pages](https://cdnstatic.tencentcs.com/edgeone/pages/deploy.svg)](https://edgeone.ai/pages/new?from=github&template=next-formspree-template)
============
Минимальная форма для регистрации собственника растущего растения может включать следующие поля:

1. **Имя** — поле для ввода имени владельца растения.
2. **Контакты** — поле для ввода контактного телефона или email.
3. **Ссылка на фото** — поле для загрузки изображения растения или ввода URL-адреса изображения.
4. **Возраст растения (ориентировочно)** — поле для ввода приблизительного возраста растения (например, «3 года», «5 месяцев»).
5. **Координаты** — поле для ввода географических координат (широта и долгота) местоположения растения или выбора местоположения на карте.

**Пример HTML-кода для такой формы:**

```html
<form action="/register-plant" method="post">
  <div>
    <label for="name">Имя:</label>
    <input type="text" id="name" name="name" required>
  </div>
  
  <div>
    <label for="contact">Контакты:</label>
    <input type="text" id="contact" name="contact" required>
  </div>
  
  <div>
    <label for="photo">Ссылка на фото:</label>
    <input type="url" id="photo" name="photo" required>
  </div>
  
  <div>
    <label for="age">Возраст растения (ориентировочно):</label>
    <input type="text" id="age" name="age" required>
  </div>
  
  <div>
    <label for="coordinates">Координаты (широта, долгота):</label>
    <input type="text" id="coordinates" name="coordinates" required>
  </div>
  
  <button type="submit">Зарегистрировать</button>
</form>
```

**Важные замечания:**

1. **Валидация данных.** Добавьте проверку корректности ввода (например, чтобы поля не оставались пустыми, URL был валидным). Это можно реализовать с помощью атрибута `required` в HTML или дополнительных скриптов на JavaScript.

2. **Обработка координат.** Если требуется более точный ввод координат, можно использовать компонент карты (например, Google Maps или Яндекс.Карты), который позволит пользователю отметить местоположение растения на карте и автоматически получить координаты. [```17```](https://creatium.io/library/geodata)[```18```](https://formdesigner.ru/news/new-form-field-address-and-google-map.html)

3. **Безопасность и конфиденциальность.** Если форма собирает персональные данные (имя, контакты), необходимо соблюдать требования законодательства о защите персональных данных (например, 152-ФЗ в России). Это включает размещение на сайте политики обработки персональных данных, получение согласия пользователя на обработку данных и уведомление Роскомнадзора о начале обработки персональных данных. [```6```](https://www.klerk.ru/blogs/roskom24/650389/)[```7```](https://mosolovi.ru/blog/detail/trebovaniya-k-saytam-organizatsiy-polnyy-gid-po-zakonodatelstvu-rf/)

4. **Хранение данных.** Убедитесь, что данные будут храниться на серверах, расположенных в России, если речь идёт о гражданах РФ. [```7```](https://mosolovi.ru/blog/detail/trebovaniya-k-saytam-organizatsiy-polnyy-gid-po-zakonodatelstvu-rf/)

5. **Дополнительные поля.** В зависимости от целей проекта можно добавить дополнительные поля, например, вид растения, место выращивания (дом, сад, теплица) или другие характеристики.

Если вам нужна помощь с реализацией на конкретном языке программирования или с интеграцией карты, уточните запрос.