export type ProductCategory = 'skopan' | 'partner' | 'accessory';

export type CategoryFilter = 'all' | ProductCategory;

export type MaterialTag = 'stone' | 'brick' | 'ceramic' | 'installation';

export type MaterialFilter = 'all' | MaterialTag;

export type DiagramVariant =
  | 'partner-butterfly'
  | 'partner-wire'
  | 'adhesive-123'
  | 'cutting-disc';

export interface ProductSpecRow {
  label: string;
  value: string;
}

export interface Product {
  id: string;
  sku: string;
  name: string;
  shortSubtitle: string;
  category: ProductCategory;
  originLabel: string;
  materials: MaterialTag[];
  materialLabels: string[];
  imageUrl?: string;
  diagramVariant?: DiagramVariant;
  summarySpecs: {
    material: string;
    usage: string;
    packaging: string;
  };
  unitLabel: string;
  description: string;
  fullSpecs: ProductSpecRow[];
  installationTips: string[];
}

export interface QuoteItem {
  product: Product;
  quantity: number;
}

export interface QuoteCustomerInfo {
  customerName: string;
  phone: string;
  city: string;
  notes: string;
}

export interface InquiryFormData {
  fullName: string;
  phone: string;
  city: string;
  category: string;
  description: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}
