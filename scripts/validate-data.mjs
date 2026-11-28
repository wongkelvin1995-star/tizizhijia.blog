import fs from 'node:fs';
import path from 'node:path';

const DATA_PATH = path.join(process.cwd(), 'src', 'data', 'brands.generated.json');

function validate() {
  if (!fs.existsSync(DATA_PATH)) {
    throw new Error('brands.generated.json not found. Run npm run data:import first.');
  }
  const data = JSON.parse(fs.readFileSync(DATA_PATH, 'utf8'));
  const errors = [];
  const warnings = [];

  if (data.totalBrands !== 34 || data.brands.length !== 34) {
    errors.push(`Expected 34 brands, got ${data.brands.length}`);
  }
  if (data.totalPlans !== 491) {
    errors.push(`Expected 491 total plans, got ${data.totalPlans}`);
  }

  const seenIds = new Set();
  const seenPlanIds = new Set();
  const seenAff = new Set();

  for (const b of data.brands) {
    if (seenIds.has(b.brandId)) errors.push(`Duplicate brandId: ${b.brandId}`);
    seenIds.add(b.brandId);

    if (!b.affiliateUrl || !b.affiliateUrl.startsWith('https://')) {
      errors.push(`Invalid affiliateUrl for ${b.name}: ${b.affiliateUrl}`);
    }
    if (seenAff.has(b.affiliateUrl)) errors.push(`Duplicate affiliateUrl: ${b.affiliateUrl}`);
    seenAff.add(b.affiliateUrl);

    if (!b.deviceSupport || !b.deviceSupport.windows || !b.deviceSupport.macos || !b.deviceSupport.android || !b.deviceSupport.ios || !b.deviceSupport.router || !b.deviceSupport.multiDevice) {
      errors.push(`Missing deviceSupport keys for ${b.name}`);
    }

    for (const p of b.plans) {
      if (seenPlanIds.has(p.planId)) errors.push(`Duplicate planId: ${p.planId}`);
      seenPlanIds.add(p.planId);
      if (p.totalPrice !== null && p.totalPrice < 0) {
        errors.push(`Negative price on ${p.planId}`);
      }
      if (p.versionOrConflictNote) {
        warnings.push(`${b.name} / ${p.name}: ${p.versionOrConflictNote}`);
      }
    }
  }

  console.log(`Validated ${data.brands.length} brands and ${seenPlanIds.size} plans.`);
  console.log(`Warnings (preserved historical conflicts): ${warnings.length}`);
  if (errors.length > 0) {
    console.error('Validation errors:', errors);
    process.exit(1);
  }
}

validate();
