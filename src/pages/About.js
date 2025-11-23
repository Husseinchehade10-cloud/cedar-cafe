const About = () => {
  return (
    <div>
      <h1 className="page-title">About Cedar Café</h1>
      <p className="page-subtitle">
        A quick look at our cozy café and what we offer.
      </p>

      <div className="card">
        <h2>Our Concept</h2>

        <p style={{ marginTop: "0.75rem", lineHeight: 1.6 }}>
          Cedar Café is a small and cozy spot inspired by Lebanese coffee
          culture. It’s a simple place where you can enjoy a fresh espresso,
          relax with friends, or take a quiet break during a busy day.
        </p>

        <p style={{ marginTop: "0.75rem", lineHeight: 1.6 }}>
          This website presents a small preview of our café: a menu section,
          basic information, and a feedback form where visitors can share
          their experience with us.
        </p>
      </div>
    </div>
  );
};

export default About;
