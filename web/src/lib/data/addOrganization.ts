export const wizardSteps = ["Basic Info", "Admin Account", "Subscription & Seats", "Branding & Domain", "Review & Create"];

export const industryOptions = ["Select industry", "Technology", "Healthcare", "Manufacturing", "Education", "Finance", "Retail"];
export const companySizeOptions = ["Select company size", "1 - 50 employees", "51 - 200 employees", "201 - 500 employees", "501 - 1,000 employees", "1,000+ employees"];
export const countryOptions = ["Select country", "United States", "United Kingdom", "Canada", "Bangladesh", "Singapore", "Australia"];
export const countryCodeOptions = ["+1", "+44", "+880", "+65", "+61"];
export const roleOptions = ["Organization Admin", "HR-L&D Manager", "IT Admin", "Billing Contact"];
export const planTypeOptions = ["Select a plan", "Starter", "Business", "Enterprise"];
export const billingCycleOptions = ["Monthly", "Quarterly", "Annual"];

export interface SummaryField {
  label: string;
  value: string;
}

export const organizationSummaryFields: SummaryField[] = [
  { label: "Organization Name", value: "Not specified" },
  { label: "Industry", value: "Not specified" },
  { label: "Company Size", value: "Not specified" },
  { label: "Country", value: "Not specified" },
];

export const subscriptionSummaryFields: SummaryField[] = [
  { label: "Plan Type", value: "Not selected" },
  { label: "Number of Seats", value: "50" },
  { label: "Billing Cycle", value: "Monthly" },
];

export const whatsIncluded = [
  "Access to Proshikhon LMS",
  "Course creation & management",
  "Live classes & virtual sessions",
  "Reports & analytics",
  "Dedicated tenant environment",
  "Email support",
];
