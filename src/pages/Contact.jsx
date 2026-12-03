
function Contact() {
  function handleSubmit(event) {
    event.preventDefault();
    alert("Thank you! Your message has been received.");
  }

  return (
    <div className="contact-container">
      <h1>Contact Us</h1>

      <p className="contact-intro">
        Have questions or feedback? We'd love to hear from you.
        Send us a message using the form below.
      </p>

      <form className="contact-form" onSubmit={handleSubmit}>
        <label htmlFor="name">Your Name</label>
        <input
          type="text"
          id="name"
          placeholder="Enter your name"
          required
        />

        <label htmlFor="email">Your Email</label>
        <input
          type="email"
          id="email"
          placeholder="Enter your email"
          required
        />

        <label htmlFor="message">Your Message</label>
        <textarea
          id="message"
          rows="5"
          placeholder="Write your message..."
          required
        />

        <button type="submit">Send Message</button>
      </form>
    </div>
  );
}

export default Contact;
