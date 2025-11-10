import Link from "next/link";
import { usePathname } from "next/navigation";
import { use } from "react";

export default function Navbar() {
    const pathname = usePathname();
    return (
    <nav>
        <Link href="/" className={pathname === "/" ? "active" : ""}>Home</Link>
        <Link href="/users" className={pathname === "/users" ? "active" : ""}>Posts</Link>
        <Link href="/about" className={pathname === "/about" ? "active" : ""}>Users</Link>
    </nav>
    );
}