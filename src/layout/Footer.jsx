import { useContext } from "react";
import { LangContext } from "../context";

export default function Footer() {
  const lang=useContext(LangContext);

  return (
    <footer className="bg-dark text-white p-3 mt-5 d-flex justify-content-between">
      <p className="m-0">&copy; {new Date().getFullYear()}</p>
      <p className="m-0">Lang : {lang}</p>
    </footer>
  );
}
