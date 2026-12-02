import { PawPrint, UsersRound, BookOpen, Sprout, Lightbulb } from "lucide-react";
import { NavLink } from "react-router-dom";

const links = [
  { to: "/animaux", label: "Animaux", icon: PawPrint },
  { to: "/personnages", label: "Personnages", icon: UsersRound },
  { to: "/", label: "Accueil", icon: BookOpen, center: true },
  { to: "/ressources", label: "Ressources", icon: Sprout },
  { to: "/aides", label: "Aides", icon: Lightbulb },
];

export default function BottomNav() {
  return (
    <nav className="bottom-nav" aria-label="Navigation principale">
      {links.map(({ to, label, icon: Icon, center }) => (
        <NavLink
          key={to}
          to={to}
          end={to === "/"}
          className={({ isActive }) => `nav-link${isActive ? " active" : ""}${center ? " nav-center" : ""}`}
        >
          <span className="nav-icon"><Icon size={center ? 23 : 20} strokeWidth={1.8} /></span>
          <span>{label}</span>
        </NavLink>
      ))}
    </nav>
  );
}
