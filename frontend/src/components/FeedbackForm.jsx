import { useState } from 'react';
import { submitFeedback } from '../lib/api';

const initialFeedback = {
  name: '',
  email: '',
  rating: 5,
  comments: '',
  context: ''
};

const ratings = [1, 2, 3, 4, 5];

const FeedbackForm = () => {
  const [formState, setFormState] = useState(initialFeedback);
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
      await submitFeedback({ ...formState, rating: Number(formState.rating) });
      setStatus({ type: 'success', message: 'Feedback saved. Thank you for helping us improve!' });
      setFormState(initialFeedback);
    } catch (error) {
      setStatus({ type: 'error', message: error.message });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="rounded-3xl border border-slate-100 bg-white p-8 shadow-xl shadow-slate-200/30">
      <p className="text-xs font-semibold uppercase tracking-[0.4em] text-slate-500">Feedback</p>
      <h2 className="mt-2 text-2xl font-semibold text-slate-900">Share your experience</h2>
      <form className="mt-6 space-y-4" onSubmit={handleSubmit}>
        <div className="grid gap-4 sm:grid-cols-2">
          <label className="text-sm font-medium text-slate-600">
            Name
            <input
              className="mt-1 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 focus:border-primary focus:bg-white focus:outline-none"
              name="name"
              value={formState.name}
              onChange={handleChange}
              placeholder="Vikas Singh"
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
              placeholder="vikas@up.gov.in"
            />
          </label>
        </div>
        <label className="text-sm font-medium text-slate-600">
          Rate your experience
          <div className="mt-2 flex gap-2">
            {ratings.map((rating) => (
              <button
                key={rating}
                type="button"
                onClick={() => setFormState((prev) => ({ ...prev, rating }))}
                className={`flex h-10 w-10 items-center justify-center rounded-full border ${
                  Number(formState.rating) === rating ? 'border-primary bg-primary text-white' : 'border-slate-200 text-slate-600'
                }`}
              >
                {rating}
              </button>
            ))}
          </div>
        </label>
        <label className="text-sm font-medium text-slate-600">
          Comments
          <textarea
            className="mt-1 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 focus:border-primary focus:bg-white focus:outline-none"
            name="comments"
            rows={3}
            value={formState.comments}
            onChange={handleChange}
            placeholder="Tell us what worked well or what we can improve."
          />
        </label>
        <label className="text-sm font-medium text-slate-600">
          Context
          <input
            className="mt-1 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 focus:border-primary focus:bg-white focus:outline-none"
            name="context"
            value={formState.context}
            onChange={handleChange}
            placeholder="Leave portal, transfer tracker, etc."
          />
        </label>
        {status.message && (
          <p className={`text-sm ${status.type === 'success' ? 'text-emerald-600' : 'text-rose-500'}`}>{status.message}</p>
        )}
        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full rounded-full bg-secondary px-6 py-3 font-semibold text-white shadow-lg shadow-secondary/30 transition hover:translate-y-0.5 disabled:opacity-60"
        >
          {isSubmitting ? 'Submitting...' : 'Submit feedback'}
        </button>
      </form>
    </section>
  );
};

export default FeedbackForm;

