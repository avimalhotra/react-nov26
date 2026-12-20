import Header from "./layout/Header";
import Footer from "./layout/Footer";
// import logo from "./assets/hero.png";
// import { cars, bikes, imgs } from "./data";
import Card from "./layout/Card";
import {useState, useRef} from "react";
// import Conditions from "./layout/Ifelse";
import FetchAPI from "./layout/FetchApi";


export default function App() {

  const [counter, setCounter] = useState(0);
  const [counter2, setCounter2] = useState(0);
  const [showcomp,setShowcomp]=useState(false);

  

  return (
    <div className="container-xxl">
      <Header></Header>
      <main>
        <h2>Main</h2>
        <p>Paragraph</p>

        <hr />

        <FetchAPI></FetchAPI>

        <hr />

          <div className="form-check form-switch">
            <input onChange={(e)=>setShowcomp(e.target.checked)} className="form-check-input" type="checkbox" role="switch" id="switchCheckChecked" />
            <label className="form-check-label" htmlFor="switchCheckChecked">Show Component</label>
            
          </div>

          {
            showcomp && <Card course="Node JS" trainer="Avinash" duration={3} details="Node JS with Express JS and MongoDB"></Card>
          }



        {/* <article>
          <h2 className="my-3 text-center">Our Courses</h2>
          <div className="row">
            <div className="col-md-6">
              <Card
                course="React"
                duration={4}
                trainer="Avinash"
                details="React is a frontend library"
              ></Card>
            </div>
            <div className="col-md-6">
              <Card
                course="Angular"
                duration={3}
                trainer="Avinash"
                details="Angular is a Web Framework"
              ></Card>
            </div>
          </div>
        </article> */}
      </main>
      <Footer></Footer>
    </div>
  );
}
