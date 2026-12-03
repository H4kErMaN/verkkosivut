import { browserBenefits, features } from "../sidedata.js";
import brochurePdf from "../../ExuSaw_Esite.pdf";
import "./Page.css";

function Page() {
    return (
        <>
            <section className="page-section">
                <h2>Mikä on SawPro?</h2>
                <div className="section-content">
                    <p>
                        SawPro on sahateollisuuden tarpeisiin alusta loppuun suunniteltu tuotannonhallintajärjestelmä,
                        joka kattaa koko tuotantoketjun asiakkaista sopimuksiin, varastosta laskutukseen ja edelleen
                        kattavaan raportointiin. Järjestelmä yhdistää sen, mikä yleensä joutuu hajaantumaan useiden
                        eri ohjelmien välille — yksi selkeä työkalu, joka pitää koko sahan toiminnan hallinnassa.
                    </p>
                </div>
            </section>

            <section className="page-section">
                <h2>Mitä SawPro kattaa</h2>
                <div className="section-content">
                    <ul className="coverage-list">
                        {features.map((feature) => (
                            <li key={feature}>{feature}</li>
                        ))}
                    </ul>
                </div>
            </section>

            <section className="page-section">
                <h2>Selainpohjainen — toimii kaikkialla</h2>
                <div className="section-content">
                    <p>
                        Sovellus toimii selainpohjaisesti, joten käyttö onnistuu sekä toimiston työasemilta että
                        hallin tableteilta — ilman erillistä asennusta. Päivitykset tulevat automaattisesti eikä
                        IT-ylläpitoa tarvita laitteiden osalta.
                    </p>
                    <ul className="coverage-list">
                        {browserBenefits.map((benefit) => (
                            <li key={benefit}>{benefit}</li>
                        ))}
                    </ul>
                </div>
            </section>

            <section className="esittely">
                <h2>Kiinnostaako SawPro?</h2>
                <p>Kerromme mielellämme lisää ja sovimme esittelyn.</p>
                <a href="https://exuplan.fi/tarjouspyynto.html">Pyydä esittely</a>
            </section>

            <section className="pdf">
                <div>
                    <span className="pdf-type">PDF-ESITE</span>
                    <h2>SawPro-esite</h2>
                    <p>Tutustu SawProhon tarkemmin esitteessä.</p>
                </div>
                <div className="pdf-actions">
                    <a
                        className="pdf-open"
                        href={brochurePdf}
                        target="_blank"
                        rel="noreferrer"
                    >
                        Avaa esite
                    </a>
                    <a
                        className="pdf-download"
                        href={brochurePdf}
                        download="ExuSaw_Esite.pdf"
                    >
                        Lataa PDF
                    </a>
                </div>
                <iframe
                    className="pdf-preview"
                    src={brochurePdf}
                    title="SawPro-esite PDF-esikatselu"
                    loading="lazy"
                />
            </section>
        </>
    );
}

export default Page;
