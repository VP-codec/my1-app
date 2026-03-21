import React, { useState } from 'react';
import './Register.css';

function Register() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    city: '',
    password: '',
    confirmPassword: '',
    agree: false,
  });

  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const validate = () => {
    const newErrors = {};
    if (!formData.name.trim()) {
      newErrors.name = "Введіть ваше ім\u2019я";
    }
    if (!formData.email.trim()) {
      newErrors.email = 'Введіть email';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Невірний формат email';
    }
    if (!formData.password) {
      newErrors.password = 'Введіть пароль';
    } else if (formData.password.length < 6) {
      newErrors.password = 'Пароль має бути не менше 6 символів';
    }
    if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = 'Паролі не співпадають';
    }
    if (!formData.agree) {
      newErrors.agree = 'Потрібно погодитись з умовами';
    }
    return newErrors;
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="register">
        <div className="register-success">
          <div className="accent-line"></div>
          <h2>Реєстрацію завершено</h2>
          <p>
            Дякуємо, <strong>{formData.name}</strong>. Ваш обліковий запис
            створено. На адресу <strong>{formData.email}</strong> відправлено
            лист для підтвердження.
          </p>
          <button
            className="btn"
            onClick={() => {
              setSubmitted(false);
              setFormData({
                name: '',
                email: '',
                city: '',
                password: '',
                confirmPassword: '',
                agree: false,
              });
            }}
          >
            Зареєструвати ще один акаунт
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="register">
      <div className="page-header">
        <div className="accent-line"></div>
        <h1 className="page-title">Реєстрація</h1>
        <p className="page-subtitle">Створіть обліковий запис на сайті</p>
      </div>

      <div className="register-layout">
        <div className="register-form-box">
          <form onSubmit={handleSubmit} noValidate>
            <div className="form-group">
              <label htmlFor="name">Повне ім'я</label>
              <input
                type="text"
                id="name"
                name="name"
                placeholder="Іван Іваненко"
                value={formData.name}
                onChange={handleChange}
              />
              {errors.name && <span className="error-msg">{errors.name}</span>}
            </div>

            <div className="form-group">
              <label htmlFor="email">Email</label>
              <input
                type="email"
                id="email"
                name="email"
                placeholder="example@email.com"
                value={formData.email}
                onChange={handleChange}
              />
              {errors.email && (
                <span className="error-msg">{errors.email}</span>
              )}
            </div>

            <div className="form-group">
              <label htmlFor="city">Місто (необов'язково)</label>
              <select
                id="city"
                name="city"
                value={formData.city}
                onChange={handleChange}
              >
                <option value="">Оберіть місто</option>
                <option value="rivne">Рівне</option>
                <option value="kyiv">Київ</option>
                <option value="lviv">Львів</option>
                <option value="kharkiv">Харків</option>
                <option value="other">Інше</option>
              </select>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="password">Пароль</label>
                <input
                  type="password"
                  id="password"
                  name="password"
                  placeholder="Мінімум 6 символів"
                  value={formData.password}
                  onChange={handleChange}
                />
                {errors.password && (
                  <span className="error-msg">{errors.password}</span>
                )}
              </div>

              <div className="form-group">
                <label htmlFor="confirmPassword">Повторіть пароль</label>
                <input
                  type="password"
                  id="confirmPassword"
                  name="confirmPassword"
                  placeholder="Ще раз"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                />
                {errors.confirmPassword && (
                  <span className="error-msg">{errors.confirmPassword}</span>
                )}
              </div>
            </div>

            <div className="form-group form-checkbox">
              <label className="checkbox-label">
                <input
                  type="checkbox"
                  name="agree"
                  checked={formData.agree}
                  onChange={handleChange}
                />
                <span>Я погоджуюся з умовами використання сайту</span>
              </label>
              {errors.agree && (
                <span className="error-msg">{errors.agree}</span>
              )}
            </div>

            <button type="submit" className="btn register-btn">
              Зареєструватись
            </button>
          </form>
        </div>

        <div className="register-info">
          <div className="accent-line"></div>
          <h3>Навіщо реєструватись?</h3>
          <ul className="info-list">
            <li>Зберігати улюблені місця міста</li>
            <li>Отримувати новини про події Рівного</li>
            <li>Залишати коментарі до фотографій</li>
            <li>Пропонувати нові пам'ятки</li>
          </ul>
        </div>
      </div>
    </div>
  );
}

export default Register;