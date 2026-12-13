import {
  Award,
  Check,
  Eye,
  Plus,
  RotateCcw,
  Search,
  X,
} from 'lucide-react';
import { CATEGORY_TABS, MATERIAL_FILTERS } from '../data/catalog';
import type {
  CategoryFilter,
  MaterialFilter,
  Product,
  QuoteItem,
} from '../types/catalog';
import { toPersianDigits } from '../utils/catalogLogic';
import { ProductVisual } from './ProductVisual';

interface ProductCatalogProps {
  products: Product[];
  activeCategory: CategoryFilter;
  onCategoryChange: (cat: CategoryFilter) => void;
  activeMaterial: MaterialFilter;
  onMaterialChange: (mat: MaterialFilter) => void;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  quoteItems: QuoteItem[];
  onInspectProduct: (product: Product) => void;
  onAddToQuote: (product: Product) => void;
}

export function ProductCatalog({
  products,
  activeCategory,
  onCategoryChange,
  activeMaterial,
  onMaterialChange,
  searchQuery,
  onSearchChange,
  quoteItems,
  onInspectProduct,
  onAddToQuote,
}: ProductCatalogProps) {
  const selectedTabMeta = CATEGORY_TABS.find((t) => t.id === activeCategory);

  const getQuoteQty = (productId: string) => {
    return quoteItems.find((item) => item.product.id === productId)?.quantity ?? 0;
  };

  const resetAllFilters = () => {
    onCategoryChange('all');
    onMaterialChange('all');
    onSearchChange('');
  };

  return (
    <section id="products" className="py-16 lg:py-20 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Heading & Inline Search */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-8 border-b border-slate-200">
          <div>
            <p className="text-xs font-bold text-amber-700 mb-2">
              کاتالوگ تخصصی تولید و تأمین اسکوپان
            </p>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
              محصولات و تجهیزات نما
            </h2>
            <p className="mt-2 text-sm sm:text-base text-slate-600 max-w-2xl">
              تمامی محصولات تولیدی کارگاه اسکوپان به همراه اقلام منتخب برندهای
              همکار و ملزومات اجرایی پای کار برای سفارش و استعلام قیمت روز.
            </p>
          </div>

          <div className="relative w-full md:w-72 shrink-0">
            <label htmlFor="catalog-search-input" className="sr-only">
              جستجو در کاتالوگ محصولات
            </label>
            <input
              id="catalog-search-input"
              type="search"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="جستجوی نام محصول، مصالح یا کد فنی..."
              className="w-full rounded-lg border border-slate-300 bg-slate-50 pr-10 pl-9 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:bg-white focus:border-amber-600 focus:outline-none transition-colors"
            />
            <Search
              className="h-4 w-4 text-slate-400 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => onSearchChange('')}
                aria-label="پاک کردن متن جستجو"
                className="absolute left-2.5 top-1/2 -translate-y-1/2 p-1 text-slate-400 hover:text-slate-700 cursor-pointer"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            )}
          </div>
        </div>

        {/* Category Tabs */}
        <div
          role="tablist"
          aria-label="دسته‌بندی محصولات"
          className="mt-6 flex flex-wrap items-center gap-2"
        >
          {CATEGORY_TABS.map((tab) => {
            const isActive = activeCategory === tab.id;
            const isSkopanTab = tab.id === 'skopan';
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => onCategoryChange(tab.id)}
                className={`px-4 py-2.5 rounded-lg text-sm font-semibold transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-600 ${
                  isActive
                    ? isSkopanTab
                      ? 'bg-amber-600 text-white'
                      : 'bg-slate-900 text-white'
                    : isSkopanTab
                    ? 'bg-amber-50 text-amber-900 border border-amber-200 hover:bg-amber-100'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Category Intro Strip */}
        {selectedTabMeta?.intro && (
          <div
            data-testid="category-intro-banner"
            className={`mt-4 rounded-xl px-5 py-4 border text-sm leading-7 ${
              activeCategory === 'skopan'
                ? 'bg-amber-50/70 border-amber-200 text-slate-800'
                : 'bg-slate-50 border-slate-200 text-slate-700'
            }`}
          >
            <span className="font-bold text-slate-900 ml-1.5">
              {selectedTabMeta.label}:
            </span>
            <span>{selectedTabMeta.intro}</span>
          </div>
        )}

        {/* Secondary Material Filter Chips */}
        <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
          <div
            className="flex flex-wrap items-center gap-2"
            role="group"
            aria-label="فیلتر بر اساس نوع مصالح نما"
          >
            <span className="text-xs font-semibold text-slate-500 ml-1">
              فیلتر مصالح:
            </span>
            {MATERIAL_FILTERS.map((mat) => {
              const isSelected = activeMaterial === mat.id;
              return (
                <button
                  key={mat.id}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => onMaterialChange(mat.id)}
                  className={`px-3.5 py-1.5 rounded-md text-xs sm:text-[13px] font-medium transition-colors whitespace-nowrap cursor-pointer ${
                    isSelected
                      ? 'bg-slate-900 text-white'
                      : 'bg-white text-slate-700 border border-slate-200 hover:border-slate-400'
                  }`}
                >
                  {mat.label}
                </button>
              );
            })}
          </div>

          <div className="text-xs font-medium text-slate-500 tabular-nums">
            نمایش {toPersianDigits(products.length)} محصول
          </div>
        </div>

        {/* Product Grid or Empty State */}
        {products.length === 0 ? (
          <div
            data-testid="catalog-empty-state"
            className="mt-10 rounded-xl border border-slate-200 bg-slate-50 py-14 px-6 text-center"
          >
            <p className="text-base font-bold text-slate-900">
              محصولی مطابق با فیلتر یا عبارت جستجوی شما یافت نشد.
            </p>
            <p className="mt-2 text-sm text-slate-600">
              می‌توانید فیلترها را بازنشانی کنید یا برای سفارش اختصاصی با واحد فروش
              تماس بگیرید.
            </p>
            <button
              type="button"
              onClick={resetAllFilters}
              className="mt-5 inline-flex items-center gap-2 rounded-lg bg-slate-900 hover:bg-slate-800 text-white px-4 py-2.5 text-sm font-semibold transition-colors cursor-pointer"
            >
              <RotateCcw className="h-4 w-4" aria-hidden="true" />
              <span>نمایش همه محصولات</span>
            </button>
          </div>
        ) : (
          <div
            data-testid="product-grid"
            className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {products.map((product) => {
              const isSkopan = product.category === 'skopan';
              const inQuoteQty = getQuoteQty(product.id);

              return (
                <article
                  key={product.id}
                  data-testid={`product-card-${product.id}`}
                  className={`group rounded-xl bg-white border flex flex-col overflow-hidden transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md ${
                    isSkopan
                      ? 'border-amber-200/90'
                      : 'border-slate-200'
                  }`}
                >
                  {/* Image / Engineering Visual Header */}
                  <div className="relative aspect-[4/3] w-full border-b border-slate-100">
                    <ProductVisual product={product} className="h-full w-full" />

                    {/* Origin Badge — Prominent Gold/Amber for Skopan Manufactured */}
                    <div
                      className={`absolute top-3 right-3 inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-bold shadow-xs ${
                        isSkopan
                          ? 'bg-amber-600 text-white'
                          : product.category === 'partner'
                          ? 'bg-slate-800 text-white'
                          : 'bg-slate-700 text-slate-50'
                      }`}
                    >
                      {isSkopan && (
                        <Award className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      )}
                      <span>{product.originLabel}</span>
                    </div>
                  </div>

                  {/* Card Body */}
                  <div className="p-5 flex-1 flex flex-col">
                    {/* Clean unboxed material compatibility tags + SKU */}
                    <div className="flex items-center justify-between gap-2 text-xs text-slate-500 mb-2">
                      <div className="flex items-center flex-wrap gap-1.5 font-medium text-slate-600">
                        {product.materialLabels.map((label, idx) => (
                          <span key={label} className="inline-flex items-center gap-1.5">
                            {idx > 0 && (
                              <span aria-hidden="true" className="text-slate-300">
                                ·
                              </span>
                            )}
                            <span>{label}</span>
                          </span>
                        ))}
                      </div>
                      <span className="font-mono text-[11px] text-slate-400 shrink-0" dir="ltr">
                        {product.sku}
                      </span>
                    </div>

                    <h3 className="text-base sm:text-[17px] font-bold text-slate-900 leading-snug">
                      {product.name}
                    </h3>
                    <p className="mt-1.5 text-xs sm:text-[13px] text-slate-600 leading-6">
                      {product.shortSubtitle}
                    </p>

                    {/* Technical Summary Specs */}
                    <dl className="mt-4 pt-4 border-t border-slate-100 space-y-2 text-xs flex-1">
                      <div className="flex items-start justify-between gap-3">
                        <dt className="text-slate-500 shrink-0">جنس:</dt>
                        <dd className="text-slate-800 font-medium text-left">
                          {product.summarySpecs.material}
                        </dd>
                      </div>
                      <div className="flex items-start justify-between gap-3">
                        <dt className="text-slate-500 shrink-0">کاربرد:</dt>
                        <dd className="text-slate-800 font-medium text-left">
                          {product.summarySpecs.usage}
                        </dd>
                      </div>
                      <div className="flex items-start justify-between gap-3">
                        <dt className="text-slate-500 shrink-0">بسته‌بندی:</dt>
                        <dd className="text-slate-800 font-medium text-left tabular-nums">
                          {product.summarySpecs.packaging}
                        </dd>
                      </div>
                    </dl>

                    {/* Action Buttons */}
                    <div className="mt-5 pt-4 border-t border-slate-100 grid grid-cols-2 gap-2">
                      <button
                        type="button"
                        onClick={() => onInspectProduct(product)}
                        aria-label={`مشاهده مشخصات فنی ${product.name}`}
                        className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 text-slate-800 px-2.5 py-2.5 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap"
                      >
                        <Eye className="h-3.5 w-3.5 text-slate-500 shrink-0" aria-hidden="true" />
                        <span>مشاهده مشخصات فنی</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => onAddToQuote(product)}
                        aria-label={`افزودن ${product.name} به لیست استعلام`}
                        className={`inline-flex items-center justify-center gap-1.5 rounded-lg px-2.5 py-2.5 text-xs font-bold transition-colors cursor-pointer whitespace-nowrap ${
                          inQuoteQty > 0
                            ? 'bg-emerald-700 hover:bg-emerald-800 text-white'
                            : isSkopan
                            ? 'bg-amber-600 hover:bg-amber-700 text-white'
                            : 'bg-slate-900 hover:bg-slate-800 text-white'
                        }`}
                      >
                        {inQuoteQty > 0 ? (
                          <>
                            <Check className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                            <span className="tabular-nums">
                              در لیست ({toPersianDigits(inQuoteQty)})
                            </span>
                          </>
                        ) : (
                          <>
                            <Plus className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                            <span>افزودن به لیست استعلام</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
