import Header from "./layout/Header";
import Footer from "./layout/Footer";
// import logo from "./assets/hero.png";
import { cars, bikes, imgs } from "./data";
import Card from "./layout/Card";

export default function App() {
  const pi = 3.14;
  const r = 4;

  function sayHi() {
    console.log("hi");
  }

  return (
    <div className="container-xxl">
      <Header></Header>
      <main>
        <h2>Main</h2>
        <p>Paragraph {2 + 3}</p>
        <p>
          Area is {pi * r * r} m<sup>2</sup>
        </p>
        <button className="btn btn-info" onClick={sayHi}>
          Hello
        </button>
        <hr />
        <label htmlFor="name">Name</label>{" "}
        <input type="text" name="name" id="name" />
        {/* <img src="src/assets/hero.png" alt="hero" /> */}
        {/* <img src={logo} alt="hero" /> */}
        {/* <img src={imgs.logo} alt="hero" width={100} height={105} /> */}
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
