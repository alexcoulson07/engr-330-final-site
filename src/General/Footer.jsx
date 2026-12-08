import { Link } from "react-router-dom";

const PUBLIC_ICON_BASE =
  "https://raw.githubusercontent.com/alexcoulson07/engr-330-final-site/main/public/Icons";

export default function Footer() {
  return (
    <footer className="bg-footer min-h-75 flex-1 bg-slate-400 text-black text-md px-10 py-5">
      <div className="flex justify-end">
        <div className="grid gap-10 grid-cols-4 grid-rows-3 text-left grid-flow-col">
          <Link to={"/engr-330-final-site/Home"}>
            <div className="flex">
              <img
                src={`${PUBLIC_ICON_BASE}/HOME24.svg`}
                width={24}
                height={24}
                className="ml-5 mr-2"
              />
              <p>Home</p>
            </div>
          </Link>
          <Link to={"/engr-330-final-site/PBB1"}>
            <div className="flex">
              <img
                src={`${PUBLIC_ICON_BASE}/WALK24.svg`}
                width={24}
                height={24}
                className="ml-5 mr-2"
              />
              <p>PBB1</p>
            </div>
          </Link>
          <Link to={"/engr-330-final-site/PBB2"}>
            <div className="flex">
              <img
                src={`${PUBLIC_ICON_BASE}/CUBE24.svg`}
                width={24}
                height={24}
                className="ml-5 mr-2"
              />
              <p>PBB2</p>
            </div>
          </Link>
          <Link to={"/engr-330-final-site/PBB3"}>
            <div className="flex">
              <img
                src={`${PUBLIC_ICON_BASE}/HISTORY24.svg`}
                width={24}
                height={24}
                className="ml-5 mr-2"
              />
              <p>PBB3</p>
            </div>
          </Link>
          <Link to={"/engr-330-final-site/PBB4"}>
            <div className="flex">
              <img
                src={`${PUBLIC_ICON_BASE}/INTERSECTION24.svg`}
                width={24}
                height={24}
                className="ml-5 mr-2"
              />
              <p>PBB4</p>
            </div>
          </Link>
          <Link to={"/engr-330-final-site/PBB5"}>
            <div className="flex">
              <img
                src={`${PUBLIC_ICON_BASE}/GAVEL24.svg`}
                width={24}
                height={24}
                className="ml-5 mr-2"
              />
              <p>PBB5</p>
            </div>
          </Link>
          <Link to={"/engr-330-final-site/PBB6"}>
            <div className="flex">
              <img
                src={`${PUBLIC_ICON_BASE}/WORK24.svg`}
                width={24}
                height={24}
                className="ml-5 mr-2"
              />
              <p>PBB6</p>
            </div>
          </Link>
          <Link to={"/engr-330-final-site/PBB7"}>
            <div className="flex">
              <img
                src={`${PUBLIC_ICON_BASE}/TOOL24.svg`}
                width={24}
                height={24}
                className="ml-5 mr-2"
              />
              <p>PBB7</p>
            </div>
          </Link>
          <Link to={"/engr-330-final-site/PBB8"}>
            <div className="flex">
              <img
                src={`${PUBLIC_ICON_BASE}/COMMUNITY24.svg`}
                width={24}
                height={24}
                className="ml-5 mr-2"
              />
              <p>PBB8</p>
            </div>
          </Link>
          <Link to={"/engr-330-final-site/PBB9"}>
            <div className="flex">
              <img
                src={`${PUBLIC_ICON_BASE}/GROUP24.svg`}
                width={24}
                height={24}
                className="ml-5 mr-2"
              />
              <p>PBB9</p>
            </div>
          </Link>
          <Link to={"/engr-330-final-site/Synthesis"}>
            <div className="flex">
              <img
                src={`${PUBLIC_ICON_BASE}/GLOBE24.svg`}
                width={24}
                height={24}
                className="ml-5 mr-2"
              />
              <p>Synthesis</p>
            </div>
          </Link>
          <Link to={"/engr-330-final-site/Citations"}>
            <div className="flex">
              <img
                src={`${PUBLIC_ICON_BASE}/QOUTE24.svg`}
                width={24}
                height={24}
                className="ml-5 mr-2"
              />
              <p>Citations</p>
            </div>
          </Link>
        </div>
      </div>
    </footer>
  );
}
