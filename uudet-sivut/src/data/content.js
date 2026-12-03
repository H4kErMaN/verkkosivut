// Sivun sisältö yhdessä paikassa, jotta tekstien muokkaus ei vaadi
// komponenttien koskemista. Komponentit saavat nämä propseina.

export const services = [
  {
    id: 'konenako',
    title: 'Konenäkö',
    description:
      'Kameroihin ja kuva-analyysiin perustuvat tarkastus- ja mittausjärjestelmät tuotantolinjoille.',
    points: ['Laaduntarkastus', 'Kappaleen tunnistus', 'Mittaava konenäkö'],
    href: 'konenako.html',
  },
  {
    id: 'mittaus',
    title: 'Mittaussovellukset',
    description:
      'Teollisuuden mittausratkaisut anturivalinnasta valmiiseen, kalibroituun järjestelmään.',
    points: ['Anturointi', 'Mittausdatan keruu', 'Kalibrointi'],
    href: 'mittarit.html',
  },
  {
    id: 'ohjelmistot',
    title: 'Ohjelmistot',
    description:
      'Räätälöidyt ohjelmistot mittaukseen, raportointiin ja tuotannon seurantaan.',
    points: ['Mittausohjelmistot', 'Raportointi', 'Integraatiot'],
    href: 'ohjelmistot.html',
  },
  {
    id: 'logiikka',
    title: 'Logiikkaohjaukset',
    description:
      'Koneiden ja kiinteistöjen ohjaukset nykyaikaisella logiikka- ja anturiteknologialla.',
    points: ['Koneohjaukset', 'Kiinteistöautomaatio', 'Käyttöönotto'],
  },
  {
    id: 'konsultointi',
    title: 'Konsultointi',
    description:
      'Asiantuntija-apu ja projektinhallinta hankkeen määrittelystä käyttöönottoon.',
    points: ['Esiselvitykset', 'Projektinhallinta', 'Tekninen tuki'],
  },
  {
    id: 'vaatimustenhallinta',
    title: 'Vaatimustenhallinta',
    description:
      'Vaatimusten kerääminen, dokumentointi ja jäljitettävyys vaativissa projekteissa.',
    points: ['Määrittely', 'Dokumentointi', 'Jäljitettävyys'],
  },
]

export const stats = [
  { id: 'kokemus', value: '30+', label: 'vuotta kokemusta alalta' },
  { id: 'toimialat', value: '6', label: 'palvelualuetta' },
  { id: 'sijainti', value: 'Mikkeli', label: 'toimipaikka, koko Suomi' },
]

export const company = {
  name: 'Exuplan',
  tagline: 'Measuring Automation',
  street: 'Salapirkontie 5',
  postal: '50800 Mikkeli',
  businessId: '2761330-9',
  vat: 'FI27613309',
  domicile: 'Mikkeli',
  evoucher: '003727613309',
  broker: 'OKOYFIHH',
  bank: 'OP Lappeenranta',
  iban: 'FI96 5620 0920 5805 69',
  contactPerson: 'Esa Kuvaja',
  email: 'esa.kuvaja@exuplan.fi',
  phone: '+358 40 822 7743',
  phoneHref: '+358408227743',
}

// ---------- Ohjelmistot-alasivu ----------

export const softwareIntro =
  'Exuplan tekee eri tekniikan alueilla tarvittavia mittaus- ja ' +
  'automaatio-ohjelmistoja. Toteutus valitaan aina kohteen mukaan: ' +
  'työasemasovellus, mittausjärjestelmän ohjelmisto tai koneen ' +
  'logiikkaohjelma — tarvittaessa kaikki samaan kokonaisuuteen.'

export const softwareTools = [
  {
    id: 'qt-creator',
    name: 'Qt Creator',
    tag: 'Sovelluskehitys',
    description:
      'Käyttöliittymien ja mittausjärjestelmien C++-kehitystyökalu.',
  },
  {
    id: 'visual-studio',
    name: 'Visual Studio',
    tag: 'Sovelluskehitys',
    description: 'Vastaava Microsoftin työkalu.',
  },
  {
    id: 'beckhoff',
    name: 'Beckhoff',
    tag: 'Logiikat',
    description: 'Logiikkaohjelmistot.',
  },
  {
    id: 'siemens',
    name: 'Siemens',
    tag: 'Logiikat',
    description: 'Logiikkaohjelmistot.',
  },
  {
    id: 'beremiz',
    name: 'Beremiz',
    tag: 'Avoin lähdekoodi',
    description: 'softPLC, avoimen koodin ohjelmisto.',
  },
]

