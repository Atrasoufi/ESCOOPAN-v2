import { useEffect, useRef, useState } from 'react';
import {
  ChevronDown,
  ClipboardList,
  Menu,
  MessageCircle,
  Phone,
  Search,
  Truck,
  X,
} from 'lucide-react';
import { CONTACT_INFO } from '../data/catalog';
import type { CategoryFilter } from '../types/catalog';
import { toPersianDigits } from '../utils/catalogLogic';

interface NavbarProps {
  searchQuery: string;
  onSearchChange: (value: string) => void;
  onSelectCategory: (category: CategoryFilter) => void;
  quoteItemCount: number;
  onOpenQuoteDrawer: () => void;
}

export function BrandMark() {
  return (
    <svg
      viewBox="0 0 36 36"
      className="h-9 w-9 shrink-0"
      aria-hidden="true"
    >
      <rect width="36" height="36" rx="8" fill="#0F172A" />
      {/* Geometric architectural facade clamp / butterfly anchor motif */}
      <path
        d="M9 24V12.5L15 16.5V24H9Z"
        fill="#F8FAFC"
      />
      <path
        d="M27 24V12.5L21 16.5V24H27Z"
        fill="#F8FAFC"
      />
      <path
        d="M15 16.5L18 11L21 16.5V24H15V16.5Z"
        fill="#D97706"
      />
      <rect x="8" y="25.5" width="20" height="2.2" rx="1" fill="#94A3B8" />
    </svg>
  );
}

