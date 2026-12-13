import test from 'node:test';
import assert from 'node:assert/strict';
import { PRODUCTS } from '../data/catalog';
import {
  addOrIncrementQuoteItem,
  filterProducts,
  formatProformaWhatsAppText,
  getTotalQuoteCount,
  normalizePersianText,
  removeQuoteItem,
  toPersianDigits,
  updateQuoteItemQty,
  validateInquiryForm,
  validateIranianPhone,
  validateQuoteSubmission,
} from './catalogLogic';

test('toPersianDigits converts ASCII digits to Persian numerals', () => {
  assert.equal(toPersianDigits('086-33000000'), '۰۸۶-۳۳۰۰۰۰۰۰');
  assert.equal(toPersianDigits(1405), '۱۴۰۵');
});

test('normalizePersianText unifies Arabic and Persian characters and numerals', () => {
  assert.equal(normalizePersianText('اسكوپ پروانه‌اي ۱۲۳'), 'اسکوپ پروانه ای 123');
});

test('filterProducts filters by category, material, and Persian search query', () => {
  const skopanOnly = filterProducts(PRODUCTS, {
    category: 'skopan',
    material: 'all',
    query: '',
  });
  assert.equal(skopanOnly.length, 4);
  assert.ok(skopanOnly.every((p) => p.category === 'skopan'));

  const brickSkopan = filterProducts(PRODUCTS, {
    category: 'skopan',
    material: 'brick',
    query: '',
  });
  assert.equal(brickSkopan.length, 1);
  assert.equal(brickSkopan[0].id, 'skopan-linear-slot');

  const searchWire = filterProducts(PRODUCTS, {
    category: 'all',
    material: 'all',
    query: 'بکسل',
  });
  assert.equal(searchWire.length, 1);
  assert.equal(searchWire[0].id, 'acc-steel-wire-cable');

  const noMatch = filterProducts(PRODUCTS, {
    category: 'all',
    material: 'all',
    query: 'محصول ناموجود فرضی',
  });
  assert.equal(noMatch.length, 0);
});

test('quote cart add, increment, update, remove, and count work accurately', () => {
  const p1 = PRODUCTS[0];
  const p2 = PRODUCTS[6];

  let cart = addOrIncrementQuoteItem([], p1, 2);
  assert.equal(cart.length, 1);
  assert.equal(cart[0].quantity, 2);

  cart = addOrIncrementQuoteItem(cart, p1, 1);
  assert.equal(cart[0].quantity, 3);

  cart = addOrIncrementQuoteItem(cart, p2, 1);
  assert.equal(cart.length, 2);
  assert.equal(getTotalQuoteCount(cart), 4);

  cart = updateQuoteItemQty(cart, p1.id, 5);
  assert.equal(getTotalQuoteCount(cart), 6);

  cart = updateQuoteItemQty(cart, p2.id, 0);
  assert.equal(cart.length, 1);

  cart = removeQuoteItem(cart, p1.id);
  assert.equal(cart.length, 0);
  assert.equal(getTotalQuoteCount(cart), 0);
});

test('validateIranianPhone accepts valid mobile and landline numbers in Persian or English digits', () => {
  assert.equal(validateIranianPhone('09183600000'), true);
  assert.equal(validateIranianPhone('۰۹۱۲-۳۴۵-۶۷۸۹'), true);
  assert.equal(validateIranianPhone('08633000000'), true);
  assert.equal(validateIranianPhone('12345'), false);
  assert.equal(validateIranianPhone(''), false);
});

test('validateQuoteSubmission and validateInquiryForm enforce required fields', () => {
  const emptyQuote = validateQuoteSubmission(
    { customerName: '', phone: '', city: '', notes: '' },
    []
  );
  assert.equal(emptyQuote.valid, false);
  assert.ok(emptyQuote.errors.items);
  assert.ok(emptyQuote.errors.phone);
  assert.ok(emptyQuote.errors.city);

  const validQuote = validateQuoteSubmission(
    { customerName: 'مهندس رضایی', phone: '۰۹۱۲۱۲۳۴۵۶۷', city: 'تهران', notes: '' },
    [{ product: PRODUCTS[0], quantity: 3 }]
  );
  assert.equal(validQuote.valid, true);

  const invalidInquiry = validateInquiryForm({
    fullName: '',
    phone: '0912',
    city: '',
    category: '',
    description: '',
  });
  assert.equal(invalidInquiry.valid, false);
  assert.ok(invalidInquiry.errors.fullName);
  assert.ok(invalidInquiry.errors.phone);
  assert.ok(invalidInquiry.errors.city);
  assert.ok(invalidInquiry.errors.category);

  const validInquiry = validateInquiryForm({
    fullName: 'علی کریمی',
    phone: '09181234567',
    city: 'اراک',
    category: 'اسکوپ تولیدی اسکوپان',
    description: 'نیاز به ۵۰۰۰ عدد اسکوپ پروانه‌ای',
  });
  assert.equal(validInquiry.valid, true);
});

test('formatProformaWhatsAppText produces structured Persian summary with items', () => {
  const summary = formatProformaWhatsAppText({
    referenceCode: 'SKP-۱۲۳۴۵',
    customer: {
      customerName: 'شرکت ساختمانی البرز',
      phone: '09121112233',
      city: 'اصفهان',
      notes: 'ارسال فوری باربری',
    },
    items: [{ product: PRODUCTS[0], quantity: 4 }],
  });

  assert.ok(summary.includes('SKP-۱۲۳۴۵'));
  assert.ok(summary.includes('شرکت ساختمانی البرز'));
  assert.ok(summary.includes('اسکوپ پروانه‌ای اسکوپان'));
  assert.ok(summary.includes('۴ بسته ۵۰۰ عددی'));
  assert.ok(summary.includes('اصفهان'));
});
