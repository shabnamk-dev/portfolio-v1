import BugGame from "./BugGame";

export default function Hero() {
  return (
    <div className="hero">
      <div>
        <h1>
          Hi, I&apos;m{" "}
          <span className="uw">
            Shabnam
            <svg
              viewBox="0 0 180 18"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <path
                className="scribble"
                d="M2 11 C 28 3, 52 17, 84 8 S 138 13, 178 5"
              />
            </svg>
          </span>
          .
        </h1>
        <p className="fullname">Shabnam Ali Ahmed Khan, Mumbai</p>
        <p className="role">
          Software engineer and game developer
          <span className="hand">soon!</span>
        </p>
        <p className="intro">
          I&apos;m a computer science student. So far I&apos;ve built full-stack
          web apps in Python and JavaScript, and the part I enjoy most is making
          them hard to break into.
        </p>
        <p className="intro">Games are the next thing I want to learn properly.</p>
        <div className="note">
          <svg viewBox="0 0 60 50" aria-hidden="true">
            <path className="scribble" d="M6 6 C 8 28, 26 42, 52 40" />
            <path className="scribble" d="M43 31 L53 40 L41 46" />
          </svg>
          <p className="hand">
            always open to interesting projects, collaborations and good
            conversations
          </p>
        </div>
        <div className="textlinks">
          <a className="tlink" href="#work">
            What I&apos;ve built
          </a>
          <a
            className="tlink"
            href="https://github.com/shabnamk-dev"
            target="_blank"
            rel="noopener"
          >
            GitHub
          </a>
          <a
            className="tlink"
            href="https://www.linkedin.com/in/shabnam-khan-836602396/"
            target="_blank"
            rel="noopener"
          >
            LinkedIn
          </a>
        </div>
      </div>

      <div className="gamebox">
        <div className="gamenote">
          <p className="hand">bored? squash some bugs</p>
          <svg
            viewBox="0 0 60 50"
            aria-hidden="true"
            style={{ transform: "scaleY(-1) rotate(-20deg)" }}
          >
            <path className="scribble" d="M6 6 C 8 28, 26 42, 52 40" />
            <path className="scribble" d="M43 31 L53 40 L41 46" />
          </svg>
        </div>
        <BugGame />
      </div>
    </div>
  );
}
