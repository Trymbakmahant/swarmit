import Cover from "./_recap/cover";
import { Recap } from "./_recap/recap";
import { moments, releases, totalUpdates } from "./_recap/sample";

function Work() {
  return (
    <>
      {" "}
      <section className="chapter">
        <article>
          <strong>Work</strong>
          <h2>
            You shipped more than one update a week. The real shift was who got
            to lead.
          </h2>
          <div className="columns">
            <p>
              In January, every release went through you. By June, two teammates
              you mentored were leading launches of their own.
            </p>
            <p>
              That left room for a new project. It also meant more handoffs,
              some of them stretching late into the evening.
            </p>
          </div>
          <small>
            Mira&apos;s sample year / Project log &amp; June retrospective
          </small>
        </article>
      </section>
      <section className="numbers">
        <article>
          <h2>
            You hit <span>Publish</span> a few times
          </h2>
          <b>{totalUpdates}</b>
          <div className="stats">
            <p>{releases.projects} projects</p>
            <p>{releases.launches} launches</p>
            <p>{releases.fixes} fixes</p>
          </div>
          <small>Team release log / Jan - Dec 2026</small>
        </article>
      </section>
    </>
  );
}
function Gallery() {
  return (
    <section className="gallery">
      <article>
        <h2>Life outside the log.</h2>
        <div className="grid">
          {moments.map(({ month, title, photo }) => (
            <figure key={month}>
              <div className={photo} />
              <figcaption>
                {title}
                <small>{month}</small>
              </figcaption>
            </figure>
          ))}
        </div>
      </article>
    </section>
  );
}
export default function Page() {
  return <Recap cover={<Cover />} work={<Work />} gallery={<Gallery />} />;
}
