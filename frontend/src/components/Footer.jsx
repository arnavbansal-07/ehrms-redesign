const Footer = () => (
  <footer className="mt-16 border-t border-slate-100 bg-white py-10">
    <div className="mx-auto flex w-full max-w-6xl flex-col gap-6 px-4 text-sm text-slate-500 md:flex-row md:items-center md:justify-between">
      <p>© {new Date().getFullYear()} Government of Uttar Pradesh · eHRMS Directorate</p>
      <div className="flex gap-4">
        <a href="#">Portal Guide</a>
        <a href="#">Data Security</a>
        <a href="#">Accessibility</a>
      </div>
    </div>
  </footer>
);

export default Footer;

