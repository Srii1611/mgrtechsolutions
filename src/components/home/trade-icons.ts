import { CarFront, Droplets, Fan, HardHat, House, ShoppingBag, Trees, Zap, type LucideIcon } from 'lucide-react';

/**
 * One icon per industry page, keyed by INDUSTRIES slug. A new industry needs
 * an entry here; trade-icons.test.ts fails until it has one.
 */
export const TRADE_ICONS: Record<string, LucideIcon> = {
  contractors: HardHat,
  roofing: House,
  plumbing: Droplets,
  hvac: Fan,
  electricians: Zap,
  landscaping: Trees,
  'auto-repair': CarFront,
  retail: ShoppingBag,
};
