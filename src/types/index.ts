import type {
  PROJECT_TYPE,
  QuotaType,
  SubscriptionStatus,
} from "@/types/enums";
import type { ComputedRef, Ref } from "vue";

export interface StringTranslation {
  id: number;
  ai: string | null;
  content: string | null;
  draft: string | null;
  language_id: string;
  base_string_id: number;
  accepted: boolean;
}
export interface BaseString {
  id: number;
  idx: number;
  idx_in_spread: number;
  character_group_id: number;
  char_number: number;
  content: string;
  new_content: string | null;
  ai: string;
  accepted: boolean;
  xml_as_json: string;
  draft: string | null;
  StringTranslations: StringTranslation[];
  ai_loading?: boolean;
}
export interface CharacterGroup {
  id: number;
  idx: number;
  raw_xml: string;
  paragraph_id: string;
  BaseStrings: BaseString[];
}
export interface Paragraph {
  id: number;
  idx: number;
  raw_xml: string;
  story_id: string;
  CharacterGroups: CharacterGroup[];
}
export interface Story {
  id: string;
  idx: number;
  raw_xml: string;
  spread_id: string;
  Paragraphs: Paragraph[];
}
export interface Spread {
  id: string;
  page_nb: string;
  char_number: number;
  bs_number: number;
  project_id: string;
  Stories: Story[];
}
export interface Project {
  id: string;
  file_name?: string;
  name: string;
  Spreads: Spread[];
  access_level: string;
  ai_prompt: string;
  source_language_id: string;
  target_language_id: string;
  project_type: PROJECT_TYPE;
  UserAccount: User;
  user_account_id: number;
  char_number: number;
  translated_char_number: number;
  validation_workflow: boolean;
  ai_assistance: boolean;
  translation_job_running: boolean;
  translation_job_status: string;
  translation_job_status_notif_enabled: boolean;
}

export interface PlanPricing {
  id: number;
  price: number;
  periodicity: string;
  currency: string;
  UsagePlan: UsagePlan;
}

export interface QuotaPricing {
  id: number;
  price: number;
  currency: string;
  number_of_units: number;
  quota_type: QuotaType;
  stripe_id: string;
}

export interface UsagePlan {
  id: number;
  name: string;
  description: string;
  available_projects: number;
  stripe_id: string;
  plan_level: number;
  initial_translation_quota: number;
}



export interface Subscription {
  id: number;
  user_account_id: number;
  usage_plan_id: number;
  status: SubscriptionStatus;
  periodicity: string;
  stripe_customer_id: string;
  stripe_subscription_id: string;
  stripe_item_id: string;
  stripe_product_id: string;
  stripe_customer_email: string;
  stripe_price_id: string;
  current_period_start: string;
  UsagePlan: UsagePlan;
  canceled_at: string | null;
}
export interface Invoice {
  id: number;
  amount_due: number;
  currency: string;
  status: string;
  period_start: string;
  period_end: string;
  stripe_payload?: any;
  user_account_id?: number;
  invoice_pdf?: string;
  hosted_invoice_url?: string;
  stripe_id?: string;
  subscription_id?: number;
  Subscription: Subscription;
}
export interface User {
  id: number;
  email: string;
  password?: string;
  active: boolean;
  admin: boolean;
  trial_end: string | null;
  translation_quota: number;
  Subscriptions: Subscription[];
  Projects: { id: string }[];
  Invoices: Invoice[];
  created_at: string;
}

export interface Language {
  id: string;
}

export interface Disability {
  text: string;
  condition: ComputedRef<boolean> | Ref<boolean>;
}