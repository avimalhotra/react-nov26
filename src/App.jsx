import Header from "./layout/Header";
import Footer from "./layout/Footer";
// import logo from "./assets/hero.png";
// import { cars, bikes, imgs } from "./data";
import Card from "./layout/Card";
import {useState, useEffect} from "react";
// import Conditions from "./layout/Ifelse";


export default function App() {

  const [counter, setCounter] = useState(1);
  // const [name, setName] = useState("");
  // const [email, setEmail] = useState("");
  // const [age, setAge] = useState(0);
  const [form, setForm] = useState({name:"", email:"", age:0});
  const [cars,setCars]=useState([]);

  // console.log(counter);
  

  // useEffect(()=>{
  //   console.log("use Effect");
  // },[]);

  function double(){
      // counter=counter+counter;                 // error
      setCounter(counter*2);             // recommended

      // setCounter(counter+1);
      // setCounter(counter+2);
      // setCounter(counter+3);

      // setCounter(counter=>counter+1);
      // setCounter(counter=>counter+2);
    }

    function updateForm(e){
        
      const {name,value}=e.target;

      setForm({ ...form,[name]:value});

    }

    

    function updateCars(e){
      e.preventDefault();

      const newcar= e.target.car.value;
     
      if(!cars.includes(newcar)){ setCars([...cars, newcar ]) }

      
    }
    
    
    



  return (
    <div className="container-xxl">
      <Header></Header>
      <main>
        <h2>Main</h2>
        <p>Paragraph</p>


        
        {/* <button className="btn btn-info" onClick={ sayHi }>sayHi</button> */}
        {/* <button className="btn btn-info" onClick={ ()=>sayHi("avi") }>sayHi</button> */}

        <button className="btn btn-info mx-3" onClick={double}>Double</button>
        <button className="btn btn-info mx-3" onClick={()=>setCounter(counter+1)}>Increment</button>
        <button className="btn btn-info mx-3" onClick={()=>setCounter(counter-1)}>Decrement</button>
        <button className="btn btn-info mx-3" onClick={()=>setCounter(0)}>Reset</button>
        <output className="ms-3">{counter}</output>

        <hr />

        {/* <label>Name: <input type="text" value={name} onChange={e=>setName(e.target.value)} /></label> */}
        {/* <label>Email: <input type="email" value={email}  onChange={e=>setEmail(e.target.value)}/></label> */}
        {/* <label>Age: <input type="number" value={age}  onChange={e=>setAge(e.target.valueAsNumber)}/></label> */}
        
        <label>Name: <input type="text" name="name" value={form.name} onChange={updateForm} /></label>
        <label>Email: <input type="email" name="email" value={form.email} onChange={updateForm} /></label>
        <label>Age: <input type="number" name="age" value={form.age} onChange={updateForm} /></label>

        <p>Name: {form.name}</p>
        <p>Email: {form.email}</p>
        <p>Age: {form.age}</p>
      
        <hr />
        <button className="btn btn-primary" onClick={updateCars}>Array</button>
        <hr />

        <form onSubmit={updateCars}>
          <label>Search: <input type="search" name="car" required /></label> <button>Add Car</button>
        </form>
        <ol>
            {
              cars.map((elem,ind)=>(
                <li key={ind}>{elem}</li>
              ))
            }
        </ol>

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
