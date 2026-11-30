export type Person = {
  name: string;
  role: string;
  photo: string;
  email: string;
  linkedin?: string;
  level?: string;
  major?: string;
  team?: string;
  link?: { label: string; href: string };
};

const p = (slug: string) => `/media/team/${slug}.jpg`;
const UG = "Undergraduate student";
const BME = "Biomedical Engineering";

export const EXECS: Person[] = [
  { name: "Olive Russell", role: "President", photo: p("olive-russell"), email: "olive.russell@sjsu.edu", linkedin: "https://www.linkedin.com/in/olive-russell-63a704354/", level: UG, major: BME },
  { name: "Shelby Schuberg", role: "Vice President of Events", photo: p("shelby-schuberg"), email: "shelby.schuberg@sjsu.edu", linkedin: "https://www.linkedin.com/in/shelby-rose-schuberg-379b68269/", level: UG, major: BME },
  { name: "Princess Bergado", role: "Vice President of Events", photo: p("princess-bergado"), email: "princess.bergado@sjsu.edu", linkedin: "https://www.linkedin.com/in/princess-bergado/", level: UG, major: BME },
  { name: "Aya Istanbooly", role: "Vice President of Conference", photo: p("aya-istanbooly"), email: "aya.istanbooly@sjsu.edu", level: UG, major: BME },
  { name: "Karina Wong", role: "Secretary", photo: p("karina-wong"), email: "karina.l.wong@sjsu.edu", linkedin: "https://www.linkedin.com/in/karina-wong-aab400245/", level: UG, major: BME },
  { name: "Izon Rai", role: "Treasurer", photo: p("izon-rai"), email: "prashant.rai@sjsu.edu", linkedin: "https://www.linkedin.com/in/izon-r-316b2ba0/", level: UG, major: BME },
  { name: "Quentin Bryant", role: "BME Ideas Chair", photo: p("quentin-bryant"), email: "quentin.bryant@sjsu.edu", level: UG, major: BME },
  { name: "Aslon Christy", role: "Clubroom Manager", photo: p("aslon-christy"), email: "aslon.christy@sjsu.edu", linkedin: "https://www.linkedin.com/in/aslon-christy-7836b0140/", level: UG, major: BME },
  {
    name: "Yun Wang, Ph.D.",
    role: "Faculty Advisor",
    photo: p("yun-wang"),
    email: "yun.wang@sjsu.edu",
    linkedin: "https://www.linkedin.com/in/yun-wang-68009944/",
    link: { label: "Faculty page", href: "https://www.sjsu.edu/bme/about-us/faculty/index.php" },
  },
];

export const OFFICERS: Person[] = [
  { name: "Henry Li", role: "Outreach Director", team: "Events", photo: p("henry-li"), email: "henry.li01@sjsu.edu", linkedin: "https://www.linkedin.com/in/h3nry67/" },
  { name: "Michelle Obasi", role: "Media Director and Outreach Officer", team: "Events", photo: p("michelle-obasi"), email: "michelle.obasi@sjsu.edu", linkedin: "https://www.linkedin.com/in/michelle-obasi-0279252a9/" },
  { name: "Aryel Davis", role: "Media Director", team: "Events", photo: p("aryel-davis"), email: "aryel.davis@sjsu.edu", linkedin: "https://www.linkedin.com/in/aryel-davis-75b839175/" },
  { name: "Adrian Mondala", role: "Vice Chair of BME Ideas", team: "BME Idea", photo: p("adrian-mondala"), email: "adrianmoses.mondala@sjsu.edu", linkedin: "https://www.linkedin.com/in/adrian-mondala-445447286/" },
  { name: "Aiyaana Islam", role: "Vice Chair of BME Ideas", team: "BME Idea", photo: p("aiyaana-islam"), email: "aiyaana.islam@sjsu.edu", linkedin: "https://www.linkedin.com/in/aiyaana-islam-000412359/" },
  { name: "Ragavardhini Pattangi", role: "Website Director", team: "Secretary", photo: p("ragavardhini-pattangi"), email: "ragavardhini.pattangi@sjsu.edu", linkedin: "https://www.linkedin.com/in/ragavardhini-pattangi/" },
];
