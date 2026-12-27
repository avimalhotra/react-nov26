import Header from "./layout/Header";
import Footer from "./layout/Footer";
// import logo from "./assets/hero.png";
// import { cars, bikes, imgs } from "./data";
import Card from "./layout/Card";
import {useState, useRef, useEffect} from "react";
// import Conditions from "./layout/Ifelse";
import FetchAPI from "./layout/FetchApi";
import { ThemeContext, LangContext } from "./context";


export default function App() {

  const [showcomp,setShowcomp]=useState(false);
  const [trainer,setTrainer]=useState("Avinash Malhotra");
  
  const [theme,setTheme]=useState(localStorage.theme||"light");
  const lang="en-in";

  function changeTheme(e){
      if(e.target.checked){
        setTheme("dark");
       }
      else{ 
        setTheme("light");
      }
  }

  useEffect(()=>{
        document.documentElement.setAttribute("data-bs-theme",theme);
        if(theme=="dark"){
          localStorage.setItem("theme","dark");
        }
        else{
          localStorage.setItem("theme","light");
        }
  },[theme]);

  return (
    <ThemeContext.Provider value={theme}>
    <div className="container-xxl">
      <Header></Header>
      <main>
        <div className="float-end">
           <div className="form-check form-switch">
            <input className="form-check-input" type="checkbox" role="switch" id="darkmode" onChange={changeTheme} checked={(theme=="dark")?true:false} />
            <label className="form-check-label" htmlFor="darkmode">Dark Mode</label>
          </div>
          <p>Current Mode: {theme}</p>
        </div>
        <h2>Main</h2>

        <p>Paragraph</p>
        <p>Language: {lang}</p>
        <p>Trainer: {trainer}</p>


        {/* { <FetchAPI></FetchAPI> } */}

        <hr />

          <div className="form-check form-switch">
            <input onChange={(e)=>setShowcomp(e.target.checked)} className="form-check-input" type="checkbox" role="switch" id="switchCheckChecked" />
            <label className="form-check-label" htmlFor="switchCheckChecked">Show Component</label>
            
          </div>

          {
            showcomp && <Card course="Node JS" trainer="Avinash" duration={3} details="Node JS with Express JS and MongoDB"></Card>
          }


      {/* 
          <article>
          <h2 className="my-3 text-center">Our Courses</h2>
          <div className="row">
            <div className="col-md-6">
              <Card
                course="React"
                duration={4}
                trainer={trainer}
                updateTrainer={setTrainer}
                details="React is a frontend library"
              ></Card>
            </div>
            <div className="col-md-6">
              <Card
                course="Angular"
                duration={3}
                trainer={trainer}
                updateTrainer={setTrainer}
                details="Angular is a Web Framework"
              ></Card>
            </div>
          </div>
        </article> 
         */}
      </main>
      <LangContext.Provider value={lang}>
        <Footer></Footer>
      </LangContext.Provider>
    </div>
    </ThemeContext.Provider>
  );
}
