import rawBrandsData from '../data/brands.generated.json';

export interface PlanRecord {
  planId: string;
  name: string;
  rawPrice: string;
  rawCycle: string;
  rawQuota: string;
  rawMonthly: string;
  rawPerGb: string;
  currency: string | null;
  totalPrice: number | null;
  billingCycle: string;
  validMonths: number | null;
  quotaGb: number | null;
  quotaPeriod: string;
  isOneTime: boolean;
  isUnlimited: boolean;
  resetRule: string;
  deviceLimit: string | null;
  versionOrConflictNote: string | null;
  monthlyEquivalent: number | null;
  costPerGb: number | null;
  isComparable: boolean;
  source: string;
}

export interface DeviceSupportEntry {
  platform: string;
  label: string;
  status: 'confirmed' | 'conditional' | 'unverified';
  statusText: string;
  clientCondition: string;
  note: string;
  sourceRef: string;
}

export interface BrandRecord {
  brandId: string;
  slug: string;
  url: string;
  displayOrder: number;
  editorRank: number;
  name: string;
  aliases: string[];
  affiliateUrl: string;
  sourceFile: string;
  sourceDate: string;
  sourceRefs: string[];
  evidenceStatus: string;
  reviewStatus?: string;
  entryStatusNote: string;
  promoCode: string | null;
  planCount: number;
  minMonthlyPrice: number | null;
  minMonthlyPlanName: string | null;
  englishName: string;
  positioning: string;
  cardIntro: string;
  monthlyTraffic: string;
  minAnnualPrice: number | null;
  minAnnualPlanName: string | null;
  coreAdvantages: string[];
  suitableUsers: string;
  clientSupportNote: string;
  plans: PlanRecord[];
  conflictNote: string | null;
  deviceSupport: {
    windows: DeviceSupportEntry;
    macos: DeviceSupportEntry;
    android: DeviceSupportEntry;
    ios: DeviceSupportEntry;
    router: DeviceSupportEntry;
    multiDevice: DeviceSupportEntry;
  };
  sections: Record<string, string>;
  faqs: Array<{ question: string; answer: string }>;
}

export interface BrandsDataset {
  generatedAt: string;
  sourceDate: string;
  totalBrands: number;
  totalPlans: number;
  brands: BrandRecord[];
}

const dataset = rawBrandsData as BrandsDataset;

export function getAllBrands(): BrandRecord[] {
  return dataset.brands;
}

export function getBrandBySlug(slug: string): BrandRecord | undefined {
  return dataset.brands.find((b) => b.slug === slug);
}

export function getDatasetStats() {
  return {
    totalBrands: dataset.totalBrands,
    totalPlans: dataset.totalPlans,
    sourceDate: dataset.sourceDate,
  };
}

export function getComparablePlans(): Array<{ brand: BrandRecord; plan: PlanRecord }> {
  const items: Array<{ brand: BrandRecord; plan: PlanRecord }> = [];
  for (const brand of dataset.brands) {
    for (const plan of brand.plans) {
      if (plan.isComparable) {
        items.push({ brand, plan });
      }
    }
  }
  return items;
}
