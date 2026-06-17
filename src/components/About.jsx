import Reveal from "./Reveal.jsx";

const About = () => {
  return (
    <section id="about">
      <div className="wrap">
        <Reveal className="section-head">
          <div className="section-tag">About Me</div>

          <h2>Full Stack Developer</h2>

          <p>
            I am Rakesh, an MCA graduate and aspiring Full Stack Developer with a strong foundation in Java, React.js, Node.js, Express.js,
          MongoDB, HTML, CSS, and JavaScript. I enjoy building responsive and
            user-friendly web applications while continuously improving my
            technical skills.
          </p>

          <p>
            I have developed projects such as Crop Yield Prediction System and
            Blood Bank Management System, gaining hands-on experience in
            frontend development, backend development, database management, and
            API integration. I am eager to apply my skills in a professional
            environment and contribute to impactful software solutions.
          </p>
        </Reveal>
      </div>
    </section>
  );
};

export default About;