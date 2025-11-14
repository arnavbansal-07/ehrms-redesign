import { useEffect, useState } from 'react';
import { Announcements, ContactForm, FeedbackForm, Hero, Insights, QuickActions } from '../components';
import { createAnalyticsEvent, fetchPortalData } from '../lib/api';

const Home = () => {
  const [portalData, setPortalData] = useState({
    stats: null,
    quickActions: [],
    announcements: [],
    insights: []
  });
  const [status, setStatus] = useState({ loading: true, error: '' });

  useEffect(() => {
    const loadData = async () => {
      try {
        const response = await fetchPortalData();
        setPortalData({
          stats: response.data?.stats ?? null,
          quickActions: response.data?.quickActions ?? [],
          announcements: response.data?.announcements ?? [],
          insights: response.data?.insights ?? []
        });
        setStatus({ loading: false, error: '' });
      } catch (error) {
        setStatus({ loading: false, error: error.message });
      }
    };

    const logAnalytics = async () => {
      try {
        await createAnalyticsEvent({ eventType: 'page_view', page: 'landing' });
      } catch {
        /* ignore analytics errors */
      }
    };

    loadData();
    logAnalytics();
  }, []);

  if (status.loading) {
    return (
      <section className="rounded-3xl border border-slate-100 bg-white p-10 text-center text-slate-500 shadow-xl shadow-slate-200/30">
        Loading latest portal data…
      </section>
    );
  }

  if (status.error) {
    return (
      <section className="rounded-3xl border border-rose-100 bg-rose-50 p-6 text-rose-600">
        Unable to load portal data: {status.error}
      </section>
    );
  }

  return (
    <>
      <Hero stats={portalData.stats} />
      <QuickActions actions={portalData.quickActions} />
      <Announcements items={portalData.announcements} />
      <Insights cards={portalData.insights} />
      <ContactForm />
      <FeedbackForm />
    </>
  );
};

export default Home;

