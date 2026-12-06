import Header from "./layout/Header";
import Footer from "./layout/Footer";
// import logo from "./assets/hero.png";
// import { cars, bikes, imgs } from "./data";
import Card from "./layout/Card";
import {useState, useEffect} from "react";
import Conditions from "./layout/Ifelse";


export default function App() {

  const [counter, setCounter] = useState(0);

  const admin=false;

  useEffect(()=>{
    console.log("use Effect");
  },[]);

  const days=["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"];
  // const d2=days.filter(i=>i.length==6);
  // console.log( d2 );
  

  const cars=[
    {id:1, name:"swift", price:800000},
    {id:2, name:"baleno", price:900000},
    {id:3, name:"dzire", price:920000},
    {id:4, name:"creta", price:1500000},
    {id:5, name:"scorpio", price:2000000},
    {id:6, name:"thar", price:1500000}
  ];
  // const c2=cars.filter(i=>i.price<1000000);
  // console.log( c2 );

  // const total=cars.reduce((x,y)=>x + y.price, 0);
  // console.log( total );
  


  const phone={ brand:"Apple", model:"Iphone 15", price:150000, color:"Black" };


  // function sayHi(){console.log("Hello")}
  // function sayHi(x=""){console.log(`Hello ${x}`)}

  // const x=4;
  // if(x%4==0){ return <div>EVEN</div>  }
  

  return (
    <div className="container-xxl">
      <Header></Header>
      <main>
        <h2>Main</h2>
        <p>Paragraph</p>

        
           <p>{ admin ? "Hello Admin" : "Hello User" }</p>

           { admin && <p>Hello Admin 2</p> }
        
        {/* <button className="btn btn-info" onClick={ sayHi }>sayHi</button> */}
        {/* <button className="btn btn-info" onClick={ ()=>sayHi("avi") }>sayHi</button> */}

        <button className="btn btn-info mx-3" onClick={()=>setCounter(counter+1)}>Increment</button>
        <button className="btn btn-info mx-3" onClick={()=>setCounter(counter-1)}>Decrement</button>
        <button className="btn btn-info mx-3" onClick={()=>setCounter(0)}>Reset</button>
        <output className="ms-3">{counter}</output>

        <hr />

        <h3>Rendering List</h3>

        <ol>
            {
              days.map((elem,ind)=>(
                <li key={ind}>{elem}</li>
              ))
            }
        </ol>

        <table className="table table-bordered border-primary">
          <thead>
            <tr>
              <th>S No</th>
              <th>Name</th>
              <th>Price</th>
            </tr>
          </thead>
          <tbody>
            {
              cars.map(elem=>(
                <tr key={elem.id}>
                  <td>{elem.id}</td>
                  <td>{elem.name}</td>
                  <td>{elem.price}</td>
                </tr>
              ))
            }
          </tbody>
        </table>

        <ol>
            {
              // Object.entries(phone).map((elem,ind)=>(
              //     <li key={ind}>{elem[0]} - {elem[1]}</li>
              // ))
              Object.entries(phone).map(([key,val],ind)=>(
                  <li key={ind}>{key} - {val}</li>
              ))
            }
        </ol>

        <hr />

        <Conditions role="editor"></Conditions>
        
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
