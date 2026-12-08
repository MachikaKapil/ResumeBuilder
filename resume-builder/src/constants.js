export const MONTHS = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
const THIS_YEAR = new Date().getFullYear();
export const YEARS = Array.from({ length: THIS_YEAR - 1979 + 6 }, (_, i) => THIS_YEAR + 5 - i);
export const LEVELS = ["Native", "Fluent", "Professional", "Intermediate", "Basic"];
export const ACCENTS = ["#1f3a5f", "#0f766e", "#7c2d12", "#4c1d95", "#111827"];

export const uid = () => Math.random().toString(36).slice(2, 9);

export const blankJob = () => ({ id: uid(), role: "", company: "", companyUrl: "", location: "", startM: "", startY: "", endM: "", endY: "", current: false, description: "" });
export const blankEdu = () => ({ id: uid(), school: "", degree: "", field: "", startY: "", endY: "", grade: "", details: "" });
export const blankLang = () => ({ id: uid(), name: "", level: "Fluent" });
export const blankCert = () => ({ id: uid(), name: "", issuer: "", year: "", url: "" });

export const makeInitial = () => ({
  name: "", title: "", email: "", phone: "", location: "",
  linkedinUrl: "", githubId: "", githubUrl: "",
  summary: "", skills: "", accent: ACCENTS[0],
  jobs: [blankJob()], edu: [blankEdu()], langs: [blankLang()], certs: [blankCert()],
});

export const makeSample = () => ({
  ...makeInitial(),
  name: "Ananya Rao", title: "Full Stack Developer", email: "ananya.rao@example.com", phone: "+91 98765 43210",
  location: "Hyderabad, Telangana", linkedinUrl: "https://linkedin.com/in/ananya-rao", githubId: "ananya-rao", githubUrl: "https://github.com/ananya-rao",
  summary: "Full stack developer with 4 years of experience building scalable web applications with React and Node.js. Focused on clean code, performance and measurable product impact.",
  skills: "React, TypeScript, Node.js, PostgreSQL, AWS, Docker, REST APIs",
  jobs: [
    { id: uid(), role: "Software Engineer", company: "Acme Technologies", companyUrl: "https://acme.com", location: "Hyderabad", startM: "Jun", startY: "2022", endM: "", endY: "", current: true, description: "Built a customer dashboard used by 50k+ users\nCut page load time by 40% through code splitting and caching\nMentored 3 junior developers" },
    { id: uid(), role: "Frontend Developer", company: "Pixel Labs", companyUrl: "", location: "Bengaluru", startM: "Jul", startY: "2020", endM: "May", endY: "2022", current: false, description: "Developed reusable React component library\nIntegrated REST APIs and payment gateways" },
  ],
  edu: [{ id: uid(), school: "JNTU Hyderabad", degree: "B.Tech", field: "Computer Science", startY: "2016", endY: "2020", grade: "8.4 CGPA", details: "" }],
  langs: [{ id: uid(), name: "English", level: "Fluent" }, { id: uid(), name: "Telugu", level: "Native" }],
  certs: [{ id: uid(), name: "AWS Certified Developer – Associate", issuer: "Amazon Web Services", year: "2023", url: "https://aws.amazon.com/certification/" }],
});
