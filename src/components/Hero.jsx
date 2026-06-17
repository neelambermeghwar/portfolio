import profile from "../assets/profile.jpg";

function Hero() {
  return (
    <section>
      <h1>Neelamber Meghwar</h1>
      <h2>Computer Science Student</h2>

      <img src={profile} alt="Profile" width="250" />

      <p>
        Java Developer | React Developer |
        DSA Enthusiast
      </p>
    </section>
  );
}

export default Hero;