import { useCallback, useEffect, useMemo, useState } from 'react';
import { CheckCircle2, X } from 'lucide-react';
import { AboutSection } from './components/AboutSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { GuideAndFaqSection } from './components/GuideAndFaqSection';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { ProductCatalog } from './components/ProductCatalog';
import { ProductModal } from './components/ProductModal';
import { QuoteDrawer } from './components/QuoteDrawer';
import { PRODUCTS } from './data/catalog';
import type {
  CategoryFilter,
  MaterialFilter,
  Product,
  QuoteItem,
} from './types/catalog';
import {
  addOrIncrementQuoteItem,
  filterProducts,
  getTotalQuoteCount,
  removeQuoteItem,
  updateQuoteItemQty,
} from './utils/catalogLogic';

const QUOTE_STORAGE_KEY = 'skopan_quote_cart_v1';

function loadInitialQuoteItems(): QuoteItem[] {
  try {
    const raw = window.localStorage.getItem(QUOTE_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as Array<{ productId: string; quantity: number }>;
    if (!Array.isArray(parsed)) return [];
    const restored: QuoteItem[] = [];
    for (const entry of parsed) {
      const product = PRODUCTS.find((p) => p.id === entry.productId);
      if (product && typeof entry.quantity === 'number' && entry.quantity > 0) {
        restored.push({ product, quantity: Math.min(999, Math.floor(entry.quantity)) });
      }
    }
    return restored;
  } catch {
    return [];
  }
}

export default function App() {
  const [activeCategory, setActiveCategory] = useState<CategoryFilter>('all');
  const [activeMaterial, setActiveMaterial] = useState<MaterialFilter>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [quoteItems, setQuoteItems] = useState<QuoteItem[]>(loadInitialQuoteItems);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [quoteDrawerOpen, setQuoteDrawerOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    try {
      const serialized = quoteItems.map((item) => ({
        productId: item.product.id,
        quantity: item.quantity,
      }));
      window.localStorage.setItem(QUOTE_STORAGE_KEY, JSON.stringify(serialized));
    } catch {
      // Ignore storage quota errors in restricted browsing contexts
    }
  }, [quoteItems]);

  const showToast = useCallback((message: string) => {
    setToastMessage(message);
  }, []);

  useEffect(() => {
    if (!toastMessage) return;
    const timer = window.setTimeout(() => setToastMessage(null), 3500);
    return () => window.clearTimeout(timer);
  }, [toastMessage]);

  const filteredProducts = useMemo(
    () =>
      filterProducts(PRODUCTS, {
        category: activeCategory,
        material: activeMaterial,
        query: searchQuery,
      }),
    [activeCategory, activeMaterial, searchQuery]
  );

  const totalQuoteCount = useMemo(
    () => getTotalQuoteCount(quoteItems),
    [quoteItems]
  );

  const handleSelectCategory = useCallback((category: CategoryFilter) => {
    setActiveCategory(category);
    setActiveMaterial('all');
  }, []);

  const handleExploreSkopanProducts = useCallback(() => {
    setActiveCategory('skopan');
    setActiveMaterial('all');
    setSearchQuery('');
    document.getElementById('products')?.scrollIntoView({ behavior: 'smooth' });
  }, []);

  const handleJumpToContact = useCallback(() => {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  }, []);

  const handleAddToQuote = useCallback(
    (product: Product, qty = 1) => {
      setQuoteItems((prev) => addOrIncrementQuoteItem(prev, product, qty));
      showToast(`«${product.name}» به لیست استعلام قیمت اضافه شد.`);
    },
    [showToast]
  );

  const handleUpdateQuoteQty = useCallback((productId: string, qty: number) => {
    setQuoteItems((prev) => updateQuoteItemQty(prev, productId, qty));
  }, []);

  const handleRemoveQuoteItem = useCallback((productId: string) => {
    setQuoteItems((prev) => removeQuoteItem(prev, productId));
  }, []);

  const handleClearQuoteItems = useCallback(() => {
    setQuoteItems([]);
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-white text-slate-900">
      <Navbar
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        onSelectCategory={handleSelectCategory}
        quoteItemCount={totalQuoteCount}
        onOpenQuoteDrawer={() => setQuoteDrawerOpen(true)}
      />

      <main className="flex-1">
        <HeroSection
          onExploreSkopanProducts={handleExploreSkopanProducts}
          onJumpToContact={handleJumpToContact}
        />

        <ProductCatalog
          products={filteredProducts}
          activeCategory={activeCategory}
          onCategoryChange={handleSelectCategory}
          activeMaterial={activeMaterial}
          onMaterialChange={setActiveMaterial}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          quoteItems={quoteItems}
          onInspectProduct={setSelectedProduct}
          onAddToQuote={(product) => handleAddToQuote(product, 1)}
        />

        <AboutSection />

        <GuideAndFaqSection />

        <ContactSection onNotify={showToast} />
      </main>

      <Footer onSelectCategory={handleSelectCategory} />

      <ProductModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
        onAddToQuote={handleAddToQuote}
      />

      <QuoteDrawer
        open={quoteDrawerOpen}
        onClose={() => setQuoteDrawerOpen(false)}
        items={quoteItems}
        onUpdateQty={handleUpdateQuoteQty}
        onRemoveItem={handleRemoveQuoteItem}
        onClearItems={handleClearQuoteItems}
        onNotify={showToast}
      />

      {/* Non-blocking Toast Notification */}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          data-testid="toast-notification"
          className="fixed bottom-5 right-5 z-50 max-w-sm rounded-xl bg-slate-900 text-white border border-slate-700 shadow-xl px-4 py-3 flex items-center gap-3"
        >
          <CheckCircle2
            className="h-5 w-5 text-emerald-400 shrink-0"
            aria-hidden="true"
          />
          <span className="text-xs sm:text-sm font-medium leading-6">
            {toastMessage}
          </span>
          <button
            type="button"
            onClick={() => setToastMessage(null)}
            aria-label="بستن اعلان"
            className="p-1 text-slate-400 hover:text-white cursor-pointer shrink-0"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      )}
    </div>
  );
}
