import { feature, fixes } from "../sidedata.js";
import "./Page.css";

function Page() {
    return (
        <>
            <section className="page-section">
                <h2>Pitkä kokemus mittausjärjestelmistä</h2>
                <div className="section-content">
                    <p className="väli">
                        Exuplanilla on erittäin pitkä kokemus mittaussovellusten tekemisestä eri 
                        teollisuuden aloille. Kokemustamme mekaanisen metsäteollisuuden 
                        mittausjärjestelmistä voidaan hyödyntää myös muilla teollisuuden aloilla.
                    </p>
                    <p className="väli">
                        Olemme toteuttaneet mittausjärjestelmiä vaativiin teollisuusympäristöihin, 
                        joissa vaaditaan tarkkuutta, luotettavuutta ja pitkäikäisyyttä.
                    </p>
                </div>
            </section>

            <section className="page-section">
                <h2>Sovellusalueet</h2>
                <div className="section-content">
                    <ul>
                        {fixes.map((item) => (
                            <li key={item}>{item}</li>
                        ))}
                    </ul>
                </div>
            </section>

            <section className="page-section">
                <h2>Toteutustapa</h2>
                <div className="section-content">
                    <p>
                        Jokainen mittausjärjestelmä suunnitellaan asiakkaan prosessin ja tarpeiden pohjalta. 
                        Valitsemme sopivimmat anturit, tiedonsiirtoratkaisut ja ohjelmiston sekä huolehdimme 
                        integraatiosta olemassa oleviin järjestelmiin.
                    </p>
                    <ul className="coverage-list">
                        {feature.map((item) => (
                            <li key={item}>{item}</li>
                        ))}
                    </ul>
                </div>
            </section>

            <section className="esittely">
                <h2>Tarvitsetko mittausjärjestelmän?</h2>
                <p>Arvioimme tarpeesi ja tarjoamme sopivimman ratkaisun.</p>
                <a href="https://exuplan.fi/tarjouspyynto.html">Pyydä tarjous</a>
            </section>
        </>
    );
}

export default Page;
