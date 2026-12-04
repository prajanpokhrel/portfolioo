import type { Project } from "@/types/site";

export const projects: Project[] = [
  {
    slug: "espot-club",
    name: "Espot Club",
    description:
      "A club management app with dynamic form generation and multi-gateway payments. Members complete an EDV eligibility test, submit digital application forms, and apply for investment, career, and other opportunities.",
    role: "Flutter Developer — built the entire app in Flutter, UI through API integration; backend handled by a dedicated backend developer.",
    stack: ["Flutter", "Dart", "Firebase"],
    features: [
      "Dynamic form builder",
      "eSewa, Khalti, PayPal & Stripe payments",
      "EDV eligibility test",
      "Investment & career applications",
      "Push notifications",
      "Map integration",
    ],
    androidUrl: "https://play.google.com/store/apps/details?id=com.achilles.espotclub.customer",
    iosUrl: "https://apps.apple.com/np/app/espotclub/id6792482270",
    icon: "wallet",
  },
  {
    slug: "espot-leader",
    name: "Espot Leader",
    description:
      "An employee management app supporting three roles — Intern, Supervisor, and Senior Supervisor — plus a separate role for freelance photographers. Interns and supervisors request leave and track attendance recorded via a biometric thumb device; photographers view real-time user locations.",
    role: "Flutter Developer — built the entire app in Flutter, UI through API integration; backend handled by a dedicated backend developer.",
    stack: ["Flutter", "Dart", "Firebase"],
    features: [
      "Role-based access (Intern, Supervisor, Senior Supervisor, Photographer)",
      "Leave request & status tracking",
      "Biometric attendance",
      "Overtime (OT) requests & HR points",
      "Real-time location tracking",
      "Push notifications",
    ],
    androidUrl: "https://play.google.com/store/apps/details?id=com.espotclub.leader",
    iosUrl: "https://apps.apple.com/np/app/espot-leader/id6811348723",
    icon: "users",
  },
  {
    slug: "setu-jewellers",
    name: "Setu Jewellers",
    description:
      "A business management app for gold shops, handling billing, metal exchange, subscription management, purchase tracking, and report generation with PDF export.",
    role: "Flutter Developer — built the entire app in Flutter, UI through API integration; backend handled by a dedicated backend developer.",
    stack: ["Flutter", "Dart", "Firebase"],
    features: [
      "Billing & invoicing",
      "Metal exchange tracking",
      "Subscription management",
      "Purchase tracking",
      "Report generation",
      "PDF export",
    ],
    androidUrl: "https://play.google.com/store/apps/details?id=com.nepinfinity.setubooks",
    icon: "gem",
  },
  {
    slug: "hrdc-student-attendance",
    name: "HRDC Student Attendance",
    description:
      "A government initiative app for educators across Nepal, enabling efficient student attendance recording and academic progress monitoring with a dedicated teacher dashboard.",
    role: "Flutter Developer — built the entire app in Flutter, UI through API integration; backend handled by a dedicated backend developer.",
    stack: ["Flutter", "Firebase"],
    features: ["Attendance tracking", "Academic progress monitoring", "Teacher dashboard"],
    icon: "graduation-cap",
  },
  {
    slug: "task-flow",
    name: "Task Flow",
    description:
      "A personal task management app focused on productivity through smart task handling and a personalized user experience.",
    role: "Flutter Developer — built the entire app, end to end.",
    stack: ["Flutter", "Firebase"],
    features: [
      "Local notifications",
      "Firebase Storage",
      "Dark/Light theme",
      "Google Sign-In",
      "Multi-language support",
      "Calendar integration",
    ],
    icon: "check-square",
  },
];
