import { Link } from '../lib/router';
import { Icon } from '../components/Icons';
import { StatusChip } from '../components/Bits';

export default function NotFound() {
  return (
    <section className="page-hero grid-paper notfound" aria-labelledby="nf-title">
      <div className="container nf-inner">
        <div className="card nf-card">
          <p className="nf-code mono" aria-hidden="true">
            404
          </p>
          <StatusChip status="warn" label="Record not found" />
          <h1 id="nf-title">This page is not in our registry</h1>
          <p>The address may be mistyped, or the page has moved. Here are some places that do exist.</p>
          <ul className="nf-links">
            <li>
              <Link to="/" className="btn btn-primary">
                Go to the home page <Icon name="arrow" size={18} />
              </Link>
            </li>
            <li>
              <Link to="/features" className="btn btn-secondary">
                Features
              </Link>
            </li>
            <li>
              <Link to="/contact" className="btn btn-secondary">
                Contact
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}
