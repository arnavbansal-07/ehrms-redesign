import PageHero from '../../components/PageHero';

const departments = [
  { name: 'Basic Education', url: 'https://ehrms.upsdc.gov.in', external: true },
  { name: 'Health & Family Welfare', url: 'https://ehrms.upsdc.gov.in', external: true },
  { name: 'Finance & Treasury', url: 'https://ehrms.upsdc.gov.in', external: true }
];

const DepartmentLinks = () => (
  <PageHero
    eyebrow="Department Links"
    title="Important department consoles"
    description="Launch official department consoles directly from the portal. External links open in a new tab."
  >
    <ul className="space-y-3 text-sm text-slate-600">
      {departments.map((dept) => (
        <li key={dept.name}>
          <a
            href={dept.url}
            target="_blank"
            rel="noreferrer"
            className="font-semibold text-primary underline-offset-4 hover:underline"
          >
            {dept.name}
          </a>
        </li>
      ))}
    </ul>
  </PageHero>
);

export default DepartmentLinks;

