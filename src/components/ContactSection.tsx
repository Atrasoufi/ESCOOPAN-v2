import { useState } from 'react';
import {
  Building2,
  CheckCircle2,
  Clock,
  Factory,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from 'lucide-react';
import { CONTACT_INFO, INQUIRY_CATEGORIES } from '../data/catalog';
import type { InquiryFormData } from '../types/catalog';
import {
  generateReferenceCode,
  toPersianDigits,
  validateInquiryForm,
} from '../utils/catalogLogic';

interface ContactSectionProps {
  onNotify: (message: string) => void;
}

export function ContactSection({ onNotify }: ContactSectionProps) {
  const [formData, setFormData] = useState<InquiryFormData>({
    fullName: '',
    phone: '',
    city: '',
    category: INQUIRY_CATEGORIES[0],
    description: '',
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  const handleFieldChange = <K extends keyof InquiryFormData>(
    key: K,
    value: InquiryFormData[K]
  ) => {
    setFormData((prev) => ({ ...prev, [key]: value }));
    if (errors[key]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[key];
        return next;
      });
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validation = validateInquiryForm(formData);
    if (!validation.valid) {
      setErrors(validation.errors);
      return;
    }

    const refCode = generateReferenceCode();
    setErrors({});
    setSubmittedRef(refCode);
    onNotify(`درخواست شما با کد پیگیری ${refCode} ثبت شد.`);
  };

  const whatsappUrl = `https://wa.me/${CONTACT_INFO.whatsappNumber}?text=${encodeURIComponent(
    'سلام، جهت ثبت سفارش عمده و دریافت مشاوره فنی اسکوپ نما پیام می‌دهم.'
  )}`;
  const telegramUrl = `https://t.me/${CONTACT_INFO.telegramHandle}`;

  return (
    <section
      id="contact"
      className="py-16 lg:py-20 bg-slate-50 border-t border-slate-200"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-10">
          <p className="text-xs font-bold text-amber-700 mb-2">
            ارتباط مستقیم با واحد فروش و کارگاه تولیدی
          </p>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            تماس با ما و ثبت سفارش
          </h2>
          <p className="mt-2 text-sm sm:text-base text-slate-600 leading-7">
            برای دریافت قیمت روز کارگاهی، مشاوره انتخاب اسکوپ یا ثبت سفارش عمده
            پروژه، فرم زیر را تکمیل کنید یا مستقیماً با ما در تماس باشید.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Column 1: Contact Info + Architectural Arak Location Map Card */}
          <div className="lg:col-span-5 space-y-5">
            <div className="rounded-xl bg-white border border-slate-200 p-6 space-y-5">
              <div className="flex items-start gap-3.5">
                <Building2 className="h-5 w-5 text-amber-600 shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <div className="text-xs font-semibold text-slate-500">دفتر مرکزی</div>
                  <div className="text-sm font-bold text-slate-900 mt-0.5">
                    {CONTACT_INFO.headOfficeAddress}
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Factory className="h-5 w-5 text-amber-600 shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <div className="text-xs font-semibold text-slate-500">کارگاه تولیدی</div>
                  <div className="text-sm font-bold text-slate-900 mt-0.5">
                    {CONTACT_INFO.workshopAddress}
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Clock className="h-5 w-5 text-amber-600 shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <div className="text-xs font-semibold text-slate-500">ساعات پاسخگویی</div>
                  <div className="text-sm font-bold text-slate-900 mt-0.5 tabular-nums">
                    {CONTACT_INFO.workingHours}
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Phone className="h-5 w-5 text-amber-600 shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <div className="text-xs font-semibold text-slate-500">
                    شماره تماس مستقیم فروش
                  </div>
                  <div className="mt-1 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm font-bold text-slate-900 tabular-nums">
                    <a
                      href={CONTACT_INFO.phoneHref}
                      dir="ltr"
                      className="hover:text-amber-700 transition-colors"
                    >
                      {CONTACT_INFO.phoneDisplay}
                    </a>
                    <span className="text-slate-300" aria-hidden="true">
                      /
                    </span>
                    <a
                      href={CONTACT_INFO.mobileHref}
                      dir="ltr"
                      className="hover:text-amber-700 transition-colors"
                    >
                      {CONTACT_INFO.mobileDisplay}
                    </a>
                  </div>
                </div>
              </div>

              {/* Direct WhatsApp & Telegram Buttons */}
              <div className="pt-4 border-t border-slate-100 grid grid-cols-2 gap-3">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2.5 text-xs sm:text-sm font-bold transition-colors"
                >
                  <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>واتساپ فروش</span>
                </a>
                <a
                  href={telegramUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-lg bg-sky-600 hover:bg-sky-700 text-white px-4 py-2.5 text-xs sm:text-sm font-bold transition-colors"
                >
                  <Send className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>تلگرام اسکوپان</span>
                </a>
              </div>
            </div>

            {/* Clean Architectural Location Map Card (Arak) */}
            <div className="rounded-xl bg-white border border-slate-200 overflow-hidden">
              <div className="relative h-48 bg-slate-100 overflow-hidden">
                <svg
                  viewBox="0 0 420 200"
                  className="h-full w-full"
                  role="img"
                  aria-label="نقشه شماتیک موقعیت دفتر مرکزی و کارگاه تولیدی اسکوپان در شهر اراک"
                >
                  <rect width="420" height="200" fill="#F1F5F9" />
                  {/* Subtle city road grid */}
                  <path
                    d="M 0 60 L 420 60 M 0 135 L 420 135 M 110 0 L 110 200 M 285 0 L 285 200"
                    stroke="#CBD5E1"
                    strokeWidth="6"
                  />
                  <path
                    d="M 0 98 L 420 98 M 195 0 L 195 200 M 355 0 L 355 200"
                    stroke="#E2E8F0"
                    strokeWidth="2.5"
                  />
                  {/* Connecting corridor */}
                  <path
                    d="M 110 60 Q 195 95 285 135"
                    fill="none"
                    stroke="#D97706"
                    strokeWidth="2.5"
                    strokeDasharray="6 4"
                  />
                  {/* Pin 1: Head Office */}
                  <circle cx="110" cy="60" r="10" fill="#0F172A" />
                  <circle cx="110" cy="60" r="4" fill="#F59E0B" />
                  {/* Pin 2: Workshop */}
                  <circle cx="285" cy="135" r="10" fill="#D97706" />
                  <circle cx="285" cy="135" r="4" fill="#FFFFFF" />
                </svg>

                <div className="absolute top-3 right-3 rounded-lg bg-slate-900/90 text-white px-3 py-1.5 text-xs font-semibold flex items-center gap-1.5">
                  <MapPin className="h-3.5 w-3.5 text-amber-400" aria-hidden="true" />
                  <span>موقعیت دفتر و کارگاه — استان مرکزی، اراک</span>
                </div>

                <div className="absolute bottom-3 right-3 left-3 flex flex-wrap items-center justify-between gap-2 text-[11px] font-semibold">
                  <span className="rounded bg-white/95 border border-slate-200 px-2.5 py-1 text-slate-800">
                    دفتر: خیابان نوید (چسبیده به مسجد)
                  </span>
                  <span className="rounded bg-amber-50/95 border border-amber-200 px-2.5 py-1 text-amber-900">
                    کارگاه: شهرک خودرو
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Column 2: Quick Inquiry & Bulk Order Form */}
          <div className="lg:col-span-7">
            <div className="rounded-xl bg-white border border-slate-200 p-6 sm:p-8">
              <h3 className="text-lg font-extrabold text-slate-900">
                فرم استعلام سریع و ثبت سفارش عمده
              </h3>
              <p className="mt-1 text-xs sm:text-sm text-slate-500">
                مشخصات تماس و نیاز پروژه را ثبت کنید تا کارشناسان فروش در همان روز
                تماس بگیرند.
              </p>

              {submittedRef ? (
                <div
                  data-testid="contact-form-confirmation"
                  className="mt-6 rounded-xl bg-emerald-50 border border-emerald-200 p-6 space-y-4"
                >
                  <div className="flex items-start gap-3">
                    <CheckCircle2
                      className="h-6 w-6 text-emerald-600 shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <div>
                      <h4 className="text-base font-extrabold text-slate-900">
                        درخواست شما با موفقیت ثبت شد
                      </h4>
                      <p className="mt-1 text-sm text-slate-700 leading-7">
                        ممنون {formData.fullName} گرامی؛ درخواست شما در دسته{' '}
                        <span className="font-semibold">{formData.category}</span>{' '}
                        برای شهر <span className="font-semibold">{formData.city}</span>{' '}
                        با کد پیگیری{' '}
                        <span className="font-mono font-bold text-slate-900" dir="ltr">
                          {submittedRef}
                        </span>{' '}
                        ثبت گردید. همکاران ما با شماره{' '}
                        <span className="font-semibold tabular-nums" dir="ltr">
                          {toPersianDigits(formData.phone)}
                        </span>{' '}
                        تماس خواهند گرفت.
                      </p>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      setSubmittedRef(null);
                      setFormData({
                        fullName: '',
                        phone: '',
                        city: '',
                        category: INQUIRY_CATEGORIES[0],
                        description: '',
                      });
                    }}
                    className="inline-flex items-center justify-center rounded-lg border border-slate-300 bg-white hover:bg-slate-50 text-slate-800 px-4 py-2 text-xs sm:text-sm font-semibold transition-colors cursor-pointer"
                  >
                    ثبت درخواست جدید
                  </button>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  noValidate
                  className="mt-6 space-y-5"
                  data-testid="contact-inquiry-form"
                >
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="contact-fullname"
                        className="block text-xs sm:text-sm font-semibold text-slate-700 mb-1.5"
                      >
                        نام و نام خانوادگی <span className="text-red-600">*</span>
                      </label>
                      <input
                        id="contact-fullname"
                        type="text"
                        value={formData.fullName}
                        onChange={(e) =>
                          handleFieldChange('fullName', e.target.value)
                        }
                        placeholder="مثلاً مهندس حسین احمدی"
                        className={`w-full rounded-lg border px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none ${
                          errors.fullName
                            ? 'border-red-500 bg-red-50/40'
                            : 'border-slate-300 focus:border-amber-600'
                        }`}
                      />
                      {errors.fullName && (
                        <p role="alert" className="mt-1 text-xs text-red-600">
                          {errors.fullName}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-phone"
                        className="block text-xs sm:text-sm font-semibold text-slate-700 mb-1.5"
                      >
                        شماره تماس <span className="text-red-600">*</span>
                      </label>
                      <input
                        id="contact-phone"
                        type="tel"
                        dir="ltr"
                        value={formData.phone}
                        onChange={(e) =>
                          handleFieldChange('phone', e.target.value)
                        }
                        placeholder="09181234567"
                        className={`w-full rounded-lg border px-3.5 py-2.5 text-sm text-left text-slate-900 placeholder:text-slate-400 focus:outline-none tabular-nums ${
                          errors.phone
                            ? 'border-red-500 bg-red-50/40'
                            : 'border-slate-300 focus:border-amber-600'
                        }`}
                      />
                      {errors.phone && (
                        <p role="alert" className="mt-1 text-xs text-red-600">
                          {errors.phone}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="contact-city"
                        className="block text-xs sm:text-sm font-semibold text-slate-700 mb-1.5"
                      >
                        شهر پروژه <span className="text-red-600">*</span>
                      </label>
                      <input
                        id="contact-city"
                        type="text"
                        value={formData.city}
                        onChange={(e) =>
                          handleFieldChange('city', e.target.value)
                        }
                        placeholder="مثلاً اراک، تهران، اصفهان، مشهد..."
                        className={`w-full rounded-lg border px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none ${
                          errors.city
                            ? 'border-red-500 bg-red-50/40'
                            : 'border-slate-300 focus:border-amber-600'
                        }`}
                      />
                      {errors.city && (
                        <p role="alert" className="mt-1 text-xs text-red-600">
                          {errors.city}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-category"
                        className="block text-xs sm:text-sm font-semibold text-slate-700 mb-1.5"
                      >
                        دسته‌بندی مورد نیاز <span className="text-red-600">*</span>
                      </label>
                      <select
                        id="contact-category"
                        value={formData.category}
                        onChange={(e) =>
                          handleFieldChange('category', e.target.value)
                        }
                        className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-amber-600 focus:outline-none"
                      >
                        {INQUIRY_CATEGORIES.map((cat) => (
                          <option key={cat} value={cat}>
                            {cat}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-description"
                      className="block text-xs sm:text-sm font-semibold text-slate-700 mb-1.5"
                    >
                      توضیحات پروژه (متراژ نما، نوع سنگ/آجر/سرامیک، تعداد تقریبی)
                    </label>
                    <textarea
                      id="contact-description"
                      rows={4}
                      value={formData.description}
                      onChange={(e) =>
                        handleFieldChange('description', e.target.value)
                      }
                      placeholder="لطفاً نوع مصالح نما، متراژ تقریبی یا اقلام مورد نظر (مانند اسکوپ پروانه‌ای، بکسل اسکوپ یا چسب یک‌دو‌سه) را شرح دهید..."
                      className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-amber-600 focus:outline-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-lg bg-amber-600 hover:bg-amber-700 text-white px-7 py-3 text-sm sm:text-base font-bold transition-colors cursor-pointer"
                  >
                    <span>ثبت درخواست و دریافت تماس</span>
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
