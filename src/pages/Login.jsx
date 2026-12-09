import { useState } from "react";
import { Link } from "react-router-dom";
import SectionTitle from "../components/SectionTitle";
import InputField from "../components/InputField";
import Button from "../components/Button";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = (event) => {
    event.preventDefault();
    setMessage("Prijava je trenutno samo prikazna in podatki niso poslani.");
  };

  return (
    <section className="section container page-section narrow-section">
      <SectionTitle eyebrow="DOBRODOŠEL NAZAJ" title="Prijava" description="Prijavi se v svoj GastroHub račun." />
      <form className="form-card" onSubmit={handleSubmit}>
        <InputField id="email" label="E-poštni naslov" type="email" value={email} onChange={(event) => setEmail(event.target.value)} required placeholder="ime@email.com" autoComplete="email" />
        <InputField id="password" label="Geslo" type="password" value={password} onChange={(event) => setPassword(event.target.value)} required placeholder="Vnesi geslo" autoComplete="current-password" />
        <p className="form-message" role="status">{message}</p>
        <Button type="submit">Prijava</Button>
        <p className="form-bottom">Še nimaš računa? <Link to="/registracija">Registriraj se</Link></p>
      </form>
    </section>
  );
}

export default Login;