// Simple heuristics reference for local checks
export const HEURISTICS = {
  visibility: "Visibility of system status",
  match: "Match between system and real world",
  control: "User control and freedom",
  consistency: "Consistency and standards",
  prevention: "Error prevention",
  recognition: "Recognition rather than recall",
  flexibility: "Flexibility and efficiency of use",
  aesthetic: "Aesthetic and minimalist design",
  recovery: "Help users recognize, diagnose, and recover from errors",
  help: "Help and documentation"
}

export const ACCESSIBILITY_CHECKS = {
  contrast: "Color contrast ratio should be at least 4.5:1 for normal text",
  focus: "Interactive elements should be keyboard accessible",
  labels: "Form inputs should have associated labels",
  headings: "Content should use proper heading hierarchy",
  altText: "Images should have descriptive alt text",
  landmarks: "Page should have proper ARIA landmarks"
}

export const FORM_PATTERNS = {
  validation: "Real-time validation with clear error messages",
  progress: "Show progress for multi-step forms",
  autocomplete: "Enable autocomplete for common fields",
  grouping: "Group related fields logically",
  optional: "Clearly mark optional vs required fields",
  submit: "Clear submit button with loading state"
}

export const TRUST_INDICATORS = {
  security: "Security badges and certificates",
  testimonials: "Customer testimonials and reviews",
  contact: "Clear contact information",
  privacy: "Privacy policy and data handling",
  guarantees: "Money-back guarantees or warranties",
  social: "Social proof and user counts"
}
