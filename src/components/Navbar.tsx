import Link from "next/link";
import { navigation } from "@/data/navigation";
import { ThemeToggle } from "@/components/ThemeToggle";
export function Navbar() { return <header className="site-header"><Link href="/" className="brand" aria-label="Himanshu Mishra home"><span className="brand-mark">HM</span><span>Himanshu Mishra</span></Link><nav aria-label="Main navigation" className="nav-links">{navigation.slice(1).map((item) => <Link key={item.href} href={item.href}>{item.label}</Link>)}</nav><div className="header-actions"><ThemeToggle /><Link href="/contact/" className="nav-cta">Let’s talk <span aria-hidden="true">↗</span></Link></div></header>; }
