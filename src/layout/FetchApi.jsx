import {useState,useEffect} from "react";

export default function FetchAPI(){

     const [cars,setCars]=useState([]);
     const [error,setError]=useState(false);
     const [loading,setLoading]=useState(true);
     const [sort,setSort]=useState("");
  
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

     useEffect(()=>{fetchCars()},[]);


     function sortCars(e){
          const srt= e.target.value;
          setSort(srt);
          
          cars.sort((a,b)=>{
               if( a[srt]<b[srt]  ){ return -1 }
               if( a[srt]<b[srt] ){ return 1 } 
          });

     }

 
          

     return (
          <>
              <div className="row">
                    <div className="col-sm-9">
                          <h2>Cars API</h2>
                         <p> { loading && "Loading..." } { !loading && "Data received" }</p>
                         <p>{ error && "Error found" } </p>
                    </div>
                    <div className="col-sm-3">
                         <div className="d-flex align-items-center">
                             
                              <select className="form-select w-50" value={sort} onChange={sortCars}>
                                   <option value="" disabled>--Choose Sort--</option>
                                   <option value="name">Name</option>
                                   <option value="type">Type</option>
                                   <option value="price">Price</option>
                              </select>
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