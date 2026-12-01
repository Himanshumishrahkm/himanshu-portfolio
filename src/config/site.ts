
const configuredUrl =
  process.env.NEXT_PUBLIC_SITE_URL ||
  "https://himanshu-portfolio-pied.vercel.app";

export const site = {
  name: "Himanshu Mishra",
  title: "Software Developer | Full Stack Developer",
  description:
    "Official portfolio of Himanshu Mishra, a software developer and B.Tech Information Technology student interested in backend engineering, full-stack development, and data structures and algorithms.",
  url: configuredUrl.replace(/\/$/, ""),
  email: "himanshumishrahkm0@gmail.com",
  location: "India",
  education: "B.Tech in Information Technology",
  status: "Third-year engineering student",
  social: [
    { name: "GitHub", href: "https://github.com/Himanshumishrahkm" },
    { name: "LinkedIn", href: "https://www.linkedin.com/in/himanshu--mishra" },
    { name: "LeetCode", href: "https://leetcode.com/u/Himanshu_kumar_/" },
    { name: "Instagram", href: "https://www.instagram.com/himanshuu_mishra._/" },
  ],
} as const;
