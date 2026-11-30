// The UI is English only. Change these texts here.
export const API_URL = (import.meta.env.VITE_API_URL || "http://localhost:8000").replace(/\/$/, "");

export const MAX_INPUT_CHARS = 1000; // same limit as MAX_USER_CHARS in chatbot/config.py

export const READY_QUESTIONS = [
  { tag: "Car loans", text: "What documents do I need for a car loan?" },
  { tag: "Personal loans", text: "I want to apply for a personal loan" },
  { tag: "Installments", text: "If I take a 100,000 EGP personal loan over 48 months, what is the monthly installment?" },
  { tag: "Support", text: "How can I contact customer service?" },
];

export const DISCLAIMER_NOTE =
  "Academic graduation project. Not affiliated with Banque Misr. Answers are not financial advice or a loan approval.";
