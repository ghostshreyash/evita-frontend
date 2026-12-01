import { BarChart3, ClipboardCheck, Leaf, ShieldCheck, Wrench, type LucideIcon } from "lucide-react"

/**
 * Everything the EVITA sign-in screens say about the product.
 *
 * In occ-frontend this is one entry of a three-brand table (`src/config/brands.ts`)
 * picked by hostname. EVITA is its own deployment, so only its entry lives here;
 * keep the wording in step with that file when either changes.
 */
export const brand = {
  /**
   * The name as it is drawn, in two pieces: the client brands the product
   * EVITA-AI and asked for the AI to be visible as the AI, so `Wordmark` sets
   * the two in different colours rather than writing the name out flat.
   */
  wordmark: { lead: "EVITA-", ai: "AI" },
  /** What the wordmark stands for, shown under it on the sign-in screen */
  system: "Electrical Visual and Input Based Technical Assessment",
  /**
   * The words EVITA takes its letters from. "and" and "Based" are carried by
   * the phrase but not by the name, so they are not marked - see `SystemName`,
   * which reads this to emphasise the initials rather than hard-coding them.
   */
  systemInitials: ["Electrical", "Visual", "Input", "Technical", "Assessment"],
  tagline: "Field Insights. Reliable Assets.",
  /** Line under the big wordmark on the photo panel */
  strapline: "Electrical Asset Management for a Safer Tomorrow",
  /** What an ELPREMAR does with EVITA, listed beside the form */
  features: [
    { icon: ClipboardCheck, label: "Inspect", detail: "Assigned activities, QR-coded assets, offline ready" },
    { icon: Wrench, label: "Maintain", detail: "Testing, measurements and findings from the floor" },
    { icon: BarChart3, label: "Ensure reliability", detail: "Every reading feeds the enterprise's health" },
    { icon: Leaf, label: "Enable a greener future", detail: "Safer work and more sustainable operations" },
  ] satisfies { icon: LucideIcon; label: string; detail: string }[],
  /**
   * Short promises along the foot of the sign-in screen. The tone is carried
   * here rather than guessed from the label: the greener promise takes the
   * app's `healthy` green, the same one the AI in the wordmark is set in.
   */
  promises: [
    { icon: ShieldCheck, label: "Work Safely", tone: "primary" },
    { icon: Wrench, label: "Keep Assets Reliable", tone: "primary" },
    { icon: Leaf, label: "Support a Greener Tomorrow", tone: "healthy" },
  ] satisfies { icon: LucideIcon; label: string; tone: "primary" | "healthy" }[],
  /**
   * Credited on the sign-in screen: Syamantaka holds the master coordination
   * licence for the Pan India digital hub, so its mark sits under Olivine's own
   * and its name is given in full along the foot.
   */
  licensee: {
    name: "M/S SYAMANTAKA TECHNOLOGIES PRIVATE LIMITED",
    role: "Pan India Digital Hub Master Coordination Licensee",
  },
  /** The firm retained behind the licence; its seal is carried top right. */
  counsel: {
    name: "Legal Eagles",
    detail: "Multi-Specialty Transnational Corporate Law Firm",
  },
  /** Bundled photograph behind the sign-in screen */
  photo: "/brand/evita-login.jpg",
  /**
   * Full-resolution copy served from a CDN, with `photo` as the fallback.
   * TODO: replace with OLIVINE's own licensed photography on its own CDN.
   */
  photoUrl: "https://images.pexels.com/photos/13820149/pexels-photo-13820149.jpeg?auto=compress&cs=tinysrgb&w=2400",
  login: {
    heading: "Welcome Back",
    description: "Login to access your assigned activities",
    identifierLabel: "Work e-mail",
    identifierPlaceholder: "name@company.com",
    submitLabel: "Login",
    notice: {
      title: "This device is for authorized ELPREMAR personnel only.",
      body: "Unauthorised access is prohibited.",
    },
  },
} as const
