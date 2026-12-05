import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <section className="mx-auto max-w-xl px-5 py-32 text-center">
      <h1 className="text-5xl font-bold">Page not found</h1>
      <p className="mt-4 text-muted">That address doesn't exist on this site. It may have moved or been mistyped.</p>
      <Link to="/" className="mt-8 inline-block rounded-lg bg-accent px-5 py-3 text-sm font-semibold text-onaccent">Back to home</Link>
    </section>
  );
}
