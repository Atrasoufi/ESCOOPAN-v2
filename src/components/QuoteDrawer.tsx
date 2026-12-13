import { useEffect, useState } from 'react';
import {
  Check,
  CheckCircle2,
  ClipboardList,
  Copy,
  MessageCircle,
  Minus,
  Plus,
  Send,
  Trash2,
  X,
} from 'lucide-react';
import { CONTACT_INFO } from '../data/catalog';
import type { QuoteCustomerInfo, QuoteItem } from '../types/catalog';
import {
  formatProformaWhatsAppText,
  generateReferenceCode,
  getTotalQuoteCount,
  toPersianDigits,
  validateQuoteSubmission,
} from '../utils/catalogLogic';

interface QuoteDrawerProps {
  open: boolean;
  onClose: () => void;
  items: QuoteItem[];
  onUpdateQty: (productId: string, qty: number) => void;
  onRemoveItem: (productId: string) => void;
  onClearItems: () => void;
  onNotify: (message: string) => void;
}

interface SubmittedQuoteState {
  referenceCode: string;
  formattedSummary: string;
  whatsappHref: string;
  customerPhone: string;
  customerCity: string;
}

export function QuoteDrawer({
  open,
  onClose,
  items,
  onUpdateQty,
  onRemoveItem,
  onClearItems,
  onNotify,
}: QuoteDrawerProps) {
  const [customer, setCustomer] = useState<QuoteCustomerInfo>({
    customerName: '',
    phone: '',
    city: '',
    notes: '',
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState<SubmittedQuoteState | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKeyDown);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [open, onClose]);

  if (!open) return null;

  const totalPackages = getTotalQuoteCount(items);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validation = validateQuoteSubmission(customer, items);
    if (!validation.valid) {
      setErrors(validation.errors);
      return;
    }

    const referenceCode = generateReferenceCode();
    const formattedSummary = formatProformaWhatsAppText({
      referenceCode,
      customer,
      items,
    });
    const whatsappHref = `https://wa.me/${CONTACT_INFO.whatsappNumber}?text=${encodeURIComponent(
      formattedSummary
    )}`;

    setErrors({});
    setSubmitted({
      referenceCode,
      formattedSummary,
      whatsappHref,
      customerPhone: customer.phone,
      customerCity: customer.city,
    });
    onNotify('لیست استعلام قیمت با موفقیت آماده و ثبت شد.');
  };

  const handleCopySummary = async () => {
    if (!submitted) return;
    try {
      await navigator.clipboard.writeText(submitted.formattedSummary);
      setCopied(true);
      onNotify('متن پیش‌فاکتور در حافظه کپی شد.');
      setTimeout(() => setCopied(false), 2000);
    } catch {
      onNotify('امکان کپی خودکار نبود؛ متن خلاصه را انتخاب و کپی کنید.');
    }
  };

  const handleStartNewQuote = () => {
    setSubmitted(null);
    onClearItems();
    setCustomer({ customerName: '', phone: '', city: '', notes: '' });
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-slate-950/60 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="quote-drawer-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      {/* In RTL flex justify-end aligns cleanly to the left edge */}
      <div className="relative w-full max-w-lg h-full bg-white shadow-2xl border-r border-slate-200 flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between gap-3 px-6 py-4 bg-slate-900 text-white shrink-0">
          <div className="flex items-center gap-2.5">
            <ClipboardList className="h-5 w-5 text-amber-400 shrink-0" aria-hidden="true" />
            <div>
              <h2 id="quote-drawer-title" className="text-base font-bold">
                لیست استعلام قیمت / پیش‌فاکتور
              </h2>
              <p className="text-xs text-slate-300 tabular-nums">
                {items.length > 0
                  ? `${toPersianDigits(items.length)} ردیف کالا • مجموعاً ${toPersianDigits(totalPackages)} بسته`
                  : 'استعلام نرخ روز کارگاه شهرک خودرو اراک'}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="بستن لیست استعلام قیمت"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-slate-300 hover:bg-slate-800 hover:text-white transition-colors cursor-pointer"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        {/* Drawer Body */}
        <div className="flex-1 overflow-y-auto p-6">
          {submitted ? (
            <div data-testid="quote-confirmation-state" className="space-y-5">
              <div className="rounded-xl bg-emerald-50 border border-emerald-200 p-5 text-center">
                <CheckCircle2
                  className="h-10 w-10 text-emerald-600 mx-auto mb-2.5"
                  aria-hidden="true"
                />
                <h3 className="text-base font-extrabold text-slate-900">
                  درخواست استعلام قیمت شما ثبت شد
                </h3>
                <p className="mt-1.5 text-xs sm:text-sm text-slate-600 leading-6">
                  کد پیگیری{' '}
                  <span className="font-bold text-slate-900 font-mono" dir="ltr">
                    {submitted.referenceCode}
                  </span>{' '}
                  برای شماره{' '}
                  <span className="font-semibold tabular-nums" dir="ltr">
                    {toPersianDigits(submitted.customerPhone)}
                  </span>{' '}
                  ({submitted.customerCity}) آماده ارسال است. کارشناسان فروش
                  اسکوپان در کوتاه‌ترین زمان با شما تماس می‌گیرند.
                </p>
              </div>

              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-bold text-slate-700">
                    خلاصه آماده ارسال به واتساپ / پیش‌فاکتور:
                  </span>
                  <button
                    type="button"
                    onClick={handleCopySummary}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-amber-700 hover:text-amber-800 cursor-pointer"
                  >
                    {copied ? (
                      <>
                        <Check className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>کپی شد</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>کپی متن</span>
                      </>
                    )}
                  </button>
                </div>
                <pre
                  data-testid="quote-summary-preview"
                  className="rounded-xl bg-slate-50 border border-dashed border-slate-300 p-4 text-xs text-slate-800 text-right whitespace-pre-wrap leading-7 font-sans"
                >
                  {submitted.formattedSummary}
                </pre>
              </div>

              <div className="flex flex-col gap-2.5">
                <a
                  href={submitted.whatsappHref}
                  target="_blank"
                  rel="noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-3 text-sm font-bold transition-colors"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>ارسال مستقیم لیست به واتساپ اسکوپان</span>
                </a>

                <button
                  type="button"
                  onClick={handleStartNewQuote}
                  className="w-full inline-flex items-center justify-center rounded-lg border border-slate-300 bg-white hover:bg-slate-50 text-slate-800 px-4 py-2.5 text-xs sm:text-sm font-semibold transition-colors cursor-pointer"
                >
                  پاک کردن لیست و ثبت استعلام جدید
                </button>
              </div>
            </div>
          ) : items.length === 0 ? (
            <div data-testid="quote-empty-state" className="py-16 text-center space-y-4">
              <div className="mx-auto h-14 w-14 rounded-2xl bg-slate-100 flex items-center justify-center text-slate-400">
                <ClipboardList className="h-7 w-7" aria-hidden="true" />
              </div>
              <h3 className="text-base font-bold text-slate-900">
                لیست استعلام قیمت شما خالی است
              </h3>
              <p className="text-sm text-slate-600 max-w-xs mx-auto leading-7">
                به دلیل نوسان روزانه نرخ ورق و مصالح، محصولات مورد نیاز پروژه را به
                لیست اضافه کنید تا پیش‌فاکتور دقیق و به‌روز برایتان صادر شود.
              </p>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  document
                    .getElementById('products')
                    ?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="inline-flex items-center justify-center rounded-lg bg-amber-600 hover:bg-amber-700 text-white px-5 py-2.5 text-sm font-bold transition-colors cursor-pointer"
              >
                مشاهده و انتخاب محصولات
              </button>
            </div>
          ) : (
            <div className="space-y-6">
              {/* Items List */}
              <div className="space-y-3" data-testid="quote-items-list">
                {items.map((item) => (
                  <div
                    key={item.product.id}
                    data-testid={`quote-item-${item.product.id}`}
                    className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 flex flex-col gap-3"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        <span
                          className={`text-[11px] font-bold ${
                            item.product.category === 'skopan'
                              ? 'text-amber-700'
                              : 'text-slate-500'
                          }`}
                        >
                          {item.product.originLabel}
                        </span>
                        <h3 className="text-sm font-bold text-slate-900 mt-0.5">
                          {item.product.name}
                        </h3>
                        <p className="text-xs text-slate-500 mt-0.5 tabular-nums">
                          واحد: {item.product.unitLabel}
                        </p>
                      </div>

                      <button
                        type="button"
                        onClick={() => onRemoveItem(item.product.id)}
                        aria-label={`حذف ${item.product.name} از لیست`}
                        className="p-1.5 text-slate-400 hover:text-red-600 rounded-md hover:bg-red-50 transition-colors cursor-pointer"
                      >
                        <Trash2 className="h-4 w-4" aria-hidden="true" />
                      </button>
                    </div>

                    <div className="flex items-center justify-between pt-2 border-t border-slate-200/80">
                      <span className="text-xs font-medium text-slate-600">
                        تعداد بسته:
                      </span>
                      <div className="inline-flex items-center rounded-lg border border-slate-300 bg-white">
                        <button
                          type="button"
                          onClick={() =>
                            onUpdateQty(item.product.id, item.quantity + 1)
                          }
                          aria-label={`افزایش تعداد ${item.product.name}`}
                          className="h-8 w-8 inline-flex items-center justify-center text-slate-700 hover:bg-slate-100 rounded-r-lg cursor-pointer"
                        >
                          <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                        <span
                          data-testid={`quote-qty-${item.product.id}`}
                          className="w-10 text-center text-xs font-bold text-slate-900 tabular-nums"
                        >
                          {toPersianDigits(item.quantity)}
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            onUpdateQty(item.product.id, item.quantity - 1)
                          }
                          aria-label={`کاهش تعداد ${item.product.name}`}
                          className="h-8 w-8 inline-flex items-center justify-center text-slate-700 hover:bg-slate-100 rounded-l-lg cursor-pointer"
                        >
                          <Minus className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Contractor Contact Form */}
              <form
                onSubmit={handleSubmit}
                noValidate
                className="space-y-4 pt-5 border-t border-slate-200"
              >
                <h3 className="text-sm font-extrabold text-slate-900">
                  مشخصات پیمانکار یا خریدار جهت ارسال پیش‌فاکتور
                </h3>

                <div>
                  <label
                    htmlFor="quote-customer-name"
                    className="block text-xs font-semibold text-slate-700 mb-1.5"
                  >
                    نام و نام خانوادگی / نام شرکت (اختیاری)
                  </label>
                  <input
                    id="quote-customer-name"
                    type="text"
                    value={customer.customerName}
                    onChange={(e) =>
                      setCustomer((prev) => ({
                        ...prev,
                        customerName: e.target.value,
                      }))
                    }
                    placeholder="مثلاً مهندس محمدی — شرکت ساختمانی ..."
                    className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-amber-600 focus:outline-none"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div>
                    <label
                      htmlFor="quote-phone"
                      className="block text-xs font-semibold text-slate-700 mb-1.5"
                    >
                      شماره تماس <span className="text-red-600">*</span>
                    </label>
                    <input
                      id="quote-phone"
                      type="tel"
                      dir="ltr"
                      value={customer.phone}
                      onChange={(e) => {
                        setCustomer((prev) => ({ ...prev, phone: e.target.value }));
                        if (errors.phone) {
                          setErrors((prev) => {
                            const next = { ...prev };
                            delete next.phone;
                            return next;
                          });
                        }
                      }}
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

                  <div>
                    <label
                      htmlFor="quote-city"
                      className="block text-xs font-semibold text-slate-700 mb-1.5"
                    >
                      شهر پروژه <span className="text-red-600">*</span>
                    </label>
                    <input
                      id="quote-city"
                      type="text"
                      value={customer.city}
                      onChange={(e) => {
                        setCustomer((prev) => ({ ...prev, city: e.target.value }));
                        if (errors.city) {
                          setErrors((prev) => {
                            const next = { ...prev };
                            delete next.city;
                            return next;
                          });
                        }
                      }}
                      placeholder="مثلاً اراک، تهران، قم..."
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
                </div>

                <div>
                  <label
                    htmlFor="quote-notes"
                    className="block text-xs font-semibold text-slate-700 mb-1.5"
                  >
                    توضیحات تکمیلی (زمان تحویل، نوع سنگ و...)
                  </label>
                  <textarea
                    id="quote-notes"
                    rows={2}
                    value={customer.notes}
                    onChange={(e) =>
                      setCustomer((prev) => ({ ...prev, notes: e.target.value }))
                    }
                    placeholder="در صورت نیاز به ضخامت سفارشی یا ارسال با باربری خاص بنویسید..."
                    className="w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-amber-600 focus:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-2 rounded-lg bg-amber-600 hover:bg-amber-700 text-white px-5 py-3 text-sm font-bold transition-colors cursor-pointer"
                >
                  <Send className="h-4 w-4" aria-hidden="true" />
                  <span>ارسال لیست برای استعلام قیمت فوری</span>
                </button>
              </form>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
