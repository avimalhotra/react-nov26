// export default function Card(props) {
export default function Card({ course, duration = 1, trainer, details }) {
  //   console.log(props);

  return (
    <section className="card shadow">
      <div className="card-body">
        <div className="card-title">
          <h3>{course}</h3>
        </div>
        <p>Duration: {duration} months</p>
        <p>Trainer: {trainer}</p>
        <p>{details}</p>
      </div>
    </section>
  );
}
