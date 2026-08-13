import type { ModuleMeta, ModuleId, OrgSize, RiskEvent } from "../types";

const informatieEvents: RiskEvent[] = [
  {
    id: "datalek",
    label: "Datalek van persoonsgegevens",
    causes: [
      {
        id: "c1",
        label: "Menselijke fout bij verzenden",
        description:
          "Een medewerker verstuurt een e-mail met persoonsgegevens naar de verkeerde ontvanger.",
      },
      {
        id: "c2",
        label: "Onvoldoende toegangsbeveiliging",
        description:
          "Klantgegevens zijn toegankelijk voor medewerkers die deze niet nodig hebben voor hun functie.",
      },
      {
        id: "c3",
        label: "Phishingaanval",
        description:
          "Een medewerker klikt op een phishinglink waardoor inloggegevens tot het CRM-systeem worden buitgemaakt.",
      },
      {
        id: "c4",
        label: "Verlies van apparatuur",
        description:
          "Een laptop of telefoon met onversleutelde klantgegevens raakt kwijt of wordt gestolen.",
      },
      {
        id: "c5",
        label: "Datalek bij externe leverancier",
        description:
          "Een IT-leverancier die persoonsgegevens verwerkt, wordt zelf gehackt.",
      },
      {
        id: "c6",
        label: "Verouderde software",
        description:
          "Een niet-gepatchte kwetsbaarheid in de website wordt misbruikt om klantdata te ontvreemden.",
      },
    ],
  },
  {
    id: "dataverlies",
    label: "Verlies van bedrijfskritische data",
    causes: [
      {
        id: "c1",
        label: "Ontbrekende back-up",
        description:
          "Door het ontbreken van een actuele back-up gaan financiële administratiegegevens verloren bij een systeemcrash.",
      },
      {
        id: "c2",
        label: "Menselijke fout",
        description:
          "Een medewerker verwijdert per ongeluk een gedeelde projectmap zonder dat deze te herstellen is.",
      },
      {
        id: "c3",
        label: "Ransomware-aanval",
        description:
          "Bedrijfsdata wordt versleuteld door ransomware en is niet meer toegankelijk.",
      },
      {
        id: "c4",
        label: "Hardwarestoring",
        description:
          "Een serverstoring zonder werkende redundantie leidt tot permanent dataverlies.",
      },
      {
        id: "c5",
        label: "Fout bij systeemmigratie",
        description:
          "Bij de overstap naar een nieuw softwaresysteem gaan historische gegevens verloren.",
      },
      {
        id: "c6",
        label: "Natuurschade of calamiteit",
        description:
          "Brand of wateroverlast in het serverlokaal vernietigt lokaal opgeslagen data.",
      },
    ],
  },
  {
    id: "ongeautoriseerde-toegang",
    label: "Ongeautoriseerde toegang tot systemen",
    causes: [
      {
        id: "c1",
        label: "Zwak wachtwoordbeleid",
        description:
          "Medewerkers gebruiken zwakke of hergebruikte wachtwoorden waardoor accounts eenvoudig te kraken zijn.",
      },
      {
        id: "c2",
        label: "Ontbrekende multifactorauthenticatie",
        description:
          "Kritieke systemen zijn alleen met een wachtwoord beveiligd, zonder extra verificatiestap.",
      },
      {
        id: "c3",
        label: "Onvoldoende accountbeheer bij uitdiensttreding",
        description:
          "Een oud-medewerker behoudt toegang tot systemen na vertrek.",
      },
      {
        id: "c4",
        label: "Social engineering",
        description:
          "Een aanvaller doet zich telefonisch voor als IT-support en verkrijgt zo toegangsgegevens.",
      },
      {
        id: "c5",
        label: "Onbeveiligd extern toegangspunt",
        description:
          "Een verouderde VPN-verbinding wordt misbruikt om het netwerk binnen te dringen.",
      },
      {
        id: "c6",
        label: "Gedeelde accounts",
        description:
          "Meerdere medewerkers gebruiken hetzelfde account, waardoor misbruik niet te herleiden is.",
      },
    ],
  },
  {
    id: "systeemuitval",
    label: "Uitval van IT-systemen",
    causes: [
      {
        id: "c1",
        label: "Verouderde infrastructuur",
        description:
          "Verouderde serverhardware valt uit tijdens piekbelasting.",
      },
      {
        id: "c2",
        label: "DDoS-aanval",
        description:
          "Een gerichte DDoS-aanval maakt de website en online diensten ontoegankelijk.",
      },
      {
        id: "c3",
        label: "Menselijke configuratiefout",
        description:
          "Een verkeerde netwerkconfiguratie legt het interne systeem plat.",
      },
      {
        id: "c4",
        label: "Stroomstoring",
        description:
          "Het ontbreken van een noodstroomvoorziening zorgt voor volledige uitval bij een stroomstoring.",
      },
      {
        id: "c5",
        label: "Storing bij cloudleverancier",
        description:
          "De cloudprovider waarop kritieke applicaties draaien, kampt met een storing.",
      },
      {
        id: "c6",
        label: "Onvoldoende capaciteitsplanning",
        description:
          "Systemen zijn niet opgeschaald voor groei, waardoor ze vastlopen bij toenemend gebruik.",
      },
    ],
  },
  {
    id: "onjuiste-informatie",
    label: "Verspreiding van onjuiste of verouderde informatie",
    causes: [
      {
        id: "c1",
        label: "Ontbrekend versiebeheer",
        description:
          "Medewerkers werken met een verouderde versie van een document doordat versiebeheer ontbreekt.",
      },
      {
        id: "c2",
        label: "Onvoldoende datakwaliteitscontrole",
        description:
          "Foutieve klantgegevens worden zonder controle overgenomen in rapportages.",
      },
      {
        id: "c3",
        label: "Menselijke invoerfout",
        description:
          "Een verkeerd ingevoerd cijfer in een systeem leidt tot een onjuist gepubliceerd rapport.",
      },
      {
        id: "c4",
        label: "Gebrekkige interne communicatie",
        description:
          "Een prijswijziging wordt niet tijdig doorgevoerd in alle verkoopkanalen.",
      },
      {
        id: "c5",
        label: "Geautomatiseerde koppelfout",
        description:
          "Een fout in de koppeling tussen systemen zorgt voor foutieve synchronisatie van gegevens.",
      },
      {
        id: "c6",
        label: "Ontbrekend eigenaarschap van data",
        description:
          "Niemand is verantwoordelijk voor het actueel houden van een kritieke informatiebron.",
      },
    ],
  },
  {
    id: "diefstal-ip",
    label: "Diefstal van intellectueel eigendom",
    causes: [
      {
        id: "c1",
        label: "Kwaadwillende insider",
        description:
          "Een vertrekkende medewerker neemt vertrouwelijke bedrijfsinformatie mee naar een concurrent.",
      },
      {
        id: "c2",
        label: "Onvoldoende geheimhoudingsafspraken",
        description:
          "Er zijn geen geheimhoudingsverklaringen afgesloten met freelancers die toegang hebben tot bedrijfsgeheimen.",
      },
      {
        id: "c3",
        label: "Onbeveiligde gedeelde bestanden",
        description:
          "Ontwerpdocumenten staan in een cloudmap die extern deelbaar is zonder wachtwoord.",
      },
      {
        id: "c4",
        label: "Industriële spionage",
        description:
          "Een concurrent verkrijgt via een cyberaanval toegang tot productontwikkelingsdata.",
      },
      {
        id: "c5",
        label: "Onvoldoende classificatie van informatie",
        description:
          "Vertrouwelijke documenten zijn niet als zodanig gelabeld, waardoor ze abusievelijk gedeeld worden.",
      },
      {
        id: "c6",
        label: "Kwetsbaarheid bij samenwerkingspartner",
        description:
          "Een partner met wie intellectueel eigendom wordt gedeeld, gaat hier onzorgvuldig mee om.",
      },
    ],
  },
];

