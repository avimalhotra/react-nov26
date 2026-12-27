import SubCardComp from "./SubCard";

export default function Card({ course="", duration = 1, trainer="", updateTrainer, details="" }) {  

  
  // useEffect(()=>{
  //     console.log("effect in card");
  //      const id = setInterval(() => {
  //         console.log(new Date().toLocaleString());
  //   }, 1000);

  //   return ()=>clearInterval(id);                   // cleanup

  // },[])

  

  return (
    <section className="card shadow">
      <div className="card-body">
        <div className="card-title">
          <h3>{course}</h3>
        </div>
        <p>Duration: {duration} months</p>
        <p>Trainer: {trainer}</p>
        <p>{details}</p>
        <label>Trainer: <input type="text" value={trainer} onChange={e=>updateTrainer(e.target.value)} /></label>
        
        <hr />
        <SubCardComp></SubCardComp>
      </div>
    </section>
  );
}
