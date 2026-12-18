'use client';

import { useState } from 'react';

const CONTACT_API =
  process.env.NODE_ENV === 'development'
    ? 'http://localhost:8000/api/contact.php'
    : '/api/contact.php';

const EMPTY_ENQUIRY = {
  name: '',
  email: '',
  interest: 'Software Development',
  message: '',
  website: '' // honeypot for spam bots
};

function validateEnquiry({ name, email, message }) {
  const errors = {};

  if (!/^[\p{L}\p{M} .'’-]{2,80}$/u.test(name.trim())) {
    errors.name = 'Enter your name (2 to 80 letters).';
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim())) {
    errors.email = 'Enter a valid email address, e.g. name@company.com.';
  }
  if (message.trim().length < 10) {
    errors.message = 'Message must be at least 10 characters.';
  }

  return errors;
}

const errorStyle = { color: '#ff9b9b' };

export function Enquiry() {
  const [values, setValues] = useState(EMPTY_ENQUIRY);
  const [errors, setErrors] = useState({});
  const [sending, setSending] = useState(false);
  const [result, setResult] = useState(null); // { ok, text }

  function change(event) {
    const { name, value } = event.target;
    setValues(previous => ({ ...previous, [name]: value }));
    setErrors(previous => ({ ...previous, [name]: undefined }));
    setResult(null);
  }

  async function submit(event) {
    event.preventDefault();

    const found = validateEnquiry(values);
    setErrors(found);
    setResult(null);
    if (Object.keys(found).length > 0) return;

    setSending(true);

    try {
      const response = await fetch(CONTACT_API, {
        method: 'POST',
        body: new URLSearchParams(values)
      });
      const data = await response.json();

      setErrors(data.errors ?? {});
      setResult({ ok: data.success === true, text: data.message });
      if (data.success === true) setValues(EMPTY_ENQUIRY);
    } catch {
      setResult({
        ok: false,
        text: 'Unable to reach the server. Please email connect@primesourcellp.com.'
      });
    } finally {
      setSending(false);
    }
  }

  const fieldError = name =>
    errors[name] && (
      <span className="text-sm" role="alert" style={errorStyle}>
        {errors[name]}
      </span>
    );

  return (
    <form onSubmit={submit} noValidate className="glass grid gap-4 p-6 sm:p-8">
      <h2 className="text-2xl font-bold">Send an Enquiry</h2>

      <label className="grid gap-2">
        Name
        <input
          className="field"
          name="name"
          autoComplete="name"
          maxLength={80}
          value={values.name}
          onChange={change}
        />
        {fieldError('name')}
      </label>

      <label className="grid gap-2">
        Work email
        <input
          className="field"
          name="email"
          type="email"
          autoComplete="email"
          maxLength={254}
          value={values.email}
          onChange={change}
        />
        {fieldError('email')}
      </label>

      <label className="grid gap-2">
        I’m interested in
        <select
          className="field"
          name="interest"
          value={values.interest}
          onChange={change}
        >
          {['Software Development', 'HR Consulting', 'Payroll Management', 'Other'].map(item => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </select>
        {fieldError('interest')}
      </label>

      <label className="grid gap-2">
        Message
        <textarea
          className="field"
          name="message"
          rows={5}
          maxLength={3000}
          value={values.message}
          onChange={change}
        />
        {fieldError('message')}
      </label>

      {/* Honeypot: hidden from people */}
      <input
        name="website"
        value={values.website}
        onChange={change}
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        style={{ display: 'none' }}
      />

      <button type="submit" className="button" disabled={sending}>
        {sending ? 'Sending…' : 'Send Enquiry'}
      </button>

      {result && (
        <p
          role="status"
          className={result.ok ? 'text-aqua' : undefined}
          style={result.ok ? undefined : errorStyle}
        >
          {result.text}
        </p>
      )}
    </form>
  );
}