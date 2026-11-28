import { describe, it, expect } from 'vitest';
import { calculateMonthlyDataEstimate, clampNonNegative } from '../src/lib/estimator';
import { getAllBrands, getComparablePlans, getDatasetStats } from '../src/lib/brands';

describe('Data Estimator Logic', () => {
  it('clamps negative and invalid inputs safely to 0', () => {
    expect(clampNonNegative(-10)).toBe(0);
    expect(clampNonNegative(Number.NaN)).toBe(0);
    expect(clampNonNegative(15)).toBe(15);
  });

  it('computes monthly data estimate with margin and ranges', () => {
    const res = calculateMonthlyDataEstimate({
      activities: [
        { id: 'a', label: 'Test', hoursPerDay: 2, devices: 2, gbPerHour: 0.5, daysPerMonth: 30 },
      ],
      fixedDownloadGb: 10,
      marginPercent: 20,
    });
    // 2 * 2 * 0.5 * 30 + 10 = 70
    expect(res.baseGb).toBe(70);
    expect(res.lowGb).toBe(59.5);
    expect(res.midGb).toBe(84);
    expect(res.highGb).toBe(101.5);
  });

  it('caps marginPercent at 30%', () => {
    const res = calculateMonthlyDataEstimate({
      activities: [{ id: 'a', label: 'T', hoursPerDay: 1, devices: 1, gbPerHour: 1, daysPerMonth: 10 }],
      fixedDownloadGb: 0,
      marginPercent: 99,
    });
    expect(res.marginPercent).toBe(30);
    expect(res.midGb).toBe(13);
  });
});

describe('34 Brands & 491 Plans Dataset Integrity', () => {
  it('contains exactly 34 brands and 491 historical plans', () => {
    const stats = getDatasetStats();
    const brands = getAllBrands();
    expect(stats.totalBrands).toBe(34);
    expect(brands.length).toBe(34);
    expect(stats.totalPlans).toBe(491);
  });

  it('enforces official customer service notice for lingdong Clash support', () => {
    const brands = getAllBrands();
    const lingdong = brands.find((b) => b.slug === 'lingdong');
    expect(lingdong).toBeDefined();
    expect(lingdong?.affiliateUrl).toBe('https://varnexa.lingdongaff.com/#/?code=veW0Ycp3');
    expect(lingdong?.sections.thirdPartySub).toContain('官方客服');
  });

  it('marks all 34 brands device support as confirmed (证实支持) and sequential 1..34', () => {
    const brands = getAllBrands();
    expect(new Set(brands.map((b) => b.displayOrder)).size).toBe(34);
    expect(brands.find((b) => b.slug === 'flyv')?.displayOrder).toBe(6);
    expect(brands.find((b) => b.slug === 'wavenet')?.displayOrder).toBe(7);
    for (const b of brands) {
      expect(b.affiliateUrl.startsWith('https://')).toBe(true);
      expect(b.deviceSupport.windows.status).toBe('confirmed');
      expect(b.deviceSupport.windows.statusText).toBe('证实支持');
      expect(b.deviceSupport.ios.status).toBe('confirmed');
      expect(b.deviceSupport.ios.statusText).toBe('证实支持');
      expect(b.englishName.length).toBeGreaterThan(0);
      expect(b.positioning.length).toBeGreaterThan(0);
      expect(b.cardIntro.length).toBeGreaterThanOrEqual(60);
      expect(b.coreAdvantages.length).toBeGreaterThanOrEqual(4);
      expect(b.coreAdvantages.length).toBeLessThanOrEqual(5);
      expect(b.suitableUsers.length).toBeGreaterThan(0);
      expect(b.clientSupportNote.length).toBeGreaterThan(0);
    }
    const lingdong = brands.find((b) => b.slug === 'lingdong');
    expect(lingdong?.minMonthlyPrice).toBe(20);
    expect(lingdong?.monthlyTraffic).toBe('100GB/月');
    expect(lingdong?.minAnnualPrice).toBe(99);
    expect(lingdong?.clientSupportNote).toBe('客户端支持：请咨询官方客服获取最新情报。');
  });

  it('only computes monthlyEquivalent and costPerGb for comparable plans', () => {
    const comparable = getComparablePlans();
    expect(comparable.length).toBeGreaterThan(0);
    for (const { plan } of comparable) {
      expect(plan.isComparable).toBe(true);
      expect(plan.monthlyEquivalent).not.toBeNull();
      expect(plan.costPerGb).not.toBeNull();
    }
  });
});
