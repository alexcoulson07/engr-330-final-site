import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="bg-footer min-h-75 flex-1 bg-slate-400 text-black text-md px-10 py-5">
      <div className="flex justify-end">
        <div className="grid gap-10 grid-cols-4 grid-rows-3 text-left grid-flow-col">
          <Link to={"/Home"}>
            <div className="flex">
              <img
                src={"/Icons/HOME24.svg"}
                width={24}
                height={24}
                className="ml-5 mr-2"
              />
              <p>Home</p>
            </div>
          </Link>
          <Link to={"/PBB1"}>
            <div className="flex">
              <img
                src={"/Icons/WALK24.svg"}
                width={24}
                height={24}
                className="ml-5 mr-2"
              />
              <p>PBB1</p>
            </div>
          </Link>
          <Link to={"/PBB2"}>
            <div className="flex">
              <img
                src={"/Icons/CUBE24.svg"}
                width={24}
                height={24}
                className="ml-5 mr-2"
              />
              <p>PBB2</p>
            </div>
          </Link>
          <Link to={"/PBB3"}>
            <div className="flex">
              <img
                src={"/Icons/HISTORY24.svg"}
                width={24}
                height={24}
                className="ml-5 mr-2"
              />
              <p>PBB3</p>
            </div>
          </Link>
          <Link to={"/PBB4"}>
            <div className="flex">
              <img
                src={"/Icons/INTERSECTION24.svg"}
                width={24}
                height={24}
                className="ml-5 mr-2"
              />
              <p>PBB4</p>
            </div>
          </Link>
          <Link to={"/PBB5"}>
            <div className="flex">
              <img
                src={"/Icons/GAVEL24.svg"}
                width={24}
                height={24}
                className="ml-5 mr-2"
              />
              <p>PBB5</p>
            </div>
          </Link>
          <Link to={"/PBB6"}>
            <div className="flex">
              <img
                src={"/Icons/WORK24.svg"}
                width={24}
                height={24}
                className="ml-5 mr-2"
              />
              <p>PBB6</p>
            </div>
          </Link>
          <Link to={"/PBB7"}>
            <div className="flex">
              <img
                src={"/Icons/TOOL24.svg"}
                width={24}
                height={24}
                className="ml-5 mr-2"
              />
              <p>PBB7</p>
            </div>
          </Link>
          <Link to={"/PBB8"}>
            <div className="flex">
              <img
                src={"/Icons/COMMUNITY24.svg"}
                width={24}
                height={24}
                className="ml-5 mr-2"
              />
              <p>PBB8</p>
            </div>
          </Link>
          <Link to={"/PBB9"}>
            <div className="flex">
              <img
                src={"/Icons/GROUP24.svg"}
                width={24}
                height={24}
                className="ml-5 mr-2"
              />
              <p>PBB9</p>
            </div>
          </Link>
          <Link to={"/Synthesis"}>
            <div className="flex">
              <img
                src={"/Icons/GLOBE24.svg"}
                width={24}
                height={24}
                className="ml-5 mr-2"
              />
              <p>Synthesis</p>
            </div>
          </Link>
          <Link to={"/Citations"}>
            <div className="flex">
              <img
                src={"/Icons/QOUTE24.svg"}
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
