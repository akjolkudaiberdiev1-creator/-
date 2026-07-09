import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center px-6 text-center">
      <p className="font-display text-6xl text-ink">404</p>
      <p className="mt-3 text-ink-soft">This page doesn't exist, or has moved.</p>
      <Button href="/" className="mt-8">
        Back to home
      </Button>
    </div>
  );
}
