export default function AboutUs() {
  return (
    <section className="text-center mt-4">
      <h2>About Us</h2>
      <p>Learn more about our mission to find loving homes for cats in need.</p>

      <div style={{ maxWidth: '800px', margin: '2em auto', textAlign: 'left' }}>
        <div style={{ marginBottom: '2em', padding: '1.5em', backgroundColor: '#f8f9fa', borderRadius: '4px' }}>
          <h3 style={{ color: '#2c3e50' }}>Our Mission</h3>
          <p>
            At Purrfect Adoption, our mission is to rescue, rehabilitate, and rehome cats in need of a loving family.
            We believe every cat deserves a chance at a happy, healthy life. Through dedicated care and compassionate adoption
            practices, we connect beautiful cats with caring families who will provide them with forever homes.
          </p>
        </div>

        <div style={{ marginBottom: '2em', padding: '1.5em', backgroundColor: '#f8f9fa', borderRadius: '4px' }}>
          <h3 style={{ color: '#2c3e50' }}>Our History</h3>
          <p>
            Founded in 2010, Purrfect Adoption started as a small grassroots organization dedicated to cat rescue.
            What began with just a handful of dedicated volunteers has grown into a thriving adoption center serving
            thousands of cats and their families. Over the past decade, we've successfully rehomed over 5,000 cats,
            bringing joy to countless households.
          </p>
          <p>
            Our facility has expanded to include a state-of-the-art medical clinic, behavioral training programs,
            and community outreach initiatives. We remain committed to our core values: compassion, integrity, and
            excellence in everything we do.
          </p>
        </div>

        <div style={{ marginBottom: '2em', padding: '1.5em', backgroundColor: '#f8f9fa', borderRadius: '4px' }}>
          <h3 style={{ color: '#2c3e50' }}>Our Team</h3>
          <p>
            Our team consists of passionate veterinarians, animal behaviorists, adoption counselors, and volunteers
            who are dedicated to ensuring the best outcomes for both cats and their adoptive families.
          </p>
          <div style={{ marginTop: '1.5em', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1.5em' }}>
            <div style={{ padding: '1em', backgroundColor: '#fff', borderRadius: '4px', border: '1px solid #e9ecef' }}>
              <h4>Dr. Sarah Mitchell</h4>
              <p style={{ color: '#666', marginBottom: '0.5em' }}>Veterinary Director</p>
              <p>Passionate about feline health and welfare with over 15 years of veterinary experience.</p>
            </div>
            <div style={{ padding: '1em', backgroundColor: '#fff', borderRadius: '4px', border: '1px solid #e9ecef' }}>
              <h4>James Chen</h4>
              <p style={{ color: '#666', marginBottom: '0.5em' }}>Adoption Coordinator</p>
              <p>Dedicated to matching cats with perfect families and providing post-adoption support.</p>
            </div>
            <div style={{ padding: '1em', backgroundColor: '#fff', borderRadius: '4px', border: '1px solid #e9ecef' }}>
              <h4>Emily Rodriguez</h4>
              <p style={{ color: '#666', marginBottom: '0.5em' }}>Behavioral Specialist</p>
              <p>Expert in understanding cat behavior and helping them adjust to new homes.</p>
            </div>
          </div>
        </div>

        <div style={{ marginTop: '2em', padding: '1.5em', backgroundColor: '#e8f5e9', borderRadius: '4px', border: '1px solid #c8e6c9' }}>
          <h3 style={{ color: '#2c3e50' }}>Why Choose Purrfect Adoption?</h3>
          <ul style={{ textAlign: 'left', paddingLeft: '1.5em' }}>
            <li>All cats are fully vetted and up-to-date with vaccinations</li>
            <li>Behavioral assessments ensure good matches with families</li>
            <li>Lifetime support and guidance for adopting families</li>
            <li>Flexible return policy if adoption isn't working out</li>
            <li>Community events and education programs</li>
            <li>Transparent and ethical adoption practices</li>
          </ul>
        </div>
      </div>
    </section>
  );
}
