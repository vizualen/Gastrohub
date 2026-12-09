import { useState } from "react";
import SectionTitle from "../components/SectionTitle";
import InputField from "../components/InputField";
import Button from "../components/Button";

function AddRestaurant() {
  const [form, setForm] = useState({ name: "", category: "", location: "", description: "" });
  const [message, setMessage] = useState("");

  const updateField = (event) => setForm({ ...form, [event.target.name]: event.target.value });

  const handleSubmit = (event) => {
    event.preventDefault();
    setMessage("Hvala! Obrazec je uspešno izpolnjen. Podatki se v tej različici še ne shranjujejo.");
  };

  return (
    <section className="section container page-section narrow-section">
      <SectionTitle eyebrow="RAZŠIRI NAŠO PONUDBO" title="Dodaj restavracijo" description="Izpolni podatke o restavraciji. Obrazec je trenutno samo prikazni." />
      <form className="form-card" onSubmit={handleSubmit}>
        <InputField id="name" label="Ime restavracije" value={form.name} onChange={updateField} required placeholder="Npr. Pizzeria Napoli" />
        <div className="form-field">
          <label htmlFor="category">Kategorija</label>
          <select id="category" name="category" value={form.category} onChange={updateField} required>
            <option value="">Izberi kategorijo</option>
            <option>Italijanska</option><option>Azijska</option><option>Domača</option><option>Vegetarijanska</option><option>Drugo</option>
          </select>
        </div>
        <InputField id="location" label="Kraj" value={form.location} onChange={updateField} required placeholder="Npr. Velenje" />
        <div className="form-field">
          <label htmlFor="description">Opis restavracije</label>
          <textarea id="description" name="description" rows="4" value={form.description} onChange={updateField} required placeholder="Na kratko predstavi restavracijo..." />
        </div>
        <p className="form-message" role="status">{message}</p>
        <Button type="submit">Pošlji podatke</Button>
      </form>
    </section>
  );
}

export default AddRestaurant;