const personeelEvents: RiskEvent[] = [
  {
    id: "verzuim",
    label: "Onverwacht verzuim door ziekte",
    causes: [
      {
        id: "c1",
        label: "Hoge werkdruk",
        description:
          "Structureel hoge werkdruk leidt tot burn-outklachten bij meerdere medewerkers.",
      },
      {
        id: "c2",
        label: "Onvoldoende ergonomische werkplek",
        description:
          "Slecht ingerichte werkplekken veroorzaken fysieke klachten en langdurig verzuim.",
      },
      {
        id: "c3",
        label: "Griep- of ziektegolf",
        description:
          "Een besmettelijke ziekte verspreidt zich snel binnen een team op kantoor.",
      },
      {
        id: "c4",
        label: "Gebrek aan preventief verzuimbeleid",
        description:
          "Signalen van dreigend verzuim worden niet vroegtijdig herkend.",
      },
      {
        id: "c5",
        label: "Onvoldoende werk-privébalans",
        description:
          "Structureel overwerk zonder compensatie leidt tot uitval.",
      },
      {
        id: "c6",
        label: "Ongezonde bedrijfscultuur",
        description:
          "Een cultuur waarin ziekmelden als zwakte wordt gezien, houdt medewerkers te lang door, met langer verzuim tot gevolg.",
      },
    ],
  },
  {
    id: "vertrek-sleutelpersoneel",
    label: "Vertrek van sleutelpersoneel",
    causes: [
      {
        id: "c1",
        label: "Ontbrekend retentiebeleid",
        description:
          "Er is geen actief beleid om talentvolle medewerkers te binden en te boeien.",
      },
      {
        id: "c2",
        label: "Onvoldoende marktconforme beloning",
        description:
          "Salarissen lopen achter op de markt, waardoor medewerkers vertrekken naar concurrenten.",
      },
      {
        id: "c3",
        label: "Gebrek aan doorgroeimogelijkheden",
        description:
          "Ambitieuze medewerkers vertrekken omdat zij geen loopbaanperspectief zien.",
      },
      {
        id: "c4",
        label: "Slechte relatie met leidinggevende",
        description:
          "Conflicten met een manager zijn directe aanleiding voor vertrek van waardevolle medewerkers.",
      },
      {
        id: "c5",
        label: "Onvoldoende kennisoverdracht",
        description:
          "Bij vertrek is cruciale kennis niet vastgelegd of overgedragen aan collega's.",
      },
      {
        id: "c6",
        label: "Reorganisatie-onzekerheid",
        description:
          "Aanhoudende onzekerheid over een reorganisatie jaagt goed personeel weg.",
      },
    ],
  },
  {
    id: "kennis-tekort",
    label: "Onvoldoende beschikbare kennis en vaardigheden",
    causes: [
      {
        id: "c1",
        label: "Gebrek aan opleidingsbudget",
        description:
          "Er wordt onvoldoende geïnvesteerd in bij- en nascholing van medewerkers.",
      },
      {
        id: "c2",
        label: "Snel veranderende technologie",
        description:
          "Medewerkers kunnen niet meekomen met nieuwe systemen doordat training ontbreekt.",
      },
      {
        id: "c3",
        label: "Krappe arbeidsmarkt",
        description:
          "Vacatures voor specialistische functies blijven lang openstaan door schaarste op de arbeidsmarkt.",
      },
      {
        id: "c4",
        label: "Onvoldoende onboarding",
        description:
          "Nieuwe medewerkers zijn onvoldoende ingewerkt en maken daardoor meer fouten.",
      },
      {
        id: "c5",
        label: "Verouderd functieprofiel",
        description:
          "Functie-eisen zijn niet meegegroeid met veranderende taken, waardoor mismatches ontstaan.",
      },
      {
        id: "c6",
        label: "Afhankelijkheid van één specialist",
        description:
          "Kennis over een kritiek proces is slechts bij één persoon aanwezig.",
      },
    ],
  },
  {
    id: "arbeidsconflict",
    label: "Arbeidsconflict of geschil",
    causes: [
      {
        id: "c1",
        label: "Onduidelijke functieomschrijving",
        description:
          "Onduidelijkheid over taken en verantwoordelijkheden leidt tot onderlinge conflicten.",
      },
      {
        id: "c2",
        label: "Vermeende ongelijke behandeling",
        description:
          "Medewerkers ervaren favoritisme bij beloning of promotie.",
      },
      {
        id: "c3",
        label: "Onvoldoende conflicthantering door leidinggevende",
        description:
          "Signalen van een sluimerend conflict worden niet tijdig opgepakt.",
      },
      {
        id: "c4",
        label: "Disfunctioneren zonder verbetertraject",
        description:
          "Een medewerker wordt ontslagen zonder correct verbetertraject, wat leidt tot een juridisch geschil.",
      },
      {
        id: "c5",
        label: "Cultuurverschillen binnen team",
        description:
          "Verschillen in werkstijl of achtergrond leiden tot onbegrip en spanningen.",
      },
      {
        id: "c6",
        label: "Reorganisatie zonder zorgvuldig proces",
        description:
          "Het niet volgen van de juiste procedure bij een reorganisatie leidt tot geschillen met medewerkers.",
      },
    ],
  },
  {
    id: "ongewenst-gedrag",
    label: "Ongewenst gedrag op de werkvloer",
    causes: [
      {
        id: "c1",
        label: "Ontbrekende gedragscode",
        description:
          "Er is geen duidelijke norm voor acceptabel gedrag binnen de organisatie.",
      },
      {
        id: "c2",
        label: "Onveilige meldcultuur",
        description:
          "Medewerkers durven grensoverschrijdend gedrag niet te melden uit angst voor represailles.",
      },
      {
        id: "c3",
        label: "Ontbrekende vertrouwenspersoon",
        description:
          "Er is geen laagdrempelig aanspreekpunt voor klachten over ongewenst gedrag.",
      },
      {
        id: "c4",
        label: "Machtsmisbruik door leidinggevende",
        description:
          "Een leidinggevende misbruikt zijn positie ten opzichte van ondergeschikten.",
      },
      {
        id: "c5",
        label: "Onvoldoende diversiteitsbeleid",
        description:
          "Een weinig inclusieve cultuur leidt tot uitsluiting van bepaalde groepen medewerkers.",
      },
      {
        id: "c6",
        label: "Gebrekkige opvolging van meldingen",
        description:
          "Eerdere klachten zijn niet serieus of zorgvuldig opgevolgd.",
      },
    ],
  },
  {
    id: "arbeidsongeval",
    label: "Arbeidsongeval of beroepsziekte",
    causes: [
      {
        id: "c1",
        label: "Onvoldoende instructie bij gebruik van machines",
        description:
          "Medewerkers krijgen onvoldoende training in het veilig gebruik van apparatuur.",
      },
      {
        id: "c2",
        label: "Ontbrekende persoonlijke beschermingsmiddelen",
        description:
          "Beschermingsmiddelen zijn niet beschikbaar of worden niet verplicht gedragen.",
      },
      {
        id: "c3",
        label: "Onvoldoende onderhoud van bedrijfsmiddelen",
        description:
          "Slecht onderhouden machines of installaties veroorzaken een ongeval.",
      },
      {
        id: "c4",
        label: "Langdurige blootstelling aan belastende omstandigheden",
        description:
          "Herhaaldelijke fysieke belasting leidt tot een beroepsziekte zoals RSI.",
      },
      {
        id: "c5",
        label: "Onvoldoende naleving van veiligheidsvoorschriften",
        description:
          "Veiligheidsprotocollen worden in de praktijk niet consequent gevolgd.",
      },
      {
        id: "c6",
        label: "Gebrekkige risico-inventarisatie en -evaluatie",
        description:
          "Risico's op de werkvloer zijn niet goed in kaart gebracht, waardoor preventieve maatregelen ontbreken.",
      },
    ],
  },
];

