export type BusinessModel =
  | "Free Software"
  | "Open-Source Software"
  | "Paid Software"
  | "Free and Paid Editions"
  | "Coming Soon";

export type BillingCycle = "Free" | "One-Time" | "Subscription" | "Open-Source";

export type DistributionMode =
  | "free-download"
  | "package-registry"
  | "coming-soon"
  | "paid-checkout";

export interface PurchaseConfig {
  businessModel: BusinessModel;
  billingCycle: BillingCycle;
  distributionMode: DistributionMode;
  priceLabel: string;
  pricingDetail: string;
  /**
   * Future payment provider identifier (e.g. "paddle", "stripe", "lemon-squeezy").
   * Undefined until a verified merchant account is connected.
   */
  checkoutProvider?: string;
  checkoutEnabled: boolean;
}
