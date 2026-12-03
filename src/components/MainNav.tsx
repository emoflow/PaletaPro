
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const navigation = [
  { label: "Inicio", icon: "🏠", path: "/" },
  { label: "Panel", icon: "📋", path: "/dashboard" },
  { label: "Jugadores", icon: "🏓", path: "/players" },
  { label: "Clubes", icon: "🏟️", path: "/clubs" },
  { label: "Torneos", icon: "🏆", path: "/tournaments" },
  { label: "Rankings", icon: "📊", path: "/rankings" },
  { label: "Gaming", icon: "🎮", path: "/gaming" },
];

export default function MainNav() {
  const pathname = usePathname();

  return (
    <nav className="bottom-nav" aria-label="Navegación principal">
      <div className="bottom-nav-inner">
        {navigation.map((item) => {
          const active =
            item.path === "/"
              ? pathname === "/"
              : pathname === item.path ||
                pathname.startsWith(item.path + "/");

          return (
            <Link
              key={item.path}
              href={item.path}
              title={item.label}
              aria-label={item.label}
              aria-current={active ? "page" : undefined}
              className={`bottom-nav-item ${
                active ? "active" : ""
              }`}
            >
              <span className="bottom-nav-icon">
                {item.icon}
              </span>
              <span className="bottom-nav-indicator" />
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
