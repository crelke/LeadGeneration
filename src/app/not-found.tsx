import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <Container size="narrow" className="flex min-h-screen flex-col items-center justify-center py-20 text-center">
      <p className="text-sm font-semibold uppercase tracking-wider text-accent-600">
        404
      </p>
      <h1 className="mt-2 font-serif text-4xl font-bold tracking-tight text-navy-800 sm:text-5xl">
        Page Not Found
      </h1>
      <p className="mt-4 text-lg leading-relaxed text-slate-600">
        Sorry, we couldn&apos;t find the page you&apos;re looking for. It may
        have been moved or no longer exists.
      </p>
      <div className="mt-8">
        <Button href="/" variant="primary" size="lg">
          Back to Homepage
        </Button>
      </div>
    </Container>
  );
}
