import { lastSeenLiveProject, smallerProjects } from "@/data/projects";

export default function Games() {
  const lastSeenLivePlayUrl = lastSeenLiveProject.links[0].href;
  const pulseRingPlayUrl = smallerProjects.find(
    (project) => project.slug === "pulse-ring"
  )?.links[0].href;

  return (
    <section id="games">
      <h2>Games are next</h2>
      <div className="games">
        <p>
          I want to make games, and I&apos;m starting with the part that
          fascinates me most: games that notice how you&apos;re playing and
          adjust, so they stay hard enough to be fun and fair enough to keep
          going.
        </p>
        <p>
          I wrote a review paper on exactly that:{" "}
          <a
            className="tlink"
            href="https://doi.org/10.5281/zenodo.23119575"
            target="_blank"
            rel="noopener"
          >
            Dynamic Difficulty Adjustment in Video Games: A Review of
            Approaches, Applications and Open Challenges
          </a>{" "}
          (Zenodo, 2026).
        </p>
        <p className="muted">
          <a
            className="tlink"
            href={lastSeenLivePlayUrl}
            target="_blank"
            rel="noopener"
          >
            Last Seen Live
          </a>{" "}
          and{" "}
          {pulseRingPlayUrl ? (
            <a
              className="tlink"
              href={pulseRingPlayUrl}
              target="_blank"
              rel="noopener"
            >
              Pulse Ring
            </a>
          ) : (
            "Pulse Ring"
          )}{" "}
          were my first tries at making something playable in a browser, and you
          can play both from the links above. There will be more here soon.
        </p>
      </div>
    </section>
  );
}
