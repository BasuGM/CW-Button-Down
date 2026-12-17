const faqs = [
  {
    q: "Why are you so much cheaper than others?",
    a: (
      <>
        <p>
          You’re probably looking at other newsletter tools. Fair! And you’re wondering why those charge a lot more
          than us. Also fair! Maybe you think we’re not up to the demands that your business needs, or you think we’re
          not ready for “prime time.”
        </p>
        <p>We’re cheaper than the competition for three reasons:</p>
        <ol className="list-decimal space-y-2 pl-6">
          <li>
            <strong>We don’t maintain overhead.</strong> We’re a fully remote, independent company. No fixed offices to
            blow rent on. No big initiatives that have nothing to do with sending email. We invest what you spend back
            into our business.
          </li>
          <li>
            <strong>We only charge for what you use.</strong> Many email providers charge you for services that won’t be
            relevant to your work. We charge you mostly for active subscribers, and let you decide the rest.
          </li>
          <li>
            <strong>Most places overcharge.</strong> It’s a sad truth that most places come to massively increase their
            prices down the road. We see no reason to do that. Newsletter hosting works best when it’s a utility,
            getting out of your way while helping you do your best work.
          </li>
        </ol>
        <p>
          In short, we don’t want to overcharge you, even if you’re a big enterprise company that’s used to being
          overcharged. We want to give you the best possible service, no matter your list size.
        </p>
      </>
    ),
  },
  {
    q: "Do you have any discounts for non-profits?",
    a: (
      <p>
        Are you registered as a 501(c)(3) non-profit (or your country’s equivalent)? You can get a 50% discount on your
        plan. Send us an email with proof of registry and we’ll get you set up.
      </p>
    ),
  },
  {
    q: "Is there a limit to the number of emails I can send?",
    a: (
      <p>
        All of these prices assume that you’re sending at most one email a day to your entire subscriber base. If
        you’re sending more than that, you’ll need to contact us and we can talk about what usage-based pricing would
        look like for you.
      </p>
    ),
  },
  {
    q: "Who runs Button Down?",
    a: (
      <p>
        We’re a small team of engineers, writers, and designers who are passionate about making emails better, fully
        remote and have been since our founding in 2017. We’re profitable, self-funded, and have no plans to change
        that.
      </p>
    ),
  },
  {
    q: "Do you charge for active subscribers, or all contacts?",
    a: (
      <p>
        We charge for active subscribers — you only pay for the people who are actively receiving your emails.
      </p>
    ),
  },
  {
    q: "How do people feel after switching to Button Down?",
    a: <p>Ask them yourself!</p>,
  },
  {
    q: "I have more questions!",
    a: <p>Great! Write to us from the form on the homepage. This demo does not email anyone.</p>,
  },
];

export function FaqList() {
  return (
    <div className="mx-auto my-8 w-full max-w-4xl">
      {faqs.map((item, index) => (
        <details
          key={item.q}
          className={`border border-b-0 border-black/10 p-4 text-foreground transition-all hover:bg-card last:border-b ${
            index === 0 ? "rounded-t-lg" : ""
          } ${index === faqs.length - 1 ? "rounded-b-lg" : ""}`}
        >
          <summary className="flex cursor-pointer list-none items-center justify-between gap-2 text-2xl font-bold tracking-[0.01em] [&::-webkit-details-marker]:hidden">
            {item.q}
            <svg viewBox="0 0 16 16" className="size-4 shrink-0" aria-hidden="true">
              <path d="M3 6l5 5 5-5" fill="none" stroke="currentColor" strokeWidth="1.6" />
            </svg>
          </summary>
          <div className="space-y-4 pt-4 text-xl leading-snug [&_a]:text-brand">{item.a}</div>
        </details>
      ))}
    </div>
  );
}
