// /config.js
const APP_CONFIG = {
  appName: "TEAM CATALYST CBT ENGINE",
  subtitle: "Mock Exam Mode",
  premiumLabel: "Exclusive Premium Directors",
  footerCredit: "Created by Jacinta Njideka Ewuzie",

  examDurationMinutes: 100,
  autoSaveIntervalMs: 15000,
  storageKey: "team-catalyst-cbt-mock-exam-session-v1",

  stackOrder: ["PSR", "FR", "Current Affairs", "Cadre-specific"],

  tracks: [
    {
      id: "education-officers",
      label: "Education Officers",
      description: "25 PSR • 25 FR • 25 Current Affairs • 25 Cadre-specific"
    },
    {
      id: "medical-laboratory-science",
      label: "Medical Laboratory Science",
      description: "25 PSR • 25 FR • 25 Current Affairs • 25 Cadre-specific"
    },
    {
      id: "medical-officers",
      label: "Medical Officers",
      description: "25 PSR • 25 FR • 25 Current Affairs • 25 Cadre-specific"
    },
    {
      id: "finance-and-accounts",
      label: "Finance and Accounts",
      description: "25 PSR • 25 FR • 25 Current Affairs • 25 Cadre-specific"
    }
  ]
};