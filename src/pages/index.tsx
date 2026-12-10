import * as React from "react";
import SelectedWorkSection from "../components/selected-work";
import NowSection from "../components/now";
import ContactSection from "../components/contact";
import JourneySection from "../components/journey";
import IdentitySection from "../components/identity";
import LabsSection from "../components/labs";
import { FooterSection } from "../components/footer";
import "./styles.scss";
import Header from "../components/header";
import Seo from "../components/seo";

const IndexPage: React.FC = () => {
  return (
    <>
      <Header />
      <main>
        <IdentitySection />
        <SelectedWorkSection />
        <JourneySection />
        <NowSection />
        <ContactSection />
        <LabsSection />
      </main>
      <FooterSection />
    </>
  );
};

export const Head = () => (
  <Seo title="Anson Leung | Business Analysis, Product & Delivery" pathname="/" />
);

export default IndexPage;
