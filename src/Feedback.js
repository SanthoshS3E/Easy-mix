import { useState } from "react";
import { addDoc, collection } from "firebase/firestore";
import { db } from "./Firebase";

import "./Feedback.css";

export default function Feedback() {
  const [form, setForm] = useState({ name: "", phone: "", feedback: "" });
  const [status, setStatus] = useState({ loading: false, message: "" });

  const updateField = (field) => (event) => {
    setForm((prev) => ({ ...prev, [field]: event.target.value }));
  };

  const submit = async (e) => {
    e.preventDefault();
    if (!form.name || !form.phone || !form.feedback) {
      setStatus({ loading: false, message: "Kindly fill all fields." });
      return;
    }

    try {
      setStatus({ loading: true, message: "" });
      await addDoc(collection(db, "feedback"), form);
      setForm({ name: "", phone: "", feedback: "" });
      setStatus({ loading: false, message: "Thank you! We’ll get back soon." });
    } catch (error) {
      setStatus({
        loading: false,
        message: "Unable to submit right now. Please retry.",
      });
    }
  };

  return (
    <div className="feedback-container">
      <section className="feedback-card">
        <p className="eyebrow">Tell us how we can serve you better</p>
        <h1>Feedback</h1>
        <p className="subtitle">
          Share your dosa dreams, concerns or ideas. We read every note.
        </p>

        <form onSubmit={submit} className="feedback-form">
          <label>
            Full Name
            <input
              placeholder="Johnny Batter Lover"
              value={form.name}
              onChange={updateField("name")}
            />
          </label>

          <label>
            Phone Number
            <input
              placeholder="+91 9XXXX XXXXX"
              value={form.phone}
              onChange={updateField("phone")}
            />
          </label>

          <label>
            Message
            <textarea
              placeholder="Share your thoughts..."
              value={form.feedback}
              onChange={updateField("feedback")}
            />
          </label>

          <button type="submit" disabled={status.loading}>
            {status.loading ? "Sending..." : "Submit feedback"}
          </button>
        </form>

        {status.message && <p className="status-text">{status.message}</p>}
      </section>
    </div>
  );
}
