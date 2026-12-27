import {useState,useEffect,useRef,useContext} from "react";
import { ThemeContext } from "../context";


export default function FetchAPI(){

     const [cars,setCars]=useState([]);
     const [error,setError]=useState(false);
     const [loading,setLoading]=useState(true);
     const [sort,setSort]=useState({key:"",asc:-1});
     const chkref=useRef("");
     const mode=useContext(ThemeContext);

     useEffect(()=>{
          async function fetchCars(){

         try{
               const res=await fetch(`https://techaltum.com/node/api`);
               if(!res.ok){ throw new Error(res.status) }
               const data=await res.json();
               setCars([...data]);
          }
          catch(err){
               setError(err);
          }
          finally{
               setLoading(false);
          }
               
          }
          fetchCars();
     },[]);


     function sortCars(e){                   // change dropdown
          const srt= e.target.value;

          chkref.current.disabled=false;
          
          setSort({...sort,key:srt});
          
          cars.sort((a,b)=>{
               if( a[srt]<b[srt] ){ return -1 }
               else{ return 1 } 
          });
     }

     function highToLow(chk){                // change low to hoig
          if(chk){
               setSort({...sort,asc:1});
               cars.sort((a,b)=>{
               if( a[sort.key]<b[sort.key] ){ return 1 }
                    else{ return -1 } 
               });
          }
          else{
               setSort({...sort,asc:-1});
               cars.sort((a,b)=>{
               if( a[sort.key]<b[sort.key] ){ return -1 }
                    else{ return 1 } 
               });
          }
          
     }

 

     return (
          <>
              <div className="row">
                    <div className="col-sm-9">
                          <h2>Cars API</h2>
                         <p> { loading && "Loading..." } { !loading && "Data received" }</p>
                         <p>{ error && "Error found" } </p>
                         <p>Theme: {mode}</p>
                    </div>
                    <div className="col-sm-3">
                         <div className="d-flex align-items-center">
                              <select className="form-select w-50" value={sort.key} onChange={sortCars}>
                                   <option value="" disabled>--Choose Sort--</option>
                                   <option value="name">Name</option>
                                   <option value="type">Type</option>
                                   <option value="price">Price</option>
                              </select>
                              <label className="ms-2"><input ref={chkref} disabled onChange={e=>highToLow(e.target.checked)} className="mx-2" type="checkbox" /> High To Low </label>
                         </div>
                    </div>
              </div>

               <table className="table table-bordered">
                    <thead>
                         <tr>
                              <th>S No </th>
                              <th>Name</th>
                              <th>Body Type</th>
                              <th>Price</th>
                         </tr>
                    </thead>
                    <tbody>
                         {
                              cars.map((elem,ind)=>(
                                   <tr key={ind}>
                                        <td>{++ind}</td>
                                        <td>{elem.name}</td>
                                        <td>{elem.type}</td>
                                        <td>{elem.price}</td>
                                   </tr>
                              ))
                         }
                    </tbody>
               </table>


          </>
     )
}