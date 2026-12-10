import { faGithub, faInstagram, faLinkedin, faXTwitter } from "@fortawesome/free-brands-svg-icons";
import { faEnvelope } from "@fortawesome/free-solid-svg-icons";

const emailAddress = "anson@ascl.me";

export const contactLinks = {
  email: {
    label: "Email",
    address: emailAddress,
    href: `mailto:${emailAddress}`,
    icon: faEnvelope,
  },
  linkedin: {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/ansonscleung/",
    icon: faLinkedin,
  },
  instagram: {
    label: "Instagram",
    href: "https://www.instagram.com/ansonscleung/",
    icon: faInstagram,
  },
  github: {
    label: "GitHub",
    href: "https://github.com/ansonscleung/",
    icon: faGithub,
  },
  x: {
    label: "X",
    href: "https://x.com/ansonscleung",
    icon: faXTwitter,
  },
};
