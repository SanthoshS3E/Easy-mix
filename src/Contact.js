import "./Contact.css";

export default function Contact() {
  return (
    <div className="contact-container">
      <section className="contact-card">
        <p className="eyebrow">We respond in under 4 hours</p>
        <h1>Say hello to fresh batter.</h1>
        <p>Reach us for bulk orders, franchise enquiries or collaborations.</p>

        <div className="contact-grid">
          <article>
            <h3>Phone</h3>
            <a href="tel:+919110864635">+91 91108 64635</a>
            <span>6 am – 9 pm IST</span>
          </article>
          <article>
            <h3>Email</h3>
            <a href="mailto:easemix.care@gmail.com">easemix.care@gmail.com</a>
            <span>For partnerships & media</span>
          </article>
          <article>
            <h3>Address</h3>
            <p>EaseMix, Bangalore</p>
            <span>Pickup window: 7 am – 9 am</span>
          </article>
        </div>
      </section>
    </div>
  );
}
