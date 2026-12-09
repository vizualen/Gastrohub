import { Link } from "react-router-dom";
import Button from "../components/Button";

function NotFound() {
  return (
    <section className="section container page-section empty-state">
      <span className="error-number">404</span>
      <h1>Te strani ne najdemo.</h1>
      <p>Naslov morda ne obstaja ali pa je bila stran premaknjena.</p>
      <Link to="/"><Button>Nazaj na domov</Button></Link>
    </section>
  );
}

export default NotFound;