import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { contactLinks } from "../data/contact-links";
import { faCircle } from "@fortawesome/free-solid-svg-icons";
import "./footer.scss";

const { x, linkedin, github, instagram, email } = contactLinks;
const footerLinks = [x, linkedin, github, instagram, email];

export const FooterSection: React.FC = () => {
  return (
    <footer id="site-footer" className="footer site-footer">
      <div className="page-shell footer__inner">
          <div className="footer__links">
            {footerLinks.map((item) => (
              <a key={item.href} href={item.href} className="icon is-large" target="_blank" rel="noopener noreferrer" aria-label={item.label}>
                <span className="fa-layers fa-fw">
                  <FontAwesomeIcon icon={faCircle} />
                  <FontAwesomeIcon className="footer__glyph" icon={item.icon} transform="shrink-6" />
                </span>
              </a>
            ))}
          </div>
          <div>
            <p className="mb-0">&#169; 2017~{new Date().getFullYear()} Anson S.C. Leung</p>
          </div>
      </div>
    </footer>
  );
};

export default FooterSection;
