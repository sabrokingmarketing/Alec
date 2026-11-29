import Link from "next/link";
import { PageHero } from "@/components/sections";

export default function NotFound() {
  return (
    <>
      <PageHero eyebrow="Page not found" title="We could not find that page." intro="The link may be old or mistyped." />
      <section className="py-16">
        <div className="wrap">
          <Link href="/" className="btn btn-ghost">
            Back to the home page
          </Link>
        </div>
      </section>
    </>
  );
}
