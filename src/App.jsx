import Header from "./layout/Header";
import Footer from "./layout/Footer";
// import logo from "./assets/hero.png";
// import { cars, bikes, imgs } from "./data";
import Card from "./layout/Card";
import {useState, useEffect} from "react";


export default function App() {

  const [counter, setCounter] = useState(0);
  // console.log( counter );
  

  // let counter=0;
  // function changeCounter(){ counter++; console.log(counter) }

  useEffect(()=>{
    console.log("use Effect");
  },[])
  

  return (
    <div className="container-xxl">
      <Header></Header>
      <main>
        <h2>Main</h2>
        <p>Paragraph</p>
        {/* <button className="btn btn-info" onClick={changeCounter}>Counter</button> */}

        <button className="btn btn-info mx-3" onClick={()=>setCounter(counter+1)}>Increment</button>
        <button className="btn btn-info mx-3" onClick={()=>setCounter(counter-1)}>Decrement</button>
        <button className="btn btn-info mx-3" onClick={()=>setCounter(0)}>Reset</button>
        <output className="ms-3">{counter}</output>
        
        <hr />
        <article>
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
        </article>
      </main>
      <Footer></Footer>
    </div>
  );
}
