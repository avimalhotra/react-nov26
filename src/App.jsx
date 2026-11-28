import Header from "./Header";
import Footer from "./Footer";
import { cars, bikes } from "./data";

export default function App() {
  return (
    <div className="container-xxl">
      <Header></Header>
      <main>
        <h2>Main</h2>
        <p>Paragraph {2 + 3}</p>
        <p>{cars.join(", ")}</p>
        <p>{bikes.join(" | ")}</p>
      </main>
      <Footer></Footer>
    </div>
  );
}
