import { Link } from "react-router-dom";

const PUBLIC_ICON_BASE =
  "https://raw.githubusercontent.com/alexcoulson07/engr-330-final-site/main/public/Icons";

const navigationLinks = [
  { to: "/engr-330-final-site/Home", label: "Home", icon: "HOME" },
  { to: "/engr-330-final-site/PBB1", label: "PBB1", icon: "WALK" },
  { to: "/engr-330-final-site/PBB2", label: "PBB2", icon: "CUBE" },
  { to: "/engr-330-final-site/PBB3", label: "PBB3", icon: "HISTORY" },
  { to: "/engr-330-final-site/PBB4", label: "PBB4", icon: "INTERSECTION" },
  { to: "/engr-330-final-site/PBB5", label: "PBB5", icon: "GAVEL" },
  { to: "/engr-330-final-site/PBB6", label: "PBB6", icon: "WORK" },
  { to: "/engr-330-final-site/PBB7", label: "PBB7", icon: "TOOL" },
  { to: "/engr-330-final-site/PBB8", label: "PBB8", icon: "COMMUNITY" },
  { to: "/engr-330-final-site/PBB9", label: "PBB9", icon: "GROUP" },
  { to: "/engr-330-final-site/Synthesis", label: "Synthesis", icon: "GLOBE" },
  { to: "/engr-330-final-site/Citations", label: "Citations", icon: "QOUTE" },
];

export default function Header() {
  return (
    <header className="bg-slate-300 px-10" style={{ paddingBlock: 20 }}>
      <nav>
        <ul className="flex">
          {navigationLinks.map(({ to, label, icon }) => (
            <li key={to} className="flex flex-1">
              <Link to={to} className="text-center text-black">
                <img src={`${PUBLIC_ICON_BASE}/${icon}64.svg`} alt={icon} />
                <span className="mt-1 block text-xs">{label}</span>
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
