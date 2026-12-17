import Link from "next/link";
import { ContactForm } from "@/components/contact-form";
import { PillLink } from "@/components/cta";
import {
  AudienceBanner,
  FeatureHaul,
  FeaturePower,
  FeatureSuccess,
  HeroLeft,
  HeroRight,
  Scribble,
} from "@/components/illustrations";
import { Highlight, Quote } from "@/components/quote";

const sectionTitle =
  "mt-32 mb-10 text-center text-4xl leading-[0.95] font-black tracking-[-0.03em] text-pretty lg:text-6xl";

export default function HomePage() {
  return (
    <main>
      <div className="mt-20 mb-10 items-start justify-center lg:flex">
        <div className="mb-16 w-full">
          <div className="mb-10 -mt-10 w-full">
            <div className="relative -mt-12 flex w-full items-start pb-8 lg:mt-0 lg:pb-20">
              <HeroLeft className="pointer-events-none absolute top-2 left-1 z-0 h-24 w-24 md:hidden" />
              <div className="relative z-0 hidden min-w-0 flex-1 pr-2 md:block">
                <HeroLeft className="h-auto w-full" />
              </div>
              <div className="relative z-10 w-full flex-1 px-4 pt-16 pb-4 md:px-6 md:pt-20">
                <div className="text-center font-black text-foreground">
                  <h1 className="text-4xl leading-none font-black tracking-[-0.04em] text-balance md:text-6xl lg:text-8xl lg:leading-none">
                    <span className="relative z-10 block leading-none md:-mx-14 md:text-7xl md:leading-none 2xl:-mx-20 2xl:text-8xl 2xl:leading-none">
                      <span className="whitespace-nowrap">Your newsletter.</span> Built for the long haul. Built for{" "}
                      <span className="relative whitespace-nowrap">
                        you.
                        <Scribble />
                      </span>
                    </span>
                  </h1>
                </div>
                <h2 className="mx-auto max-w-lg py-2 text-center text-2xl leading-8 text-balance text-gray-600 lg:mt-8">
                  Join a newsletter platform that cares about your success – and won’t get in your way.
                </h2>
              </div>
              <div className="relative z-0 hidden min-w-0 flex-1 pl-6 md:block">
                <HeroRight className="h-auto w-full" />
              </div>
              <HeroRight className="pointer-events-none absolute top-1 right-1 z-0 h-24 w-24 md:hidden" />
            </div>
          </div>
        </div>
      </div>

      <div className="z-10 -mt-10 mb-16 px-4 text-center md:-mt-16 md:px-0">
        <PillLink href="/register" className="max-md:px-6 max-md:text-lg">
          Join your last newsletter platform
        </PillLink>
      </div>

      <div className="mx-4 max-w-2xl space-y-10 md:mx-auto [&_p]:text-2xl [&_p]:leading-snug">
        <Quote name="Sav Tripodi" href="/testimonials">
          “Mailchimp lost me due to their inferior product and the nightmarish merry-go-around experience with their
          overseas support team. Button Down won me over with their{" "}
          <Highlight>superior product and second to none customer service.</Highlight>”
        </Quote>
        <p>
          Creators just want to reach their audience, but why is that so <em>weird</em> right now? Social platforms
          come &amp; go. Email providers grow and stop supporting you. Or they’ll shut down, despite the fact that you
          need your email to work like it’s a utility that you can depend on. Or they’ll hike their fees, forcing you
          to go through a stressful migration. Or they’ll add dozens of features that you’ll never want to use. Or
          they’ll just turn flatly evil.
        </p>
        <p>
          This all should <em>theoretically</em> be easy: make something, tell your audience, repeat. And that’s how it{" "}
          <em>usually</em> is – until it’s not. Turns out{" "}
          <strong>
            creating is only hard <em>when other people make it hard.</em>
          </strong>
        </p>
        <p>
          We don’t. We <em>won’t.</em>
        </p>
        <p>
          What if your email provider actually <em>wanted</em> you to succeed, and wasn’t trying to slowly bleed you
          dry? What if your email provider connected seamlessly to the places where you’re publishing new work,
          streaming, or just hanging out? What if your email provider didn’t change to support a few rich customers? Or
          they just stuck around <em>at all?</em>
        </p>
        <p>
          What if you felt <em>good</em> about creating online?
        </p>
        <p>That’s where we come in.</p>
        <Quote name="Clive Thompson" href="/blog/clive-thompson">
          “I also frankly appreciated that [Button Down] was <Highlight>just a newsletter backend service</Highlight>,
          and wasn’t trying to transform itself into a full-on social network or curated feed. I’ve been around tech
          long enough to have seen how VC ‘growth at all costs’ pressure can deform publishing technologies. I didn’t
          want to sign on with a place that was going to pursue that metastatic overgrowth.”
        </Quote>
      </div>

      <div className="mx-auto px-4">
        <h2 className={sectionTitle}>The last email platform you’ll migrate to.</h2>
        <div className="mx-auto mb-20 grid gap-8 md:grid-cols-3 lg:max-w-[960px]">
          <article className="space-y-4">
            <div className="flex justify-center">
              <FeatureSuccess className="w-full motion-safe:transition-transform motion-safe:duration-300 motion-safe:hover:scale-110" />
            </div>
            <h3 className="text-2xl font-bold">Focused on your success.</h3>
            <p className="text-xl">
              We prioritize our product roadmap from our customer feedback, not our own agenda. We use Button Down for
              our own mailing lists. And we don’t take fees from your{" "}
              <Link className="text-brand underline" href="/features/paid-subscriptions">
                paid subscribers
              </Link>
              .
            </p>
          </article>
          <article className="space-y-4">
            <FeaturePower className="w-full motion-safe:transition-transform motion-safe:duration-300 motion-safe:hover:scale-110" />
            <h3 className="text-2xl font-bold">The power you need.</h3>
            <p className="text-xl">
              Our{" "}
              <Link className="text-brand underline" href="/features/automation">
                automations
              </Link>
              , personalizations, and{" "}
              <Link className="text-brand underline" href="/features/markdown">
                editor
              </Link>{" "}
              help you send the right message to the right people. And if you want to try your hand at building your
              own tools, our{" "}
              <Link className="text-brand underline" href="/features/api">
                API
              </Link>{" "}
              is feature-complete &amp; beloved in the industry.
            </p>
          </article>
          <article className="space-y-4">
            <FeatureHaul className="w-full motion-safe:transition-transform motion-safe:duration-300 motion-safe:hover:scale-110" />
            <h3 className="text-2xl font-bold">In it for the long haul.</h3>
            <p className="text-xl">
              As a small, independent business, we want Button Down to be our life’s work. We have plans in place for
              the really long term. No, longer than that. <em>Longer.</em>
            </p>
          </article>
        </div>

        <h2 className={sectionTitle}>And we’re here to help.</h2>
        <AudienceBanner className="mx-auto hidden w-full max-w-6xl rounded-lg md:block" />
        <div className="mx-auto my-6 grid grid-cols-1 gap-8 md:grid-cols-2 lg:max-w-[960px]">
          <div className="space-y-4">
            <h3 className="text-2xl font-bold">
              <Link className="text-brand underline" href="/features/for/businesses">
                Powerful for businesses.
              </Link>
            </h3>
            <p className="text-xl">
              You need your email to work. Fortunately, Button Down’s deliverability is among the highest in the
              industry, and our spam protection is best-in-class. Our robust personalization &amp;{" "}
              <Link className="text-brand underline" href="/features/automation">
                automation
              </Link>{" "}
              features allow your email to work for you. Our{" "}
              <Link className="text-brand underline" href="/features/analytics">
                analytics
              </Link>{" "}
              show you what’s working and how.
            </p>
            <p className="text-xl">
              Got a large team?{" "}
              <Link className="text-brand underline" href="/features/teams">
                Invite
              </Link>{" "}
              everybody &amp; collaborate on larger initiatives – with no per-seat charge.
            </p>
            <p className="text-xl">
              Want to extend Button Down’s functionality? Our{" "}
              <Link className="text-brand underline" href="/features/api">
                API
              </Link>{" "}
              will let you build anything you can dream of.
            </p>
          </div>
          <AudienceBanner className="w-full rounded-lg md:hidden" />
          <div className="space-y-4">
            <h3 className="text-2xl font-bold">
              <Link className="text-brand underline" href="/features/for/creators">
                Perfect for creators.
              </Link>
            </h3>
            <p className="text-xl">
              No matter if you’re just getting started with a side hobby or you have an audience of millions,
              Button Down will meet your needs.
            </p>
            <p className="text-xl">
              Connect your email to{" "}
              <Link className="text-brand underline" href="/features/integrations">
                tools
              </Link>{" "}
              like Discord, Memberful, YouTube, and more. Skip login &amp; post straight from your own email. Cross-post
              other platforms to your mailing list, allowing you to write once &amp;{" "}
              <Link className="text-brand underline" href="/features/rss">
                publish
              </Link>{" "}
              everywhere. And if you ever need to leave for another platform, we get it – and we’ll make it easy for
              you.
            </p>
          </div>
          <p className="mt-16 text-2xl md:col-span-2">
            We power single individuals <em>and</em> enterprise-grade businesses without compromising on either. That’s
            because <strong>email, at its core, should be simple.</strong> We put lots of effort into the most
            important parts of your email experience, because <em>that’s what you tell us to do.</em>
          </p>
        </div>
      </div>

      <h2 className={sectionTitle}>Busy? Let us handle it.</h2>
      <div className="relative flex w-full flex-col items-center justify-center px-4 py-8 sm:px-8 md:block">
        <div className="mx-auto max-w-prose px-4 lg:max-w-3xl">
          <p className="mb-10 text-left text-2xl">
            Groaning about the possibility of migrating your whole list? Afraid something will get lost or broken?
          </p>
          <p className="mb-10 text-left text-2xl">
            That’s why we offer{" "}
            <Link className="text-brand underline" href="/features/concierge-migration">
              one-click concierge migration
            </Link>{" "}
            for your whole list, no matter how large it may be. Just create your account for free,{" "}
            <a className="text-brand underline" href="#contact-us">
              contact us
            </a>
            , and we’ll get you migrated within one business day.
          </p>
          <ContactForm />
        </div>
      </div>

      <div className="mt-10 text-center md:pt-12">
        <div className="px-2 text-xl">
          Button Down is the <em>last</em> email platform you’ll switch to.
        </div>
        <div className="my-16">
          <PillLink href="/register">Join your last newsletter platform</PillLink>
        </div>
      </div>
    </main>
  );
}
