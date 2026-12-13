import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { FAQ_ITEMS, SELECTION_STEPS } from '../data/catalog';

export function GuideAndFaqSection() {
  const [openFaqId, setOpenFaqId] = useState<string | null>(FAQ_ITEMS[0]?.id ?? null);

  const toggleFaq = (id: string) => {
    setOpenFaqId((prev) => (prev === id ? null : id));
  };

  return (
    <section id="guide" className="py-16 lg:py-20 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="max-w-2xl">
          <p className="text-xs font-bold text-amber-700 mb-2">
            مشاوره مهندسی و فرآیند تأمین
          </p>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            راهنمای انتخاب و سوالات متداول
          </h2>
          <p className="mt-2 text-sm sm:text-base text-slate-600 leading-7">
            در سه مرحله ساده، اسکوپ و تجهیزات متناسب با مصالح نمای پروژه خود را
            انتخاب و مستقیماً از کارگاه دریافت کنید.
          </p>
        </div>

        {/* 3-Step Visual Guide */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-5">
          {SELECTION_STEPS.map((item) => (
            <div
              key={item.step}
              className="rounded-xl bg-slate-50 border border-slate-200 p-6 flex flex-col"
            >
              <div className="flex items-center gap-3 mb-3">
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-slate-900 text-amber-400 text-sm font-extrabold tabular-nums shrink-0">
                  {item.step}
                </span>
                <h3 className="text-base font-bold text-slate-900">
                  {item.title}
                </h3>
              </div>
              <p className="text-sm text-slate-600 leading-7">
                {item.description}
              </p>
            </div>
          ))}
        </div>

        {/* Interactive FAQ Accordion */}
        <div className="mt-14">
          <h3 className="text-lg sm:text-xl font-extrabold text-slate-900 mb-5">
            پرسش‌های متداول پیمانکاران و مهندسان
          </h3>

          <div className="rounded-xl border border-slate-200 divide-y divide-slate-200 bg-white overflow-hidden">
            {FAQ_ITEMS.map((faq) => {
              const isOpen = openFaqId === faq.id;
              const panelId = `faq-panel-${faq.id}`;
              return (
                <div key={faq.id}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => toggleFaq(faq.id)}
                    className="w-full text-right px-5 sm:px-6 py-4.5 flex items-center justify-between gap-4 hover:bg-slate-50 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-amber-600"
                  >
                    <span className="text-sm sm:text-base font-bold text-slate-900 leading-7">
                      {faq.question}
                    </span>
                    <ChevronDown
                      className={`h-5 w-5 text-slate-500 shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-amber-600' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>

                  {isOpen && (
                    <div
                      id={panelId}
                      className="px-5 sm:px-6 pb-5 pt-1 text-sm text-slate-600 leading-8 bg-slate-50/50"
                    >
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
