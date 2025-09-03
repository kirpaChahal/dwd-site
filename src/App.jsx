import "./styles/theme.css";
import job from "./assets/job.png";
import workone from "./assets/workone.png";
import hse from "./assets/hse.png";
import success from "./assets/success.png";
import fairs from "./assets/fairs.png";
import explorer from "./assets/explorer.png";
import dwdLogo from "./assets/dwd-logo.png";
import heroImg from "./assets/hero.jpg";

const tiles = [
  { title: "Job Seekers", blurb: "Explore careers and training.", image: job },
  { title: "WorkOne Locations", blurb: "Find a job center near you.", image: workone },
  { title: "High School Equivalency", blurb: "Get your HSE (formerly GED).", image: hse },
  { title: "Success Stories", blurb: "See how we can help.", image: success },
  { title: "Upcoming Job Fairs", blurb: "Find your next job!", image: fairs },
  { title: "Indiana Career Explorer", blurb: "Assessments & career paths.", image: explorer },
];

export default function App() {
  return (
    <div className="page">
      {/* Header with logo */}
      <header>
        <div className="container section brand">
          <img src={dwdLogo} alt="Indiana DWD logo" />
          <h1 className="brand-title">Indiana Department of Workforce Development (Staging)</h1>
        </div>
      </header>

      <main>
        {/* Hero with background image */}
        <section
  className="hero with-image full-bleed"
  style={{ "--hero-image": `url(${heroImg})` }}
>
          <div className="container section">
            <h2>IN Department of Workforce Development Staging</h2>
            <p className="lead">
              
            </p>
            <div className="btn-group">
              <button className="btn primary">Indiana Unemployment</button>
              <button className="btn">Job Seeker Resources</button>
            </div>
          </div>
        </section>

        {/* Popular Resources */}
        <section className="container section">
          <h2>Popular Resources</h2>
          <div className="grid cols-3">
            {tiles.map((t) => (
              <div key={t.title} className="tile">
                <img src={t.image} alt={t.title} className="icon-128" />
                <h3>{t.title}</h3>
                <p>{t.blurb}</p>
                <span className="underline">Learn more</span>
              </div>
            ))}
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer>
        <div className="container section grid cols-3">
          <div>
            <h3>Online Services</h3>
            <ul>
              <li><a className="underline" href="#">Job Seeker Services</a></li>
              <li><a className="underline" href="#">Top Jobs</a></li>
              <li><a className="underline" href="#">Hoosiers by the Numbers</a></li>
              <li><a className="underline" href="#">Indiana Unemployment</a></li>
            </ul>
          </div>
          <div>
            <h3>I Want To</h3>
            <ul>
              <li><a className="underline" href="#">Apply for a job</a></li>
              <li><a className="underline" href="#">Get my HSE</a></li>
              <li><a className="underline" href="#">Locate a WorkOne Office</a></li>
              <li><a className="underline" href="#">File for Unemployment Benefits</a></li>
            </ul>
          </div>
          <div>
            <h3>Contact</h3>
            <p>Demo agency. Replace with approved info when ready.</p>
          </div>
        </div>
        <div className="copy">
          © {new Date().getFullYear()} Demo State — For demonstration purposes only.
        </div>
      </footer>
    </div>
  );
}