export const softwareScope = [
  {
    id: 'mittausohjelmistot',
    title: 'Mittausohjelmistot',
    text: 'Mittausdatan keruu, käsittely ja esitys käyttäjälle selkeässä muodossa.',
  },
  {
    id: 'raportointi',
    title: 'Raportointi',
    text: 'Tuotannon ja laadun raportit siinä muodossa, jossa niitä oikeasti käytetään.',
  },
  {
    id: 'integraatiot',
    title: 'Integraatiot',
    text: 'Tiedonsiirto olemassa oleviin järjestelmiin ja tietokantoihin.',
  },
  {
    id: 'logiikkaohjelmat',
    title: 'Logiikkaohjelmat',
    text: 'Koneiden ja laitteiden ohjaukset sekä käyttöönotto tuotantoympäristössä.',
  },
]

// ---------- Konenäkö-alasivu ----------

export const visionIntro =
  'Konenäköä tarvitaan teollisuudessa yhä enemmän, ja Exuplan on valmis ' +
  'vastaamaan konenäköön liittyviin haasteisiin. Kamerat, tietokonelaitteet ' +
  'ja sovellukset valitaan asiakkaan tarpeiden mukaan nykyaikaisista ' +
  'vaihtoehdoista.'

export const visionCases = [
  {
    id: 'laaduntarkastus',
    name: 'Laaduntarkastus',
    tag: 'Laatu',
    description:
      'Automaattinen laadutus on mahdollista toteuttaa joustavasti nykyaikaisen konenäköteknologian avulla.',
  },
  {
    id: 'tunnistus',
    name: 'Kappaleen tunnistus',
    tag: 'Tuotanto',
    description:
      'Kappaleiden tunnistus ja lajittelu tuotantolinjalla kuva-analyysin perusteella.',
  },
  {
    id: 'mittaava',
    name: 'Mittaava konenäkö',
    tag: 'Mittaus',
    description:
      'Mitat ja muodot kuvasta silloin, kun koskettava mittaus ei ole mahdollista.',
  },
  {
    id: 'seuranta',
    name: 'Tuotannon seuranta',
    tag: 'Seuranta',
    description:
      'Kuvadata talteen ja raportoitavaksi yhdessä muun mittaustiedon kanssa.',
  },
]

export const visionScope = [
  {
    id: 'kartoitus',
    title: 'Kartoitus',
    text: 'Käydään läpi mitä tarkastetaan tai mitataan ja millä tarkkuudella.',
  },
  {
    id: 'laitevalinnat',
    title: 'Kamerat ja valaistus',
    text: 'Kamerat ja tietokonelaitteet valitaan kohteen mukaan nykyaikaisista vaihtoehdoista.',
  },
  {
    id: 'sovellus',
    title: 'Sovellus',
    text: 'Kuva-analyysi ja käyttöliittymä toteutetaan kohteen vaatimusten mukaan.',
  },
  {
    id: 'integrointi',
    title: 'Integrointi',
    text: 'Järjestelmä liitetään tuotantolinjaan ja otetaan käyttöön tuotannossa.',
  },
]

