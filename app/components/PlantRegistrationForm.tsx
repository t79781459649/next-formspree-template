"use client";

import { useForm, ValidationError } from "@formspree/react";
import { useState, FormEvent } from "react";

export default function PlantRegistrationForm() {
  const formId = process.env.NEXT_PUBLIC_FORM;
  const [state, handleSubmit] = useForm(formId || "");
  const [errors, setErrors] = useState<{
    name?: string;
    contact?: string;
    photo?: string;
    age?: string;
    coordinates?: string;
  }>({});

  const validateEmail = (email: string) => {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
  };

  const validateUrl = (url: string) => {
    try {
      new URL(url);
      return true;
    } catch {
      return false;
    }
  };

  const validateCoordinates = (coord: string) => {
    // Простая проверка: два числа через запятую
    const regex = /^-?\d+(\.\d+)?\s*,\s*-?\d+(\.\d+)?$/;
    return regex.test(coord);
  };

  const validateForm = (formData: FormData): boolean => {
    const newErrors: {
      name?: string;
      contact?: string;
      photo?: string;
      age?: string;
      coordinates?: string;
    } = {};
    const name = formData.get("name") as string;
    const contact = formData.get("contact") as string;
    const photo = formData.get("photo") as string;
    const age = formData.get("age") as string;
    const coordinates = formData.get("coordinates") as string;

    if (!name || name.trim() === "") {
      newErrors.name = "Имя обязательно";
    }

    if (!contact || contact.trim() === "") {
      newErrors.contact = "Контактные данные обязательны";
    } else if (!validateEmail(contact) && !/^[\d\s\-\+\(\)]{10,}$/.test(contact.replace(/[\s\-\+\(\)]/g, ''))) {
      // Допускаем email или телефон (минимум 10 цифр после очистки)
      newErrors.contact = "Введите корректный email или телефон (например, +7 999 123-45-67)";
    }

    if (!photo || photo.trim() === "") {
      newErrors.photo = "Ссылка на фото обязательна";
    } else if (!validateUrl(photo)) {
      newErrors.photo = "Введите корректный URL";
    }

    if (!age || age.trim() === "") {
      newErrors.age = "Возраст растения обязателен";
    }

    if (!coordinates || coordinates.trim() === "") {
      newErrors.coordinates = "Координаты обязательны";
    } else if (!validateCoordinates(coordinates)) {
      newErrors.coordinates = "Введите координаты в формате 'широта, долгота' (например, 55.7558, 37.6173)";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);

    if (validateForm(formData)) {
      handleSubmit(e);
    }
  };

  if (state.succeeded) {
    return (
      <div className="form-card success-card">
        <div className="success-icon">
          <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h2>Спасибо!</h2>
        <p>Ваше растение успешно зарегистрировано. Мы свяжемся с вами в ближайшее время.</p>
        <button onClick={() => window.location.reload()} className="reset-btn">
          Зарегистрировать ещё одно растение
        </button>
      </div>
    );
  }

  return (
    <div className="form-card">
      <div className="form-header">
        <h1>Регистрация растения</h1>
        <p>Заполните форму, чтобы зарегистрировать ваше растение в системе</p>
      </div>

      <form onSubmit={onSubmit}>
        <div className="form-group">
          <label htmlFor="name"><span className="required">*</span> Имя владельца</label>
          <input
            id="name"
            type="text"
            name="name"
            placeholder="Ваше имя"
            className={errors.name ? "error" : ""}
          />
          {errors.name && <p className="error-message">{errors.name}</p>}
          <ValidationError prefix="Имя" field="name" errors={state.errors} className="error-message" />
        </div>

        <div className="form-group">
          <label htmlFor="contact"><span className="required">*</span> Контактные данные</label>
          <input
            id="contact"
            type="text"
            name="contact"
            placeholder="Email или телефон"
            className={errors.contact ? "error" : ""}
          />
          {errors.contact && <p className="error-message">{errors.contact}</p>}
          <ValidationError prefix="Контакт" field="contact" errors={state.errors} className="error-message" />
        </div>

        <div className="form-group">
          <label htmlFor="photo"><span className="required">*</span> Ссылка на фото растения</label>
          <input
            id="photo"
            type="url"
            name="photo"
            placeholder="https://example.com/photo.jpg"
            className={errors.photo ? "error" : ""}
          />
          {errors.photo && <p className="error-message">{errors.photo}</p>}
          <ValidationError prefix="Фото" field="photo" errors={state.errors} className="error-message" />
        </div>

        <div className="form-group">
          <label htmlFor="age"><span className="required">*</span> Возраст растения (ориентировочно)</label>
          <input
            id="age"
            type="text"
            name="age"
            placeholder="Например, 3 года или 5 месяцев"
            className={errors.age ? "error" : ""}
          />
          {errors.age && <p className="error-message">{errors.age}</p>}
          <ValidationError prefix="Возраст" field="age" errors={state.errors} className="error-message" />
        </div>

        <div className="form-group">
          <label htmlFor="coordinates"><span className="required">*</span> Координаты (широта, долгота)</label>
          <input
            id="coordinates"
            type="text"
            name="coordinates"
            placeholder="55.7558, 37.6173"
            className={errors.coordinates ? "error" : ""}
          />
          {errors.coordinates && <p className="error-message">{errors.coordinates}</p>}
          <ValidationError prefix="Координаты" field="coordinates" errors={state.errors} className="error-message" />
        </div>

        {!formId && (
          <div className="server-error">
            <p>⚠️ Форма не настроена. Добавьте NEXT_PUBLIC_FORM в .env.local</p>
          </div>
        )}
        {state.errors && Object.keys(state.errors).length > 0 && (
          <div className="server-error">
            <p>Что-то пошло не так. Пожалуйста, попробуйте ещё раз.</p>
          </div>
        )}

        <button type="submit" disabled={state.submitting} className="submit-btn">
          {state.submitting ? (
            <>
              <span className="spinner"></span>
              Отправка...
            </>
          ) : (
            "Зарегистрировать растение"
          )}
        </button>
      </form>
    </div>
  );
}