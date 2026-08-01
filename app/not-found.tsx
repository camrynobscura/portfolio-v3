import Link from "next/link";

export default function NotFound() {
  return (
    <section className="non-hero-section min-h-[60dvh] justify-center text-center mx-auto">
      <h1 className="pb-2">Page not found</h1>
      <p>
        <Link href="/" className="inline-link">
          Back to home
        </Link>
      </p>
    </section>
  );
}
