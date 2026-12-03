import Header from '../components/Header'
import Footer from '../components/Footer'
import {
  company,
  consultingAreas,
  consultingBenefitText,
  consultingIntro,
  consultingLead,
  consultingServices,
} from '../data/content'
import './Tuotesivu.css'

const KonsultointiPage = () => (
  <>
    <a className="skip-link" href="#sisalto">
      Siirry sisältöön
    </a>

    <Header company={company} home="index.html" current="konsultointi" />

    <main id="sisalto" className="tuotesivu">
      <div className="hero" id="top">
        <h1>Konsultointi</h1>
        <p className="hero-lead">{consultingLead}</p>
      </div>

      <section className="page-section">
        <h2>Miksi ulkopuolinen asiantuntija?</h2>
        <div className="section-content">
          {consultingIntro.map((teksti) => (
            <p className="vali" key={teksti.slice(0, 24)}>
              {teksti}
            </p>
          ))}
        </div>
      </section>

      <section className="page-section">
        <h2>Mitä konsultointi sisältää</h2>
        <div className="section-content">
          <ul>
            {consultingServices.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="page-section">
        <h2>Hyöty asiakkaalle</h2>
        <div className="section-content">
          <p>{consultingBenefitText}</p>
          <ul className="coverage-list">
            {consultingAreas.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="esittely">
        <h2>Tarvitsetko ulkopuolista asiantuntijaa?</h2>
        <p>Kerro hankkeesta, niin katsotaan miten voimme olla tukena.</p>
        <a href="index.html#tarjouspyynto">Pyydä tarjous</a>
      </section>
    </main>

    <Footer company={company} />
  </>
)

export default KonsultointiPage