export const modules: ModuleMeta[] = [
  {
    id: "materieel",
    title: "Materiële risico's",
    description:
      "Risico's die fysieke bedrijfsmiddelen zoals gebouwen, voorraad en apparatuur bedreigen.",
    fullyBuilt: false,
  },
  {
    id: "informatie",
    title: "Informatierisico's",
    description:
      "Risico's rond de beschikbaarheid, integriteit en vertrouwelijkheid van bedrijfsinformatie.",
    fullyBuilt: true,
    events: informatieEvents,
  },
  {
    id: "personeel",
    title: "Personele/arbeidsrisico's",
    description:
      "Risico's rond verzuim, verloop, kennis en veiligheid van medewerkers.",
    fullyBuilt: true,
    events: personeelEvents,
  },
  {
    id: "juridisch",
    title: "Juridische risico's",
    description:
      "Risico's rond contracten, aansprakelijkheid en wet- en regelgeving.",
    fullyBuilt: false,
  },
  {
    id: "product",
    title: "Productrisico's",
    description:
      "Risico's die de kwaliteit, veiligheid of betrouwbaarheid van producten raken.",
    fullyBuilt: false,
  },
  {
    id: "proces",
    title: "Procesrisico's",
    description:
      "Risico's in de inrichting en uitvoering van bedrijfsprocessen.",
    fullyBuilt: false,
  },
  {
    id: "technisch",
    title: "Technische risico's",
    description:
      "Risico's rond machines, installaties en technische systemen.",
    fullyBuilt: false,
  },
  {
    id: "milieu",
    title: "Milieurisico's",
    description:
      "Risico's die impact hebben op het milieu of voortkomen uit milieuwetgeving.",
    fullyBuilt: false,
  },
  {
    id: "strategisch",
    title: "Strategische/marktrisico's",
    description:
      "Risico's die de positionering en concurrentiekracht van de organisatie raken.",
    fullyBuilt: false,
  },
  {
    id: "operationeel",
    title: "Operationele risico's",
    description:
      "Risico's in de dagelijkse bedrijfsvoering en uitvoering van werkzaamheden.",
    fullyBuilt: false,
  },
  {
    id: "organisatorisch",
    title: "Organisatorische risico's",
    description:
      "Risico's in de structuur, besturing en samenwerking binnen de organisatie.",
    fullyBuilt: false,
  },
  {
    id: "compliance",
    title: "Compliancerisico's",
    description:
      "Risico's rond het niet naleven van wet- en regelgeving of interne normen.",
    fullyBuilt: false,
  },
  {
    id: "imago",
    title: "Imagorisico's",
    description:
      "Risico's die de reputatie en het imago van de organisatie kunnen schaden.",
    fullyBuilt: false,
  },
  {
    id: "financieel",
    title: "Financiële risico's",
    description:
      "Risico's rond liquiditeit, financiering en financiële continuïteit.",
    fullyBuilt: false,
  },
  {
    id: "economisch",
    title: "Economische risico's",
    description:
      "Risico's die voortvloeien uit macro-economische ontwikkelingen.",
    fullyBuilt: false,
  },
  {
    id: "politiek",
    title: "Politieke risico's",
    description:
      "Risico's als gevolg van politieke besluitvorming en beleidswijzigingen.",
    fullyBuilt: false,
  },
];

export function getModule(id: ModuleId): ModuleMeta | undefined {
  return modules.find((m) => m.id === id);
}

const baseAdvice: ModuleId[] = [
  "informatie",
  "personeel",
  "financieel",
  "compliance",
];

const sizeAdvice: Record<OrgSize, ModuleId[]> = {
  klein: ["juridisch", "imago"],
  middelgroot: ["organisatorisch", "strategisch", "operationeel"],
  groot: [
    "organisatorisch",
    "strategisch",
    "operationeel",
    "politiek",
    "economisch",
  ],
};

const productionAdvice: ModuleId[] = [
  "materieel",
  "technisch",
  "milieu",
  "product",
  "proces",
];

export function getAdvies(
  orgSize: OrgSize | null,
  productie: boolean | null,
): ModuleId[] {
  const set = new Set<ModuleId>(baseAdvice);
  if (orgSize) {
    sizeAdvice[orgSize].forEach((m) => set.add(m));
  }
  if (productie) {
    productionAdvice.forEach((m) => set.add(m));
  }
  return Array.from(set);
}
