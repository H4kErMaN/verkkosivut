import Header from '../components/Header'
import Footer from '../components/Footer'
import {
  company,
  sawproBrowserBenefits,
  sawproBrowserText,
  sawproFeatures,
  sawproIntro,
  sawproLead,
} from '../data/content'
import './Tuotesivu.css'

const SawProPage = () => (
  <>
    <a className="skip-link" href="#sisalto">
      Siirry sisältöön
    </a>

    <Header company={company} home="index.html" current="sawpro" />

    <main id="sisalto" className="tuotesivu">
      <div className="hero" id="top">
        <h1>SawPro</h1>
        <p className="hero-lead">{sawproLead}</p>
      </div>

      <section className="page-section">
        <h2>Mikä on SawPro?</h2>
        <div className="section-content">
          <p>{sawproIntro}</p>
        </div>
      </section>

      <section className="page-section">
        <h2>Mitä SawPro kattaa</h2>
        <div className="section-content">
          <ul className="coverage-list">
            {sawproFeatures.map((feature) => (
              <li key={feature}>{feature}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="page-section">
        <h2>Selainpohjainen — toimii kaikkialla</h2>
        <div className="section-content">
          <p>{sawproBrowserText}</p>
          <ul className="coverage-list">
            {sawproBrowserBenefits.map((benefit) => (
              <li key={benefit}>{benefit}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="esittely">
        <h2>Kiinnostaako SawPro?</h2>
        <p>Sovitaan esittely — näytetään miten SawPro toimii käytännössä.</p>
        <a href="index.html#tarjouspyynto">Pyydä esittely</a>
      </section>
    </main>

    <Footer company={company} />
  </>
)

export default SawProPage
