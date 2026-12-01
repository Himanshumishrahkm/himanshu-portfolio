import { ImageResponse } from "next/og";
import { site } from "@/config/site";
export const alt = "Himanshu Mishra — Software Developer — Backend Engineering and Full-Stack Development";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const dynamic = "force-static";
export default function OpenGraphImage() { return new ImageResponse(<div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: "72px", background: "#0d0f10", color: "#f4f2ed", fontFamily: "sans-serif" }}><div style={{ display: "flex", gap: 18, alignItems: "center", color: "#c7f36b", fontSize: 24 }}><div style={{ border: "1px solid #c7f36b", padding: "10px 14px" }}>HM</div><span>PORTFOLIO · INDIA</span></div><div style={{ display: "flex", flexDirection: "column", gap: 18 }}><div style={{ fontSize: 76, fontWeight: 700, letterSpacing: -3 }}>Himanshu Mishra</div><div style={{ color: "#c7f36b", fontSize: 34 }}>Software Developer</div><div style={{ color: "#a5a6a2", fontSize: 25 }}>Backend Engineering · Full-Stack Development</div></div><div style={{ display: "flex", justifyContent: "space-between", color: "#a5a6a2", fontSize: 20 }}><span>Building thoughtful software.</span><span>{new URL(site.url).host}</span></div></div>, size); }