// Valikko. Sivuja on sen verran, ettei yksi rivi enää riitä, joten
// kohdat on ryhmitelty pudotusvalikoiksi.
//
// anchor: true tarkoittaa, että kohta on etusivun ankkuri. Header
// lisää siihen etusivun polun, koska alasivulta ankkuri ei toimi
// yksinään.
//
// Uusi sivu lisätään tähän ja vite.config.js:n input-listaan.
// Vielä tekemättä: mittaussovellukset.html ja vaatimustenhallinta.html
// (vanhalta sivustolta). Ne lisätään tähän vasta kun sivu on olemassa,
// jottei valikosta pääse 404-sivulle.
export const navGroups = [
  {
    id: 'tuotteet',
    label: 'Tuotteet',
    items: [
      { id: 'konenako', label: 'Konenäkö', href: 'konenako.html' },
      { id: 'mittarit', label: 'Mittarit', href: 'mittarit.html' },
      { id: 'ohjelmistot', label: 'Ohjelmistot', href: 'ohjelmistot.html' },
      { id: 'sawpro', label: 'SawPro', href: 'sawpro.html' },
      { id: 'vera', label: 'VeRA', href: 'vera.html' },
    ],
  },
  {
    id: 'palvelut',
    label: 'Palvelut',
    items: [
      { id: 'konsultointi', label: 'Konsultointi', href: 'konsultointi.html' },
      { id: 'kaikki-palvelut', label: 'Kaikki palvelut', href: '#palvelut', anchor: true },
    ],
  },
  {
    id: 'yritys',
    label: 'Yritys',
    items: [
      { id: 'resurssit', label: 'Resurssit', href: 'resurssit.html' },
      { id: 'osaaminen', label: 'Osaaminen', href: '#osaaminen', anchor: true },
      { id: 'yhteystiedot', label: 'Yhteystiedot', href: '#yhteystiedot', anchor: true },
    ],
  },
]

// ---------- Mittarit-alasivu ----------
// Tekstit ovat dokumentista Mittaureista.docx.

export const gaugesIntro =
  'Exuplan suunnittelee ja valmistaa mittalaitteita sahoille, ' +
  'dimensiolajittelulaitoksille ja kuivan sahatavaran käsittelyyn. ' +
  'Lisäksi toteutamme sahalinjojen suunnittelun, sähköistyksen ja ' +
  'automaation. Myös kaikenlaiset tuotannon optimoinnit kuuluvat ' +
  'toimituksiimme.'

export const logGauges = [
  {
    id: 'exuscan',
    name: 'ExuScan',
    tag: 'Oma tuote',
    description:
      'Oma, edullinen tukkimittarimme. Se perustuu GigE-kameroihin ja on tarkoitettu linjoille, joiden nopeus on alle 90 m/min.',
  },
  {
    id: 'joescan',
    name: 'JoeScan-3D',
    tag: 'Nopeat linjat',
    description:
      'Nopeammille linjoille toimitamme tukkimittarin JoeScan-3D-antureilla. Anturit käyttävät kahteen kameraan perustuvaa kuvaustekniikkaa tarkempaan pinnan muodon mittaukseen, enimmillään 500 profiilia sekunnissa.',
  },
]

export const logGaugesNote =
  'Kummastakin mittarista on saatavana myös pelkan ja parrun mittaukseen ' +
  'sopiva malli.'

export const lumberGauges = [
  {
    id: 'vahvuus',
    name: 'Vahvuus- ja leveysmittari',
    tag: 'Tarkkuus 0,1 mm',
    description: 'Dimensiolajittelulaitosten vahvuuden ja leveyden mittaus.',
  },
  {
    id: 'pituus',
    name: 'Pituusmittari',
    tag: 'Tarkkuus 1 mm',
    description: 'Sahatavaran pituuden mittaus lajittelun yhteydessä.',
  },
]

export const lumberGaugesNote =
  'Samoja mittareita voi käyttää myös kuivan sahatavaran laitoksilla ' +
  'laadun seurantaan.'

export const sawVisionApps = [
  'Kappaleen kääntö ennen höylää',
  'Sydämen paikan tunnistus tukin tai parrun päästä asetteen muodostusta varten',
  'Yksinkertaiset kuvankäsittelyyn perustuvat sahatavaran laadutusjärjestelmät',
]

export const sawlineSteps = [
  { id: 'layout', title: '3D-layoutsuunnittelu' },
  { id: 'suunnittelu', title: 'Sähkö- ja automaatiosuunnittelu' },
  { id: 'asennukset', title: 'Sähkö- ja automaatioasennukset' },
  { id: 'ohjelmointi', title: 'PLC- ja mittausjärjestelmien ohjelmoinnit' },
  { id: 'optimointi', title: 'Optimointi- ja raportointijärjestelmät' },
]

