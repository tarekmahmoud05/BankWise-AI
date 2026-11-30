import { Logo } from "./Header";
import { READY_QUESTIONS } from "../constants";

export default function Welcome({ onPick }) {
  return (
    <section className="my-auto py-8">
      <div className="mb-8 flex flex-col items-center text-center">
        <Logo size={56} />
        <h2 className="mt-5 text-2xl font-semibold text-wine-900 sm:text-3xl">How can I help you today?</h2>
        <p className="mt-2 max-w-md text-wine-700">
          Ask about Banque Misr cards, accounts and loans, or check whether you are likely to be eligible for a loan.
        </p>
      </div>
      <div className="grid gap-3 sm:grid-cols-2">
        {READY_QUESTIONS.map((q) => (
          <button
            key={q.text}
            onClick={() => onPick(q.text)}
            className="group rounded-xl border border-wine-100 border-l-4 border-l-gold-500 bg-white p-4 text-left shadow-sm transition hover:border-wine-700 hover:border-l-gold-500 hover:shadow-md"
          >
            <span className="text-sm font-medium text-gold-600">{q.tag}</span>
            <span className="mt-1 block text-wine-900">{q.text}</span>
          </button>
        ))}
      </div>
    </section>
  );
}