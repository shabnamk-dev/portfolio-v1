import Image from "next/image";
import Link from "next/link";
import {
  aliConstructionsProject,
  echoCareProject,
  lastSeenLiveProject,
  smallerProjects,
  votingSystemProject,
} from "@/data/projects";

export default function Work() {
  const mainShot = votingSystemProject.screenshots?.find((shot) => shot.isMain);
  const secondaryShots =
    votingSystemProject.screenshots?.filter((shot) => !shot.isMain) ?? [];

  return (
    <section id="work">
      <h2>Things I&apos;ve built</h2>

      <article className="project work-1">
        <div>
          <h3>{votingSystemProject.title}</h3>
          <p>{votingSystemProject.description}</p>
          {votingSystemProject.details && (
            <p className="dim">{votingSystemProject.details}</p>
          )}
          <p className="built">
            <b>Built with</b> {votingSystemProject.builtWith}
          </p>
          {votingSystemProject.links.map((link) => (
            <a
              key={link.href}
              className="plink tlink"
              href={link.href}
              target="_blank"
              rel="noopener"
            >
              {link.label}
            </a>
          ))}
        </div>

        {mainShot && (
          <figure className="shot main">
            <Image
              src={mainShot.src}
              width={mainShot.width}
              height={mainShot.height}
              alt={mainShot.alt}
              sizes="(max-width: 880px) 100vw, 310px"
              loading="lazy"
            />
            <figcaption className="hand">{mainShot.caption}</figcaption>
          </figure>
        )}

        {secondaryShots.length > 0 && (
          <div className="shots">
            {secondaryShots.map((shot) => (
              <figure key={shot.src} className="shot">
                <Image
                  src={shot.src}
                  width={shot.width}
                  height={shot.height}
                  alt={shot.alt}
                  sizes="(max-width: 880px) 100vw, 336px"
                  loading="lazy"
                />
                <figcaption className="hand">{shot.caption}</figcaption>
              </figure>
            ))}
          </div>
        )}
      </article>

      <article className="project lsl">
        <p className="pull">
          No jumpscares.
          <br />
          No monsters.
          <br />
          Just <span className="hl">Jinxed.</span>
        </p>
        <div>
          <h3>{lastSeenLiveProject.title}</h3>
          <p>{lastSeenLiveProject.description}</p>
          <p className="built">
            <b>Built with</b> {lastSeenLiveProject.builtWith}
          </p>
          <div className="plinks">
            {lastSeenLiveProject.links.map((link) => (
              <a
                key={link.href}
                className="plink tlink"
                href={link.href}
                target="_blank"
                rel="noopener"
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>
      </article>

      <article className="project echo">
        {echoCareProject.stickers && (
          <ul
            className="stickers"
            aria-label="The six emotions EchoCare detects"
          >
            {echoCareProject.stickers.map((emotion) => (
              <li key={emotion}>{emotion}</li>
            ))}
          </ul>
        )}
        <div>
          <h3>{echoCareProject.title}</h3>
          {echoCareProject.tagline && (
            <p className="hand tagline">{echoCareProject.tagline}</p>
          )}
          <p>{echoCareProject.description}</p>
          {echoCareProject.details && (
            <p className="dim">{echoCareProject.details}</p>
          )}
          <p className="built">
            <b>Built with</b> {echoCareProject.builtWith}
          </p>
          {echoCareProject.links.map((link) => (
            <a
              key={link.href}
              className="plink tlink"
              href={link.href}
              target="_blank"
              rel="noopener"
            >
              {link.label}
            </a>
          ))}
        </div>
      </article>

      <article className="project ali">
        <h3>{aliConstructionsProject.title}</h3>
        {aliConstructionsProject.tagline && (
          <p className="hand tagline">{aliConstructionsProject.tagline}</p>
        )}
        <p>{aliConstructionsProject.description}</p>
        {aliConstructionsProject.details && (
          <p className="dim">{aliConstructionsProject.details}</p>
        )}
        <p className="built">
          <b>Built with</b> {aliConstructionsProject.builtWith}
        </p>
        {aliConstructionsProject.links.map((link) => (
          <a
            key={link.href}
            className="plink tlink"
            href={link.href}
            target="_blank"
            rel="noopener"
          >
            {link.label}
          </a>
        ))}
      </article>

      <div className="small">
        <h3>Smaller things</h3>
        <ul>
          {smallerProjects.map((project) => (
            <li key={project.slug}>
              <b>{project.title}</b> {project.description}{" "}
              {project.links.map((link) => (
                <span key={link.href}>
                  {link.prefix}
                  <a
                    className="tlink"
                    href={link.href}
                    target="_blank"
                    rel="noopener"
                  >
                    {link.label}
                  </a>
                  {link.suffix}
                </span>
              ))}
            </li>
          ))}
        </ul>
      </div>

      <div className="work-more">
        <Link className="btn" href="/projects">
          Explore all projects
        </Link>
      </div>
    </section>
  );
}
