import { useState } from "react";
import { Link } from "react-router-dom";
import SectionTitle from "../components/SectionTitle";
import InputField from "../components/InputField";
import Button from "../components/Button";

function Register() {
  const [form, setForm] = useState({ name: "", email: "", password: "", confirmPassword: "" });
  const [message, setMessage] = useState("");

  const updateField = (event) => setForm({ ...form, [event.target.name]: event.target.value });

  const handleSubmit = (event) => {
    event.preventDefault();
    if (form.password !== form.confirmPassword) {
      setMessage("Gesli se ne ujemata. Poskusi znova.");
      return;
    }
    setMessage("Registracija je trenutno samo prikazna. Podatki se ne shranjujejo.");
  };

  return (
    <section className="section container page-section narrow-section">
      <SectionTitle eyebrow="USTVARI RAČUN" title="Registracija" description="Ustvari račun in začni odkrivati nove restavracije." />
      <form className="form-card" onSubmit={handleSubmit}>
        <InputField id="name" label="Ime in priimek" value={form.name} onChange={updateField} required placeholder="Tvoje ime" autoComplete="name" />
        <InputField id="email" label="E-poštni naslov" type="email" value={form.email} onChange={updateField} required placeholder="ime@email.com" autoComplete="email" />
        <InputField id="password" label="Geslo" type="password" value={form.password} onChange={updateField} required placeholder="Ustvari geslo" autoComplete="new-password" />
        <InputField id="confirmPassword" label="Ponovi geslo" type="password" value={form.confirmPassword} onChange={updateField} required placeholder="Ponovi geslo" autoComplete="new-password" />
        <p className="form-message" role="status">{message}</p>
        <Button type="submit">Ustvari račun</Button>
        <p className="form-bottom">Že imaš račun? <Link to="/prijava">Prijavi se</Link></p>
      </form>
    </section>
  );
}

export default Register;