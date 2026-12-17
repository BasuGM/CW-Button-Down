"use client";

import { useState } from "react";

const topics = [
  "Account review / approval",
  "Billing / plans",
  "Bug report",
  "Deliverability / DNS",
  "Importing / migration",
  "Paid subscriptions",
  "Question / how-to",
  "Subscribers",
  "Something else",
];

const fieldClass =
  "w-full rounded-lg border border-border bg-input px-4 py-3 text-base text-foreground placeholder:text-muted-foreground focus:border-brand focus:outline-none";

export function ContactForm() {
  const [sent, setSent] = useState(false);

  return (
    <form
      id="contact-us"
      className="rounded-lg border border-border bg-card p-6 sm:p-8"
      onSubmit={(event) => {
        event.preventDefault();
        setSent(true);
      }}
    >
      <div className="space-y-8">
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
          <div className="space-y-2">
            <label htmlFor="yourname" className="block text-lg font-semibold">
              Your name
            </label>
            <input id="yourname" name="yourname" type="text" placeholder="Justin Duke" className={fieldClass} />
          </div>
          <div className="space-y-2">
            <label htmlFor="youremail" className="block text-lg font-semibold">
              Your email
            </label>
            <input
              id="youremail"
              name="youremail"
              type="email"
              placeholder="you@example.com"
              className={fieldClass}
            />
          </div>
        </div>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
          <div className="space-y-2">
            <label htmlFor="abouttopic" className="block text-lg font-semibold">
              Support topic
            </label>
            <select id="abouttopic" name="abouttopic" required defaultValue="" className={fieldClass}>
              <option value="" disabled>
                Choose a topic…
              </option>
              {topics.map((topic) => (
                <option key={topic} value={topic}>
                  {topic}
                </option>
              ))}
            </select>
          </div>
          <div className="space-y-2">
            <label htmlFor="yourusername" className="block text-lg font-semibold leading-snug">
              Button Down username{" "}
              <span className="font-normal whitespace-nowrap text-muted-foreground">(if you have one)</span>
            </label>
            <input id="yourusername" name="yourusername" type="text" placeholder="your-newsletter" className={fieldClass} />
          </div>
        </div>
        <div className="space-y-2">
          <label htmlFor="about" className="block text-lg font-semibold">
            How can we help?
          </label>
          <textarea
            id="about"
            name="about"
            rows={4}
            placeholder="Describe your question or issue..."
            className={`${fieldClass} resize-y`}
          />
        </div>
      </div>
      <div className="mt-8 flex justify-center">
        <button
          type="submit"
          className="inline-flex h-10 w-full items-center justify-center rounded-md bg-brand px-8 py-3 text-base font-semibold text-white transition-all hover:bg-brand-hover"
        >
          {sent ? "This demo doesn’t send messages" : "Send us a message"}
        </button>
      </div>
    </form>
  );
}
