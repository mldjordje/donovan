export interface LookbookSpread {
  numeral: string;
  category: string;
  title: string;
  lead: string;
  body: string;
  signatureDetail: string;
  image: string;
  imageAlt: string;
  surfaceBgClass: string;
  darkSurface?: boolean;
}

export interface SignatureProcedureRow {
  id: string;
  title: string;
  tag: string;
  summary: string;
  previewImage: string;
}

export interface EducationMoment {
  title: string;
  context: string;
  description: string;
  image: string;
  imageAlt: string;
}

export const LOOKBOOK_SPREADS: LookbookSpread[] = [
  {
    numeral: "I",
    category: "Hijaluronski fileri i usne",
    title: "Prirodna punoća i definisan Kupidonov luk",
    lead: "Usne koje prate vaš osmeh, govor i crte lica, nikada ukočene i nikada prenaglašene.",
    body: "Od suptilne hidratacije do autorske konture Kupidonovog luka kada prirodno nije izražen, svaki mililitar prilagođava se gustini vašeg tkiva i dinamici mimike.",
    signatureDetail: "Individualni izbor reologije filera i bezbedna kanilna ili iglena tehnika",
    image: "/media/editorial-macro-lips.jpg",
    imageAlt: "Prirodna kontura i hidratacija usana u ordinaciji Donovan Aesthetics",
    surfaceBgClass: "bg-[#F5EFEA]",
  },
  {
    numeral: "II",
    category: "Plan nege kroz decenije (20, 30, 50)",
    title: "Botoks, kolagen stimulatori i skinboosteri",
    lead: "Lice u dvadesetim, tridesetim i pedesetim godinama ne traži isti tretman niti istu dubinu rada.",
    body: "Kao specijalista iz oblasti dermatopatologije, dr Marija Knežević čita strukturu kože iznutra, spajajući neuromodulatore, skinboostere i kolagen stimulatore u dugoročan, smislen plan.",
    signatureDetail: "Prevencija u 20-im, očuvanje tonusa u 30-im, strukturalna obnova u 50-im",
    image: "/media/editorial-macro-skin.jpg",
    imageAlt: "Zdrava i blistava tekstura kože na dnevnom svetlu",
    surfaceBgClass: "bg-[#EAE0D7]",
  },
  {
    numeral: "III",
    category: "Korekcija i hijaluronidaza",
    title: "Hrabar korak nazad ka prirodnoj lepoti",
    lead: "Kada stari ili nestručno aplikovan filer migrira i optereti lice, rešenje nije nov sloj, već precizno topljenje.",
    body: "Jedan od najčešćih razloga zbog kojih pacijenti dolaze u Donovan Aesthetics je povratak ličnog izraza: bezbedna primena hijaluronidaze, strpljiv oporavak tkiva i tek potom nežna rekonstrukcija.",
    signatureDetail: "Topljenje migriranog filera i dijagnostička procena pre nove korekcije",
    image: "/media/marija-injection-color.jpg",
    imageAlt: "Dr Marija Knežević tokom preciznog kliničkog rada",
    surfaceBgClass: "bg-[#331824]",
    darkSurface: true,
  },
  {
    numeral: "IV",
    category: "Metaboličko zdravlje i dugovečnost",
    title: "Medicinski program mršavljenja pod nadzorom lekara",
    lead: "Održiva transformacija telesne težine zasnovana na savremenoj medicini, laboratorijskoj dijagnostici i kontinuiranoj podršci.",
    body: "Bez internet mitova i iscrpljujućih jo-jo dijeta. Program mršavljenja vodi se klinički, uz redovne kontrole i rezultate koje dr Marija Knežević prezentuje i na stručnim medicinskim kongresima.",
    signatureDetail: "Kompletan lekarski nadzor i individualno vođenje iz meseca u mesec",
    image: "/media/editorial-hyaluronic-texture.jpg",
    imageAlt: "Čista medicinska i estetska formulacija u dnevnom svetlu",
    surfaceBgClass: "bg-[#24111A]",
    darkSurface: true,
  },
];

export const SIGNATURE_PROCEDURES: SignatureProcedureRow[] = [
  {
    id: "lips",
    title: "Kontura i hidratacija usana",
    tag: "Hijaluronski fileri i autorska kontura",
    summary: "Prirodna mekoća i oblikovanje Kupidonovog luka u skladu sa profilom lica.",
    previewImage: "/media/editorial-macro-lips.jpg",
  },
  {
    id: "botox",
    title: "Botoks gornje trećine i mimike",
    tag: "Odmoran pogled bez zamrznutog izraza",
    summary: "Ublažavanje bora čela, glabele i regije oko očiju uz očuvanu prirodnu ekspresiju.",
    previewImage: "/media/editorial-macro-skin.jpg",
  },
  {
    id: "collagen",
    title: "Kolagen stimulatori i skinboosteri",
    tag: "Regenerativna i anti-aging medicina",
    summary: "Dubinska obnova gustine, elastičnosti i satenskog sjaja kože lica i vrata.",
    previewImage: "/media/editorial-hyaluronic-texture.jpg",
  },
  {
    id: "dissolve",
    title: "Hijaluronidaza i korekcija starih radova",
    tag: "Povratak prirodnim proporcijama",
    summary: "Stručno uklanjanje migriranog ili prekomernog filera i planiranje svežeg početka.",
    previewImage: "/media/marija-injection-color.jpg",
  },
  {
    id: "weightloss",
    title: "Medicinski program mršavljenja",
    tag: "Klinički i metabolički nadzor",
    summary: "Strukturisan lekarski protokol za zdravo, bezbedno i dugoročno smanjenje telesne mase.",
    previewImage: "/media/marija-consultation-color.jpg",
  },
];

export const EDUCATION_MOMENTS: EducationMoment[] = [
  {
    title: "Klinička anatomija i vaskularna bezbednost",
    context: "Rad na 3D anatomskim modelima arterija lica",
    description:
      "Pre svake napredne tehnike stoji apsolutno poznavanje dubine krvnih sudova, opasnih zona i bezbednih ravni aplikacije.",
    image: "/media/marija-anatomy-color.jpg",
    imageAlt: "Dr Marija Knežević pokazuje anatomske tačke na 3D modelu lica",
  },
  {
    title: "Edukator za Vector Medical Srbija",
    context: "Predavanja i live demonstracije naprednih procedura",
    description:
      "Stručni treninzi iz oblasti kolagen stimulatora, hijaluronskih filera i savremenih protokola regenerativne medicine za lekare i stomatologe.",
    image: "/media/marija-consultation-color.jpg",
    imageAlt: "Dr Marija Knežević tokom edukacije i konsultacije ispred anatomske mape arterija lica",
  },
  {
    title: "Individualno mentorstvo i kongresna praksa",
    context: "Preko 1.000 intervencija, Srpski kongres i SESIAM",
    description:
      "Rad jedan-na-jedan prilagođen vašem nivou sigurnosti, od prvih koraka do kompletne harmonizacije lica i prikaza kliničkih slučajeva.",
    image: "/media/marija-injection-color.jpg",
    imageAlt: "Praktični rad i precizna aplikacija u ordinaciji na Novom Beogradu",
  },
];
