import type { Metadata } from "next";
import { PillLink } from "@/components/cta";
import { FaqList } from "@/components/faq-list";
import { PricingLeft, PricingRight } from "@/components/illustrations";
import { PricingCalculator } from "@/components/pricing-calculator";
import { Quote } from "@/components/quote";

export const metadata: Metadata = {
  title: "Button Down: Pricing",
  description: "A full breakdown of our pricing plans, including add-ons and discounts.",
};

export default function PricingPage() {
  return (
    <main>
      <div className="mt-20 mb-10 items-start justify-center lg:flex lg:space-x-12">
        <div className="w-full text-left">
          <div className="mb-16 w-full">
            <div className="mb-10 -mt-10 w-full">
              <div className="relative -mt-12 flex w-full pb-16 lg:mt-0 -mb-16">
                <PricingLeft className="mt-8 hidden w-[28%] max-w-[340px] shrink-0 md:block" />
                <PricingLeft className="pointer-events-none absolute top-6 left-0 h-28 w-[22%] md:hidden" />
                <div className="z-10 flex-1 px-6 pt-16 pb-4 sm:px-8 sm:pt-20">
                  <h1 className="text-center text-5xl leading-none font-black tracking-[-0.04em] text-balance md:text-7xl lg:text-8xl">
                    Pricing
                  </h1>
                  <h2 className="mx-auto max-w-lg py-2 text-center text-2xl leading-8 text-balance text-gray-600 lg:mt-8">
                    A full breakdown of our pricing plans, including add-ons and discounts.
                  </h2>
                </div>
                <PricingRight className="mt-6 hidden w-[28%] max-w-[340px] shrink-0 md:block" />
                <PricingRight className="pointer-events-none absolute top-4 right-0 h-28 w-[22%] md:hidden" />
              </div>
            </div>
          </div>
          <PricingCalculator />
          <div className="my-16 flex justify-center">
            <PillLink href="/register" className="rounded-lg px-8 py-3 text-lg font-semibold hover:scale-100">
              Get started with Button Down
            </PillLink>
          </div>
          <div className="mx-auto max-w-[65ch] px-4">
            <h2 className="text-center text-2xl font-bold">Frequently asked questions</h2>
            <FaqList />
          </div>
          <div className="mx-auto mt-16 max-w-2xl space-y-16 px-4">
            <Quote name="Nick Disabato, Draft">
              It’s been massively simpler &amp; easier running things with Button Down. Stuff gets queued easier,
              deliverability is higher, bugs are fewer.
            </Quote>
            <Quote name="Tim Van Damme, Max Voltar Keyboard Club">
              Everything I needed was right there in the main UI. I could log in, write a newsletter, check it, send a
              draft to a friend for review, and then hit send.
            </Quote>
          </div>
          <div className="mt-10 text-center">
            <p className="px-2 text-xl">
              Button Down is the <em>last</em> email platform you’ll switch to.
            </p>
            <div className="my-16">
              <PillLink href="/register">Join your last newsletter platform</PillLink>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
