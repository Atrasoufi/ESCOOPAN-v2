import { useState } from 'react';
import {
  ArrowLeft,
  Factory,
  Layers,
  PackageCheck,
  PhoneCall,
  ShieldCheck,
  Truck,
} from 'lucide-react';
import { ADVANTAGE_CARDS } from '../data/catalog';

interface HeroSectionProps {
  onExploreSkopanProducts: () => void;
  onJumpToContact: () => void;
}

const HERO_IMAGE = '/src/assets/images/hero_facade_clamps_1797184780841.jpg';

const TRUST_STATS = [
  {
    icon: ShieldCheck,
    title: 'متریال درجه‌یک گالوانیزه/استیل',
    subtitle: 'ضخامت واقعی و مقاوم در برابر زنگ‌زدگی',
  },
  {
    icon: Layers,
    title: 'مناسب سنگ، آجر و سرامیک',
    subtitle: 'هماهنگ با ضوابط معماری و بندکشی نما',
  },
  {
    icon: PackageCheck,
    title: 'تأمین یکپارچه پای کار',
    subtitle: 'اسکوپ، بکسل، چسب ۱۲۳ و برندهای همکار',
  },
  {
    icon: Truck,
    title: 'ارسال سراسری',
    subtitle: 'ارسال سریع از اراک به تمام شهرهای ایران',
  },
];

export function HeroSection({
  onExploreSkopanProducts,
  onJumpToContact,
}: HeroSectionProps) {
  const [heroImgFailed, setHeroImgFailed] = useState(false);

  return (
    <section id="hero" className="bg-slate-50 border-b border-slate-200">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-10 pb-14 lg:pt-14 lg:pb-16">
        {/* Main Hero Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          {/* Text & CTAs */}
          <div className="lg:col-span-6 flex flex-col justify-center">
            <div className="inline-flex items-center gap-2 self-start rounded-full bg-amber-50 border border-amber-200 px-3.5 py-1.5 text-xs sm:text-[13px] font-semibold text-amber-800 mb-5">
              <Factory className="h-4 w-4 text-amber-600 shrink-0" aria-hidden="true" />
              <span>تولید مستقیم کارگاه شهرک خودرو اراک • ارسال به سراسر کشور</span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-[44px] font-extrabold text-slate-900 leading-[1.3] tracking-tight text-balance">
              اسکوپان | مهار مهندسی و ایمن برای سنگ، آجر و سرامیک
            </h1>

            <p className="mt-5 text-base sm:text-lg text-slate-600 leading-8 max-w-2xl">
              تولیدکننده تخصصی اسکوپ‌های باکیفیت با تمرکز بر دوام، ایمنی و هماهنگی
              دقیق با اصول معماری نما؛ همراه با تأمین تجهیزات مکمل و برندهای معتبر
              در سراسر کشور.
            </p>

            <div className="mt-8 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3">
              <button
                type="button"
                onClick={onExploreSkopanProducts}
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-amber-600 hover:bg-amber-700 text-white px-5 py-3 text-sm font-bold transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-600 whitespace-nowrap"
              >
                <span>مشاهده محصولات تولیدی اسکوپان</span>
                <ArrowLeft className="h-4 w-4 shrink-0" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={onJumpToContact}
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-white hover:bg-slate-100 text-slate-900 border border-slate-300 px-4 py-3 text-sm font-semibold transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900 whitespace-nowrap"
              >
                <PhoneCall className="h-4 w-4 text-slate-600 shrink-0" aria-hidden="true" />
                <span>استعلام قیمت عمده و مشاوره فنی</span>
              </button>
            </div>
          </div>

          {/* Hero Engineering Showcase Visual Card */}
          <div className="lg:col-span-6 flex flex-col">
            <div className="rounded-xl overflow-hidden bg-slate-900 border border-slate-200 flex-1 flex flex-col">
              <div className="relative aspect-[16/10] w-full bg-slate-800 overflow-hidden">
                {!heroImgFailed ? (
                  <img
                    src={HERO_IMAGE}
                    alt="نصب مهندسی سنگ نما با اسکوپ‌های فلزی مقاوم اسکوپان"
                    referrerPolicy="no-referrer"
                    onError={() => setHeroImgFailed(true)}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="h-full w-full flex flex-col items-center justify-center bg-slate-800 text-slate-200 p-8 text-center">
                    <Factory className="h-12 w-12 text-amber-500 mb-3" aria-hidden="true" />
                    <p className="text-base font-bold">
                      تجهیزات مهار و اجرای نمای ساختمان اسکوپان
                    </p>
                  </div>
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/25 to-transparent" />
                <div className="absolute bottom-4 right-4 left-4 flex flex-wrap items-end justify-between gap-2 text-white">
                  <div>
                    <p className="text-xs font-medium text-amber-300">
                      خط تولید تخصصی شهرک خودرو اراک
                    </p>
                    <p className="text-sm sm:text-base font-bold mt-0.5">
                      استاندارد ایمنی مهار مکانیکی سنگ، آجر و سرامیک
                    </p>
                  </div>
                </div>
              </div>

              {/* Quick Trust Stats Panel */}
              <div className="grid grid-cols-1 sm:grid-cols-2 divide-y sm:divide-y-0 sm:gap-px bg-slate-800 border-t border-slate-800">
                {TRUST_STATS.map((stat) => {
                  const Icon = stat.icon;
                  return (
                    <div
                      key={stat.title}
                      className="bg-slate-900 px-4 py-3.5 flex items-start gap-3"
                    >
                      <Icon
                        className="h-4 w-4 text-amber-400 shrink-0 mt-1"
                        aria-hidden="true"
                      />
                      <div className="min-w-0">
                        <div className="text-xs sm:text-[13px] font-bold text-white leading-snug">
                          {stat.title}
                        </div>
                        <div className="text-[11px] text-slate-400 mt-0.5 leading-relaxed">
                          {stat.subtitle}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* 3 Competitive Advantage Cards Directly Below Hero */}
        <div className="mt-10 lg:mt-12 grid grid-cols-1 md:grid-cols-3 gap-5">
          {ADVANTAGE_CARDS.map((card) => (
            <div
              key={card.number}
              className="rounded-xl bg-white border border-slate-200 p-6 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-3 mb-3">
                  <h2 className="text-base sm:text-lg font-bold text-slate-900">
                    {card.title}
                  </h2>
                  <span className="text-sm font-extrabold text-amber-600 tabular-nums shrink-0">
                    {card.number}
                  </span>
                </div>
                <p className="text-sm text-slate-600 leading-7">
                  {card.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
