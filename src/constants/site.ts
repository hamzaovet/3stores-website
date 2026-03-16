export const COMPANY_INFO = {
  name: "3Stores – ثري ستورز",
  founded: "2006",
  industry: "Web Hosting – Website Development – SEO",
  license: "Egyptian company licensed by Ministry of Communications",
  commercialRegister: "14302 – Menouf",
  taxFile: "1 / 7 / 602 / 1284 / 5",
  headOffice: "Borg El Hossam Tower – Menouf – Menoufia – Egypt",
  email: "info@3stores.net",
  whatsapp: "+201008787618",
  whatsappLink: "https://wa.me/201008787618",
  facebook: "https://facebook.com/3stores",
  mainWebsite: "https://3stores.net",
  altWebsite: "https://3stores.net.eg",
  phones: ["01060092264", "01226541515", "01008787618"],
};

export const SERVICES = [
  {
    title: "Web Hosting",
    description: "High-performance SSD hosting with 99.9% uptime and specialized Egyptian support.",
    icon: "Server",
  },
  {
    title: "Website Development",
    description: "Custom-built modern websites tailored for businesses and individuals.",
    icon: "Code",
  },
  {
    title: "SEO Optimization",
    description: "Boost your search engine rankings and drive organic traffic to your site.",
    icon: "Search",
  },
];

export const HOSTING_PLANS = [
  {
    name: "Basic Hosting",
    price: "$13",
    period: "year",
    features: ["100 MB Storage", "Unlimited Bandwidth", "Unlimited Email Accounts", "Cpanel + FTP access"],
    recommended: false,
  },
  {
    name: "Reseller Hosting",
    price: "$160",
    period: "year",
    features: ["5 GB Storage", "Unlimited Bandwidth", "Private DNS", "WHM + Cpanel + FTP"],
    recommended: false,
  },
  {
    name: "Shared Server",
    price: "$46",
    period: "month",
    features: ["500 GB Storage", "Dedicated IP", "Private DNS", "WHM + Cpanel + FTP"],
    recommended: true,
  },
  {
    name: "Dedicated Server",
    price: "$120",
    period: "month",
    features: ["800 GB Storage", "Dedicated IP", "Private DNS", "WHM + Cpanel + FTP"],
    recommended: false,
  },
];

export const PAYMENT_METHODS = [
  "National Bank of Egypt",
  "Banque Misr",
  "Egypt Post",
  "Vodafone Cash",
  "Mobi Cash",
  "PayPal",
  "Skrill",
  "Fawry",
  "Western Union",
];

export const WHY_CHOOSE_US = [
  { title: "Operating since 2006", description: "Two decades of experience in the hosting industry." },
  { title: "European High-Performance Servers", description: "Fast and reliable infrastructure across Europe." },
  { title: "99% Uptime Stability", description: "Ensure your website is always online for your visitors." },
  { title: "Affordable Solutions", description: "Pricing plans designed for every budget." },
  { title: "Direct Technical Support", description: "Reach us anytime via phone, chat, or WhatsApp." },
];
