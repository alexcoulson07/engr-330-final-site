import { Link } from "react-router-dom";

const navigationLinks = [
  { to: "/Home", label: "Home", icon: "HOME" },
  { to: "/PBB1", label: "PBB1", icon: "WALK" },
  { to: "/PBB2", label: "PBB2", icon: "CUBE" },
  { to: "/PBB3", label: "PBB3", icon: "HISTORY" },
  { to: "/PBB4", label: "PBB4", icon: "INTERSECTION" },
  { to: "/PBB5", label: "PBB5", icon: "GAVEL" },
  { to: "/PBB6", label: "PBB6", icon: "WORK" },
  { to: "/PBB7", label: "PBB7", icon: "TOOL" },
  { to: "/PBB8", label: "PBB8", icon: "COMMUNITY" },
  { to: "/PBB9", label: "PBB9", icon: "GROUP" },
  { to: "/Synthesis", label: "Synthesis", icon: "GLOBE" },
  { to: "/Citations", label: "Citations", icon: "QOUTE" },
];

export default function Header() {
  return (
    <header className="bg-slate-300 px-10" style={{ paddingBlock: 20 }}>
      <nav>
        <ul className="flex">
          {navigationLinks.map(({ to, label, icon }) => (
            <li key={to} className="flex flex-1">
              <Link to={to} className="text-center text-black">
                <img src={`/Icons/${icon}64.svg`} alt={icon} />
                <span className="mt-1 block text-xs">{label}</span>
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
