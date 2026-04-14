"use client";
import { useEffect, useRef, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { signIn, signOut, useSession } from "next-auth/react";
import Link from "next/link";

const links = [
  { label: "Home", href: "/" },
  { label: "Projects", href: "/projects" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/contact" },
];

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const { data: session } = useSession();
  const pillRef = useRef<HTMLDivElement>(null);
  const navRef = useRef<HTMLElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const idx = links.findIndex((l) => l.href === pathname);
    setActiveIndex(idx >= 0 ? idx : 0);
  }, [pathname]);

  useEffect(() => {
    const nav = navRef.current;
    const pill = pillRef.current;
    if (!nav || !pill) return;
    const linkEls = nav.querySelectorAll<HTMLElement>(".nav-link-item");
    const el = linkEls[activeIndex];
    if (el) {
      const navRect = nav.getBoundingClientRect();
      const elRect = el.getBoundingClientRect();
      pill.style.left = elRect.left - navRect.left + "px";
      pill.style.width = elRect.width + "px";
    }
  }, [activeIndex]);

  return (
    <div style={{ paddingTop: 20, position: "relative", zIndex: 100 }}>
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          padding: "0 24px",
          position: "sticky",
          top: 16,
        }}
      >
        <nav
          ref={navRef}
          style={{
            display: "flex",
            alignItems: "center",
            gap: 4,
            background: "rgba(13,17,23,0.88)",
            backdropFilter: "blur(20px)",
            border: "1px solid rgba(255,255,255,0.09)",
            borderRadius: 100,
            padding: "6px 8px 6px 20px",
            boxShadow: "0 8px 32px rgba(0,0,0,0.4)",
            position: "relative",
          }}
        >
          {/* Sliding pill */}
          <div
            ref={pillRef}
            style={{
              position: "absolute",
              background: "rgba(124,58,237,0.15)",
              border: "1px solid rgba(124,58,237,0.25)",
              borderRadius: 100,
              transition: "all 0.35s cubic-bezier(.4,0,.2,1)",
              pointerEvents: "none",
              height: 34,
              top: "50%",
              transform: "translateY(-50%)",
            }}
          />

          {/* Logo */}
          <Link
            href="/"
            style={{
              fontWeight: 800,
              fontSize: 16,
              letterSpacing: -0.5,
              background: "linear-gradient(135deg,#F1F5F9,#A78BFA)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              marginRight: 8,
              whiteSpace: "nowrap",
              flexShrink: 0,
              cursor: "pointer",
              textDecoration: "none",
            }}
          >
            MS.
          </Link>

          {/* Links */}
          <div style={{ display: "flex", alignItems: "center", gap: 2 }}>
            {links.map((link, i) => (
              <Link
                key={link.href}
                href={link.href}
                className="nav-link-item"
                onMouseEnter={() => {
                  const nav = navRef.current;
                  const pill = pillRef.current;
                  if (!nav || !pill) return;
                  const els =
                    nav.querySelectorAll<HTMLElement>(".nav-link-item");
                  const rect = els[i].getBoundingClientRect();
                  const navRect = nav.getBoundingClientRect();
                  pill.style.left = rect.left - navRect.left + "px";
                  pill.style.width = rect.width + "px";
                }}
                onMouseLeave={() => {
                  const nav = navRef.current;
                  const pill = pillRef.current;
                  if (!nav || !pill) return;
                  const els =
                    nav.querySelectorAll<HTMLElement>(".nav-link-item");
                  const el = els[activeIndex];
                  if (el) {
                    const rect = el.getBoundingClientRect();
                    const navRect = nav.getBoundingClientRect();
                    pill.style.left = rect.left - navRect.left + "px";
                    pill.style.width = rect.width + "px";
                  }
                }}
                style={{
                  padding: "7px 16px",
                  borderRadius: 100,
                  fontSize: 13,
                  fontWeight: 500,
                  color: pathname === link.href ? "#F1F5F9" : "#64748B",
                  cursor: "pointer",
                  transition: "color 0.2s",
                  whiteSpace: "nowrap",
                  position: "relative",
                  zIndex: 1,
                  textDecoration: "none",
                }}
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Right side */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 8,
              marginLeft: 8,
            }}
          >
            {session?.user?.isAdmin && (
              <button
                onClick={() => router.push("/dashboard")}
                style={{
                  padding: "7px 14px",
                  borderRadius: 100,
                  fontSize: 11,
                  fontFamily: "DM Mono, monospace",
                  fontWeight: 500,
                  background: "transparent",
                  border: "1px solid rgba(255,255,255,0.07)",
                  color: "#64748B",
                  cursor: "pointer",
                  transition: "all 0.2s",
                }}
                data-hover
              >
                ⚙ Dashboard
              </button>
            )}
            <button
              onClick={() => {
                if (session?.user?.isAdmin) {
                  signOut();
                } else {
                  signIn("google");
                }
              }}
              style={{
                padding: "7px 18px",
                borderRadius: 100,
                fontSize: 13,
                fontWeight: 600,
                background: "var(--violet)",
                color: "#fff",
                cursor: "pointer",
                border: "1px solid rgba(255,255,255,0.1)",
                transition: "all 0.25s",
                whiteSpace: "nowrap",
                display: "flex",
                alignItems: "center",
                gap: 6,
              }}
              data-hover
            >
              <span
                style={{
                  width: 6,
                  height: 6,
                  borderRadius: "50%",
                  background: "#10B981",
                  boxShadow: "0 0 6px #10B981",
                  animation: "blink 2s infinite",
                }}
              />
              {session?.user?.isAdmin ? "Logout" : "Hire Me"}
            </button>
          </div>
        </nav>
      </div>
    </div>
  );
}
