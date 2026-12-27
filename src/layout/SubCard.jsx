import { useContext } from "react"
import { ThemeContext } from "../context"

export default function SubCardComp(){

     const mode=useContext(ThemeContext);
     // const opp=(mode=="dark")?"light":"dark";

     return (
          <section data-bs-theme={mode}>
               <h3>Sub Card</h3>
               <p>Mode: {mode}</p>
          </section>
     )
}