export function Navbar({
  searchQuery,
  onSearchChange,
  onSelectCategory,
  quoteItemCount,
  onOpenQuoteDrawer,
}: NavbarProps) {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleOutsideClick = (e: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(e.target as Node)
      ) {
        setDropdownOpen(false);
      }
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setDropdownOpen(false);
        setMobileMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutsideClick);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleOutsideClick);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const handleCategoryPick = (category: CategoryFilter) => {
    onSelectCategory(category);
    setDropdownOpen(false);
    setMobileMenuOpen(false);
    const el = document.getElementById('products');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    const el = document.getElementById('products');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const whatsappUrl = `https://wa.me/${CONTACT_INFO.whatsappNumber}?text=${encodeURIComponent(
    'سلام، جهت مشاوره و استعلام قیمت اسکوپ نما از وب‌سایت اسکوپان پیام می‌دهم.'
  )}`;

  return (
    <>
      {/* Top Announcement Bar (scrolls away cleanly so sticky height stays compact on mobile) */}
      <div className="bg-slate-900 text-slate-100 border-b border-slate-800">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-2 flex flex-wrap items-center justify-between gap-2 text-xs sm:text-[13px]">
          <div className="flex items-center gap-2 font-medium text-slate-200">
            <Truck className="h-4 w-4 text-amber-400 shrink-0" aria-hidden="true" />
            <span>ارسال سریع سفارش‌ها به سراسر ایران</span>
          </div>

          <div className="flex items-center gap-4">
            <a
              href={CONTACT_INFO.phoneHref}
              className="inline-flex items-center gap-1.5 text-slate-200 hover:text-white transition-colors whitespace-nowrap tabular-nums"
              dir="ltr"
              aria-label={`تماس تلفنی با دفتر اسکوپان ${CONTACT_INFO.phoneDisplay}`}
            >
              <span className="font-semibold">{CONTACT_INFO.phoneDisplay}</span>
              <Phone className="h-3.5 w-3.5 text-amber-400" aria-hidden="true" />
            </a>
            <span className="text-slate-600 hidden sm:inline" aria-hidden="true">
              |
            </span>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-md bg-emerald-600 hover:bg-emerald-500 px-2.5 py-1 text-xs font-semibold text-white transition-colors whitespace-nowrap"
            >
              <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
              <span>واتساپ فروش</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Sticky Header */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 h-16 sm:h-[72px] flex items-center justify-between gap-4">
          {/* Brand Logo */}
          <a
            href="#hero"
            className="flex items-center gap-2.5 shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-600 rounded-md"
          >
            <BrandMark />
            <div className="flex flex-col leading-tight">
              <span className="text-lg sm:text-xl font-extrabold text-slate-900 tracking-tight whitespace-nowrap">
                {CONTACT_INFO.brandName}
              </span>
              <span className="text-[11px] font-medium text-slate-500 whitespace-nowrap">
                {CONTACT_INFO.brandSubtitle}
              </span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav
            aria-label="منوی اصلی"
            className="hidden lg:flex items-center gap-6 text-sm font-medium text-slate-700"
          >
            <a
              href="#hero"
              className="hover:text-slate-950 transition-colors whitespace-nowrap py-1"
            >
              صفحه اصلی
            </a>

            {/* Interactive Products Dropdown */}
            <div className="relative" ref={dropdownRef}>
              <button
                type="button"
                onClick={() => setDropdownOpen((prev) => !prev)}
                aria-expanded={dropdownOpen}
                aria-haspopup="menu"
                className="inline-flex items-center gap-1 hover:text-slate-950 transition-colors whitespace-nowrap py-1 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-600 rounded"
              >
                <span>محصولات</span>
                <ChevronDown
                  className={`h-4 w-4 text-slate-500 transition-transform duration-150 ${
                    dropdownOpen ? 'rotate-180' : ''
                  }`}
                  aria-hidden="true"
                />
              </button>

              {dropdownOpen && (
                <div
                  role="menu"
                  className="absolute right-0 top-full mt-2 w-72 rounded-xl bg-white border border-slate-200 shadow-lg py-2 z-50"
                >
                  <button
                    type="button"
                    role="menuitem"
                    onClick={() => handleCategoryPick('skopan')}
                    className="w-full text-right px-4 py-2.5 hover:bg-amber-50/70 transition-colors flex flex-col gap-0.5 cursor-pointer"
                  >
                    <span className="text-sm font-bold text-slate-900">
                      اسکوپ تولیدی اسکوپان (سنگ، آجر، سرامیک)
                    </span>
                    <span className="text-xs text-amber-700 font-medium">
                      تولید مستقیم کارگاه شهرک خودرو اراک
                    </span>
                  </button>
                  <div className="my-1 border-t border-slate-100" />
                  <button
                    type="button"
                    role="menuitem"
                    onClick={() => handleCategoryPick('partner')}
                    className="w-full text-right px-4 py-2.5 hover:bg-slate-50 transition-colors flex flex-col gap-0.5 cursor-pointer"
                  >
                    <span className="text-sm font-semibold text-slate-800">
                      محصولات برندهای همکار
                    </span>
                    <span className="text-xs text-slate-500">
                      اسکوپ اقتصادی و استیل برندهای معتبر
                    </span>
                  </button>
                  <button
                    type="button"
                    role="menuitem"
                    onClick={() => handleCategoryPick('accessory')}
                    className="w-full text-right px-4 py-2.5 hover:bg-slate-50 transition-colors flex flex-col gap-0.5 cursor-pointer"
                  >
                    <span className="text-sm font-semibold text-slate-800">
                      متفرقات و ملزومات اجرا
                    </span>
                    <span className="text-xs text-slate-500">
                      بکسل اسکوپ، چسب یک‌دو‌سه و دیسک شیارزن
                    </span>
                  </button>
                  <div className="my-1 border-t border-slate-100" />
                  <button
                    type="button"
                    role="menuitem"
                    onClick={() => handleCategoryPick('all')}
                    className="w-full text-right px-4 py-2 text-xs font-semibold text-amber-700 hover:bg-slate-50 transition-colors cursor-pointer"
                  >
                    مشاهده کامل تمام محصولات ←
                  </button>
                </div>
              )}
            </div>

            <a
              href="#about"
              className="hover:text-slate-950 transition-colors whitespace-nowrap py-1"
            >
              درباره اسکوپان
            </a>
            <a
              href="#guide"
              className="hover:text-slate-950 transition-colors whitespace-nowrap py-1"
            >
              راهنمای انتخاب و اجرا
            </a>
            <a
              href="#contact"
              className="hover:text-slate-950 transition-colors whitespace-nowrap py-1"
            >
              تماس با ما و ثبت سفارش
            </a>
          </nav>

          {/* Search + Quote Drawer Button + Mobile Menu Trigger */}
          <div className="flex items-center gap-2.5 shrink-0">
            <form
              onSubmit={handleSearchSubmit}
              className="hidden xl:flex items-center relative"
              role="search"
            >
              <label htmlFor="header-product-search" className="sr-only">
                جستجوی سریع محصولات اسکوپان
              </label>
              <input
                id="header-product-search"
                type="search"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder="جستجوی اسکوپ، بکسل، چسب..."
                className="w-52 rounded-lg border border-slate-200 bg-slate-50 pr-9 pl-3 py-2 text-xs text-slate-900 placeholder:text-slate-400 focus:bg-white focus:border-amber-600 focus:outline-none transition-colors"
              />
              <Search
                className="h-4 w-4 text-slate-400 absolute right-2.5 pointer-events-none"
                aria-hidden="true"
              />
            </form>

            <button
              type="button"
              onClick={onOpenQuoteDrawer}
              data-testid="open-quote-drawer-btn"
              className="inline-flex items-center gap-2 rounded-lg bg-slate-900 hover:bg-slate-800 text-white px-3 sm:px-4 py-2.5 text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-600"
            >
              <ClipboardList className="h-4 w-4 text-amber-400 shrink-0" aria-hidden="true" />
              <span className="hidden sm:inline">لیست استعلام قیمت</span>
              <span className="sm:hidden">استعلام</span>
              <span
                data-testid="quote-count-badge"
                className={`inline-flex items-center justify-center min-w-[22px] h-[22px] px-1.5 rounded-md text-xs font-bold tabular-nums ${
                  quoteItemCount > 0
                    ? 'bg-amber-600 text-white'
                    : 'bg-slate-700 text-slate-200'
                }`}
              >
                {toPersianDigits(quoteItemCount)}
              </span>
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label={mobileMenuOpen ? 'بستن منوی موبایل' : 'باز کردن منوی موبایل'}
              aria-expanded={mobileMenuOpen}
              className="lg:hidden inline-flex items-center justify-center h-10 w-10 rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-50 transition-colors cursor-pointer"
            >
              {mobileMenuOpen ? (
                <X className="h-5 w-5" aria-hidden="true" />
              ) : (
                <Menu className="h-5 w-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Drawer Navigation */}
        {mobileMenuOpen && (
          <div className="lg:hidden border-t border-slate-200 bg-white px-4 py-4 space-y-4 shadow-lg">
            <form onSubmit={handleSearchSubmit} className="relative" role="search">
              <label htmlFor="mobile-product-search" className="sr-only">
                جستجوی محصولات
              </label>
              <input
                id="mobile-product-search"
                type="search"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder="جستجوی محصول (اسکوپ پروانه‌ای، بکسل، چسب ۱۲۳...)"
                className="w-full rounded-lg border border-slate-200 bg-slate-50 pr-10 pl-3 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:bg-white focus:border-amber-600 focus:outline-none"
              />
              <Search
                className="h-4 w-4 text-slate-400 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
            </form>

            <nav aria-label="منوی موبایل" className="flex flex-col divide-y divide-slate-100 text-sm">
              <a
                href="#hero"
                onClick={() => setMobileMenuOpen(false)}
                className="py-2.5 font-medium text-slate-800"
              >
                صفحه اصلی
              </a>
              <div className="py-2.5 space-y-2">
                <div className="font-semibold text-slate-900">دسته‌بندی محصولات</div>
                <div className="pr-3 flex flex-col gap-2 text-xs sm:text-sm">
                  <button
                    type="button"
                    onClick={() => handleCategoryPick('skopan')}
                    className="text-right font-semibold text-amber-700 py-1"
                  >
                    اسکوپ تولیدی اسکوپان (سنگ، آجر، سرامیک)
                  </button>
                  <button
                    type="button"
                    onClick={() => handleCategoryPick('partner')}
                    className="text-right text-slate-700 py-1"
                  >
                    محصولات برندهای همکار
                  </button>
                  <button
                    type="button"
                    onClick={() => handleCategoryPick('accessory')}
                    className="text-right text-slate-700 py-1"
                  >
                    متفرقات و ملزومات اجرا
                  </button>
                </div>
              </div>
              <a
                href="#about"
                onClick={() => setMobileMenuOpen(false)}
                className="py-2.5 font-medium text-slate-800"
              >
                درباره اسکوپان
              </a>
              <a
                href="#guide"
                onClick={() => setMobileMenuOpen(false)}
                className="py-2.5 font-medium text-slate-800"
              >
                راهنمای انتخاب و اجرا
              </a>
              <a
                href="#contact"
                onClick={() => setMobileMenuOpen(false)}
                className="py-2.5 font-medium text-slate-800"
              >
                تماس با ما و ثبت سفارش
              </a>
            </nav>
          </div>
        )}
      </header>
    </>
  );
}
