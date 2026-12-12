import "./App.css";

function App() {
  return (
    <div className="portfolio">

      <nav className="navbar">
        <h2>My Portfolio</h2>

        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </div>
      </nav>

      <section id="home" className="hero">
        <div className="hero-text">
          <p>Hello, I'm</p>
          <h1>shreya</h1>
          <p>Fronted Developer</p>
          
          

          <p>
            I create modern and user-friendly websites using
            React, JavaScript, HTML and CSS.
          </p>
          <a href="/shreya-cv.pdf" download>
          <button>Download My CV</button>
          </a>
          
        </div>
        
      </section>

      <section id="about" className="section">
        <h2>About Me</h2>
        
        <div className="education-card">
          <h4> Studied at B.Sc. in Computer Science and Engineering</h4>
          <p>Metropolitan university, Sylhet</p>
          <span>2024 - present</span>
        </div>
      </section>

      <section id="skills" className="section">
        <h2>My Skills</h2>

        <div className="skills">
          <div>C++</div>
          <div>HTML</div>
          <div>CSS</div>
          <div>JavaScript</div>
          <div>Python</div>
        </div>
      </section>

      <section id="projects" className="section">
        <h2>My Projects</h2>

        <div className="projects">
          <div className="project-card">
            <h3>Portfolio Website</h3>
            <p>My personal portfolio website built with React.</p>
          
          </div>

          <div className="project-card">
            <h3>Student Management System</h3>
            <p>A simple student management project.</p>
          </div>
          <div className="project">
            <h4>Bank management System</h4>
            <p>A simple banking application debeloped using java and object-oriented programming concepts.</p>
          </div>
        </div>
       
      </section>

      <section id="contact" className="section contact">
        <h2>Contact Me</h2>
        <p>Email: promibhattacharjee53@email.com</p>
        <p>Phone: 01XXXXXXXXX</p>
         <h2>Text Me</h2>

  <form>
    <input
      type="text"
      placeholder="Your Name"
      required
    />

    <input
      type="email"
      placeholder="Your Email"
      required
    />

    <textarea
      placeholder="Write your message..."
      rows="5"
      required
    ></textarea>

    <button type="submit">Send Message</button>
  </form>
      </section>

      <footer>
        <p>© 2026 shreya.</p>
      </footer>

    </div>
  );
}


export default App;