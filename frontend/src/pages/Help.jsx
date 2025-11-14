import PageHero from '../components/PageHero';

const faqs = [
  {
    question: 'How do I reset my password?',
    answer: 'Use the Forgot Password flow on the Employee Login page or contact the help desk for manual reset.'
  },
  {
    question: 'Who approves department transfers?',
    answer: 'Transfers require department admin review followed by directorate verification. Track progress in the transfer dashboard.'
  },
  {
    question: 'Why is my biometric data missing?',
    answer: 'Ensure biometric devices are synced daily. Report outages to the IT Support Cell for remote diagnostics.'
  }
];

const Help = () => (
  <PageHero
    eyebrow="Help Center"
    title="Guides, FAQs, and troubleshooting"
    description="Browse the most requested help articles or raise a support ticket for personalized assistance."
  >
    <div className="space-y-4">
      {faqs.map((faq) => (
        <details key={faq.question} className="rounded-2xl border border-slate-100 bg-white p-4">
          <summary className="cursor-pointer text-lg font-semibold text-slate-900">{faq.question}</summary>
          <p className="mt-2 text-sm text-slate-600">{faq.answer}</p>
        </details>
      ))}
    </div>
  </PageHero>
);

export default Help;

