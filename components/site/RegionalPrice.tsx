'use client';

import { useEffect, useState } from 'react';
import { TIERS, DEFAULT_TIER, type PriceTier } from '@/lib/ava/pricing';

// Shows the Premium price for the visitor's region. The page renders the worldwide price first
// (so the static HTML never mentions another country's price) and swaps it once /api/geo answers.
// If a signed-in user's profile already tells us their tier, pass it as `tier` and skip the lookup.
export function useTier(known?: PriceTier | null): PriceTier {
  const [tier, setTier] = useState<PriceTier>(known || DEFAULT_TIER);
  useEffect(() => {
    if (known) { setTier(known); return; }
    let live = true;
    fetch('/api/geo', { cache: 'no-store' })
      .then(r => (r.ok ? r.json() : null))
      .then(d => { if (live && d && d.tier in TIERS) setTier(d.tier as PriceTier); })
      .catch(() => { /* keep the worldwide price */ });
    return () => { live = false; };
  }, [known]);
  return tier;
}

export function RegionalPrice({ tier: known, className, suffixClassName, withSuffix = true }: { tier?: PriceTier | null; className?: string; suffixClassName?: string; withSuffix?: boolean }) {
  const tier = useTier(known);
  return (
    <span className={className}>
      {TIERS[tier].display}
      {withSuffix && <span className={suffixClassName}>/month</span>}
    </span>
  );
}

export function RegionalPriceNote({ tier: known, className }: { tier?: PriceTier | null; className?: string }) {
  const tier = useTier(known);
  const t = TIERS[tier];
  return <p className={className}>{`Price shown for ${t.tier === 'global' ? 'most countries' : t.region}, based on your location. Billed monthly through Paystack.`}</p>;
}
