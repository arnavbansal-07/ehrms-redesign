import PageHero from '../../components/PageHero';

const ServiceRules = () => (
  <PageHero
    eyebrow="Service Rules"
    title="Employee service rulebook"
    description="Access consolidated service rules, leave entitlements, promotion policies, and compliance circulars."
  >
    <ul className="list-disc space-y-2 pl-5 text-sm text-slate-600">
      <li>Latest CCS rules and department addendums.</li>
      <li>State leave policies with category-wise eligibility.</li>
      <li>Promotion guidelines and seniority maintenance formats.</li>
    </ul>
  </PageHero>
);

export default ServiceRules;

