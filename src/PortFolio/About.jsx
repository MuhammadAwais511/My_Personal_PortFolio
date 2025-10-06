import React from "react";
import "./About.css";

const About = () => {
  return (
    <section className="about" id="about">
      <div className="about-container">
        <div className="about-img">
          <img
            src="https://i.pinimg.com/736x/95/32/2b/95322b90ad6577dca25f3b2fe734a598.jpg"
            alt="Muhammad Awais Ali"
          />
        </div>
        <div className="about-content">
          <h2>About Me</h2>
          <p>
            Hi, I’m <strong>Muhammad Awais Ali</strong>, a passionate Front-End
            Developer. I love building modern, responsive, and user-friendly
            websites using <span>HTML</span>, <span>CSS</span>,{" "}
            <span>JavaScript</span>, and <span>React JS</span>.
          </p>
          <p>
            My goal is to become a full-stack developer and build creative
            digital solutions that make life easier and better for users.
          </p>
        </div>
      </div>
    </section>
  );
};

export default About;
