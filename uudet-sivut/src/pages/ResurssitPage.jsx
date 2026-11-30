import Header from '../components/Header'
import PageHero from '../components/PageHero'
import Footer from '../components/Footer'
import heroKuva from '../assets/hero-resurssit.jpg'
import omistajaKuva from '../assets/esa-kuvaja.png'
import {
  company,
  owner,
  resourceAreas,
  resourcesIntro,
  resourcesNote,
  stats,
} from '../data/content'
import './Subpage.css'

const AreaCard = ({ item }) => (
  <article className="card">
    <span className="card__tag">{item.tag}</span>
    <h3 className="card__name">{item.name}</h3>
    <p className="card__description">{item.description}</p>
    {item.href && (
      <a className="card__link" href={item.href}>
        Lue lisää
        <span aria-hidden="true">→</span>
      </a>
    )}
  </article>
)

const ResurssitPage = () => (
  <>
    <a className="skip-link" href="#sisalto">
      Siirry sisältöön
    </a>

    <Header company={company} home="index.html" current="resurssit" />

    <main id="sisalto">
      <PageHero
        label="Yritys"
        title="Resurssit"
        lead={resourcesIntro}
        photo={heroKuva}
      >
        <div className="page-hero__actions">
          <a href="index.html#tarjouspyynto" className="button button--primary">
            Pyydä tarjous
          </a>
          <a href="index.html#palvelut" className="button button--ghost">
            Kaikki palvelut
          </a>
        </div>
      </PageHero>

      <section className="section" id="osaamisalueet">
        <div className="container">
          <p className="section__label">Osaamisalueet</p>
          <h2 className="section__title">
            Mitä verkoston kautta toimitetaan
          </h2>
          <p className="section__lead">
            Oma työ ja yhteistyökumppanit yhdistetään hankkeen mukaan, joten
            sama toimittaja hoitaa kokonaisuuden.
          </p>

          <div className="cards">
            {resourceAreas.map((item) => (
              <AreaCard key={item.id} item={item} />
            ))}
          </div>

          <p className="note">{resourcesNote}</p>
        </div>
      </section>

      <section className="section" id="kokemus">
        <div className="container">
          <p className="section__label">Kokemus</p>
          <h2 className="section__title">Kolme vuosikymmentä alalla</h2>

          <div className="profile">
            <img
              className="profile__photo"
              src={omistajaKuva}
              alt={owner.name}
              width="207"
              height="202"
            />
            <div>
              <p className="profile__name">{owner.name}</p>
              <p className="profile__role">{owner.role}</p>
              <p className="profile__text">{owner.text}</p>
            </div>
          </div>

          <ul className="speclist">
            {stats.map((item) => (
              <li key={item.id}>
                {item.value} — {item.label}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section" id="cta">
        <div className="container cta">
          <div>
            <h2 className="section__title">Onko hanke iso vai pieni?</h2>
            <p className="section__lead">
              Kerro mitä ollaan tekemässä, niin kerromme suoraan mitä teemme
              itse ja mihin käytämme kumppaneita.
            </p>
          </div>
          <a href="index.html#tarjouspyynto" className="button button--primary">
            Pyydä tarjous
          </a>
        </div>
      </section>
    </main>

    <Footer company={company} />
  </>
)

export default ResurssitPage
