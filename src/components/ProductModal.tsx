import { useEffect, useState } from 'react';
import { Award, Check, Minus, Plus, Wrench, X } from 'lucide-react';
import type { Product } from '../types/catalog';
import { toPersianDigits } from '../utils/catalogLogic';
import { ProductVisual } from './ProductVisual';

interface ProductModalProps {
  product: Product | null;
  onClose: () => void;
  onAddToQuote: (product: Product, qty: number) => void;
}

export function ProductModal({
  product,
  onClose,
  onAddToQuote,
}: ProductModalProps) {
  const [qty, setQty] = useState(1);
  const [justAdded, setJustAdded] = useState(false);

  useEffect(() => {
    setQty(1);
    setJustAdded(false);
  }, [product?.id]);

  useEffect(() => {
    if (!product) return;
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
  }, [product, onClose]);

  if (!product) return null;

  const isSkopan = product.category === 'skopan';

  const handleAdd = () => {
    onAddToQuote(product, qty);
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1800);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-slate-950/60 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="product-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-2xl bg-white border border-slate-200 shadow-2xl">
        {/* Sticky Modal Header */}
        <div className="sticky top-0 z-10 flex items-center justify-between gap-4 bg-white/95 backdrop-blur-sm border-b border-slate-200 px-6 py-4">
          <div className="min-w-0">
            <div className="flex items-center gap-2 text-xs">
              <span
                className={`inline-flex items-center gap-1 rounded px-2 py-0.5 font-bold ${
                  isSkopan
                    ? 'bg-amber-600 text-white'
                    : 'bg-slate-800 text-white'
                }`}
              >
                {isSkopan && <Award className="h-3.5 w-3.5" aria-hidden="true" />}
                <span>{product.originLabel}</span>
              </span>
              <span className="text-slate-400 font-mono" dir="ltr">
                {product.sku}
              </span>
            </div>
            <h3
              id="product-modal-title"
              className="mt-1 text-lg sm:text-xl font-extrabold text-slate-900 truncate"
            >
              {product.name}
            </h3>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="بستن پنجره مشخصات فنی"
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-100 hover:text-slate-900 transition-colors shrink-0 cursor-pointer"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        {/* Body */}
        <div className="p-6 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
            <div className="md:col-span-5 rounded-xl overflow-hidden border border-slate-200 aspect-[4/3]">
              <ProductVisual product={product} className="h-full w-full" />
            </div>

            <div className="md:col-span-7 space-y-4">
              <div className="text-xs font-semibold text-slate-500 flex items-center flex-wrap gap-2">
                <span>سازگاری مصالح:</span>
                <span className="text-slate-800">
                  {product.materialLabels.join(' · ')}
                </span>
              </div>

              <p className="text-sm text-slate-700 leading-7">
                {product.description}
              </p>

              {/* Quantity & Add to Quote Box */}
              <div className="rounded-xl bg-slate-50 border border-slate-200 p-4 space-y-3">
                <div className="flex items-center justify-between text-xs text-slate-600">
                  <span>واحد سفارش:</span>
                  <span className="font-bold text-slate-900 tabular-nums">
                    {product.unitLabel}
                  </span>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <div className="inline-flex items-center rounded-lg border border-slate-300 bg-white">
                    <button
                      type="button"
                      onClick={() => setQty((prev) => Math.min(999, prev + 1))}
                      aria-label="افزایش تعداد بسته"
                      className="h-10 w-10 inline-flex items-center justify-center text-slate-700 hover:bg-slate-100 rounded-r-lg cursor-pointer"
                    >
                      <Plus className="h-4 w-4" aria-hidden="true" />
                    </button>
                    <span className="w-12 text-center text-sm font-bold text-slate-900 tabular-nums">
                      {toPersianDigits(qty)}
                    </span>
                    <button
                      type="button"
                      onClick={() => setQty((prev) => Math.max(1, prev - 1))}
                      aria-label="کاهش تعداد بسته"
                      className="h-10 w-10 inline-flex items-center justify-center text-slate-700 hover:bg-slate-100 rounded-l-lg cursor-pointer"
                    >
                      <Minus className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={handleAdd}
                    className={`flex-1 inline-flex items-center justify-center gap-2 rounded-lg px-5 py-2.5 text-sm font-bold text-white transition-colors cursor-pointer whitespace-nowrap ${
                      justAdded
                        ? 'bg-emerald-700 hover:bg-emerald-800'
                        : 'bg-amber-600 hover:bg-amber-700'
                    }`}
                  >
                    {justAdded ? (
                      <>
                        <Check className="h-4 w-4" aria-hidden="true" />
                        <span>به لیست استعلام اضافه شد</span>
                      </>
                    ) : (
                      <>
                        <Plus className="h-4 w-4" aria-hidden="true" />
                        <span>افزودن به لیست استعلام قیمت</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Technical Specs Table */}
          <div>
            <h4 className="text-sm sm:text-base font-bold text-slate-900 mb-3">
              جدول مشخصات فنی و مهندسی
            </h4>
            <div className="rounded-xl border border-slate-200 overflow-hidden">
              <table className="w-full text-sm text-right border-collapse">
                <tbody className="divide-y divide-slate-200">
                  {product.fullSpecs.map((row, idx) => (
                    <tr
                      key={row.label}
                      className={idx % 2 === 0 ? 'bg-slate-50/70' : 'bg-white'}
                    >
                      <th
                        scope="row"
                        className="w-1/3 px-4 py-3 text-xs sm:text-sm font-semibold text-slate-600 align-top"
                      >
                        {row.label}
                      </th>
                      <td className="px-4 py-3 text-xs sm:text-sm font-medium text-slate-900 tabular-nums">
                        {row.value}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Installation Guidelines */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <Wrench className="h-4 w-4 text-amber-600" aria-hidden="true" />
              <h4 className="text-sm sm:text-base font-bold text-slate-900">
                نکات کلیدی نصب و اجرای اصولی
              </h4>
            </div>
            <ol className="space-y-2.5 rounded-xl bg-slate-50 border border-slate-200 p-4 text-xs sm:text-sm text-slate-700 leading-7">
              {product.installationTips.map((tip, index) => (
                <li key={tip} className="flex items-start gap-2.5">
                  <span className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-slate-900 text-[11px] font-bold text-white tabular-nums mt-1">
                    {toPersianDigits(index + 1)}
                  </span>
                  <span>{tip}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </div>
  );
}
