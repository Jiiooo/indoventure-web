import { Link } from "react-router-dom";
import logo from "../assets/logo.webp";

export default function Logo() {
  return (
    <Link to="/" className="flex min-h-11 items-center gap-2.5 text-xl font-extrabold tracking-tight text-ink">
      <img src={logo} alt="" width="23" height="35" className="h-9 w-auto" />
      <span>
        Indo<span className="text-sea">Venture</span>
      </span>
    </Link>
  );
}