// ---------- Resurssit-alasivu ----------
// Tekstit ovat vanhan sivuston resurssit.html-sivulta.
// Poikkeus: vanhalla sivulla luki "yli 40 vuoden kokemus", mutta
// oikea luku on 30, sama kuin etusivun tunnusluvuissa.

export const resourcesIntro =
  'Exuplanilla on laaja yhteistyöverkosto, jonka avulla pystymme ' +
  'toimittamaan suuriakin ohjelmistoja, konenäköä, mittauksia ja ' +
  'automaatiota sisältäviä järjestelmiä.'

// Osaamisalueet ovat samat neljä, jotka yllä oleva lause mainitsee.
// href vie sille alasivulle, jolla alue on kuvattu tarkemmin.
export const resourceAreas = [
  {
    id: 'ohjelmistot',
    name: 'Ohjelmistot',
    tag: 'Verkosto',
    description:
      'Mittaus- ja automaatio-ohjelmistot työasemasovelluksista logiikkaohjelmiin.',
    href: 'ohjelmistot.html',
  },
  {
    id: 'konenako',
    name: 'Konenäkö',
    tag: 'Verkosto',
    description:
      'Kameroihin ja kuva-analyysiin perustuvat tarkastus- ja mittausjärjestelmät.',
    href: 'konenako.html',
  },
  {
    id: 'mittaukset',
    name: 'Mittaukset',
    tag: 'Verkosto',
    description:
      'Tukki-, pelkka- ja sahatavaramittarit sekä muut teollisuuden mittalaitteet.',
    href: 'mittarit.html',
  },
  {
    id: 'automaatio',
    name: 'Automaatio',
    tag: 'Verkosto',
    description:
      'Sähkö- ja automaatiosuunnittelu, asennukset ja käyttöönotto tuotannossa.',
  },
]

export const owner = {
  name: 'Esa Kuvaja',
  role: 'Yrittäjä, Exuplan',
  text:
    'Yrityksen omistajalla Esa Kuvajalla on yli 30 vuoden kokemus ' +
    'erilaisten mittaus- ja automaatiojärjestelmien suunnittelusta ja ' +
    'toteutuksista eri teollisuuden aloille ympäri maailmaa.',
}

export const resourcesNote =
  'Verkoston ansiosta hankkeen laajuus ei ratkaise: toimitamme sekä ' +
  'yksittäisiä laitteita että kokonaisia järjestelmiä.'

// ---------- SawPro-alasivu ----------
// Tekstit ovat kaverin tekemästä SawPro-sovelluksesta sellaisenaan.

export const sawproLead =
  'Sahateollisuuden tuotannonhallintajärjestelmä — koko tuotantoketju ' +
  'yhdessä selkeässä työkalussa.'

export const sawproIntro =
  'SawPro on sahateollisuuden tarpeisiin alusta loppuun suunniteltu ' +
  'tuotannonhallintajärjestelmä, joka kattaa koko tuotantoketjun ' +
  'asiakkaista sopimuksiin, varastosta laskutukseen ja edelleen ' +
  'kattavaan raportointiin. Järjestelmä yhdistää sen, mikä yleensä ' +
  'joutuu hajaantumaan useiden eri ohjelmien välille — yksi selkeä ' +
  'työkalu, joka pitää koko sahan toiminnan hallinnassa.'

export const sawproFeatures = [
  'Asiakkuuksien hallinta',
  'Sopimukset ja tilaukset',
  'Varastonhallinta',
  'Tuotannon seuranta',
  'Laskutus',
  'Kattava raportointi',
]

export const sawproBrowserText =
  'Sovellus toimii selainpohjaisesti, joten käyttö onnistuu sekä ' +
  'toimiston työasemilta että hallin tableteilta — ilman erillistä ' +
  'asennusta. Päivitykset tulevat automaattisesti eikä IT-ylläpitoa ' +
  'tarvita laitteiden osalta.'

export const sawproBrowserBenefits = [
  'Toimiston työasemat',
  'Hallin tabletit',
  'Ei asennusta',
  'Automaattiset päivitykset',
]

