import { Building2, Factory, Truck } from 'lucide-react';
import { CONTACT_INFO } from '../data/catalog';

export function AboutSection() {
  return (
    <section id="about" className="py-16 lg:py-20 bg-slate-50 border-y border-slate-200">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Brand Narrative */}
          <div className="lg:col-span-7">
            <p className="text-xs font-bold text-amber-700 mb-2">
              درباره مجموعه تولیدی و تأمین اسکوپان
            </p>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
              درباره اسکوپان
            </h2>

            <div className="mt-6 space-y-5 text-sm sm:text-base text-slate-700 leading-8">
              <p>
                اسکوپان یک مجموعه تولیدی و تأمین‌کننده تخصصی در حوزه تجهیزات مهار
                و اجرای نمای ساختمان است. ما با تمرکز بر کیفیت ساخت و شناخت دقیق
                نیازهای معماری و اجرایی، اسکوپ‌هایی تولید می‌کنیم که از نظر جنس،
                مقاومت و دقت ساخت در سطح درجه‌یک قرار دارند و برای انواع مصالح نما
                از جمله سنگ، آجر و سرامیک قابل استفاده‌اند.
              </p>
              <p>
                هدف ما این است که پیمانکاران، مهندسان ناظر و مجریان نما بتوانند
                تمام اقلام مورد نیاز خود را با اطمینان و در کوتاه‌ترین زمان تهیه
                کنند؛ به همین دلیل در کنار محصولات تولیدی اسکوپان، محصولات برندهای
                معتبر دیگر و متعلقات پرکاربردی نظیر بکسل اسکوپ و چسب یک‌دو‌سه را
                نیز عرضه می‌کنیم.
              </p>
            </div>
          </div>

          {/* Structured Operational Info Cards */}
          <div className="lg:col-span-5 space-y-4">
            <div className="rounded-xl bg-white border border-slate-200 p-5 flex items-start gap-4">
              <div className="h-10 w-10 rounded-lg bg-slate-900 text-amber-400 flex items-center justify-center shrink-0">
                <Building2 className="h-5 w-5" aria-hidden="true" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-slate-900">دفتر مرکزی</h3>
                <p className="mt-1 text-sm text-slate-600 leading-7">
                  {CONTACT_INFO.headOfficeAddress}
                </p>
              </div>
            </div>

            <div className="rounded-xl bg-white border border-slate-200 p-5 flex items-start gap-4">
              <div className="h-10 w-10 rounded-lg bg-amber-600 text-white flex items-center justify-center shrink-0">
                <Factory className="h-5 w-5" aria-hidden="true" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-slate-900">کارگاه تولیدی</h3>
                <p className="mt-1 text-sm text-slate-600 leading-7">
                  {CONTACT_INFO.workshopAddress}
                </p>
              </div>
            </div>

            <div className="rounded-xl bg-white border border-slate-200 p-5 flex items-start gap-4">
              <div className="h-10 w-10 rounded-lg bg-slate-100 text-slate-800 flex items-center justify-center shrink-0">
                <Truck className="h-5 w-5" aria-hidden="true" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-slate-900">پوشش ارسال</h3>
                <p className="mt-1 text-sm text-slate-600 leading-7">
                  {CONTACT_INFO.shippingCoverage}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
