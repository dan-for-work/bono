import { useState } from "react";
import Question from "./Question";

const faqs = [
  {
    q: "How can I sign up?",
    a: "Signing up for WIVO is quick and easy. Simply download the app from the App Store or Google Play, follow the on-screen instructions to create an account, and start managing your finances.",
  },
  {
    q: "How does WIVO work?",
    a: "WIVO is a user-friendly mobile app that allows you to easily manage your finances, track your spending, and set financial goals. It provides personalized insights and recommendations to help you make informed financial decisions.",
  },
  {
    q: "Can I link multiple accounts?",
    a: "Yes, you can link multiple accounts to WIVO. This allows you to have a comprehensive view of your finances and easily track your spending across different accounts.",
  },
  {
    q: "How can I track my expenses?",
    a: "WIVO provides powerful expense tracking tools that categorize your transactions automatically. You can also set spending limits and receive notifications when you're nearing your budget.",
  },
  {
    q: "Can I set financial goals?",
    a: "Yes, WIVO allows you to set financial goals and track your progress. Whether you're saving for a vacation, a new car, or retirement, WIVO can help you stay on track and achieve your goals.",
  },
];

export default function QuestionList() {
  const [whichOpen, setWhichOpen] = useState(-1);

  return (
    <div className="flex flex-col gap-2 xl:gap-3">
      {faqs.map((faq, i) => (
        <Question
          key={i}
          title={faq.q}
          open={whichOpen === i}
          setOpen={(isOpen) => setWhichOpen(isOpen ? i : -1)}
        >
          {faq.a}
        </Question>
      ))}
    </div>
  );
}
