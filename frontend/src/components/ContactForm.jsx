import { useState } from 'react';
import { submitContact } from '../lib/api';

const initialState = {
  name: '',
  email: '',
  phone: '',
  department: '',
  message: ''
};

const ContactForm = () => {
  const [formState, setFormState] = useState(initialState);
  const [status, setStatus] = useState({ type: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormState((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setStatus({ type: '', message: '' });
    setIsSubmitting(true);
    try {
      await submitContact(formState);
      setStatus({ type: 'success', message: 'Thanks! Our help desk will reach out soon.' });
      setFormState(initialState);
    } catch (error) {
      setStatus({ type: 'error', message: error.message });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="grid gap-8 rounded-3xl border border-slate-100 bg-white p-8 shadow-xl shadow-slate-200/30 lg:grid-cols-2">
      <div className="space-y-4">
        <p className="text-xs font-semibold uppercase tracking-[0.4em] text-slate-500">Contact & Support</p>
        <h2 className="text-3xl font-semibold text-slate-900">Need assistance?</h2>
        <p className="text-slate-600">
          Submit your query to the central help desk. We coordinate with directorates and departments to provide
          responses within 24 hours.
        </p>
        <ul className="space-y-3 text-slate-600">
          <li>📧 support@ehrms.up.gov.in</li>
          <li>☎️ 1800-000-000 (Mon–Fri, 9 AM – 6 PM)</li>
          <li>🏢 Directorate of Personnel, Lucknow</li>
        </ul>
      </div>
      <form className="space-y-4" onSubmit={handleSubmit}>
        <div className="grid gap-4 sm:grid-cols-2">
          <label className="text-sm font-medium text-slate-600">
            Full name
            <input
              className="mt-1 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 focus:border-primary focus:bg-white focus:outline-none"
              name="name"
              value={formState.name}
              onChange={handleChange}
              required
              placeholder="Anita Sharma"
            />
          </label>
          <label className="text-sm font-medium text-slate-600">
            Email
            <input
              className="mt-1 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 focus:border-primary focus:bg-white focus:outline-none"
              name="email"
              type="email"
              value={formState.email}
              onChange={handleChange}
              required
              placeholder="anita@up.gov.in"
            />
          </label>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <label className="text-sm font-medium text-slate-600">
            Phone
            <input
              className="mt-1 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 focus:border-primary focus:bg-white focus:outline-none"
              name="phone"
              value={formState.phone}
              onChange={handleChange}
              placeholder="+91 90000 12345"
            />
          </label>
          <label className="text-sm font-medium text-slate-600">
            Department
            <input
              className="mt-1 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 focus:border-primary focus:bg-white focus:outline-none"
              name="department"
              value={formState.department}
              onChange={handleChange}
              placeholder="Education"
            />
          </label>
        </div>
        <label className="text-sm font-medium text-slate-600">
          Message
          <textarea
            className="mt-1 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 focus:border-primary focus:bg-white focus:outline-none"
            name="message"
            rows={4}
            value={formState.message}
            onChange={handleChange}
            required
            placeholder="Share your request or question..."
          />
        </label>
        {status.message && (
          <p className={`text-sm ${status.type === 'success' ? 'text-emerald-600' : 'text-rose-500'}`}>{status.message}</p>
        )}
        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full rounded-full bg-primary px-6 py-3 font-semibold text-white shadow-lg shadow-primary/30 transition hover:translate-y-0.5 disabled:opacity-60"
        >
          {isSubmitting ? 'Sending...' : 'Submit request'}
        </button>
      </form>
    </section>
  );
};

export default ContactForm;

