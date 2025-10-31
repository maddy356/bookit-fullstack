import { Link, useLocation } from "react-router-dom";

export default function Result() {
  const { state } = useLocation() as any;
  const ok = state?.ok;

  return (
    <main className="mx-auto max-w-lg p-6 text-center">
      {ok ? (
        <>
          <h1 className="text-2xl font-semibold mb-2">Booking Confirmed 🎉</h1>
          <p className="text-gray-700 mb-4">Reference: <span className="font-mono">{state?.ref}</span></p>
          <Link to="/" className="underline">Back to Home</Link>
        </>
      ) : (
        <>
          <h1 className="text-2xl font-semibold mb-2">Payment Failed</h1>
          <p className="text-gray-700 mb-4">{state?.error || "Please try again."}</p>
          <Link to="/" className="underline">Back to Home</Link>
        </>
      )}
    </main>
  );
}

