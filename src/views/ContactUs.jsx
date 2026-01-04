import { useState } from 'react';

export default function ContactUs() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Here you would typically send the form data to a server
    console.log('Form submitted:', formData);
    setSubmitted(true);
    setFormData({ name: '', email: '', message: '' });
    setTimeout(() => setSubmitted(false), 3000);
  };

  return (
    <section className="text-center mt-4">
      <h2>Contact Us</h2>
      <p>Get in touch with our team! Have questions about adoption? We'd love to hear from you.</p>

      <div style={{ maxWidth: '600px', margin: '2em auto' }}>
        {submitted && (
          <div style={{
            backgroundColor: '#d4edda',
            color: '#155724',
            padding: '1em',
            borderRadius: '4px',
            marginBottom: '1em',
            border: '1px solid #c3e6cb',
          }}>
            Thank you for your message! We'll get back to you soon.
          </div>
        )}

        <form onSubmit={handleSubmit} style={{ textAlign: 'left' }}>
          <div style={{ marginBottom: '1.5em' }}>
            <label htmlFor="name" style={{ display: 'block', marginBottom: '0.5em', fontWeight: 'bold' }}>
              Name:
            </label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
              placeholder="Your name"
              style={{
                width: '100%',
                padding: '0.7em',
                fontSize: '1em',
                borderRadius: '4px',
                border: '1px solid #ddd',
              }}
            />
          </div>

          <div style={{ marginBottom: '1.5em' }}>
            <label htmlFor="email" style={{ display: 'block', marginBottom: '0.5em', fontWeight: 'bold' }}>
              Email:
            </label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
              placeholder="your.email@example.com"
              style={{
                width: '100%',
                padding: '0.7em',
                fontSize: '1em',
                borderRadius: '4px',
                border: '1px solid #ddd',
              }}
            />
          </div>

          <div style={{ marginBottom: '1.5em' }}>
            <label htmlFor="message" style={{ display: 'block', marginBottom: '0.5em', fontWeight: 'bold' }}>
              Message:
            </label>
            <textarea
              id="message"
              name="message"
              value={formData.message}
              onChange={handleChange}
              required
              placeholder="Your message..."
              rows="6"
              style={{
                width: '100%',
                padding: '0.7em',
                fontSize: '1em',
                borderRadius: '4px',
                border: '1px solid #ddd',
                fontFamily: 'inherit',
              }}
            />
          </div>

          <button
            type="submit"
            style={{
              backgroundColor: '#2c3e50',
              color: '#fff',
              padding: '0.7em 1.5em',
              fontSize: '1em',
              borderRadius: '4px',
              border: 'none',
              cursor: 'pointer',
              fontWeight: 'bold',
            }}
          >
            Send Message
          </button>
        </form>

        <div style={{ marginTop: '3em', padding: '2em', backgroundColor: '#f8f9fa', borderRadius: '4px' }}>
          <h3>Contact Information</h3>
          <p><strong>Phone:</strong> +1 (555) 123-4567</p>
          <p><strong>Email:</strong> info@purrfectadoption.com</p>
          <p><strong>Address:</strong> 123 Whisker Lane, Meow City, MC 12345</p>
          <p><strong>Hours:</strong> Monday - Friday: 10am - 6pm | Saturday: 11am - 4pm | Sunday: Closed</p>
        </div>
      </div>
    </section>
  );
}
