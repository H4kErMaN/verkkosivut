import Header from '../components/Header'
import Footer from '../components/Footer'
import {
  company,
  veraFeatures,
  veraIntro,
  veraLead,
  veraParameters,
  veraProblems,
} from '../data/content'
import './Tuotesivu.css'

const VeraPage = () => (
  <>
    <a className="skip-link" href="#sisalto">
      Siirry sisältöön
    </a>

    <Header company={company} home="index.html" current="vera" />

    <main id="sisalto" className="tuotesivu">
      <div className="hero" id="top">
        <h1>VeRA</h1>
        <p className="hero-lead">{veraLead}</p>
      </div>

      <section className="page-section">
        <h2>Mikä on VeRA?</h2>
        <div className="section-content">
          {veraIntro.map((teksti) => (
            <p className="vali" key={teksti.slice(0, 24)}>
              {teksti}
            </p>
          ))}
        </div>
      </section>

      <section className="page-section">
        <h2>Ongelma, jonka VeRA ratkaisee</h2>
        <div className="section-content">
          <p>
            Excel- ja Word-pohjaisessa työnkulussa riskianalyysin elävyys on
            samalla sen heikkous:
          </p>
          <ul>
            {veraProblems.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <p>VeRA korvaa tämän yhtenäisellä, tietokantapohjaisella järjestelmällä.</p>
        </div>
      </section>

      <section className="page-section">
        <h2>Menetelmä ja ominaisuudet</h2>
        <div className="section-content">
          <p>
            VeRA noudattaa SFS-EN ISO 12100 / 14121-2 -standardin mukaista
            riskinarviointimenetelmää:
          </p>
          <ul className="coverage-list">
            {veraParameters.map(({ abbreviation, meaning }) => (
              <li className="abbreviation-item" key={abbreviation}>
                <span className="abbreviation-label">{abbreviation}</span>
                <span className="abbreviation-meaning">{meaning}</span>
              </li>
            ))}
          </ul>
          <p>
            Parametrit yhdistyvät automaattisesti riskiluokaksi (CL). Järjestelmä
            tuottaa painokelpoiset PDF-raportit suoraan tietokannasta — aina
            viimeisimmän version mukaisina.
          </p>
          <ul className="coverage-list">
            {veraFeatures.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="esittely">
        <h2>Kiinnostaako VeRA?</h2>
        <p>Sovitaan esittely — näytetään miten VeRA toimii käytännössä.</p>
        <a href="index.html#tarjouspyynto">Pyydä esittely</a>
      </section>
    </main>

    <Footer company={company} />
  </>
)

export default VeraPage
