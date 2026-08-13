export type ModuleId =
  | "materieel"
  | "informatie"
  | "personeel"
  | "juridisch"
  | "product"
  | "proces"
  | "technisch"
  | "milieu"
  | "strategisch"
  | "operationeel"
  | "organisatorisch"
  | "compliance"
  | "imago"
  | "financieel"
  | "economisch"
  | "politiek";

export interface RiskCause {
  id: string;
  label: string;
  description: string;
}

export interface RiskEvent {
  id: string;
  label: string;
  causes: RiskCause[];
}

export interface ModuleMeta {
  id: ModuleId;
  title: string;
  description: string;
  fullyBuilt: boolean;
  events?: RiskEvent[];
}

export type OrgSize = "klein" | "middelgroot" | "groot";

export interface Risk {
  id: string;
  moduleId: ModuleId;
  eventLabel: string;
  causeLabel: string;
  description: string;
  custom?: boolean;
}

export type OrderMode = "kans" | "impact" | "willekeurig";

export type RiskScore = "laag" | "midden" | "hoog";

export type InsuranceStatus = "ja" | "nee" | "onbekend";

export interface ActionItem {
  responsible: string;
  deadline: string;
}

export interface Assessment {
  riskId: string;
  kans: number;
  omvang: number;
  score: RiskScore;
  skipped?: boolean;
  actionItem?: ActionItem;
  insured?: InsuranceStatus;
  assessedAt: number;
}

export type Screen = "dashboard" | "walkthrough" | "summary";

export interface AppState {
  screen: Screen;
  selectedModuleIds: ModuleId[];
  insuranceEnabled: boolean;
  orgSize: OrgSize | null;
  productie: boolean | null;
  activeModuleId: ModuleId | null;
  orderMode: OrderMode | null;
  customRisks: Risk[];
  assessments: Record<string, Assessment>;
  currentRiskIndex: number;
}
