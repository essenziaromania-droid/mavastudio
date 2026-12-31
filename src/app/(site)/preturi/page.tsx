import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Check, ChevronDown, Info } from "lucide-react";
import type { PriceItem } from "@/content/pricing";
import { pricing } from "@/content/pricing";
import { CtaBand, Eyebrow } from "@/components/site/sections";
import { Faq, NextSteps } from "@/components/site/sales-sections";
import { IconTile } from "@/components/ui/icon";
import { cn } from "@/lib/utils";
import { getLocale, pageMeta } from "@/lib/i18n-server";
import { localePath } from "@/lib/i18n";

export function generateMetadata(): Metadata {
  const locale = getLocale();
  const t = pricing(locale);
  return pageMeta("/preturi", locale, { title: t.metaTitle, description: t.metaDescription });
}

export default function PricingPage() {
  const locale = getLocale();
  const t = pricing(locale);
  const l = (p: string) => localePath(p, locale);

  return (
    <>
      <section className="relative overflow-hidden bg-hero-soft">
        <div className="container py-14 text-center lg:py-16">
          <div className="flex justify-center"><Eyebrow parts={t.eyebrow} /></div>
          <h1 className="text-[2.7rem] font-extrabold leading-[1.05] md:text-[3.6rem]">
            {t.title[0]} <span className="text-gradient">{t.title[1]}</span>
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-body">{t.lead}</p>
        </div>
      </section>

      {t.groups.map((g) => (
        <section key={g.title} className="section pb-0">
          <div className="container">
            <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-end">
              <div className="flex items-center gap-4">
                <IconTile name={g.icon} color={g.color} />
                <div>
                  <h2 className="text-2xl font-extrabold md:text-3xl">{g.title}</h2>
                  <p className="mt-1 text-sm text-body">{g.sub}</p>
                </div>
              </div>
              {g.service && (
                <Link href={l(`/servicii/${g.service}`)} className="inline-flex items-center gap-2 text-sm font-semibold text-brand-blue">
                  {t.details} <ArrowRight className="h-4 w-4" />
                </Link>
              )}
            </div>
            <div className={cn("grid gap-6", g.items.length === 2 ? "md:grid-cols-2" : "lg:grid-cols-3")}>
              {g.items.map((p) => {
                const wide = g.items.length === 1;
                return (
                <div key={p.name} className={cn("card relative flex flex-col p-7", p.popular && "border-brand-blue/30 shadow-card-hover", wide && "lg:col-span-3 lg:p-9")}>
                  {p.popular && (
                    <span className="absolute -top-3 left-7 rounded-full bg-brand-gradient px-3 py-1 text-[11px] font-semibold text-white">{t.popular}</span>
                  )}
                  <h3 className="text-xl font-extrabold">{p.name}</h3>
                  <p className="mt-2 text-sm text-body">{p.text}</p>
                  <div className="mt-5 flex items-baseline gap-1.5">
                    {!p.onRequest && <span className="text-sm text-body">{t.from}</span>}
                    <span className="font-display text-3xl font-extrabold text-ink">{p.price}</span>
                    {p.unit && <span className="text-sm text-body">{p.unit}</span>}
                  </div>
                  <Includes items={p.items} wide={wide} more={t.more} />
                  <Link
                    href={l(`/incepe-un-proiect?serviciu=${p.type}&pachet=${encodeURIComponent(p.name)}`)}
                    className={cn("mt-7", p.popular || wide ? "btn-primary" : "btn-outline", wide ? "w-full sm:w-fit sm:self-start" : "w-full")}
                  >
                    {p.cta ?? t.choose} <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
                );
              })}
            </div>
            {g.conditions && (
              <div className="mt-6 rounded-2xl bg-blue-50/60 p-6 ring-1 ring-line">
                <h3 className="flex items-center gap-2 font-bold"><Info className="h-5 w-5 shrink-0 text-brand-blue" />{g.conditions.title}</h3>
                <ul className="mt-4 grid gap-x-8 gap-y-2.5 text-sm leading-relaxed text-body md:grid-cols-2">
                  {g.conditions.items.map((c) => (
                    <li key={c} className="flex items-start gap-2.5"><span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-blue" />{c}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </section>
      ))}

      <section className="section pb-0">
        <div className="container">
          <div className="flex items-start gap-3 rounded-2xl bg-blue-50/60 p-5 text-sm leading-relaxed text-body ring-1 ring-line">
            <Info className="mt-0.5 h-5 w-5 shrink-0 text-brand-blue" />
            <p>{t.note}</p>
          </div>
        </div>
      </section>

      <div className="h-14" />
      <Faq title={t.faqTitle[0]!} sub={t.faqTitle[1]} items={t.faq} />
      <NextSteps locale={locale} />
      <CtaBand title={t.cta[0]!} text={t.cta[1]!} locale={locale} />
    </>
  );
}

const VISIBLE = 6;

function Bullet({ text }: { text: string }) {
  return (
    <li className="flex items-start gap-3 text-sm text-ink-2">
      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-brand-blue text-white"><Check className="h-3 w-3" strokeWidth={3} /></span>
      {text}
    </li>
  );
}

/** Ce include pachetul; listele lungi arată primele puncte și restul la cerere. */
function Includes({ items, wide, more }: { items: PriceItem["items"]; wide: boolean; more: string }) {
  if (wide || items.length <= VISIBLE + 1) {
    return (
      <ul className={cn("mt-5 flex-1 gap-3", wide ? "grid sm:grid-cols-2 lg:grid-cols-3" : "space-y-3")}>
        {items.map((it) => <Bullet key={it} text={it} />)}
      </ul>
    );
  }
  return (
    <div className="mt-5 flex-1">
      <ul className="space-y-3">{items.slice(0, VISIBLE).map((it) => <Bullet key={it} text={it} />)}</ul>
      <details className="group mt-3">
        <summary className="flex cursor-pointer list-none items-center gap-1.5 text-sm font-semibold text-brand-blue [&::-webkit-details-marker]:hidden">
          {more} (+{items.length - VISIBLE}) <ChevronDown className="h-4 w-4 transition group-open:rotate-180" />
        </summary>
        <ul className="mt-3 space-y-3">{items.slice(VISIBLE).map((it) => <Bullet key={it} text={it} />)}</ul>
      </details>
    </div>
  );
}
