/* How RURO works, for the two kinds of website. Written once and used on the home page, the Services page and the two service
   pages, so the process never says two different things. Personal websites start with understanding the person; commercial
   websites start with understanding the business. Nothing here promises a ranking, an index, a citation or a result. */

export type Step = { n: string; title: string; lead: string; items: string[] };

export const PERSONAL_STEPS: Step[] = [
  {
    n: "1",
    title: "Understand the person",
    lead: "We start with you, before any design.",
    items: ["Who you are and what you do", "Your professional background", "Your achievements, companies and ventures", "Your ambitions and your audience", "Your reputation and your personality", "What you want visitors to understand about you"],
  },
  {
    n: "2",
    title: "Discover your identity",
    lead: "What makes you distinctive decides how the site looks and feels.",
    items: ["Your preferred colours and visual taste", "Personal objects or meaningful references", "Your communication style and interests", "Your professional values", "The atmosphere you want the site to have"],
  },
  {
    n: "3",
    title: "Define the story",
    lead: "We turn your experience into one clear narrative.",
    items: ["Biography", "Positioning", "Website messaging", "Content hierarchy", "Professional identity", "The visitor’s journey through the site"],
  },
  {
    n: "4",
    title: "Design the experience",
    lead: "A visual system made for you, not a template with your name in it.",
    items: ["Colour system", "Typography", "Layout", "Imagery", "Interactions", "Content presentation and website architecture"],
  },
  {
    n: "5",
    title: "Build and launch",
    lead: "We design, develop, test, optimise and launch it.",
    items: ["Custom development", "Testing on real devices", "Search and speed optimisation", "Launch at your own address"],
  },
  {
    n: "6",
    title: "Digital stewardship",
    lead: "After launch, we keep it accurate and working.",
    items: ["Content updates", "Technical maintenance", "Search optimisation", "Professional profile consistency", "Ongoing improvements"],
  },
];

export const COMMERCIAL_STEPS: Step[] = [
  {
    n: "1",
    title: "Understand the business",
    lead: "We learn what you sell and who buys it.",
    items: ["What the company sells", "Its products and services", "Its target audience", "Its competitive position", "Its business objectives", "How it wins customers today, and what is wrong with its current website"],
  },
  {
    n: "2",
    title: "Understand the customer journey",
    lead: "A visitor should get the point quickly.",
    items: ["What the business offers", "Who it serves", "Why it is relevant", "What makes it different", "What to do next"],
  },
  {
    n: "3",
    title: "Design for conversion",
    lead: "The structure follows the business objective.",
    items: ["Landing page strategy", "Service and product pages", "Clear headlines and conversion-focused messaging", "Enquiry forms and calls to action", "Trust signals, and customer testimonials where genuine", "Clear navigation"],
  },
  {
    n: "4",
    title: "Build the technical foundation",
    lead: "Depending on scope, delivery includes the technical work search engines need.",
    items: [
      "Technical SEO and search-friendly URLs",
      "XML sitemap and robots.txt",
      "Page titles, metadata and canonical URLs",
      "Structured data where appropriate, and internal linking",
      "Image optimisation, mobile responsiveness, performance and accessibility",
      "Google Search Console and Bing Webmaster Tools",
      "Analytics configuration and conversion tracking",
    ],
  },
  {
    n: "5",
    title: "Launch and measure",
    lead: "After launch we look at what actually happens.",
    items: ["Website traffic", "Organic impressions and search clicks", "Qualified enquiries and conversion rate", "Customer engagement and lead sources", "Business outcomes, where they can be measured"],
  },
  {
    n: "6",
    title: "Optimise and maintain",
    lead: "Improvements come from real performance.",
    items: ["Changes based on the data", "Technical upkeep", "Content and page improvements"],
  },
];

/** What a personal website project delivers. */
export const PERSONAL_DELIVERABLES = [
  "A written biography and positioning",
  "A website designed around you",
  "Custom development, tested and launched at your own address",
  "Structured data and search foundations",
  "Connected, consistent professional profiles",
  "Ownership of the address, the words and the site",
  "Optional ongoing maintenance",
];

/** What a commercial website project delivers. */
export const COMMERCIAL_DELIVERABLES = [
  "Website strategy and page structure",
  "UI and UX design",
  "Development, with mobile responsiveness and accessibility",
  "Landing pages and enquiry forms",
  "Technical SEO, sitemap, robots.txt, metadata and canonical URLs",
  "Google Search Console and Bing Webmaster Tools setup",
  "Analytics and conversion tracking",
  "Optional ongoing optimisation and maintenance",
];

export const SEARCH_NOTE =
  "Google indexing is not guaranteed. We make the site technically accessible and configured so search engines can crawl and understand it.";
