import { Link } from "react-router-dom";

export function FormPrivacyNote({ className = "" }: { className?: string }) {
  return (
    <p className={`font-body text-xs text-muted-foreground text-center ${className}`}>
      By submitting, you agree to our{" "}
      <Link to="/privacy" className="underline hover:text-foreground transition-colors">
        Privacy Policy
      </Link>
      .
    </p>
  );
}
