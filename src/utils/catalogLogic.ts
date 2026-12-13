import type {
  CategoryFilter,
  InquiryFormData,
  MaterialFilter,
  Product,
  QuoteCustomerInfo,
  QuoteItem,
} from '../types/catalog';

const PERSIAN_DIGITS = ['۰', '۱', '۲', '۳', '۴', '۵', '۶', '۷', '۸', '۹'];

export function toPersianDigits(input: string | number): string {
  return String(input).replace(/\d/g, (d) => PERSIAN_DIGITS[Number(d)] ?? d);
}

export function toEnglishDigits(input: string): string {
  return input
    .replace(/[۰-۹]/g, (d) => String(d.charCodeAt(0) - 0x06f0))
    .replace(/[٠-٩]/g, (d) => String(d.charCodeAt(0) - 0x0660));
}

export function normalizePersianText(input: string): string {
  return toEnglishDigits(input)
    .toLowerCase()
    .replace(/ي/g, 'ی')
    .replace(/ك/g, 'ک')
    .replace(/‌/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

export interface ProductFilterCriteria {
  category: CategoryFilter;
  material: MaterialFilter;
  query: string;
}

export function filterProducts(
  products: Product[],
  criteria: ProductFilterCriteria
): Product[] {
  const normalizedQuery = normalizePersianText(criteria.query);

  return products.filter((product) => {
    if (criteria.category !== 'all' && product.category !== criteria.category) {
      return false;
    }

    if (
      criteria.material !== 'all' &&
      !product.materials.includes(criteria.material)
    ) {
      return false;
    }

    if (!normalizedQuery) {
      return true;
    }

    const searchableText = normalizePersianText(
      [
        product.name,
        product.shortSubtitle,
        product.originLabel,
        product.sku,
        product.description,
        product.summarySpecs.material,
        product.summarySpecs.usage,
        ...product.materialLabels,
      ].join(' ')
    );

    return searchableText.includes(normalizedQuery);
  });
}

export function addOrIncrementQuoteItem(
  items: QuoteItem[],
  product: Product,
  delta = 1
): QuoteItem[] {
  const safeDelta = Math.max(1, Math.floor(delta));
  const existing = items.find((item) => item.product.id === product.id);
  if (existing) {
    return items.map((item) =>
      item.product.id === product.id
        ? { ...item, quantity: Math.min(999, item.quantity + safeDelta) }
        : item
    );
  }
  return [...items, { product, quantity: Math.min(999, safeDelta) }];
}

export function updateQuoteItemQty(
  items: QuoteItem[],
  productId: string,
  nextQty: number
): QuoteItem[] {
  const cleanQty = Math.floor(nextQty);
  if (Number.isNaN(cleanQty) || cleanQty <= 0) {
    return items.filter((item) => item.product.id !== productId);
  }
  const boundedQty = Math.min(999, cleanQty);
  return items.map((item) =>
    item.product.id === productId ? { ...item, quantity: boundedQty } : item
  );
}

export function removeQuoteItem(
  items: QuoteItem[],
  productId: string
): QuoteItem[] {
  return items.filter((item) => item.product.id !== productId);
}

export function getTotalQuoteCount(items: QuoteItem[]): number {
  return items.reduce((sum, item) => sum + item.quantity, 0);
}

export function validateIranianPhone(rawPhone: string): boolean {
  const cleaned = toEnglishDigits(rawPhone).replace(/[\s\-()]/g, '');
  // Supports Iranian mobile (09xxxxxxxxx, +989xxxxxxxxx) or landline (0xxxxxxxxxx)
  return /^(?:\+98|0098|0)?9\d{9}$/.test(cleaned) || /^0[1-8]\d{8,9}$/.test(cleaned);
}

export interface ValidationResult {
  valid: boolean;
  errors: Record<string, string>;
}

export function validateQuoteSubmission(
  info: QuoteCustomerInfo,
  items: QuoteItem[]
): ValidationResult {
  const errors: Record<string, string> = {};

  if (items.length === 0) {
    errors.items = 'حداقل یک محصول باید در لیست استعلام قیمت وجود داشته باشد.';
  }

  if (!info.phone.trim()) {
    errors.phone = 'وارد کردن شماره تماس الزامی است.';
  } else if (!validateIranianPhone(info.phone)) {
    errors.phone = 'شماره تماس معتبر وارد کنید (مثلاً ۰۹۱۸۱۲۳۴۵۶۷).';
  }

  if (!info.city.trim() || info.city.trim().length < 2) {
    errors.city = 'نام شهر پروژه را وارد کنید.';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

export function validateInquiryForm(data: InquiryFormData): ValidationResult {
  const errors: Record<string, string> = {};

  if (!data.fullName.trim() || data.fullName.trim().length < 2) {
    errors.fullName = 'لطفاً نام و نام خانوادگی خود را وارد کنید.';
  }

  if (!data.phone.trim()) {
    errors.phone = 'شماره تماس الزامی است.';
  } else if (!validateIranianPhone(data.phone)) {
    errors.phone = 'فرمت شماره تماس معتبر نیست (مثال: ۰۹۱۸۱۲۳۴۵۶۷).';
  }

  if (!data.city.trim() || data.city.trim().length < 2) {
    errors.city = 'نام شهر پروژه را وارد کنید.';
  }

  if (!data.category.trim()) {
    errors.category = 'دسته‌بندی مورد نیاز را انتخاب کنید.';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

export function generateReferenceCode(seedTimestamp = Date.now()): string {
  const suffix = String(seedTimestamp).slice(-5);
  return `SKP-${toPersianDigits(suffix)}`;
}

export function formatProformaWhatsAppText(params: {
  referenceCode: string;
  customer: QuoteCustomerInfo;
  items: QuoteItem[];
}): string {
  const { referenceCode, customer, items } = params;
  const lines: string[] = [
    `درخواست استعلام قیمت و پیش‌فاکتور — اسکوپان`,
    `کد پیگیری: ${referenceCode}`,
    `-------------------------`,
  ];

  if (customer.customerName.trim()) {
    lines.push(`نام / مجموعه: ${customer.customerName.trim()}`);
  }
  lines.push(`شماره تماس: ${toPersianDigits(customer.phone.trim())}`);
  lines.push(`شهر پروژه: ${customer.city.trim()}`);
  lines.push(`-------------------------`);
  lines.push(`اقلام درخواستی (${toPersianDigits(items.length)} ردیف):`);

  items.forEach((item, index) => {
    lines.push(
      `${toPersianDigits(index + 1)}. ${item.product.name} (${item.product.originLabel}) — تعداد: ${toPersianDigits(item.quantity)} ${item.product.unitLabel}`
    );
  });

  if (customer.notes.trim()) {
    lines.push(`-------------------------`);
    lines.push(`توضیحات پروژه: ${customer.notes.trim()}`);
  }

  lines.push(`-------------------------`);
  lines.push(`ارسال‌شده از وب‌سایت رسمی مجموعه تولیدی اسکوپان`);

  return lines.join('\n');
}
