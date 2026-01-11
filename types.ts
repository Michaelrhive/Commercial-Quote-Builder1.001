
export interface QuoteVariable {
  label: string;
  value: string | number;
}

export interface CostBreakdown {
  material: number;
  labor: number;
  overhead: number;
  profit: number;
  totalOverride?: number; // Used for "Total Only" mode
}

export interface ServicePackage {
  id: string;
  name: string;
  description: string;
  notes: string; // Project-specific additional notes
  variables: QuoteVariable[];
  manufacturerWarranty: string;
  installerWarranty: string;
  customImage?: string; // User-uploaded image for this specific package instance
}

export interface ServiceComponent {
  id: string;
  name: string;
  subtitle?: string; // Section subtitle instead of grouping tag
  packages: ServicePackage[];
  costs: CostBreakdown;
}

export interface BuildingData {
  id: string;
  number: string;
  name: string;
  components: ServiceComponent[];
}

export interface QuoteData {
  quoteNumber: string;
  date: string;
  logoUrl?: string;
  headerBgUrl?: string;
  logoX?: number;
  logoY?: number;
  logoWidth?: number;
  designSpecialist: 'Kara' | 'Michael';
  billTo: {
    name: string;
    propertyName?: string;
    address: string;
  };
  introText: string;
  buildings: BuildingData[];
}
