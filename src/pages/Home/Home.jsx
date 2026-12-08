import { Link } from "react-router-dom";
import "./Home.css";

function Home() {
  return (
    <main className="home">
      <section className="home__content">
        <h1 className="home__title">Explore the World</h1>

        <p className="home__description">
          Descubre el mundo a través de sus países, banderas,
          capitales, idiomas y culturas. Explora nuevos lugares
          y aprende algo nuevo sobre nuestro planeta.
        </p>

        <Link to="/countries" className="home__button">
          Explorar países
        </Link>
      </section>
    </main>
  );
}

export default Home;
