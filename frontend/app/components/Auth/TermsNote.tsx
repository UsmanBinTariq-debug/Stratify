export default function TermsNote({ darkMode }: any) {
  const textColor = darkMode ? "text-white/40" : "text-black/40";

  return (
    <div className="mt-8 text-center">
      <p className={`text-xs ${textColor}`}>
        By continuing, you agree to Stratify's{" "}
        <a className="underline hover:text-white" href="#">
          Terms of Service
        </a>{" "}
        and{" "}
        <a className="underline hover:text-white" href="#">
          Privacy Policy
        </a>
        .
      </p>
    </div>
  );
}
