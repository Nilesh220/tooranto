/**
 * Site-wide settings. Change these values and the whole site updates.
 */
export const site = {
  name: "Tooranto",
  tagline: "GET • SET • GO",
  city: "Patna",
  url: "https://tooranto.com",
  email: "admin@tooranto.com",
  parent: "Shiva Group",
  team: [
    { name: "Sandeep Gupta", role: "Founder", email: "admin@tooranto.com" },
    { name: "Ashutosh Gautam", role: "CEO", email: "ceo@tooranto.com" },
    { name: "Nilesh Kumar Gupta", role: "Marketing Head", email: "marketing@tooranto.com" },
  ],
  /**
   * Launch date and time in IST, used by the countdown.
   * Set to null to hide the countdown and show "Launching soon" instead.
   */
  launchDate: "2027-04-01T09:00:00+05:30" as string | null,
  description:
    "Tooranto is coming to Patna. Bike, auto and cab rides at fair prices, parcel delivery across the city, and safe rides with women captains at night. Join the waitlist and get your first ride free.",
} as const;

/** Brand colour tokens. Keep in sync with the CSS variables in app/globals.css. */
export const brandColors = [
  {
    name: "Tooranto Blue",
    token: "--blue-500",
    hex: "#1789E1",
    rgb: "23, 137, 225",
    role: "Primary brand colour. The logo circle, large headings, illustrations and brand moments.",
    note: "White text on Blue only at 18px bold and above (3.7:1).",
  },
  {
    name: "Signal Orange",
    token: "--orange-500",
    hex: "#F36523",
    rgb: "243, 101, 35",
    role: "Energy and action. The “t”, the wordmark, primary buttons and highlights.",
    note: "Put Navy text on Orange (5.6:1). White text only at 18px bold and above (3.1:1).",
  },
  {
    name: "Graphite",
    token: "--graphite",
    hex: "#363B40",
    rgb: "54, 59, 64",
    role: "Body text, dark sections and the dark logo variant.",
    note: "Passes AAA with white (11.3:1).",
  },
  {
    name: "Blue 700",
    token: "--blue-700",
    hex: "#0F6CC0",
    rgb: "15, 108, 192",
    role: "Links and small blue text on white.",
    note: "Passes AA for all text sizes (5.4:1).",
  },
  {
    name: "Orange 700",
    token: "--orange-700",
    hex: "#C94A12",
    rgb: "201, 74, 18",
    role: "Small orange text on white, like labels and prices.",
    note: "Passes AA for all text sizes (4.7:1).",
  },
  {
    name: "Night Navy",
    token: "--navy",
    hex: "#0B1A2E",
    rgb: "11, 26, 46",
    role: "Night scenes, Women Captains, the footer, and text on Orange buttons.",
    note: "White text on Navy passes AAA (17:1).",
  },
  {
    name: "Sky",
    token: "--soft",
    hex: "#F2F7FD",
    rgb: "242, 247, 253",
    role: "Soft section backgrounds that keep pages bright.",
    note: "Pair with Navy or Graphite text.",
  },
] as const;
