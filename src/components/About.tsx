import Image from "next/image";

const skillGroups = [
  { label: "Languages", items: "Python, Java, JavaScript (ES6+)" },
  { label: "Backend", items: "Flask, Express.js, REST APIs, Socket.IO, JSON" },
  { label: "Frontend", items: "React, Vue 3, HTML5, CSS3" },
  { label: "Databases", items: "MySQL, SQLite, MongoDB Atlas" },
  {
    label: "Basics",
    items: "OOP, data structures and algorithms, authentication, debugging",
  },
  { label: "Tools", items: "Git, GitHub, Postman" },
];

export default function About() {
  return (
    <section id="about">
      <h2>A bit about me</h2>
      <div className="about">
        <div>
          <figure className="me">
            <div className="me-photo">
              <Image
                src="/images/me.jpg"
                width={520}
                height={520}
                sizes="176px"
                alt="Shabnam smiling, sitting on a low wall outdoors in a white coat"
              />
            </div>
            <figcaption className="hand">that&apos;s me!</figcaption>
          </figure>
          <p>
            I finished my B.Sc. in Computer Science with a 9.50/10 CGPA, and now
            I&apos;m doing the honours degree. I like projects where security
            and usability have to share one screen, which is why the voting
            system took so much of my time.
          </p>
          <p>
            I&apos;m part of Women-in-Tech communities and I volunteer at
            departmental and college events.
          </p>
          <div className="school">
            <p>
              <b>B.Sc. (Hons) Computer Science,</b> Ramnarain Ruia College,
              Matunga, Mumbai. Studying now.
            </p>
            <p>
              <b>B.Sc. Computer Science,</b> Guru Nanak Khalsa College, Matunga,
              Mumbai. Finished, 9.50/10 CGPA.
            </p>
            <p>
              <b>Certificates:</b> a 3-in-1 certification in DSA, advanced
              Python and Android app development, and a Data Structures and
              Algorithms course at ExcelR.
            </p>
          </div>
        </div>
        <div>
          <h3>What I work with</h3>
          <ul className="skills">
            {skillGroups.map((group) => (
              <li key={group.label}>
                <b>{group.label}</b>
                <span>{group.items}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
