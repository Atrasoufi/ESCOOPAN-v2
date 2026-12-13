import { Building2, Factory, MessageCircle, Phone, Send, Truck } from 'lucide-react';
import { CONTACT_INFO } from '../data/catalog';
import type { CategoryFilter } from '../types/catalog';
import { BrandMark } from './Navbar';

interface FooterProps {
  onSelectCategory: (category: CategoryFilter) => void;
}

export function Footer({ onSelectCategory }: FooterProps) {
  const handleCategoryLink = (category: CategoryFilter) => {
    onSelectCategory(category);
    document.getElementById('products')?.scrollIntoView({ behavior: 'smooth' });
  };

  const whatsappUrl = `https://wa.me/${CONTACT_INFO.whatsappNumber}`;
  const telegramUrl = `https://t.me/${CONTACT_INFO.telegramHandle}`;

  return (
    <footer className="bg-slate-900 text-slate-300 border-t border-slate-800">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Column 1: Brand Summary */}
          <div className="space-y-4">
            <div className="flex items-center gap-2.5">
              <BrandMark />
              <div>
                <div className="text-lg font-extrabold text-white">
                  {CONTACT_INFO.brandName}
                </div>
                <div className="text-xs text-slate-400">
                  {CONTACT_INFO.brandSubtitle}
                </div>
              </div>
            </div>
            <p className="text-xs sm:text-sm text-slate-400 leading-7">
              تولیدکننده تخصصی اسکوپ‌های درجه‌یک نما برای سنگ، آجر و سرامیک در
              شهرک خودرو اراک؛ همراه با تأمین بکسل اسکوپ، چسب یک‌دو‌سه و برندهای
              معتبر بازار برای پروژه‌های سراسر کشور.
            </p>
          </div>

          {/* Column 2: Quick Category Access */}
          <div>
            <h3 className="text-sm font-bold text-white mb-4">
              دسترسی سریع به محصولات
            </h3>
            <ul className="space-y-2.5 text-xs sm:text-sm">
              <li>
                <button
                  type="button"
                  onClick={() => handleCategoryLink('skopan')}
                  className="hover:text-amber-400 transition-colors cursor-pointer text-right"
                >
                  اسکوپ تولیدی اسکوپان (سنگ، آجر، سرامیک)
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => handleCategoryLink('partner')}
                  className="hover:text-amber-400 transition-colors cursor-pointer text-right"
                >
                  محصولات برندهای همکار
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => handleCategoryLink('accessory')}
                  className="hover:text-amber-400 transition-colors cursor-pointer text-right"
                >
                  متفرقات و ملزومات اجرا (بکسل و چسب ۱۲۳)
                </button>
              </li>
              <li>
                <a href="#guide" className="hover:text-amber-400 transition-colors">
                  راهنمای انتخاب و سوالات متداول
                </a>
              </li>
            </ul>
          </div>

          {/* Column 3: Addresses & Nationwide Shipping */}
          <div>
            <h3 className="text-sm font-bold text-white mb-4">
              نشانی و ارسال سراسری
            </h3>
            <ul className="space-y-3 text-xs sm:text-sm text-slate-400">
              <li className="flex items-start gap-2.5">
                <Building2 className="h-4 w-4 text-amber-400 shrink-0 mt-1" aria-hidden="true" />
                <span>
                  <strong className="text-slate-200 font-semibold">دفتر مرکزی:</strong>{' '}
                  {CONTACT_INFO.headOfficeAddress}
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <Factory className="h-4 w-4 text-amber-400 shrink-0 mt-1" aria-hidden="true" />
                <span>
                  <strong className="text-slate-200 font-semibold">کارگاه تولیدی:</strong>{' '}
                  {CONTACT_INFO.workshopAddress}
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <Truck className="h-4 w-4 text-amber-400 shrink-0 mt-1" aria-hidden="true" />
                <span>{CONTACT_INFO.shippingCoverage}</span>
              </li>
            </ul>
          </div>

          {/* Column 4: Contact Channels */}
          <div>
            <h3 className="text-sm font-bold text-white mb-4">راه‌های ارتباطی</h3>
            <div className="space-y-3 text-xs sm:text-sm">
              <a
                href={CONTACT_INFO.phoneHref}
                className="flex items-center gap-2.5 text-slate-200 hover:text-amber-400 transition-colors tabular-nums"
              >
                <Phone className="h-4 w-4 text-amber-400 shrink-0" aria-hidden="true" />
                <span dir="ltr">{CONTACT_INFO.phoneDisplay}</span>
              </a>
              <a
                href={CONTACT_INFO.mobileHref}
                className="flex items-center gap-2.5 text-slate-200 hover:text-amber-400 transition-colors tabular-nums"
              >
                <Phone className="h-4 w-4 text-slate-400 shrink-0" aria-hidden="true" />
                <span dir="ltr">{CONTACT_INFO.mobileDisplay}</span>
              </a>
              <p className="text-xs text-slate-400 tabular-nums pt-1">
                {CONTACT_INFO.workingHours}
              </p>
              <div className="flex items-center gap-2.5 pt-2">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg bg-slate-800 hover:bg-emerald-600 text-slate-100 px-3 py-2 text-xs font-semibold transition-colors"
                >
                  <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>واتساپ</span>
                </a>
                <a
                  href={telegramUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg bg-slate-800 hover:bg-sky-600 text-slate-100 px-3 py-2 text-xs font-semibold transition-colors"
                >
                  <Send className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>تلگرام</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Copyright Bar */}
      <div className="border-t border-slate-800 bg-slate-950/60">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-4 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-400">
          <p>© ۱۴۰۵ تمامی حقوق برای مجموعه تولیدی اسکوپان محفوظ است.</p>
          <p>تولید مستقیم کارگاه شهرک خودرو اراک</p>
        </div>
      </div>
    </footer>
  );
}
