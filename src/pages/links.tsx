import React from "react";
import { Link } from "gatsby";
import { faGlobe } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { contactLinks } from "../data/contact-links";
import Seo from "../components/seo";
import "./styles.scss";
import "./links.scss";

const { email, linkedin, instagram, github, x } = contactLinks;
const profiles = [linkedin, instagram, github, x];

const LinksPage: React.FC = () => {
  return (
    <main className="link-section">
      <div className="link-layout columns is-desktop is-vcentered is-variable is-6 mx-auto">
        <header className="column is-7-desktop link-identity">
          <h1 className="has-text-weight-semibold">Anson S. C. Leung</h1>
          <p className="link-name-zh has-text-weight-semibold" lang="zh-HK">梁兆俊</p>
          <p className="link-role">Technical Business Analysis · Product Delivery</p>
        </header>

        <nav className="column link-list is-flex is-flex-direction-column" aria-label="Portfolio and contact">
          <Link to="/" className="button is-primary is-fullwidth link-link">
            <FontAwesomeIcon icon={faGlobe} fixedWidth aria-hidden="true" />
            <span>View portfolio <small>Work, experience &amp; projects</small></span>
            <span className="link-arrow" aria-hidden="true">→</span>
          </Link>
          <a href={email.href} className="button is-fullwidth link-link">
            <FontAwesomeIcon icon={email.icon} fixedWidth aria-hidden="true" />
            <span>Email Anson <small>{email.address}</small></span>
          </a>
          {profiles.map(({ label, href, icon }) => (
            <a key={href} href={href} className="button is-fullwidth link-link" target="_blank" rel="noopener noreferrer">
              <FontAwesomeIcon icon={icon} fixedWidth aria-hidden="true" />
              <span>{label}</span>
              <span className="link-arrow" aria-hidden="true">↗</span>
            </a>
          ))}
        </nav>
      </div>
    </main>
  );
};

export const Head = () => (
  <Seo title="Links | Anson S.C. Leung" pathname="/links/" />
);

export default LinksPage;