// ---------- VeRA-alasivu ----------
// Tekstit ovat kaverin tekemästä VeRa-sovelluksesta sellaisenaan.

export const veraLead =
  'Versioned Risk Assessment — versiokontrolloitu riskianalyysityökalu ' +
  'funktionaalisen turvallisuuden ammattilaisille'

export const veraIntro = [
  'VeRA on riskianalyysien laadintatyökalu teollisuuden funktionaalisen ' +
    'turvallisuuden ammattilaisille. Se korvaa Excel- ja Word-pohjaisen ' +
    'työnkulun selainpohjaisella, versiokontrolloidulla järjestelmällä, ' +
    'joka noudattaa SFS-EN ISO 12100 / 14121-2 -menetelmää.',
  'VeRA riskianalyysi on elävä dokumentti: se päivittyy konstruktion ' +
    'muuttuessa, laajenee uusilla riskeillä ja tarkentuu kerros ' +
    'kerrokselta — ilman että versiot hukkuvat tai viittaukset katkeavat.',
]

export const veraProblems = [
  'Versiot hukkuvat tiedostonimiviidakkoon',
  'Viittaukset katkeavat dokumenttien välillä',
  'Kahden suunnittelijan yhtäaikainen muokkaus on mahdotonta',
  'Asiakkaalle toimitetut PDF:t alkavat poiketa toisistaan',
  'Muutoshistoria on vaikea jäljittää',
]

export const veraParameters = [
  { abbreviation: 'Se — Vakavuus', meaning: 'Severity' },
  { abbreviation: 'Fr — Esiintymistiheys', meaning: 'Frequency' },
  { abbreviation: 'Pr — Todennäköisyys', meaning: 'Probability' },
  { abbreviation: 'Av — Vältettävyys', meaning: 'Avoidability' },
]

export const veraFeatures = [
  'Automaattinen versionhallinta',
  'Yhtäaikainen muokkaus',
  'PDF-raportointi',
  'Muutoshistoria ja auditointi',
  'Selainpohjainen',
  'ISO 12100 / 14121-2',
]

// ---------- Konsultointi-alasivu ----------
// Tekstit ovat kaverin tekemästä Konsultointi-sovelluksesta sellaisenaan.

export const consultingLead =
  'Ulkopuolinen asiantuntemuksemme tuo lisäarvoa automaatioprojekteihisi'

export const consultingIntro = [
  'Oman alan tietotaidon lisäksi kannattaa usein käyttää ulkopuolista ' +
    'asiantuntemusta, kun suunnitellaan tai toteutetaan automaatiota ' +
    'sisältäviä projekteja. Näin projektiin tulee näkemystä oman ' +
    'organisaation ulkopuolelta, jolloin lopputuloksesta tulee yleensä ' +
    'toimivampi.',
  'Exuplan voi olla mukana asiakkaan puolen asiantuntijana, kun ' +
    'käynnistetään ostettua automaatiota sisältävää laitosta tai konetta. ' +
    'Pystymme varmistumaan toimituksen ja saatavan dokumentaation ' +
    'laadukkuudesta.',
]

export const consultingServices = [
  'Tekninen tuki automaatiota sisältävien hankintojen suunnittelussa',
  'Tarjouspyyntöjen ja teknisten vaatimusten laadinta',
  'Toimittajan arviointi ja valinta',
  'Käyttöönotto- ja hyväksymistestauksen tuki',
  'Dokumentaation tarkistus ja laadunvarmistus',
  'Koulutus ja osaamisen siirto',
]

export const consultingBenefitText =
  'Konsultoinnin avulla voidaan varmistaa, että järjestelmä toimii ' +
  'luotettavammin koko elinkaarensa ajan. Asiakkaan ei tarvitse yksin ' +
  'kantaa vastuuta monimutkaisten automaatiojärjestelmien ' +
  'vastaanottamisesta — Exuplan on tukenasi koko prosessin ajan.'

export const consultingAreas = [
  'Hankinnan tuki',
  'Käyttöönotto',
  'Laadunvarmistus',
  'Dokumentaatiotarkistus',
]
