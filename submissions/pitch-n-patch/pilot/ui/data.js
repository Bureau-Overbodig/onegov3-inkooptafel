// Gegenereerd door ui/build.py uit feiten.yaml, bibliotheek.yaml en data/sources.yaml. Niet wijzigen.
window.PILOT_DATA = {
 "onderdelen": {
  "voorbereiding": {
   "titel": "Vóór publicatie: zelf regelen",
   "uitleg": "Wat de organisatie zelf moet uitzoeken of vastleggen voordat de aanbesteding de markt op gaat."
  },
  "selectie": {
   "titel": "Selectieleidraad: geschiktheid van de inschrijver",
   "uitleg": "Grenzen voor wat je van de inschrijver zelf vraagt, zodat je niet onnodig partijen uitsluit."
  },
  "pve": {
   "titel": "Programma van Eisen",
   "uitleg": "Eisen waaraan de aangeboden dienst moet voldoen. De inschrijver toont dat aan bij de inschrijving."
  },
  "gunning": {
   "titel": "Gunningscriteria",
   "uitleg": "Hier kunnen inschrijvers zich onderscheiden. Je beoordeelt een plan of beschrijving; het is geen knock-out."
  },
  "overeenkomst": {
   "titel": "Overeenkomst",
   "uitleg": "Bepalingen die in het contract komen. Wat al in de GIBIT staat, verklaar je van toepassing in plaats van het opnieuw te eisen."
  },
  "verantwoording": {
   "titel": "Verantwoording voor het aanbestedingsdossier",
   "uitleg": "Wat je bewust niet vraagt, en waarom. Daarmee onderbouw je dat je eisen proportioneel zijn."
  }
 },
 "themas": {
  "koop": {
   "titel": "Wat koop je?",
   "uitleg": "Soevereiniteit begint bij de vraag wie wat draait. Een eis die niet past bij wat je koopt, kan niemand waarmaken of controleren."
  },
  "gegevens": {
   "titel": "Welke gegevens gaan erin?",
   "uitleg": "Hoe gevoeliger de gegevens, hoe meer het uitmaakt waar ze staan en wie erbij kan. Een deel van de eisen volgt hier rechtstreeks uit de wet."
  },
  "toegang": {
   "titel": "Wie kan erbij?",
   "uitleg": "Zeggenschap raak je kwijt bij wie de dienst host of beheertoegang heeft, ook als het contract iets anders zegt."
  },
  "continuiteit": {
   "titel": "Wat als het stopt?",
   "uitleg": "Kun je doorwerken bij een storing, een faillissement of een overstap? Daar zit de afhankelijkheid van één leverancier."
  },
  "contract": {
   "titel": "Hoe contracteer je?",
   "uitleg": "Veel is al geregeld in standaardvoorwaarden en in de aanbestedingsregels. Wat daar staat, hoef je niet opnieuw te eisen, en wat je eist moet in verhouding staan."
  }
 },
 "feiten": {
  "dienstmodel": {
   "thema": "koop",
   "vraag": "Wat koop je: software die de leverancier voor je draait (SaaS), een platform of infrastructuur, of alleen licenties?",
   "type": "keuze",
   "opties": [
    "saas",
    "paas",
    "iaas",
    "licentie"
   ],
   "waarom": "Bepaalt welke eisen technisch zinvol zijn. Een SaaS-leverancier vraag je geen Infrastructure as Code.",
   "herkomst": [
    {
     "id": "WET-DA-01",
     "titel": "Overstapvoorwaarden in het contract",
     "source": "data-act",
     "locator": "art. 25 lid 1 en lid 2 onder d, e en g"
    },
    {
     "id": "VNG-G07",
     "titel": "Volledige data-export in een open formaat",
     "source": "handreiking-cloud",
     "locator": "bijlage 10, G07"
    },
    {
     "id": "VNG-G09",
     "titel": "Exitplan vooraf geregeld",
     "source": "handreiking-cloud",
     "locator": "bijlage 10, G09"
    },
    {
     "id": "VNG-S05",
     "titel": "Dienst blijft beschikbaar tijdens de exitfase",
     "source": "handreiking-cloud",
     "locator": "bijlage 10, S05"
    },
    {
     "id": "GEZ-01",
     "titel": "Gegevens per deelnemer gescheiden en apart over te dragen",
     "source": "handreiking-cloud",
     "locator": "bijlage 10, S01 en G07 (toegepast per deelnemer)"
    },
    {
     "id": "VNG-S03",
     "titel": "Inzicht in subverwerkers en locaties",
     "source": "handreiking-cloud",
     "locator": "bijlage 10, S03"
    },
    {
     "id": "VNG-S09",
     "titel": "Wijzigingen in subverwerkers actief melden",
     "source": "handreiking-cloud",
     "locator": "bijlage 10, S09"
    },
    {
     "id": "VNG-G11",
     "titel": "Data en dienstverlening onder EU-recht",
     "source": "handreiking-cloud",
     "locator": "bijlage 10, G11"
    },
    {
     "id": "VNG-G16",
     "titel": "Niet-EU-leveranciers alleen als er geen alternatief is",
     "source": "handreiking-cloud",
     "locator": "bijlage 10, G16"
    },
    {
     "id": "VNG-G26",
     "titel": "Continuïteit en incidentafhandeling met responstijden",
     "source": "handreiking-cloud",
     "locator": "bijlage 10, G26"
    },
    {
     "id": "VNG-G32",
     "titel": "Inzicht in back-up en herstel",
     "source": "handreiking-cloud",
     "locator": "bijlage 10, G32"
    },
    {
     "id": "VNG-G35",
     "titel": "Herstel aantoonbaar getest",
     "source": "handreiking-cloud",
     "locator": "bijlage 10, G35"
    },
    {
     "id": "VNG-G29",
     "titel": "Geo-redundantie",
     "source": "handreiking-cloud",
     "locator": "bijlage 10, G29"
    },
    {
     "id": "GIBIT-39",
     "titel": "Continuïteit bij faillissement van de leverancier",
     "source": "gibit",
     "locator": "GIBIT 2025, art. 39 (Waarborgen continuïteit); vgl. VNG bijlage 10, S10 (escrow)"
    },
    {
     "id": "VNG-S04",
     "titel": "Toegang van de leverancier beperkt, gecontroleerd en gelogd",
     "source": "handreiking-cloud",
     "locator": "bijlage 10, S04"
    },
    {
     "id": "SVB-O2",
     "titel": "Privileged access tot infrastructuurbeheer (PAM/PIM)",
     "source": "svb-checklists",
     "locator": "checklist profiel B, O2 Privileged access tot infrastructuurbeheer (PAM/PIM)"
    },
    {
     "id": "EMVI-2",
     "titel": "Gunningscriterium: portabiliteit en lock-in",
     "source": "handreiking-cloud",
     "locator": "bijlage 11, EMVI2"
    },
    {
     "id": "VNG-P01",
     "titel": "Infrastructure as Code",
     "source": "handreiking-cloud",
     "locator": "bijlage 10, P01"
    },
    {
     "id": "LOC-01",
     "titel": "Gegevens aantoonbaar binnen de EER",
     "source": "ibd-plc",
     "locator": "Contracteisen PLC, H4 normatieve basisset, ketentransparantie (locatie dataverwerking EER)"
    },
    {
     "id": "KEY-01",
     "titel": "Gunningscriterium: wie beheert de sleutels",
     "source": "dictu-toetsingsinstrument",
     "locator": "5.2.2 Technische toegangsbeveiliging"
    },
    {
     "id": "ABRO-01",
     "titel": "Gerubriceerde gegevens blijven in Nederland of de EER",
     "source": "abro",
     "locator": "H5, 5.1.4 en 5.1.5"
    },
    {
     "id": "ABRO-02",
     "titel": "Sleutelbeheer door de gemeente of een derde partij",
     "source": "abro",
     "locator": "H5, 5.4.1"
    },
    {
     "id": "FUNC-01",
     "titel": "Nieuwe functies met gegevensdeling staan standaard uit",
     "source": "vng-position-paper-digitale-autonomie",
     "locator": "Position paper digitale autonomie (okt 2025), §5 'Strategische keuzes'"
    },
    {
     "id": "DICTU-5.1.1",
     "titel": "Vestiging (juridisch)",
     "source": "dictu-toetsingsinstrument",
     "locator": "H5, criterium 5.1.1"
    },
    {
     "id": "DICTU-5.1.2",
     "titel": "Zeggen- en eigenaarschap (juridisch)",
     "source": "dictu-toetsingsinstrument",
     "locator": "H5, criterium 5.1.2"
    },
    {
     "id": "DICTU-5.1.3",
     "titel": "Toepasselijk recht (juridisch)",
     "source": "dictu-toetsingsinstrument",
     "locator": "H5, criterium 5.1.3"
    },
    {
     "id": "DICTU-5.2.1",
     "titel": "Data residency (data en ai)",
     "source": "dictu-toetsingsinstrument",
     "locator": "H5, criterium 5.2.1"
    },
    {
     "id": "DICTU-5.2.2",
     "titel": "Technische toegangsbeveiliging (data en ai)",
     "source": "dictu-toetsingsinstrument",
     "locator": "H5, criterium 5.2.2"
    },
    {
     "id": "DICTU-5.2.3",
     "titel": "Juridische toegangsbeveiliging (data en ai)",
     "source": "dictu-toetsingsinstrument",
     "locator": "H5, criterium 5.2.3"
    },
    {
     "id": "DICTU-5.3.1",
     "titel": "Interoperabiliteit en portabiliteit (technologie)",
     "source": "dictu-toetsingsinstrument",
     "locator": "H5, criterium 5.3.1"
    },
    {
     "id": "DICTU-5.3.2",
     "titel": "Open source (technologie)",
     "source": "dictu-toetsingsinstrument",
     "locator": "H5, criterium 5.3.2"
    },
    {
     "id": "DICTU-5.3.3",
     "titel": "Softwaretransparantie (technologie)",
     "source": "dictu-toetsingsinstrument",
     "locator": "H5, criterium 5.3.3"
    },
    {
     "id": "DICTU-5.3.4",
     "titel": "Operationele omkeerbaarheid (technologie)",
     "source": "dictu-toetsingsinstrument",
     "locator": "H5, criterium 5.3.4"
    },
    {
     "id": "DICTU-5.4.1",
     "titel": "EU-infrastructuur en control plane (operationeel)",
     "source": "dictu-toetsingsinstrument",
     "locator": "H5, criterium 5.4.1"
    },
    {
     "id": "DICTU-5.4.2",
     "titel": "Exclusief Europees personeel (operationeel)",
     "source": "dictu-toetsingsinstrument",
     "locator": "H5, criterium 5.4.2"
    },
    {
     "id": "DICTU-5.4.3",
     "titel": "Supply chain resilience (operationeel)",
     "source": "dictu-toetsingsinstrument",
     "locator": "H5, criterium 5.4.3"
    },
    {
     "id": "DICTU-5.5.1",
     "titel": "Training, certificering en screening (mens)",
     "source": "dictu-toetsingsinstrument",
     "locator": "H5, criterium 5.5.1"
    },
    {
     "id": "DICTU-5.5.2",
     "titel": "Capaciteit en vaardigheden (mens)",
     "source": "dictu-toetsingsinstrument",
     "locator": "H5, criterium 5.5.2"
    },
    {
     "id": "IBD-B01",
     "titel": "Schriftelijke beveiligingsafspraken en GIBIT van toepassing",
     "source": "ibd-plc",
     "locator": "Contracteisen PLC v1.0 (28-09-2026), §4.1, domein Contractuele basis"
    },
    {
     "id": "IBD-B02",
     "titel": "SBOM bijgehouden en kosteloos beschikbaar",
     "source": "ibd-plc",
     "locator": "Contracteisen PLC v1.0 (28-09-2026), §4.1, domein SBOM"
    },
    {
     "id": "IBD-B03",
     "titel": "Ketentransparantie: subverwerkers, cloudketen en datalocatie",
     "source": "ibd-plc",
     "locator": "Contracteisen PLC v1.0 (28-09-2026), §4.1, domein Ketentransparantie"
    },
    {
     "id": "IBD-B04",
     "titel": "Toegangsbeheer: unieke accounts, logging en MFA",
     "source": "ibd-plc",
     "locator": "Contracteisen PLC v1.0 (28-09-2026), §4.1, domein Toegangsbeheer (BIO2 5.17.01)"
    },
    {
     "id": "IBD-B05",
     "titel": "Screening van personeel met toegang",
     "source": "ibd-plc",
     "locator": "Contracteisen PLC v1.0 (28-09-2026), §4.1, domein Personele screening"
    },
    {
     "id": "IBD-B06",
     "titel": "Beleid voor het melden van kwetsbaarheden (CVD)",
     "source": "ibd-plc",
     "locator": "Contracteisen PLC v1.0 (28-09-2026), §4.1, domein Kwetsbaarhedenmelding (CVD)"
    },
    {
     "id": "IBD-B07",
     "titel": "Kwetsbaarheidsbeheer en patchen",
     "source": "ibd-plc",
     "locator": "Contracteisen PLC v1.0 (28-09-2026), §4.1, domein Kwetsbaarheidsbeheer (BIO2 8.08.04/8.08.05)"
    },
    {
     "id": "IBD-B08",
     "titel": "Incidenten binnen 24 uur melden",
     "source": "ibd-plc",
     "locator": "Contracteisen PLC v1.0 (28-09-2026), §4.1, domein Incidentmeldplicht"
    },
    {
     "id": "IBD-B09",
     "titel": "Data retour in open formaat en bevestigde vernietiging",
     "source": "ibd-plc",
     "locator": "Contracteisen PLC v1.0 (28-09-2026), §4.1, domein Exit en dataretour"
    },
    {
     "id": "IBD-B10",
     "titel": "Internet-facing systemen volgens de open standaarden",
     "source": "ibd-plc",
     "locator": "Contracteisen PLC v1.0 (28-09-2026), §4.1, domein Internetfacing-beveiliging (BIO2 5.14.01/5.14.02)"
    },
    {
     "id": "IBD-B11",
     "titel": "Back-up met bescherming tegen ransomware, jaarlijks hersteltest",
     "source": "ibd-plc",
     "locator": "Contracteisen PLC v1.0 (28-09-2026), §4.1, domein Back-up en herstel (BIO2 8.13.01-8.13.04)"
    },
    {
     "id": "IBD-B12",
     "titel": "Recht op een externe audit",
     "source": "ibd-plc",
     "locator": "Contracteisen PLC v1.0 (28-09-2026), §4.1, domein Auditrecht (BIO2 5.20.04)"
    },
    {
     "id": "IBD-B13",
     "titel": "Leveranciersregister en risicoanalyse bijhouden",
     "source": "ibd-plc",
     "locator": "Contracteisen PLC v1.0 (28-09-2026), §4.1, domein Aantoonbaarheid (Cbw art. 21 lid 3 sub d; Cbb art. 10); §6.1, tabel 6"
    },
    {
     "id": "IBD-N2-01",
     "titel": "ISO 27001 die de dienst dekt, maximaal 3 jaar oud",
     "source": "ibd-plc",
     "locator": "Contracteisen PLC v1.0 (28-09-2026), §6.2, tabel 7"
    },
    {
     "id": "IBD-N2-02",
     "titel": "Phishing-resistente authenticatie voor beheerders",
     "source": "ibd-plc",
     "locator": "Contracteisen PLC v1.0 (28-09-2026), §6.2, tabel 7"
    },
    {
     "id": "IBD-N2-03",
     "titel": "Versleuteling in rust en transport, netwerksegmentatie",
     "source": "ibd-plc",
     "locator": "Contracteisen PLC v1.0 (28-09-2026), §6.2, tabel 7"
    },
    {
     "id": "IBD-N2-04",
     "titel": "Getest BCP en DRP, RTO maximaal 24 uur, 99,5% beschikbaar",
     "source": "ibd-plc",
     "locator": "Contracteisen PLC v1.0 (28-09-2026), §6.2, tabel 7"
    },
    {
     "id": "IBD-N2-05",
     "titel": "Jaarlijks auditrecht, ook zonder aanleiding",
     "source": "ibd-plc",
     "locator": "Contracteisen PLC v1.0 (28-09-2026), §6.2, tabel 7; bijlage A.3"
    },
    {
     "id": "IBD-N2-06",
     "titel": "Melden van een wijziging in eigendom of zeggenschap",
     "source": "ibd-plc",
     "locator": "Contracteisen PLC v1.0 (28-09-2026), §6.2, tabel 7; bijlage A.6"
    },
    {
     "id": "IBD-N3-01",
     "titel": "Derdenverklaring (TPM) naast ISO 27001",
     "source": "ibd-plc",
     "locator": "Contracteisen PLC v1.0 (28-09-2026), §6.3, tabel 8"
    },
    {
     "id": "IBD-N3-02",
     "titel": "Exit-plan uitgewerkt en jaarlijks getest",
     "source": "ibd-plc",
     "locator": "Contracteisen PLC v1.0 (28-09-2026), §6.3, tabel 8; bijlage A.2"
    },
    {
     "id": "IBD-N3-03",
     "titel": "Escrow voor broncode en encryptiesleutels",
     "source": "ibd-plc",
     "locator": "Contracteisen PLC v1.0 (28-09-2026), §6.3, tabel 8"
    },
    {
     "id": "IBD-N3-04",
     "titel": "Alle verwerking binnen de EER, ook back-ups, beheer en sleutels",
     "source": "ibd-plc",
     "locator": "Contracteisen PLC v1.0 (28-09-2026), §6.3, tabel 8; bijlage A.5"
    },
    {
     "id": "IBD-N3-05",
     "titel": "Zeggenschapswijziging 90 dagen vooraf, met ontbindingsrecht",
     "source": "ibd-plc",
     "locator": "Contracteisen PLC v1.0 (28-09-2026), §6.3, tabel 8; bijlage A.6"
    },
    {
     "id": "IBD-N3-06",
     "titel": "SOC 24/7 en SIEM-koppeling met de gemeente",
     "source": "ibd-plc",
     "locator": "Contracteisen PLC v1.0 (28-09-2026), §6.3, tabel 8"
    },
    {
     "id": "IBD-N3-07",
     "titel": "Jaarlijkse onafhankelijke whitebox-pentest",
     "source": "ibd-plc",
     "locator": "Contracteisen PLC v1.0 (28-09-2026), §6.3, tabel 8"
    },
    {
     "id": "IBD-N3-08",
     "titel": "RTO maximaal 4 uur, geo-redundant, 99,9% beschikbaar",
     "source": "ibd-plc",
     "locator": "Contracteisen PLC v1.0 (28-09-2026), §6.3, tabel 8"
    },
    {
     "id": "IBD-N3-09",
     "titel": "Auditrecht per kwartaal",
     "source": "ibd-plc",
     "locator": "Contracteisen PLC v1.0 (28-09-2026), §6.3, tabel 8; bijlage A.3"
    },
    {
     "id": "IBD-N3-10",
     "titel": "Bestuurlijk bekrachtigen en jaarlijks rapporteren",
     "source": "ibd-plc",
     "locator": "Contracteisen PLC v1.0 (28-09-2026), §6.3, tabel 8"
    },
    {
     "id": "SVB-A-DS-01",
     "titel": "Informatiebeveiliging en toegangsbeperking",
     "source": "svb-maatregelenbibliotheek",
     "locator": "maatregel A-DS-01 (profiel A); onderliggend: BIO2 | 8.03.01 / 8.03.02 | basis"
    },
    {
     "id": "SVB-A-DS-02",
     "titel": "Basislogging ingericht",
     "source": "svb-maatregelenbibliotheek",
     "locator": "maatregel A-DS-02 (profiel A); onderliggend: BIO2 | 8.15.01 t/m 8.15.04 | basis"
    },
    {
     "id": "SVB-A-DS-03",
     "titel": "Verwerking en datalocatie contractueel herleidbaar",
     "source": "svb-maatregelenbibliotheek",
     "locator": "maatregel A-DS-03 (profiel A); onderliggend: EU | SOV-3 | SEAL-2 basis"
    },
    {
     "id": "SVB-A-DS-04",
     "titel": "Inzicht in verwerkte gegevenscategorieën",
     "source": "svb-maatregelenbibliotheek",
     "locator": "maatregel A-DS-04 (profiel A); onderliggend: EU | SOV-3 | SEAL-2 basis"
    },
    {
     "id": "SVB-A-DS-05",
     "titel": "Lifecycle-controls voor data",
     "source": "svb-maatregelenbibliotheek",
     "locator": "maatregel A-DS-05 (profiel A); onderliggend: EU | SOV-3 / SOV-6 | SEAL-2 basis"
    },
    {
     "id": "SVB-A-DS-06",
     "titel": "Privileged access op data beperkt en gelogd",
     "source": "svb-maatregelenbibliotheek",
     "locator": "maatregel A-DS-06 (profiel A); onderliggend: EU | SOV-3 / SOV-4 | SEAL-2 basis"
    },
    {
     "id": "SVB-A-DS-07",
     "titel": "BIA en PIA als onderdeel risicoanalyse",
     "source": "svb-maatregelenbibliotheek",
     "locator": "maatregel A-DS-07 (profiel A); onderliggend: Rijksbrede Handreiking IT-sourcing | randvoorwaarde 1.3 / resultaten fase 1 | basis"
    },
    {
     "id": "SVB-A-DS-08",
     "titel": "Monitoring opslag overheidsdata door externe leveranciers",
     "source": "svb-maatregelenbibliotheek",
     "locator": "maatregel A-DS-08 (profiel A); onderliggend: Rijksbrede Handreiking IT-sourcing | randvoorwaarde 5.2 | basis"
    },
    {
     "id": "SVB-A-DS-09",
     "titel": "Risicoanalyse, classificatie en cryptografie vastgesteld",
     "source": "svb-maatregelenbibliotheek",
     "locator": "maatregel A-DS-09 (profiel A); onderliggend: Cbw/Cbb | Risicoanalyse, classificatie en cryptografie (Cbw art. 21 lid 3a, h en i; Cbb art. 7, 13 en 16) | wettelijke ondergrens"
    },
    {
     "id": "SVB-A-OS-01",
     "titel": "Jaarlijkse leverancierscontrole en auditrecht",
     "source": "svb-maatregelenbibliotheek",
     "locator": "maatregel A-OS-01 (profiel A); onderliggend: BIO2 | 5.20.03 / 5.20.04 | basis"
    },
    {
     "id": "SVB-A-OS-02",
     "titel": "Incidentafhandelingsproces ingericht",
     "source": "svb-maatregelenbibliotheek",
     "locator": "maatregel A-OS-02 (profiel A); onderliggend: BIO2 | 5.24.01 t/m 5.24.05 | basis"
    },
    {
     "id": "SVB-A-OS-03",
     "titel": "Rollen, verantwoordelijkheden en escalatiepaden vastgelegd",
     "source": "svb-maatregelenbibliotheek",
     "locator": "maatregel A-OS-03 (profiel A); onderliggend: EU | SOV-4 | SEAL-2 basis"
    },
    {
     "id": "SVB-A-OS-04",
     "titel": "Incidentafhandeling, logging en monitoring basisniveau",
     "source": "svb-maatregelenbibliotheek",
     "locator": "maatregel A-OS-04 (profiel A); onderliggend: EU | SOV-4 / SOV-7 | SEAL-2 basis"
    },
    {
     "id": "SVB-A-OS-05",
     "titel": "Jurisdictionele context beoordeeld",
     "source": "svb-maatregelenbibliotheek",
     "locator": "maatregel A-OS-05 (profiel A); onderliggend: EU | SOV-2 | SEAL-1/2 basis"
    },
    {
     "id": "SVB-A-OS-06",
     "titel": "Eigendom en zeggenschap leverancier inzichtelijk",
     "source": "svb-maatregelenbibliotheek",
     "locator": "maatregel A-OS-06 (profiel A); onderliggend: EU | SOV-1 / SOV-5 | SEAL-2 basis"
    },
    {
     "id": "SVB-A-OS-07",
     "titel": "Sourcing-leveringsvorm sluit aan op regieorganisatie",
     "source": "svb-maatregelenbibliotheek",
     "locator": "maatregel A-OS-07 (profiel A); onderliggend: Rijksbrede Handreiking IT-sourcing | 2.4 / 2.5 | basis"
    },
    {
     "id": "SVB-A-OS-08",
     "titel": "Financiële status leveranciers periodiek gecontroleerd",
     "source": "svb-maatregelenbibliotheek",
     "locator": "maatregel A-OS-08 (profiel A); onderliggend: Rijksbrede Handreiking IT-sourcing | 5.1 | basis"
    },
    {
     "id": "SVB-A-OS-09",
     "titel": "Incidentbehandeling schriftelijk vastgelegd",
     "source": "svb-maatregelenbibliotheek",
     "locator": "maatregel A-OS-09 (profiel A); onderliggend: Cbw/Cbb | Incidentenbehandeling (Cbw art. 21 lid 3b; Cbb art. 8) | wettelijke ondergrens"
    },
    {
     "id": "SVB-A-OS-10",
     "titel": "Dreigingsinformatie beoordeeld en gedocumenteerd",
     "source": "svb-maatregelenbibliotheek",
     "locator": "maatregel A-OS-10 (profiel A); onderliggend: Cbw/Cbb | Dreigingsinformatie en beveiligingsadviezen (Cbb art. 17) | wettelijke ondergrens"
    },
    {
     "id": "SVB-A-TS-01",
     "titel": "Exit-strategie vastgelegd in contract",
     "source": "svb-maatregelenbibliotheek",
     "locator": "maatregel A-TS-01 (profiel A); onderliggend: BIO2 | 5.20.06 | basis"
    },
    {
     "id": "SVB-A-TS-02",
     "titel": "Back-up en herstelbeleid ingericht",
     "source": "svb-maatregelenbibliotheek",
     "locator": "maatregel A-TS-02 (profiel A); onderliggend: BIO2 | 8.13.01 t/m 8.13.04 | basis"
    },
    {
     "id": "SVB-A-TS-03",
     "titel": "Kritieke koppelingen en platformafhankelijkheden in kaart",
     "source": "svb-maatregelenbibliotheek",
     "locator": "maatregel A-TS-03 (profiel A); onderliggend: EU | SOV-6 | SEAL-2 basis"
    },
    {
     "id": "SVB-A-TS-04",
     "titel": "Minimaal exitplan aanwezig",
     "source": "svb-maatregelenbibliotheek",
     "locator": "maatregel A-TS-04 (profiel A); onderliggend: EU | SOV-6 | SEAL-2 basis"
    },
    {
     "id": "SVB-A-TS-05",
     "titel": "Leveranciersspecifieke afhankelijkheden zichtbaar gemaakt",
     "source": "svb-maatregelenbibliotheek",
     "locator": "maatregel A-TS-05 (profiel A); onderliggend: EU | SOV-6 | SEAL-2 basis"
    },
    {
     "id": "SVB-A-TS-06",
     "titel": "Gebruik van standaarden en interoperabiliteit geborgd",
     "source": "svb-maatregelenbibliotheek",
     "locator": "maatregel A-TS-06 (profiel A); onderliggend: Rijksbrede Handreiking IT-sourcing | 2.2 / 2.6 | basis"
    },
    {
     "id": "SVB-A-TS-07",
     "titel": "Formeel exit-plan en uitwijkmogelijkheden bij uitbesteding",
     "source": "svb-maatregelenbibliotheek",
     "locator": "maatregel A-TS-07 (profiel A); onderliggend: Rijksbrede Handreiking IT-sourcing | 3.4 / 4.1 | basis"
    },
    {
     "id": "SVB-A-TS-08",
     "titel": "Bedrijfscontinuïteitsbeleid en herstelafspraken vastgesteld",
     "source": "svb-maatregelenbibliotheek",
     "locator": "maatregel A-TS-08 (profiel A); onderliggend: Cbw/Cbb | Bedrijfscontinuïteit en crisisbeheer (Cbw art. 21 lid 3c; Cbb art. 9) | wettelijke ondergrens"
    },
    {
     "id": "SVB-A-TS-09",
     "titel": "Toegangsbeleid en assetbeheer vastgelegd",
     "source": "svb-maatregelenbibliotheek",
     "locator": "maatregel A-TS-09 (profiel A); onderliggend: Cbw/Cbb | Toegangsbeleid en assetbeheer (Cbw art. 21 lid 3i; Cbb art. 15 en 16) | wettelijke ondergrens"
    },
    {
     "id": "SVB-B-DS-01",
     "titel": "Data inclusief metadata binnen EER — contractueel en technisch",
     "source": "svb-maatregelenbibliotheek",
     "locator": "maatregel B-DS-01 (profiel B); onderliggend: ABRO | 5.1.4 / 5.1.5"
    },
    {
     "id": "SVB-B-DS-02",
     "titel": "Sleutelbeheer onder regie organisatie of goedgekeurde derde",
     "source": "svb-maatregelenbibliotheek",
     "locator": "maatregel B-DS-02 (profiel B); onderliggend: ABRO | 5.4.1"
    },
    {
     "id": "SVB-B-DS-03",
     "titel": "Logintegriteit geborgd",
     "source": "svb-maatregelenbibliotheek",
     "locator": "maatregel B-DS-03 (profiel B); onderliggend: BIO2 | 8.15.05 / 8.15.06 | versterkt"
    },
    {
     "id": "SVB-B-DS-04",
     "titel": "Cryptografiebeleid met sleutelbeheerverantwoordelijkheid",
     "source": "svb-maatregelenbibliotheek",
     "locator": "maatregel B-DS-04 (profiel B); onderliggend: BIO2 | 8.24.01 / 8.24.04 | versterkt"
    },
    {
     "id": "SVB-B-DS-05",
     "titel": "Aanvullende transparantie bij support- en beheerdata-toegang",
     "source": "svb-maatregelenbibliotheek",
     "locator": "maatregel B-DS-05 (profiel B); onderliggend: DigiD/change-of-control | aanvullend"
    },
    {
     "id": "SVB-B-DS-06",
     "titel": "Aanvullende datacontroles waar risico dat vereist",
     "source": "svb-maatregelenbibliotheek",
     "locator": "maatregel B-DS-06 (profiel B); onderliggend: EU | SOV-3 | SEAL-3 versterkt"
    },
    {
     "id": "SVB-B-DS-07",
     "titel": "AI-diensten: datagebruik contractueel en technisch beheerst",
     "source": "svb-maatregelenbibliotheek",
     "locator": "maatregel B-DS-07 (profiel B); onderliggend: EU | SOV-3 | SEAL-3 versterkt"
    },
    {
     "id": "SVB-B-DS-08",
     "titel": "Klantdata exclusief binnen EU — technisch verifieerbaar",
     "source": "svb-maatregelenbibliotheek",
     "locator": "maatregel B-DS-08 (profiel B); onderliggend: EuroStack | Buy European Framework §2 IV | versterkt"
    },
    {
     "id": "SVB-B-DS-09",
     "titel": "Aanvullende contracteisen bij vitale diensten of bijzondere gegevens",
     "source": "svb-maatregelenbibliotheek",
     "locator": "maatregel B-DS-09 (profiel B); onderliggend: Rijksbrede Handreiking IT-sourcing | 3.5 | versterkt"
    },
    {
     "id": "SVB-B-DS-10",
     "titel": "Classificatie en cryptografie gekoppeld aan workload-risicoanalyse",
     "source": "svb-maatregelenbibliotheek",
     "locator": "maatregel B-DS-10 (profiel B); onderliggend: Cbw/Cbb | classificatie, cryptografie en workloadspecifieke beveiligingseisen (Cbw art. 21 lid 3a, h en i; Cbb art. 7, 13 en 16) | wettelijke ondergrens/versterkt"
    },
    {
     "id": "SVB-B-OS-01",
     "titel": "Risicoanalyse inclusief statelijke dreigingen",
     "source": "svb-maatregelenbibliotheek",
     "locator": "maatregel B-OS-01 (profiel B); onderliggend: ABRO | 5.2.1"
    },
    {
     "id": "SVB-B-OS-02",
     "titel": "SOC 2 Type II of gelijkwaardig, plus CSA CCM-implementatie",
     "source": "svb-maatregelenbibliotheek",
     "locator": "maatregel B-OS-02 (profiel B); onderliggend: ABRO | 5.2.2 / 5.2.3 / 5.2.4 / 5.2.5"
    },
    {
     "id": "SVB-B-OS-03",
     "titel": "Privileged access via PAM, herleidbaar naar individuen",
     "source": "svb-maatregelenbibliotheek",
     "locator": "maatregel B-OS-03 (profiel B); onderliggend: ABRO | 4.3.9 / 4.3.16 / 4.3.18 / 4.3.20"
    },
    {
     "id": "SVB-B-OS-04",
     "titel": "Verzwaarde monitoring en logging met herleidbare detectie",
     "source": "svb-maatregelenbibliotheek",
     "locator": "maatregel B-OS-04 (profiel B); onderliggend: ABRO | 5.3.3 + H4 logging-eisen"
    },
    {
     "id": "SVB-B-OS-05",
     "titel": "Ketentransparantie toeleveranciers verplicht",
     "source": "svb-maatregelenbibliotheek",
     "locator": "maatregel B-OS-05 (profiel B); onderliggend: BIO2 | 5.21.02 t/m 5.21.05 | versterkt"
    },
    {
     "id": "SVB-B-OS-06",
     "titel": "Jaarlijkse leveranciersbeoordeling op IB-eisen",
     "source": "svb-maatregelenbibliotheek",
     "locator": "maatregel B-OS-06 (profiel B); onderliggend: BIO2 | 5.22.01 / 5.22.02 | versterkt"
    },
    {
     "id": "SVB-B-OS-07",
     "titel": "Netwerktoegang externe leveranciers risicogestuurd en tijdelijk",
     "source": "svb-maatregelenbibliotheek",
     "locator": "maatregel B-OS-07 (profiel B); onderliggend: BIO2 | 8.05.01 | versterkt"
    },
    {
     "id": "SVB-B-OS-08",
     "titel": "Extra governance op changes, incidenten en noodwijzigingen",
     "source": "svb-maatregelenbibliotheek",
     "locator": "maatregel B-OS-08 (profiel B); onderliggend: EU | SOV-4 | SEAL-3 versterkt"
    },
    {
     "id": "SVB-B-OS-09",
     "titel": "Service delivery chain aantoonbaar inzichtelijk",
     "source": "svb-maatregelenbibliotheek",
     "locator": "maatregel B-OS-09 (profiel B); onderliggend: EU | SOV-5 | SEAL-3 versterkt"
    },
    {
     "id": "SVB-B-OS-10",
     "titel": "Wijzigingen eigendom, zeggenschap en control plane gemeld",
     "source": "svb-maatregelenbibliotheek",
     "locator": "maatregel B-OS-10 (profiel B); onderliggend: EU | SOV-1 / SOV-2 / SOV-5 | SEAL-3 versterkt"
    },
    {
     "id": "SVB-B-OS-11",
     "titel": "Security operations onder voldoende organisatie/EU-regie",
     "source": "svb-maatregelenbibliotheek",
     "locator": "maatregel B-OS-11 (profiel B); onderliggend: EU | SOV-7 | SEAL-3 versterkt"
    },
    {
     "id": "SVB-B-OS-12",
     "titel": "Volledige service delivery chain vanuit Europees grondgebied",
     "source": "svb-maatregelenbibliotheek",
     "locator": "maatregel B-OS-12 (profiel B); onderliggend: EuroStack | Buy European Framework §2 III | versterkt"
    },
    {
     "id": "SVB-B-OS-13",
     "titel": "Operationele soevereiniteitseisen in inkoopcriteria",
     "source": "svb-maatregelenbibliotheek",
     "locator": "maatregel B-OS-13 (profiel B); onderliggend: EuroStack | Buy European Framework §2 / §5 step 2 | versterkt"
    },
    {
     "id": "SVB-B-OS-14",
     "titel": "Leveranciersconcentratie en financiële gezondheid bewaakt",
     "source": "svb-maatregelenbibliotheek",
     "locator": "maatregel B-OS-14 (profiel B); onderliggend: Rijksbrede Handreiking IT-sourcing | 3.3 / 5.3 | versterkt"
    },
    {
     "id": "SVB-B-OS-17",
     "titel": "Toeleveranciersbeveiliging aantoonbaar beoordeeld",
     "source": "svb-maatregelenbibliotheek",
     "locator": "maatregel B-OS-17 (profiel B); onderliggend: Cbw/Cbb | beveiliging van de toeleveringsketen (Cbw art. 21 lid 3d; Cbb art. 10) | wettelijke ondergrens/versterkt"
    },
    {
     "id": "SVB-B-OS-18",
     "titel": "Beveiligingseisen toegepast bij verwerving en onderhoud",
     "source": "svb-maatregelenbibliotheek",
     "locator": "maatregel B-OS-18 (profiel B); onderliggend: Cbw/Cbb | secure acquisition, development en maintenance (Cbw art. 21 lid 3e; Cbb art. 11) | wettelijke ondergrens/versterkt"
    },
    {
     "id": "SVB-B-OS-19",
     "titel": "Doeltreffendheid maatregelen periodiek geëvalueerd",
     "source": "svb-maatregelenbibliotheek",
     "locator": "maatregel B-OS-19 (profiel B); onderliggend: Cbw | evaluatie van effectiviteit (Cbb art. 19) | wettelijke ondergrens/versterkt"
    },
    {
     "id": "SVB-B-OS-20",
     "titel": "Ernstige verstoringen geïdentificeerd voor continuïteitskritieke voorzieningen",
     "source": "svb-maatregelenbibliotheek",
     "locator": "maatregel B-OS-20 (profiel B); onderliggend: Wwke/CER | risicobeoordeling"
    },
    {
     "id": "SVB-B-OS-21",
     "titel": "Verstoringsscenario's vertaald naar herstel- en escalatieprocedures",
     "source": "svb-maatregelenbibliotheek",
     "locator": "maatregel B-OS-21 (profiel B); onderliggend: Wwke/CER | crisisbestendigheid"
    },
    {
     "id": "SVB-B-OS-22",
     "titel": "Ketenafspraken over escalatie en herstelondersteuning",
     "source": "svb-maatregelenbibliotheek",
     "locator": "maatregel B-OS-22 (profiel B); onderliggend: Wwke/CER | ketenafhankelijkheid"
    },
    {
     "id": "SVB-B-TS-01",
     "titel": "Opdrachtspecifieke architectuur beschikbaar",
     "source": "svb-maatregelenbibliotheek",
     "locator": "maatregel B-TS-01 (profiel B); onderliggend: ABRO | 5.3.1 | referentiepunt / versterkt"
    },
    {
     "id": "SVB-B-TS-02",
     "titel": "Leverancier ondersteunt exit- en retransitiestrategie",
     "source": "svb-maatregelenbibliotheek",
     "locator": "maatregel B-TS-02 (profiel B); onderliggend: ABRO | 5.5.3 | referentiepunt / versterkt"
    },
    {
     "id": "SVB-B-TS-03",
     "titel": "CSP-beleid voor clouddienstenselectie en -beëindiging",
     "source": "svb-maatregelenbibliotheek",
     "locator": "maatregel B-TS-03 (profiel B); onderliggend: BIO2 | 5.23.01 | versterkt"
    },
    {
     "id": "SVB-B-TS-04",
     "titel": "Hoog-risico kwetsbaarheden versneld gemitigeerd",
     "source": "svb-maatregelenbibliotheek",
     "locator": "maatregel B-TS-04 (profiel B); onderliggend: BIO2 | 8.08.01 t/m 8.08.05 | versterkt"
    },
    {
     "id": "SVB-B-TS-05",
     "titel": "Aanvullende governance bij change of control",
     "source": "svb-maatregelenbibliotheek",
     "locator": "maatregel B-TS-05 (profiel B); onderliggend: DigiD/change-of-control | aanvullend"
    },
    {
     "id": "SVB-B-TS-06",
     "titel": "Concreet alternatief landingpad voor kritieke onderdelen",
     "source": "svb-maatregelenbibliotheek",
     "locator": "maatregel B-TS-06 (profiel B); onderliggend: EU | SOV-6 | SEAL-3 versterkt"
    },
    {
     "id": "SVB-B-TS-07",
     "titel": "Open standaarden en open-source ter beperking lock-in",
     "source": "svb-maatregelenbibliotheek",
     "locator": "maatregel B-TS-07 (profiel B); onderliggend: EuroStack | Buy European Framework §2 II | versterkt"
    },
    {
     "id": "SVB-B-TS-08",
     "titel": "Modulaire sourcing en multi-leverancier-aanpak",
     "source": "svb-maatregelenbibliotheek",
     "locator": "maatregel B-TS-08 (profiel B); onderliggend: Rijksbrede Handreiking IT-sourcing | 2.9 / 2.13 | versterkt"
    },
    {
     "id": "SVB-B-TS-09",
     "titel": "Lock-in actief beperkt via portabiliteit en overdraagbaarheid",
     "source": "svb-maatregelenbibliotheek",
     "locator": "maatregel B-TS-09 (profiel B); onderliggend: Rijksbrede Handreiking IT-sourcing | 3.4 / 4.1 / 4.2 / 4.3 / 5.2 | versterkt"
    },
    {
     "id": "SVB-B-TS-10",
     "titel": "MFA en beveiligde communicatie op beheer- en supportkanalen",
     "source": "svb-maatregelenbibliotheek",
     "locator": "maatregel B-TS-10 (profiel B); onderliggend: Cbw/Cbb | MFA en beveiligde communicatie waar passend (Cbw art. 21 lid 3j) | wettelijke ondergrens/versterkt"
    },
    {
     "id": "SVB-B-TS-11",
     "titel": "Herstel- en continuïteitsmaatregelen aantoonbaar verbeterd",
     "source": "svb-maatregelenbibliotheek",
     "locator": "maatregel B-TS-11 (profiel B); onderliggend: Cbw/Cbb | continuïteit en herstel voor kritieke diensten (Cbw art. 21 lid 3c; Cbb art. 9) | wettelijke ondergrens/versterkt"
    },
    {
     "id": "SVB-B-TS-12",
     "titel": "Herstel- en doorstartcomponenten benoemd voor continuïteitskritieke voorzieningen",
     "source": "svb-maatregelenbibliotheek",
     "locator": "maatregel B-TS-12 (profiel B); onderliggend: Wwke/CER | herstel/uitwijk/doorstart"
    },
    {
     "id": "SVB-C-DS-01",
     "titel": "Nederland als voorkeurslocatie voor kroonjuweel-data",
     "source": "svb-maatregelenbibliotheek",
     "locator": "maatregel C-DS-01 (profiel C); onderliggend: ABRO | 5.1.4 | referentiepunt / mogelijke contractuele ondergrens"
    },
    {
     "id": "SVB-C-DS-02",
     "titel": "Sleutelbeheer bij organisatie — BYOK/HYOK/HSM/dual control",
     "source": "svb-maatregelenbibliotheek",
     "locator": "maatregel C-DS-02 (profiel C); onderliggend: ABRO | 5.4.1 | referentiepunt / Profiel C"
    },
    {
     "id": "SVB-C-DS-03",
     "titel": "Cryptografie en cryptografische continuïteit verzwaard",
     "source": "svb-maatregelenbibliotheek",
     "locator": "maatregel C-DS-03 (profiel C); onderliggend: BIO2 | 8.24.01 / 8.24.04 / 8.24.05 | selectieve verzwaring"
    },
    {
     "id": "SVB-C-DS-04",
     "titel": "Bestuurlijke governance bij informatieverzoeken en eigendomswijzigingen",
     "source": "svb-maatregelenbibliotheek",
     "locator": "maatregel C-DS-04 (profiel C); onderliggend: DigiD/change-of-control | aanvullend"
    },
    {
     "id": "SVB-C-DS-05",
     "titel": "Maximale regie op toegang en verwerking kroonjuwelen",
     "source": "svb-maatregelenbibliotheek",
     "locator": "maatregel C-DS-05 (profiel C); onderliggend: EU | SOV-3 | SEAL-4 maximaal"
    },
    {
     "id": "SVB-C-DS-06",
     "titel": "AI-verwerking Profiel C maximaal of selectief gescheiden beheerst",
     "source": "svb-maatregelenbibliotheek",
     "locator": "maatregel C-DS-06 (profiel C); onderliggend: EU | SOV-3 | SEAL-4 maximaal"
    },
    {
     "id": "SVB-C-DS-07",
     "titel": "Sovereignty washing voorkomen — volledige datacontrole inclusief metadata",
     "source": "svb-maatregelenbibliotheek",
     "locator": "maatregel C-DS-07 (profiel C); onderliggend: EuroStack | Buy European Framework §1 / §2 IV | maximaal"
    },
    {
     "id": "SVB-C-DS-08",
     "titel": "Verzwaarde contracteisen onderaannemers als harde voorwaarde",
     "source": "svb-maatregelenbibliotheek",
     "locator": "maatregel C-DS-08 (profiel C); onderliggend: Rijksbrede Handreiking IT-sourcing | 3.5 | maximaal"
    },
    {
     "id": "SVB-C-DS-09",
     "titel": "Cryptografische behendigheid voor trust anchors",
     "source": "svb-maatregelenbibliotheek",
     "locator": "maatregel C-DS-09 (profiel C); onderliggend: Cbw/Cbb | cryptografie en cryptografische behendigheid (Cbw art. 21 lid 3h; Cbb art. 13) | wettelijke ondergrens/maximaal"
    },
    {
     "id": "SVB-C-OS-01",
     "titel": "Public cloud Profiel C: aantoonbaar of alternatieve plaatsing",
     "source": "svb-maatregelenbibliotheek",
     "locator": "maatregel C-OS-01 (profiel C); onderliggend: ABRO | 5.1.1 | referentiepunt / mogelijke contractuele ondergrens"
    },
    {
     "id": "SVB-C-OS-02",
     "titel": "Beheer op afstand maximaal beperkt en volledig herleidbaar",
     "source": "svb-maatregelenbibliotheek",
     "locator": "maatregel C-OS-02 (profiel C); onderliggend: ABRO | samenstel van eisen"
    },
    {
     "id": "SVB-C-OS-03",
     "titel": "Leveranciers en afhankelijkheden volledig zichtbaar per te beschermen belang",
     "source": "svb-maatregelenbibliotheek",
     "locator": "maatregel C-OS-03 (profiel C); onderliggend: ABRO | samenstel van eisen"
    },
    {
     "id": "SVB-C-OS-04",
     "titel": "Eigendom en zeggenschap meldplichtig bij wijzigingen",
     "source": "svb-maatregelenbibliotheek",
     "locator": "maatregel C-OS-04 (profiel C); onderliggend: ABRO | samenstel van eisen"
    },
    {
     "id": "SVB-C-OS-05",
     "titel": "Speciale bevoegdheden kwartaalbeoordeling, externe toegang strikt tijdelijk",
     "source": "svb-maatregelenbibliotheek",
     "locator": "maatregel C-OS-05 (profiel C); onderliggend: BIO2 | 8.02.01 / 8.05.01 | selectieve verzwaring"
    },
    {
     "id": "SVB-C-OS-06",
     "titel": "Wettelijke CSIRT-meldingen en CVD-procedure ingericht",
     "source": "svb-maatregelenbibliotheek",
     "locator": "maatregel C-OS-06 (profiel C); onderliggend: BIO2 | 5.24.07 / 5.24.08 | selectieve verzwaring"
    },
    {
     "id": "SVB-C-OS-07",
     "titel": "Bestuurlijke besluitplicht bij change of control kritieke categorie",
     "source": "svb-maatregelenbibliotheek",
     "locator": "maatregel C-OS-07 (profiel C); onderliggend: DigiD/change-of-control | aanvullend"
    },
    {
     "id": "SVB-C-OS-08",
     "titel": "Kritieke beheer- en supporttaken onder zwaardere organisatie/EU-regie",
     "source": "svb-maatregelenbibliotheek",
     "locator": "maatregel C-OS-08 (profiel C); onderliggend: EU | SOV-4 | SEAL-4 maximaal"
    },
    {
     "id": "SVB-C-OS-09",
     "titel": "Security operations Profiel C onder maximale of gescheiden organisatie/EU-regie",
     "source": "svb-maatregelenbibliotheek",
     "locator": "maatregel C-OS-09 (profiel C); onderliggend: EU | SOV-7 | SEAL-4 maximaal"
    },
    {
     "id": "SVB-C-OS-10",
     "titel": "Jurisdiction & Governance als knock-outcriterium",
     "source": "svb-maatregelenbibliotheek",
     "locator": "maatregel C-OS-10 (profiel C); onderliggend: EuroStack | Buy European Framework §2 I / §5 step 1 | maximaal"
    },
    {
     "id": "SVB-C-OS-11",
     "titel": "Vitale dienstverlening alleen onder strikte voorwaarden uitbesteed",
     "source": "svb-maatregelenbibliotheek",
     "locator": "maatregel C-OS-11 (profiel C); onderliggend: Rijksbrede Handreiking IT-sourcing | 2.1 / 2.2 | maximaal"
    },
    {
     "id": "SVB-C-OS-12",
     "titel": "Geschiktheidstest en risicoanalyse bij overname leverancier",
     "source": "svb-maatregelenbibliotheek",
     "locator": "maatregel C-OS-12 (profiel C); onderliggend: Rijksbrede Handreiking IT-sourcing | 6.1 / 6.2 | maximaal"
    },
    {
     "id": "SVB-C-OS-14",
     "titel": "Dreigingsinformatie kroonjuwelen leidt tot versnelde besluitvorming",
     "source": "svb-maatregelenbibliotheek",
     "locator": "maatregel C-OS-14 (profiel C); onderliggend: Cbw/Cbb | gerichte dreigingsinformatie en versnelde opvolging (Cbb art. 17) | wettelijke ondergrens/maximaal"
    },
    {
     "id": "SVB-C-OS-15",
     "titel": "Expliciete beoordeling leveranciers met onaanvaardbare risico's",
     "source": "svb-maatregelenbibliotheek",
     "locator": "maatregel C-OS-15 (profiel C); onderliggend: Cbw/Cbb | leveranciers met nationale-veiligheidsrisico's (Cbb art. 18) | selectieve verzwaring"
    },
    {
     "id": "SVB-C-OS-16",
     "titel": "Langdurige uitvalscenario's uitgewerkt voor kroonjuwelen",
     "source": "svb-maatregelenbibliotheek",
     "locator": "maatregel C-OS-16 (profiel C); onderliggend: Wwke/CER | crisisbestendigheid"
    },
    {
     "id": "SVB-C-OS-17",
     "titel": "Kritieke afhankelijkheden niet volledig bij één onbeheersbare partij",
     "source": "svb-maatregelenbibliotheek",
     "locator": "maatregel C-OS-17 (profiel C); onderliggend: Wwke/CER | ketenafhankelijkheid"
    },
    {
     "id": "SVB-C-OS-18",
     "titel": "Crisisbestendige regie- en escalatieafspraken voor geselecteerde voorzieningen",
     "source": "svb-maatregelenbibliotheek",
     "locator": "maatregel C-OS-18 (profiel C); onderliggend: Wwke/CER | escalatie en melding"
    },
    {
     "id": "SVB-C-OS-19",
     "titel": "Periodieke rapportage crisisbestendigheid Profiel C",
     "source": "svb-maatregelenbibliotheek",
     "locator": "maatregel C-OS-19 (profiel C); onderliggend: Wwke/CER | aantoonbaarheid"
    },
    {
     "id": "SVB-C-TS-01",
     "titel": "Aantoonbare leveranciersondersteuning exit, architectuurtransparantie en toetsing",
     "source": "svb-maatregelenbibliotheek",
     "locator": "maatregel C-TS-01 (profiel C); onderliggend: ABRO | 5.5.3 / 5.3.1 / 5.5.1 | referentiepunt / Profiel C"
    },
    {
     "id": "SVB-C-TS-02",
     "titel": "Exit kroonjuwelen verbonden met hersteldoelen en getoetst herstelvermogen",
     "source": "svb-maatregelenbibliotheek",
     "locator": "maatregel C-TS-02 (profiel C); onderliggend: BIO2 | 5.20.06 / 8.13.02 t/m 8.13.04 | selectieve verzwaring"
    },
    {
     "id": "SVB-C-TS-03",
     "titel": "Portabiliteit-by-design; leveranciersafhankelijkheden op expliciet besluit",
     "source": "svb-maatregelenbibliotheek",
     "locator": "maatregel C-TS-03 (profiel C); onderliggend: EU | SOV-6 | SEAL-4 maximaal"
    },
    {
     "id": "SVB-C-TS-04",
     "titel": "Aantoonbaar alternatief landingpad, second source of gescheiden voorziening",
     "source": "svb-maatregelenbibliotheek",
     "locator": "maatregel C-TS-04 (profiel C); onderliggend: EU | SOV-6 | SEAL-4 maximaal"
    },
    {
     "id": "SVB-C-TS-05",
     "titel": "Sovereign prison niet geaccepteerd voor kritieke digitale voorzieningen",
     "source": "svb-maatregelenbibliotheek",
     "locator": "maatregel C-TS-05 (profiel C); onderliggend: EuroStack | Buy European Framework §1 / §2 II | maximaal"
    },
    {
     "id": "SVB-C-TS-06",
     "titel": "Minimumniveaus soevereiniteit als technische specificaties in aanbesteding",
     "source": "svb-maatregelenbibliotheek",
     "locator": "maatregel C-TS-06 (profiel C); onderliggend: EuroStack | Buy European Framework §5 step 2 | maximaal"
    },
    {
     "id": "SVB-C-TS-07",
     "titel": "Exit-plannen periodiek getest",
     "source": "svb-maatregelenbibliotheek",
     "locator": "maatregel C-TS-07 (profiel C); onderliggend: Rijksbrede Handreiking IT-sourcing | 6.3 | maximaal"
    },
    {
     "id": "SVB-C-TS-08",
     "titel": "Dubbele dijkbewaking bij overdracht dienstverlening",
     "source": "svb-maatregelenbibliotheek",
     "locator": "maatregel C-TS-08 (profiel C); onderliggend: Rijksbrede Handreiking IT-sourcing | fase 6, activiteit 2 / dubbele dijkbewaking | maximaal"
    },
    {
     "id": "SVB-C-TS-10",
     "titel": "Noodvoorzieningen en crisiscommunicatie voor trust anchors ingericht",
     "source": "svb-maatregelenbibliotheek",
     "locator": "maatregel C-TS-10 (profiel C); onderliggend: Cbw/Cbb | continuïteit, noodvoorzieningen en crisiscommunicatie (Cbw art. 21 lid 3c en j; Cbb art. 9) | wettelijke ondergrens/maximaal"
    },
    {
     "id": "SVB-C-TS-11",
     "titel": "Kritieke beheerrollen en privileged access gescheiden en zwaarder gemonitord",
     "source": "svb-maatregelenbibliotheek",
     "locator": "maatregel C-TS-11 (profiel C); onderliggend: Cbw/Cbb | scheiding van kritieke rollen en toegangen (Cbw art. 21 lid 3i en j; Cbb art. 6, 14 en 15) | wettelijke ondergrens/maximaal"
    },
    {
     "id": "SVB-C-TS-12",
     "titel": "Aantoonbaar uitvoerbaar uitwijk- en doorstartpad voor kritieke componenten",
     "source": "svb-maatregelenbibliotheek",
     "locator": "maatregel C-TS-12 (profiel C); onderliggend: Wwke/CER | herstel/uitwijk/doorstart"
    },
    {
     "id": "SVB-C-TS-13",
     "titel": "Hersteldata kroonjuwelen niet volledig afhankelijk van één leverancier",
     "source": "svb-maatregelenbibliotheek",
     "locator": "maatregel C-TS-13 (profiel C); onderliggend: Wwke/CER | herstel/uitwijk/doorstart"
    },
    {
     "id": "VNG-G01",
     "titel": "Contract laat andere leveranciers toe, geen afhankelijkheid van één partij",
     "source": "handreiking-cloud",
     "locator": "bijlage 10, G01 (risico R1); selectie per BBN §4.3"
    },
    {
     "id": "VNG-G02",
     "titel": "Meerdere leveranciers gelijktijdig in te zetten",
     "source": "handreiking-cloud",
     "locator": "bijlage 10, G02 (risico R1); selectie per BBN §4.3"
    },
    {
     "id": "VNG-G03",
     "titel": "Volledig inzicht in infrastructuur, subverwerkers en afhankelijkheden",
     "source": "handreiking-cloud",
     "locator": "bijlage 10, G03 (risico R1); selectie per BBN §4.3"
    },
    {
     "id": "VNG-G04",
     "titel": "Kritieke workloads technisch te spreiden over omgevingen",
     "source": "handreiking-cloud",
     "locator": "bijlage 10, G04 (risico R1); selectie per BBN §4.3"
    },
    {
     "id": "VNG-G05",
     "titel": "Verkaveling over logisch gescheiden omgevingen (tegen cascade failures)",
     "source": "handreiking-cloud",
     "locator": "bijlage 10, G05 (risico R1); selectie per BBN §4.3"
    },
    {
     "id": "VNG-G06",
     "titel": "Open standaarden",
     "source": "handreiking-cloud",
     "locator": "bijlage 10, G06 (risico R2); selectie per BBN §4.3"
    },
    {
     "id": "VNG-G08",
     "titel": "Toegang tot configuraties, scripts en technische documentatie",
     "source": "handreiking-cloud",
     "locator": "bijlage 10, G08 (risico R2); selectie per BBN §4.3"
    },
    {
     "id": "VNG-G10",
     "titel": "Geen afhankelijkheid van leveranciersspecifieke componenten",
     "source": "handreiking-cloud",
     "locator": "bijlage 10, G10 (risico R2); selectie per BBN §4.3"
    },
    {
     "id": "VNG-G12",
     "titel": "Inzicht in eigendom en zeggenschap",
     "source": "handreiking-cloud",
     "locator": "bijlage 10, G12 (risico R3); selectie per BBN §4.3"
    },
    {
     "id": "VNG-G13",
     "titel": "Alle data blijft eigendom van de gemeente",
     "source": "handreiking-cloud",
     "locator": "bijlage 10, G13 (risico R3); selectie per BBN §4.3"
    },
    {
     "id": "VNG-G14",
     "titel": "Leverancier betwist externe datavorderingen juridisch en informeert de gemeente",
     "source": "handreiking-cloud",
     "locator": "bijlage 10, G14 (risico R3); selectie per BBN §4.3"
    },
    {
     "id": "VNG-G15",
     "titel": "EU-by-design als uitgangspunt bij architectuurkeuzes",
     "source": "handreiking-cloud",
     "locator": "bijlage 10, G15 (risico R3); selectie per BBN §4.3"
    },
    {
     "id": "VNG-G17",
     "titel": "Geen contractuele blokkades voor overstap",
     "source": "handreiking-cloud",
     "locator": "bijlage 10, G17 (risico R4); selectie per BBN §4.3"
    },
    {
     "id": "VNG-G18",
     "titel": "Recht op periodieke heroverweging",
     "source": "handreiking-cloud",
     "locator": "bijlage 10, G18 (risico R4); selectie per BBN §4.3"
    },
    {
     "id": "VNG-G19",
     "titel": "Leverancier levert informatie om alternatieven te vergelijken",
     "source": "handreiking-cloud",
     "locator": "bijlage 10, G19 (risico R4); selectie per BBN §4.3"
    },
    {
     "id": "VNG-G20",
     "titel": "Toetsbaar en uitvoerbaar migratieplan",
     "source": "handreiking-cloud",
     "locator": "bijlage 10, G20 (risico R4); selectie per BBN §4.3"
    },
    {
     "id": "VNG-G21",
     "titel": "Niet-EU-oplossing expliciet tijdelijk, periodiek heroverwogen ⚠️",
     "source": "handreiking-cloud",
     "locator": "bijlage 10, G21 (risico R4); selectie per BBN §4.3"
    },
    {
     "id": "VNG-G22",
     "titel": "Audit door onafhankelijke partijen",
     "source": "handreiking-cloud",
     "locator": "bijlage 10, G22 (risico R5); selectie per BBN §4.3"
    },
    {
     "id": "VNG-G23",
     "titel": "Logging en processen volledig inzichtelijk",
     "source": "handreiking-cloud",
     "locator": "bijlage 10, G23 (risico R5); selectie per BBN §4.3"
    },
    {
     "id": "VNG-G24",
     "titel": "Geen beperkingen op toezicht door derden",
     "source": "handreiking-cloud",
     "locator": "bijlage 10, G24 (risico R5); selectie per BBN §4.3"
    },
    {
     "id": "VNG-G25",
     "titel": "Beheer kan onafhankelijk van de leverancier (gescheiden control-plane)",
     "source": "handreiking-cloud",
     "locator": "bijlage 10, G25 (risico R5); selectie per BBN §4.3"
    },
    {
     "id": "VNG-G27",
     "titel": "Herstel en uitwijk periodiek getest",
     "source": "handreiking-cloud",
     "locator": "bijlage 10, G27 (risico R6); selectie per BBN §4.3"
    },
    {
     "id": "VNG-G28",
     "titel": "Tijdige informatie bij verstoringen",
     "source": "handreiking-cloud",
     "locator": "bijlage 10, G28 (risico R6); selectie per BBN §4.3"
    },
    {
     "id": "VNG-G30",
     "titel": "Spreiding over gescheiden regio's (binnen de EU, volgens H6)",
     "source": "handreiking-cloud",
     "locator": "bijlage 10, G30 (risico R6); selectie per BBN §4.3"
    },
    {
     "id": "VNG-G31",
     "titel": "Crisis- en escalatieprocedures",
     "source": "handreiking-cloud",
     "locator": "bijlage 10, G31 (risico R6); selectie per BBN §4.3"
    },
    {
     "id": "VNG-G33",
     "titel": "Back-up en herstel niet afhankelijk van één leverancier",
     "source": "handreiking-cloud",
     "locator": "bijlage 10, G33 (risico R7); selectie per BBN §4.3"
    },
    {
     "id": "VNG-G34",
     "titel": "Back-up gescheiden van productie",
     "source": "handreiking-cloud",
     "locator": "bijlage 10, G34 (risico R7); selectie per BBN §4.3"
    },
    {
     "id": "VNG-G36",
     "titel": "Data shattering (gescheiden opslag)",
     "source": "handreiking-cloud",
     "locator": "bijlage 10, G36 (risico R7); selectie per BBN §4.3"
    },
    {
     "id": "VNG-G37",
     "titel": "Herstel zonder de oorspronkelijke leverancier",
     "source": "handreiking-cloud",
     "locator": "bijlage 10, G37 (risico R7); selectie per BBN §4.3"
    },
    {
     "id": "VNG-G38",
     "titel": "Herstel getest buiten de leveranciersomgeving",
     "source": "handreiking-cloud",
     "locator": "bijlage 10, G38 (risico R7); selectie per BBN §4.3"
    },
    {
     "id": "VNG-S01",
     "titel": "Data logisch gescheiden van de applicatie",
     "source": "handreiking-cloud",
     "locator": "bijlage 10, S01 (risico R2); selectie per BBN §4.3"
    },
    {
     "id": "VNG-S02",
     "titel": "Data blijft bruikbaar na export",
     "source": "handreiking-cloud",
     "locator": "bijlage 10, S02 (risico R2); selectie per BBN §4.3"
    },
    {
     "id": "VNG-S06",
     "titel": "Gemeente houdt toegang tot data tijdens migratie",
     "source": "handreiking-cloud",
     "locator": "bijlage 10, S06 (risico R6); selectie per BBN §4.3"
    },
    {
     "id": "VNG-S07",
     "titel": "Inzicht in roadmap en lifecycle",
     "source": "handreiking-cloud",
     "locator": "bijlage 10, S07 (risico R4); selectie per BBN §4.3"
    },
    {
     "id": "VNG-S08",
     "titel": "Data te hergebruiken zonder de applicatie",
     "source": "handreiking-cloud",
     "locator": "bijlage 10, S08 (risico R2); selectie per BBN §4.3"
    },
    {
     "id": "VNG-S10",
     "titel": "Escrow of een vergelijkbare regeling bij faillissement",
     "source": "handreiking-cloud",
     "locator": "bijlage 10, S10 (risico R1); selectie per BBN §4.3"
    },
    {
     "id": "VNG-P02",
     "titel": "Toegang tot alle configuraties",
     "source": "handreiking-cloud",
     "locator": "bijlage 10, P02 (risico R2); selectie per BBN §4.3"
    },
    {
     "id": "VNG-P03",
     "titel": "Control-plane onder EU-jurisdictie",
     "source": "handreiking-cloud",
     "locator": "bijlage 10, P03 (risico R3); selectie per BBN §4.3"
    },
    {
     "id": "VNG-P04",
     "titel": "Logging en monitoring volledig inzichtelijk",
     "source": "handreiking-cloud",
     "locator": "bijlage 10, P04 (risico R5); selectie per BBN §4.3"
    },
    {
     "id": "VNG-P05",
     "titel": "Geo-redundantie",
     "source": "handreiking-cloud",
     "locator": "bijlage 10, P05 (risico R6); selectie per BBN §4.3"
    },
    {
     "id": "VNG-P06",
     "titel": "Hersteltests",
     "source": "handreiking-cloud",
     "locator": "bijlage 10, P06 (risico R6); selectie per BBN §4.3"
    },
    {
     "id": "VNG-P07",
     "titel": "Beheer door derden mogelijk",
     "source": "handreiking-cloud",
     "locator": "bijlage 10, P07 (risico R5); selectie per BBN §4.3"
    },
    {
     "id": "VNG-P08",
     "titel": "Inzicht in de onderliggende infrastructuur",
     "source": "handreiking-cloud",
     "locator": "bijlage 10, P08 (risico R1); selectie per BBN §4.3"
    },
    {
     "id": "VNG-P09",
     "titel": "Omgevingen opnieuw op te bouwen",
     "source": "handreiking-cloud",
     "locator": "bijlage 10, P09 (risico R2); selectie per BBN §4.3"
    },
    {
     "id": "VNG-P10",
     "titel": "Herstel zonder leverancier",
     "source": "handreiking-cloud",
     "locator": "bijlage 10, P10 (risico R6); selectie per BBN §4.3"
    },
    {
     "id": "VNG-P11",
     "titel": "Parallelle multi-stack voor directe failover",
     "source": "handreiking-cloud",
     "locator": "bijlage 10, P11 (risico R6); selectie per BBN §4.3"
    },
    {
     "id": "WET-DA-02",
     "titel": "Maatregelen tegen toegang door overheden van derde landen",
     "source": "data-act",
     "locator": "art. 32 lid 1 en lid 5"
    },
    {
     "id": "WET-ARCH-01",
     "titel": "Gegevens blijven toegankelijk en duurzaam te bewaren",
     "source": "archiefwet",
     "locator": "art. 3"
    }
   ]
  },
  "persoonsgegevens": {
   "thema": "gegevens",
   "vraag": "Verwerkt de dienst persoonsgegevens? Denk ook aan gebruikersaccounts, dossiers, notities en logbestanden.",
   "type": "ja_nee",
   "waarom": "Bij persoonsgegevens is de leverancier verwerker. De AVG verplicht dan een verwerkersovereenkomst.",
   "herkomst": [
    {
     "id": "WET-AVG-01",
     "titel": "Verwerkersovereenkomst",
     "source": "avg",
     "locator": "art. 28 lid 3"
    },
    {
     "id": "WET-AVG-02",
     "titel": "Subverwerkers alleen met toestemming",
     "source": "avg",
     "locator": "art. 28 lid 2"
    },
    {
     "id": "WET-AVG-04",
     "titel": "Doorgifte buiten de EU alleen onder de voorwaarden van de AVG",
     "source": "avg",
     "locator": "art. 44 (algemeen beginsel inzake doorgiften)"
    }
   ]
  },
  "wettelijke_registratie": {
   "thema": "gegevens",
   "vraag": "Worden met deze dienst basisregistraties bijgehouden? Kies alles wat van toepassing is.",
   "type": "meerkeuze",
   "opties": [
    "geen",
    "bag",
    "brp",
    "woz",
    "bgt"
   ],
   "waarom": "Voor een basisregistratie schrijft de wet voor hoe en hoe snel gegevens naar de landelijke voorziening gaan.",
   "herkomst": [
    {
     "id": "WET-BAG-01",
     "titel": "Koppeling met de landelijke voorziening BAG",
     "source": "wet-bag",
     "locator": "art. 31 lid 2 jo. art. 17 lid 2 onder b"
    },
    {
     "id": "WET-BAG-02",
     "titel": "Wijzigingen binnen een werkdag doorgeven",
     "source": "wet-bag",
     "locator": "art. 31 lid 1"
    }
   ]
  },
  "rol_leverancier": {
   "thema": "koop",
   "vraag": "Wat doet de partij die je contracteert: levert en draait zij de dienst, maakt zij de software, of verkoopt zij alleen door (reseller)?",
   "type": "keuze",
   "opties": [
    "dienstverlener",
    "softwaremaker",
    "reseller"
   ],
   "waarom": "Een reseller draait niets. Eisen over data, locatie en continuïteit moet je dan bij de softwaremaker of de hoster neerleggen.",
   "herkomst": [
    {
     "id": "RES-01",
     "titel": "Bij een reseller liggen de eisen bij de softwaremaker en de hoster",
     "source": "ibd-plc",
     "locator": "Classificatieproces PLC, §2.2 Ketenpositie"
    },
    {
     "id": "BIO-EXIT",
     "titel": "Exitstrategie in elk contract",
     "source": "bio2",
     "locator": "BIO2 v1.3, overheidsmaatregel 5.20.06"
    },
    {
     "id": "AUDIT-01",
     "titel": "Periodiek auditrecht, ook zonder aanleiding",
     "source": "bio2",
     "locator": "BIO2 v1.3, overheidsmaatregel 5.20.04; vgl. GIBIT 2025 art. 28.3 en IBD GIBIT-activeringstemplates PLC v1.0, brief D"
    },
    {
     "id": "IBD-B01",
     "titel": "Schriftelijke beveiligingsafspraken en GIBIT van toepassing",
     "source": "ibd-plc",
     "locator": "Contracteisen PLC v1.0 (28-09-2026), §4.1, domein Contractuele basis"
    },
    {
     "id": "IBD-B02",
     "titel": "SBOM bijgehouden en kosteloos beschikbaar",
     "source": "ibd-plc",
     "locator": "Contracteisen PLC v1.0 (28-09-2026), §4.1, domein SBOM"
    },
    {
     "id": "IBD-B06",
     "titel": "Beleid voor het melden van kwetsbaarheden (CVD)",
     "source": "ibd-plc",
     "locator": "Contracteisen PLC v1.0 (28-09-2026), §4.1, domein Kwetsbaarhedenmelding (CVD)"
    },
    {
     "id": "IBD-B07",
     "titel": "Kwetsbaarheidsbeheer en patchen",
     "source": "ibd-plc",
     "locator": "Contracteisen PLC v1.0 (28-09-2026), §4.1, domein Kwetsbaarheidsbeheer (BIO2 8.08.04/8.08.05)"
    }
   ]
  },
  "bijzondere_persoonsgegevens": {
   "thema": "gegevens",
   "vervalt_als": {
    "persoonsgegevens": false
   },
   "vraag": "Gaat het om gevoelige persoonsgegevens: medische gegevens, strafrechtelijke gegevens, of andere bijzondere categorieën?",
   "type": "ja_nee",
   "waarom": "Bij grootschalige verwerking daarvan is een DPIA verplicht, en vraag je de leverancier daaraan mee te werken.",
   "herkomst": [
    {
     "id": "WET-AVG-03",
     "titel": "DPIA vóór contractering, met medewerking van de leverancier",
     "source": "avg",
     "locator": "art. 35 lid 3 onder b (DPIA bij grootschalige verwerking van bijzondere categorieën); art. 28 lid 3 onder f (bijstand van de verwerker)"
    }
   ]
  },
  "beheertoegang_leverancier": {
   "thema": "toegang",
   "vraag": "Krijgt de leverancier beheertoegang tot systemen of gegevens (bijvoorbeeld voor hosting, technisch beheer of support)?",
   "type": "ja_nee",
   "waarom": "Wie beheertoegang heeft, kan bij de gegevens. Die toegang moet beperkt, gecontroleerd en gelogd zijn.",
   "herkomst": [
    {
     "id": "VNG-S04",
     "titel": "Toegang van de leverancier beperkt, gecontroleerd en gelogd",
     "source": "handreiking-cloud",
     "locator": "bijlage 10, S04"
    },
    {
     "id": "SVB-O2",
     "titel": "Privileged access tot infrastructuurbeheer (PAM/PIM)",
     "source": "svb-checklists",
     "locator": "checklist profiel B, O2 Privileged access tot infrastructuurbeheer (PAM/PIM)"
    },
    {
     "id": "PERS-01",
     "titel": "Beheer met toegang tot gegevens vanuit de EER en onder EU-recht",
     "source": "dictu-toetsingsinstrument",
     "locator": "5.4.2, functioneel geherformuleerd (zie bronnen/regels-informatie-naar-eis.md, herkomstladder, trede 1)"
    },
    {
     "id": "PERS-02",
     "titel": "Gunningscriterium: Europees beheerpersoneel",
     "source": "dictu-toetsingsinstrument",
     "locator": "5.4.2 Exclusief Europees personeel (niveau 3 tot 5)"
    }
   ]
  },
  "raamovereenkomst": {
   "thema": "contract",
   "vraag": "Sluit je een raamovereenkomst waaronder later losse opdrachten (nadere overeenkomsten) worden geplaatst?",
   "type": "ja_nee",
   "waarom": "Bij een raamovereenkomst reken je de grens voor een omzeteis anders uit.",
   "regels": [
    {
     "regel": "Omzetgrens bij een raamovereenkomst",
     "source": "aanbestedingswet",
     "locator": "art. 2.90 lid 5 onder c en d"
    }
   ],
   "herkomst": [
    {
     "id": "regel",
     "titel": "Omzetgrens bij een raamovereenkomst",
     "source": "aanbestedingswet",
     "locator": "art. 2.90 lid 5 onder c en d"
    }
   ]
  },
  "gezamenlijke_inkoop": {
   "thema": "contract",
   "vraag": "Koop je samen met andere organisaties in (bijvoorbeeld andere gemeenten of GGD's)?",
   "type": "ja_nee",
   "waarom": "De gegevens van elke deelnemer moeten dan gescheiden blijven, en elke deelnemer moet zelfstandig kunnen uitstappen.",
   "regels": [
    {
     "regel": "Motiveren waarom niet in percelen wordt opgedeeld",
     "source": "aanbestedingswet",
     "locator": "art. 1.5 lid 2 en lid 3"
    }
   ],
   "herkomst": [
    {
     "id": "GEZ-01",
     "titel": "Gegevens per deelnemer gescheiden en apart over te dragen",
     "source": "handreiking-cloud",
     "locator": "bijlage 10, S01 en G07 (toegepast per deelnemer)"
    },
    {
     "id": "regel",
     "titel": "Motiveren waarom niet in percelen wordt opgedeeld",
     "source": "aanbestedingswet",
     "locator": "art. 1.5 lid 2 en lid 3"
    }
   ]
  },
  "gibit": {
   "thema": "contract",
   "vraag": "Neem je de GIBIT 2025 op als inkoopvoorwaarden?",
   "type": "ja_nee",
   "waarom": "Veel contractafspraken (exit, verwerkersovereenkomst, SBOM, overname) staan al in de GIBIT. Die hoef je niet opnieuw als eis te schrijven, alleen te activeren.",
   "herkomst": [
    {
     "id": "WET-AVG-01",
     "titel": "Verwerkersovereenkomst (activeren via GIBIT)",
     "source": "gibit",
     "locator": "art. 31 (Verwerkersrelatie)"
    },
    {
     "id": "WET-AVG-02",
     "titel": "Subverwerkers alleen met toestemming (activeren via GIBIT)",
     "source": "gibit",
     "locator": "art. 31 (Verwerkersrelatie, via de verwerkersovereenkomst)"
    },
    {
     "id": "VNG-G09",
     "titel": "Exitplan vooraf geregeld (activeren via GIBIT)",
     "source": "gibit",
     "locator": "art. 29 (Exit-plan, overstap, beperkte voortzetting)"
    },
    {
     "id": "GIBIT-39",
     "titel": "Continuïteit bij faillissement van de leverancier (activeren via GIBIT)",
     "source": "gibit",
     "locator": "art. 39 (Waarborgen continuïteit)"
    },
    {
     "id": "GIBIT-25",
     "titel": "Software Bill of Materials (SBOM) (activeren via GIBIT)",
     "source": "gibit",
     "locator": "art. 25 (Software Bill of Materials)"
    },
    {
     "id": "GIBIT-26",
     "titel": "Overname van de leverancier (activeren via GIBIT)",
     "source": "gibit",
     "locator": "art. 26 (Overname van onderneming)"
    },
    {
     "id": "GIBIT-NORM",
     "titel": "Verklaar de beveiligingsnormen van toepassing",
     "source": "gibit",
     "locator": "GIBIT 2025 art. 8.1 en 32.1; Toelichting per artikel bij art. 8"
    },
    {
     "id": "AUT-01",
     "titel": "Uitgewerkt exitplan met datamigratie en export van configuratie (activeren via GIBIT)",
     "source": "gibit",
     "locator": "art. 29 (Exit-plan, overstap, beperkte voortzetting)"
    },
    {
     "id": "IBD-B01",
     "titel": "Schriftelijke beveiligingsafspraken en GIBIT van toepassing (activeren via GIBIT)",
     "source": "gibit",
     "locator": "art. 2 (toepasselijkheid), art. 31 en art. 32"
    },
    {
     "id": "IBD-B02",
     "titel": "SBOM bijgehouden en kosteloos beschikbaar (activeren via GIBIT)",
     "source": "gibit",
     "locator": "art. 25 (SBOM)"
    },
    {
     "id": "IBD-B03",
     "titel": "Ketentransparantie: subverwerkers, cloudketen en datalocatie (activeren via GIBIT)",
     "source": "gibit",
     "locator": "art. 7 (derde partijen), alleen als grondslag"
    },
    {
     "id": "IBD-B07",
     "titel": "Kwetsbaarheidsbeheer en patchen (activeren via GIBIT)",
     "source": "gibit",
     "locator": "art. 10.14 (NCSC-adviezen opvolgen), deels"
    },
    {
     "id": "IBD-B08",
     "titel": "Incidenten binnen 24 uur melden (activeren via GIBIT)",
     "source": "gibit",
     "locator": "art. 32.7, alleen voor significante incidenten"
    },
    {
     "id": "IBD-B09",
     "titel": "Data retour in open formaat en bevestigde vernietiging (activeren via GIBIT)",
     "source": "gibit",
     "locator": "art. 29 (exit-plan op verzoek), art. 22 (toegang tot data)"
    },
    {
     "id": "IBD-B11",
     "titel": "Back-up met bescherming tegen ransomware, jaarlijks hersteltest (activeren via GIBIT)",
     "source": "gibit",
     "locator": "art. 32.5, alleen RPO/RTO voor SaaS"
    },
    {
     "id": "IBD-B12",
     "titel": "Recht op een externe audit (activeren via GIBIT)",
     "source": "gibit",
     "locator": "art. 28 (auditrecht bij gegronde twijfel)"
    },
    {
     "id": "IBD-N2-01",
     "titel": "ISO 27001 die de dienst dekt, maximaal 3 jaar oud (activeren via GIBIT)",
     "source": "gibit",
     "locator": "art. 38 (TPM of ISO 27001 bij SaaS)"
    },
    {
     "id": "IBD-N2-03",
     "titel": "Versleuteling in rust en transport, netwerksegmentatie (activeren via GIBIT)",
     "source": "gibit",
     "locator": "art. 32.1 (kwaliteitsnormen), specificeren"
    },
    {
     "id": "IBD-N2-04",
     "titel": "Getest BCP en DRP, RTO maximaal 24 uur, 99,5% beschikbaar (activeren via GIBIT)",
     "source": "gibit",
     "locator": "art. 32.5 (standaard RTO 16 uur bij SaaS)"
    },
    {
     "id": "IBD-N3-02",
     "titel": "Exit-plan uitgewerkt en jaarlijks getest (activeren via GIBIT)",
     "source": "gibit",
     "locator": "art. 29 (grondslag; test expliciet bedingen)"
    },
    {
     "id": "IBD-N3-03",
     "titel": "Escrow voor broncode en encryptiesleutels (activeren via GIBIT)",
     "source": "gibit",
     "locator": "art. 39.2 (grondslag)"
    },
    {
     "id": "IBD-N3-08",
     "titel": "RTO maximaal 4 uur, geo-redundant, 99,9% beschikbaar (activeren via GIBIT)",
     "source": "gibit",
     "locator": "art. 32.5 (standaard RTO 16 uur: onvoldoende)"
    }
   ]
  },
  "continuiteit": {
   "thema": "continuiteit",
   "vraag": "Hoe erg is het als de dienst een werkdag niet werkt?",
   "type": "keuze",
   "opties": [
    "laag",
    "midden",
    "hoog"
   ],
   "toelichting": "laag = we merken het nauwelijks; midden = vervelend, een wettelijke termijn of dienstverlening komt in gevaar; hoog = burgers of ketens worden direct geraakt",
   "waarom": "Bepaalt of je uitwijk en geo-redundantie vraagt, of dat back-up en herstel volstaan.",
   "herkomst": [
    {
     "id": "VNG-G35",
     "titel": "Herstel aantoonbaar getest",
     "source": "handreiking-cloud",
     "locator": "bijlage 10, G35"
    },
    {
     "id": "VNG-G29",
     "titel": "Geo-redundantie",
     "source": "handreiking-cloud",
     "locator": "bijlage 10, G29"
    },
    {
     "id": "EMVI-6",
     "titel": "Gunningscriterium: continuïteit en herstel",
     "source": "handreiking-cloud",
     "locator": "bijlage 11, EMVI6"
    },
    {
     "id": "IBD-N2-01",
     "titel": "ISO 27001 die de dienst dekt, maximaal 3 jaar oud",
     "source": "ibd-plc",
     "locator": "Contracteisen PLC v1.0 (28-09-2026), §6.2, tabel 7"
    },
    {
     "id": "IBD-N2-02",
     "titel": "Phishing-resistente authenticatie voor beheerders",
     "source": "ibd-plc",
     "locator": "Contracteisen PLC v1.0 (28-09-2026), §6.2, tabel 7"
    },
    {
     "id": "IBD-N2-03",
     "titel": "Versleuteling in rust en transport, netwerksegmentatie",
     "source": "ibd-plc",
     "locator": "Contracteisen PLC v1.0 (28-09-2026), §6.2, tabel 7"
    },
    {
     "id": "IBD-N2-04",
     "titel": "Getest BCP en DRP, RTO maximaal 24 uur, 99,5% beschikbaar",
     "source": "ibd-plc",
     "locator": "Contracteisen PLC v1.0 (28-09-2026), §6.2, tabel 7"
    },
    {
     "id": "IBD-N2-05",
     "titel": "Jaarlijks auditrecht, ook zonder aanleiding",
     "source": "ibd-plc",
     "locator": "Contracteisen PLC v1.0 (28-09-2026), §6.2, tabel 7; bijlage A.3"
    },
    {
     "id": "IBD-N2-06",
     "titel": "Melden van een wijziging in eigendom of zeggenschap",
     "source": "ibd-plc",
     "locator": "Contracteisen PLC v1.0 (28-09-2026), §6.2, tabel 7; bijlage A.6"
    },
    {
     "id": "IBD-N3-01",
     "titel": "Derdenverklaring (TPM) naast ISO 27001",
     "source": "ibd-plc",
     "locator": "Contracteisen PLC v1.0 (28-09-2026), §6.3, tabel 8"
    },
    {
     "id": "IBD-N3-02",
     "titel": "Exit-plan uitgewerkt en jaarlijks getest",
     "source": "ibd-plc",
     "locator": "Contracteisen PLC v1.0 (28-09-2026), §6.3, tabel 8; bijlage A.2"
    },
    {
     "id": "IBD-N3-03",
     "titel": "Escrow voor broncode en encryptiesleutels",
     "source": "ibd-plc",
     "locator": "Contracteisen PLC v1.0 (28-09-2026), §6.3, tabel 8"
    },
    {
     "id": "IBD-N3-04",
     "titel": "Alle verwerking binnen de EER, ook back-ups, beheer en sleutels",
     "source": "ibd-plc",
     "locator": "Contracteisen PLC v1.0 (28-09-2026), §6.3, tabel 8; bijlage A.5"
    },
    {
     "id": "IBD-N3-05",
     "titel": "Zeggenschapswijziging 90 dagen vooraf, met ontbindingsrecht",
     "source": "ibd-plc",
     "locator": "Contracteisen PLC v1.0 (28-09-2026), §6.3, tabel 8; bijlage A.6"
    },
    {
     "id": "IBD-N3-06",
     "titel": "SOC 24/7 en SIEM-koppeling met de gemeente",
     "source": "ibd-plc",
     "locator": "Contracteisen PLC v1.0 (28-09-2026), §6.3, tabel 8"
    },
    {
     "id": "IBD-N3-07",
     "titel": "Jaarlijkse onafhankelijke whitebox-pentest",
     "source": "ibd-plc",
     "locator": "Contracteisen PLC v1.0 (28-09-2026), §6.3, tabel 8"
    },
    {
     "id": "IBD-N3-08",
     "titel": "RTO maximaal 4 uur, geo-redundant, 99,9% beschikbaar",
     "source": "ibd-plc",
     "locator": "Contracteisen PLC v1.0 (28-09-2026), §6.3, tabel 8"
    },
    {
     "id": "IBD-N3-09",
     "titel": "Auditrecht per kwartaal",
     "source": "ibd-plc",
     "locator": "Contracteisen PLC v1.0 (28-09-2026), §6.3, tabel 8; bijlage A.3"
    },
    {
     "id": "IBD-N3-10",
     "titel": "Bestuurlijk bekrachtigen en jaarlijks rapporteren",
     "source": "ibd-plc",
     "locator": "Contracteisen PLC v1.0 (28-09-2026), §6.3, tabel 8"
    }
   ]
  },
  "ai": {
   "thema": "gegevens",
   "vraag": "Zit er AI in de dienst (bijvoorbeeld een taalmodel of automatische classificatie)?",
   "type": "ja_nee",
   "waarom": "Bij AI vraag je naar training op jouw gegevens, de plek waar de AI draait, en de AI-verordening.",
   "herkomst": [
    {
     "id": "AI-01",
     "titel": "Geen training op gegevens van de gemeente",
     "source": "svb-maatregelenbibliotheek",
     "locator": "§4.6 profiel B; checklist profiel B, D1.5"
    }
   ]
  },
  "hosting_door_derde": {
   "thema": "toegang",
   "vraag": "Draait de leverancier de dienst in een eigen datacenter, of bij een ander bedrijf (bijvoorbeeld een grote cloudaanbieder)?",
   "type": "ja_nee",
   "toelichting": "ja = bij een ander bedrijf",
   "waarom": "Een eis aan 'de leverancier' raakt de hoster niet vanzelf. Je moet dan ook naar de keten vragen.",
   "herkomst": [
    {
     "id": "KETEN-01",
     "titel": "Eisen gelden ook voor de hoster",
     "source": "ibd-plc",
     "locator": "Classificatieproces PLC, §2.2 Ketenpositie"
    }
   ]
  },
  "opdrachtwaarde": {
   "thema": "contract",
   "vraag": "Wat is de geraamde opdrachtwaarde in euro's, exclusief btw, over de hele looptijd?",
   "type": "getal",
   "waarom": "Bepaalt wat je van een inschrijver mag vragen. Een omzeteis mag bijvoorbeeld niet hoger zijn dan driemaal de opdrachtwaarde.",
   "regels": [
    {
     "regel": "Omzeteis ten hoogste driemaal de opdrachtwaarde",
     "source": "aanbestedingswet",
     "locator": "art. 2.90 lid 3 en lid 5"
    },
    {
     "regel": "Referentie ten hoogste 60% van de opdrachtwaarde",
     "source": "gids-proportionaliteit",
     "locator": "voorschrift 3.5 G"
    }
   ],
   "herkomst": [
    {
     "id": "regel",
     "titel": "Omzeteis ten hoogste driemaal de opdrachtwaarde",
     "source": "aanbestedingswet",
     "locator": "art. 2.90 lid 3 en lid 5"
    },
    {
     "id": "regel",
     "titel": "Referentie ten hoogste 60% van de opdrachtwaarde",
     "source": "gids-proportionaliteit",
     "locator": "voorschrift 3.5 G"
    }
   ]
  },
  "kritieke_entiteit": {
   "thema": "continuiteit",
   "vraag": "Is dit proces kritiek of vitaal: staat het op de IBD-lijst van kritieke processen, of is het een vitaal proces onder de Wwke?",
   "type": "ja_nee",
   "toelichting": "Het gaat om dit proces, niet om de gemeente als geheel: elke gemeente is essentiële entiteit onder de Cyberbeveiligingswet, dat geldt dus altijd. Gebruik de BIO2-lijst kritieke processen gemeenten van de IBD.",
   "waarom": "Voor kritieke processen raadt het rijksbrede cloudbeleid af om diensten af te nemen van een leverancier die onder recht buiten de EU valt. Dat weeg je dan zwaarder mee.",
   "herkomst": [
    {
     "id": "KRIT-01",
     "titel": "Kritieke processen en jurisdictie buiten de EU",
     "source": "rijks-cloudbeleid",
     "locator": "§4.3 Kritieke of Essentiële Entiteiten"
    }
   ]
  },
  "gerubriceerd": {
   "thema": "gegevens",
   "vraag": "Gaat het om gerubriceerde informatie of om gegevens die de nationale veiligheid raken?",
   "type": "ja_nee",
   "waarom": "Alleen dan gelden de strengere ABRO-eisen voor datalocatie en sleutelbeheer als referentie. Voor gewone gemeentelijke gegevens horen ze er niet bij.",
   "herkomst": [
    {
     "id": "ABRO-01",
     "titel": "Gerubriceerde gegevens blijven in Nederland of de EER",
     "source": "abro",
     "locator": "H5, 5.1.4 en 5.1.5"
    },
    {
     "id": "ABRO-02",
     "titel": "Sleutelbeheer door de gemeente of een derde partij",
     "source": "abro",
     "locator": "H5, 5.4.1"
    }
   ]
  },
  "jurisdictie_keten": {
   "thema": "toegang",
   "vraag": "Kan de leverancier, zijn moederbedrijf, een onderaannemer, het beheer of het support onder recht van een land buiten de EU/EER vallen?",
   "type": "ja_nee",
   "toelichting": "Vóór de aanbesteding ken je de leverancier nog niet: beantwoord dit vanuit de marktverkenning. Komen aanbieders met een niet-EU-moeder of een niet-EU-cloud in aanmerking, dan is het antwoord ja. Een datacenter in de EU volstaat niet als vraag: het gaat om wiens recht de leverancier kan dwingen.",
   "waarom": "Dan kan een buitenlandse autoriteit de leverancier verplichten gegevens te geven. De leverancier moet zulke verzoeken melden en aanvechten, en jij legt vast hoe je dit restrisico beoordeelt.",
   "herkomst": [
    {
     "id": "JUR-01",
     "titel": "Verzoeken van autoriteiten buiten de EU melden en aanvechten",
     "source": "dictu-toetsingsinstrument",
     "locator": "5.2.3 Juridische toegangsbeveiliging (niveau 3 en 4)"
    },
    {
     "id": "JUR-02",
     "titel": "Leg per schakel in de keten de jurisdictie vast",
     "source": "svb-checklists",
     "locator": "Voorvraag J, jurisdictie en zeggenschap"
    }
   ]
  },
  "vervangbaarheid": {
   "thema": "continuiteit",
   "vraag": "Bestaat er een reëel alternatief als je van leverancier wilt wisselen?",
   "type": "keuze",
   "opties": [
    "hoog",
    "midden",
    "laag"
   ],
   "toelichting": "hoog = veel concurrerende aanbieders; midden = enkele alternatieven of een lang traject; laag = monopolie of oligopolie, diep verweven, hoge exitkosten",
   "waarom": "Bij lage vervangbaarheid heb je extra borging nodig: escrow ook van configuraties en sleutels.",
   "herkomst": [
    {
     "id": "LOOP-01",
     "titel": "Korte looptijd bij weinig alternatieven",
     "source": "quickscan-soevereiniteit",
     "locator": "VNG, 'Digitale autonomie: wat kunnen gemeenten nu al doen?' (8 juli 2026), onder 'Gebruik inkoop als strategisch instrument'"
    },
    {
     "id": "AUT-02",
     "titel": "Escrow ook van configuraties en sleutels",
     "source": "ibd-plc",
     "locator": "Contracteisen PLC, §6.3 borgingsniveau 3; Introductie PLC, §9.4.2 en tabel 7"
    }
   ]
  },
  "portabiliteit": {
   "thema": "continuiteit",
   "vraag": "Kun je gegevens en configuratie eenvoudig meenemen naar een andere leverancier?",
   "type": "keuze",
   "opties": [
    "hoog",
    "midden",
    "laag"
   ],
   "toelichting": "hoog = open standaarden, direct exporteerbaar; midden = export kan maar kost veel inspanning of geld; laag = eigen formaten, geen standaard export, configuratie niet gedocumenteerd",
   "waarom": "Bij lage portabiliteit wil je een uitgewerkt exitplan met datamigratie en export van de configuratie.",
   "herkomst": [
    {
     "id": "AUT-01",
     "titel": "Uitgewerkt exitplan met datamigratie en export van configuratie",
     "source": "ibd-plc",
     "locator": "Contracteisen PLC, §6.3 borgingsniveau 3; Introductie PLC, §9.4.1 en tabel 6"
    }
   ]
  },
  "bronsysteem_toegang": {
   "thema": "toegang",
   "vraag": "Krijgt de leverancier directe toegang tot een bronsysteem (zoals een basisregistratie) of tot het BSN, of wordt de dienst een single point of failure?",
   "type": "ja_nee",
   "toelichting": "Dit is de ketenpositie uit het leveranciersregister van de IBD (PLC): hoog = directe toegang tot bronsystemen of BSN-gegevens, of een single point of failure.",
   "waarom": "Een leverancier met zo'n positie in de keten hoort zwaarder geborgd te worden, met vaker een onafhankelijke controle.",
   "herkomst": [
    {
     "id": "AUDIT-02",
     "titel": "Auditrecht per kwartaal bij toegang tot een bronsysteem of het BSN",
     "source": "ibd-plc",
     "locator": "Register leveranciersclassificatie PLC v1.0, legenda (ketenpositie, borgingsniveau 3); GIBIT-activeringstemplates PLC v1.0, brief D"
    }
   ]
  },
  "bbn": {
   "thema": "gegevens",
   "vraag": "Welk basisbeveiligingsniveau (BBN) heeft het proces?",
   "type": "keuze",
   "opties": [
    "bbn1",
    "bbn2",
    "bbn3"
   ],
   "toelichting": "Uit de BIV-classificatie: de hoogste score op beschikbaarheid, integriteit of vertrouwelijkheid bepaalt het niveau (VNG Handreiking cloud, §4.3).",
   "waarom": "De VNG-handreiking kiest haar eisen per BBN: wat bij BBN1 een wens is, is bij BBN2 of BBN3 vereist. Ook stelt zij bij BBN2 en BBN3 extra voorwaarden aan diensten die niet onder EU-recht vallen. Het SEAL-niveau is daar niet hetzelfde als.",
   "herkomst": [
    {
     "id": "BBN-01",
     "titel": "BBN2 en BBN3 en diensten buiten EU-recht",
     "source": "handreiking-cloud",
     "locator": "§4.3 en bijlage 7, BBN2 en BBN3"
    },
    {
     "id": "VNG-G01",
     "titel": "Contract laat andere leveranciers toe, geen afhankelijkheid van één partij",
     "source": "handreiking-cloud",
     "locator": "bijlage 10, G01 (risico R1); selectie per BBN §4.3"
    },
    {
     "id": "VNG-G02",
     "titel": "Meerdere leveranciers gelijktijdig in te zetten",
     "source": "handreiking-cloud",
     "locator": "bijlage 10, G02 (risico R1); selectie per BBN §4.3"
    },
    {
     "id": "VNG-G03",
     "titel": "Volledig inzicht in infrastructuur, subverwerkers en afhankelijkheden",
     "source": "handreiking-cloud",
     "locator": "bijlage 10, G03 (risico R1); selectie per BBN §4.3"
    },
    {
     "id": "VNG-G04",
     "titel": "Kritieke workloads technisch te spreiden over omgevingen",
     "source": "handreiking-cloud",
     "locator": "bijlage 10, G04 (risico R1); selectie per BBN §4.3"
    },
    {
     "id": "VNG-G05",
     "titel": "Verkaveling over logisch gescheiden omgevingen (tegen cascade failures)",
     "source": "handreiking-cloud",
     "locator": "bijlage 10, G05 (risico R1); selectie per BBN §4.3"
    },
    {
     "id": "VNG-G06",
     "titel": "Open standaarden",
     "source": "handreiking-cloud",
     "locator": "bijlage 10, G06 (risico R2); selectie per BBN §4.3"
    },
    {
     "id": "VNG-G08",
     "titel": "Toegang tot configuraties, scripts en technische documentatie",
     "source": "handreiking-cloud",
     "locator": "bijlage 10, G08 (risico R2); selectie per BBN §4.3"
    },
    {
     "id": "VNG-G10",
     "titel": "Geen afhankelijkheid van leveranciersspecifieke componenten",
     "source": "handreiking-cloud",
     "locator": "bijlage 10, G10 (risico R2); selectie per BBN §4.3"
    },
    {
     "id": "VNG-G12",
     "titel": "Inzicht in eigendom en zeggenschap",
     "source": "handreiking-cloud",
     "locator": "bijlage 10, G12 (risico R3); selectie per BBN §4.3"
    },
    {
     "id": "VNG-G13",
     "titel": "Alle data blijft eigendom van de gemeente",
     "source": "handreiking-cloud",
     "locator": "bijlage 10, G13 (risico R3); selectie per BBN §4.3"
    },
    {
     "id": "VNG-G14",
     "titel": "Leverancier betwist externe datavorderingen juridisch en informeert de gemeente",
     "source": "handreiking-cloud",
     "locator": "bijlage 10, G14 (risico R3); selectie per BBN §4.3"
    },
    {
     "id": "VNG-G15",
     "titel": "EU-by-design als uitgangspunt bij architectuurkeuzes",
     "source": "handreiking-cloud",
     "locator": "bijlage 10, G15 (risico R3); selectie per BBN §4.3"
    },
    {
     "id": "VNG-G17",
     "titel": "Geen contractuele blokkades voor overstap",
     "source": "handreiking-cloud",
     "locator": "bijlage 10, G17 (risico R4); selectie per BBN §4.3"
    },
    {
     "id": "VNG-G18",
     "titel": "Recht op periodieke heroverweging",
     "source": "handreiking-cloud",
     "locator": "bijlage 10, G18 (risico R4); selectie per BBN §4.3"
    },
    {
     "id": "VNG-G19",
     "titel": "Leverancier levert informatie om alternatieven te vergelijken",
     "source": "handreiking-cloud",
     "locator": "bijlage 10, G19 (risico R4); selectie per BBN §4.3"
    },
    {
     "id": "VNG-G20",
     "titel": "Toetsbaar en uitvoerbaar migratieplan",
     "source": "handreiking-cloud",
     "locator": "bijlage 10, G20 (risico R4); selectie per BBN §4.3"
    },
    {
     "id": "VNG-G21",
     "titel": "Niet-EU-oplossing expliciet tijdelijk, periodiek heroverwogen ⚠️",
     "source": "handreiking-cloud",
     "locator": "bijlage 10, G21 (risico R4); selectie per BBN §4.3"
    },
    {
     "id": "VNG-G22",
     "titel": "Audit door onafhankelijke partijen",
     "source": "handreiking-cloud",
     "locator": "bijlage 10, G22 (risico R5); selectie per BBN §4.3"
    },
    {
     "id": "VNG-G23",
     "titel": "Logging en processen volledig inzichtelijk",
     "source": "handreiking-cloud",
     "locator": "bijlage 10, G23 (risico R5); selectie per BBN §4.3"
    },
    {
     "id": "VNG-G24",
     "titel": "Geen beperkingen op toezicht door derden",
     "source": "handreiking-cloud",
     "locator": "bijlage 10, G24 (risico R5); selectie per BBN §4.3"
    },
    {
     "id": "VNG-G25",
     "titel": "Beheer kan onafhankelijk van de leverancier (gescheiden control-plane)",
     "source": "handreiking-cloud",
     "locator": "bijlage 10, G25 (risico R5); selectie per BBN §4.3"
    },
    {
     "id": "VNG-G27",
     "titel": "Herstel en uitwijk periodiek getest",
     "source": "handreiking-cloud",
     "locator": "bijlage 10, G27 (risico R6); selectie per BBN §4.3"
    },
    {
     "id": "VNG-G28",
     "titel": "Tijdige informatie bij verstoringen",
     "source": "handreiking-cloud",
     "locator": "bijlage 10, G28 (risico R6); selectie per BBN §4.3"
    },
    {
     "id": "VNG-G30",
     "titel": "Spreiding over gescheiden regio's (binnen de EU, volgens H6)",
     "source": "handreiking-cloud",
     "locator": "bijlage 10, G30 (risico R6); selectie per BBN §4.3"
    },
    {
     "id": "VNG-G31",
     "titel": "Crisis- en escalatieprocedures",
     "source": "handreiking-cloud",
     "locator": "bijlage 10, G31 (risico R6); selectie per BBN §4.3"
    },
    {
     "id": "VNG-G33",
     "titel": "Back-up en herstel niet afhankelijk van één leverancier",
     "source": "handreiking-cloud",
     "locator": "bijlage 10, G33 (risico R7); selectie per BBN §4.3"
    },
    {
     "id": "VNG-G34",
     "titel": "Back-up gescheiden van productie",
     "source": "handreiking-cloud",
     "locator": "bijlage 10, G34 (risico R7); selectie per BBN §4.3"
    },
    {
     "id": "VNG-G36",
     "titel": "Data shattering (gescheiden opslag)",
     "source": "handreiking-cloud",
     "locator": "bijlage 10, G36 (risico R7); selectie per BBN §4.3"
    },
    {
     "id": "VNG-G37",
     "titel": "Herstel zonder de oorspronkelijke leverancier",
     "source": "handreiking-cloud",
     "locator": "bijlage 10, G37 (risico R7); selectie per BBN §4.3"
    },
    {
     "id": "VNG-G38",
     "titel": "Herstel getest buiten de leveranciersomgeving",
     "source": "handreiking-cloud",
     "locator": "bijlage 10, G38 (risico R7); selectie per BBN §4.3"
    },
    {
     "id": "VNG-S01",
     "titel": "Data logisch gescheiden van de applicatie",
     "source": "handreiking-cloud",
     "locator": "bijlage 10, S01 (risico R2); selectie per BBN §4.3"
    },
    {
     "id": "VNG-S02",
     "titel": "Data blijft bruikbaar na export",
     "source": "handreiking-cloud",
     "locator": "bijlage 10, S02 (risico R2); selectie per BBN §4.3"
    },
    {
     "id": "VNG-S06",
     "titel": "Gemeente houdt toegang tot data tijdens migratie",
     "source": "handreiking-cloud",
     "locator": "bijlage 10, S06 (risico R6); selectie per BBN §4.3"
    },
    {
     "id": "VNG-S07",
     "titel": "Inzicht in roadmap en lifecycle",
     "source": "handreiking-cloud",
     "locator": "bijlage 10, S07 (risico R4); selectie per BBN §4.3"
    },
    {
     "id": "VNG-S08",
     "titel": "Data te hergebruiken zonder de applicatie",
     "source": "handreiking-cloud",
     "locator": "bijlage 10, S08 (risico R2); selectie per BBN §4.3"
    },
    {
     "id": "VNG-S10",
     "titel": "Escrow of een vergelijkbare regeling bij faillissement",
     "source": "handreiking-cloud",
     "locator": "bijlage 10, S10 (risico R1); selectie per BBN §4.3"
    },
    {
     "id": "VNG-P02",
     "titel": "Toegang tot alle configuraties",
     "source": "handreiking-cloud",
     "locator": "bijlage 10, P02 (risico R2); selectie per BBN §4.3"
    },
    {
     "id": "VNG-P03",
     "titel": "Control-plane onder EU-jurisdictie",
     "source": "handreiking-cloud",
     "locator": "bijlage 10, P03 (risico R3); selectie per BBN §4.3"
    },
    {
     "id": "VNG-P04",
     "titel": "Logging en monitoring volledig inzichtelijk",
     "source": "handreiking-cloud",
     "locator": "bijlage 10, P04 (risico R5); selectie per BBN §4.3"
    },
    {
     "id": "VNG-P05",
     "titel": "Geo-redundantie",
     "source": "handreiking-cloud",
     "locator": "bijlage 10, P05 (risico R6); selectie per BBN §4.3"
    },
    {
     "id": "VNG-P06",
     "titel": "Hersteltests",
     "source": "handreiking-cloud",
     "locator": "bijlage 10, P06 (risico R6); selectie per BBN §4.3"
    },
    {
     "id": "VNG-P07",
     "titel": "Beheer door derden mogelijk",
     "source": "handreiking-cloud",
     "locator": "bijlage 10, P07 (risico R5); selectie per BBN §4.3"
    },
    {
     "id": "VNG-P08",
     "titel": "Inzicht in de onderliggende infrastructuur",
     "source": "handreiking-cloud",
     "locator": "bijlage 10, P08 (risico R1); selectie per BBN §4.3"
    },
    {
     "id": "VNG-P09",
     "titel": "Omgevingen opnieuw op te bouwen",
     "source": "handreiking-cloud",
     "locator": "bijlage 10, P09 (risico R2); selectie per BBN §4.3"
    },
    {
     "id": "VNG-P10",
     "titel": "Herstel zonder leverancier",
     "source": "handreiking-cloud",
     "locator": "bijlage 10, P10 (risico R6); selectie per BBN §4.3"
    },
    {
     "id": "VNG-P11",
     "titel": "Parallelle multi-stack voor directe failover",
     "source": "handreiking-cloud",
     "locator": "bijlage 10, P11 (risico R6); selectie per BBN §4.3"
    }
   ]
  },
  "verbonden_apparaten": {
   "thema": "koop",
   "vraag": "Bevat de scope apparaten of sensoren die gegevens genereren (bijvoorbeeld camera's, verkeerssensoren of energiemeters)?",
   "type": "ja_nee",
   "waarom": "Dan geeft de Data Act de gemeente recht op de gegevens van die apparaten, en moet de verkoper vooraf zeggen welke gegevens ze maken.",
   "herkomst": [
    {
     "id": "APP-01",
     "titel": "Gegevens van verbonden apparaten toegankelijk voor de gemeente",
     "source": "data-act",
     "locator": "art. 3 lid 1 en lid 2"
    }
   ]
  }
 },
 "eisen": [
  {
   "id": "WET-BAG-01",
   "titel": "Koppeling met de landelijke voorziening BAG",
   "type": "eis",
   "onderdeel": "pve",
   "adressaat": "softwaremaker",
   "levels": [
    "SEAL-1",
    "SEAL-2",
    "SEAL-3",
    "SEAL-4"
   ],
   "als": {
    "wettelijke_registratie": "bag"
   },
   "basis": "wet",
   "source": "wet-bag",
   "locator": "art. 31 lid 2 jo. art. 17 lid 2 onder b",
   "verified": true,
   "tekst": "De applicatie levert gegevens en wijzigingen aan de landelijke voorziening BAG volgens de geldende beschrijving van het koppelvlak uit de systeembeschrijving BAG.",
   "uitleg": "De wet verplicht de gemeente het voorgeschreven koppelvlak te gebruiken. Kan de software dat niet, dan kan de gemeente haar wettelijke taak niet uitvoeren.",
   "bewijs": "Aantoonbaar werkende aansluiting op de landelijke voorziening (bijv. bij andere gemeenten), versie van het koppelvlak."
  },
  {
   "id": "WET-BAG-02",
   "titel": "Wijzigingen binnen een werkdag doorgeven",
   "type": "eis",
   "onderdeel": "pve",
   "adressaat": "dienstverlener",
   "levels": [
    "SEAL-1",
    "SEAL-2",
    "SEAL-3",
    "SEAL-4"
   ],
   "als": {
    "wettelijke_registratie": "bag"
   },
   "basis": "wet",
   "source": "wet-bag",
   "locator": "art. 31 lid 1",
   "verified": true,
   "tekst": "De dienst stelt de gemeente in staat verwerkte gegevens en wijzigingen binnen een werkdag na verwerking aan de landelijke voorziening te verstrekken. De beschikbaarheid en de hersteltijd zijn daarop afgestemd.",
   "uitleg": "De gemeente moet wijzigingen binnen een werkdag doorgeven. Daarom mag een storing niet langer dan ongeveer een werkdag duren. Dit is de reden dat continuïteit hier 'midden' is.",
   "bewijs": "Beschikbaarheidsgarantie en maximale hersteltijd in de dienstverleningsovereenkomst."
  },
  {
   "id": "WET-AVG-01",
   "titel": "Verwerkersovereenkomst",
   "type": "eis",
   "onderdeel": "overeenkomst",
   "adressaat": "dienstverlener",
   "levels": [
    "SEAL-1",
    "SEAL-2",
    "SEAL-3",
    "SEAL-4"
   ],
   "als": {
    "persoonsgegevens": true
   },
   "basis": "wet",
   "source": "avg",
   "locator": "art. 28 lid 3",
   "verified": true,
   "gibit": "art. 31 (Verwerkersrelatie)",
   "tekst": "De leverancier sluit een verwerkersovereenkomst die voldoet aan artikel 28 lid 3 AVG (bij voorkeur de standaard verwerkersovereenkomst gemeenten).",
   "uitleg": "Verwerkt een leverancier persoonsgegevens voor de gemeente, dan is een verwerkersovereenkomst wettelijk verplicht.",
   "bewijs": "Getekende verwerkersovereenkomst."
  },
  {
   "id": "WET-AVG-02",
   "titel": "Subverwerkers alleen met toestemming",
   "type": "eis",
   "onderdeel": "overeenkomst",
   "adressaat": "dienstverlener",
   "levels": [
    "SEAL-1",
    "SEAL-2",
    "SEAL-3",
    "SEAL-4"
   ],
   "als": {
    "persoonsgegevens": true
   },
   "basis": "wet",
   "source": "avg",
   "locator": "art. 28 lid 2",
   "verified": true,
   "gibit": "art. 31 (Verwerkersrelatie, via de verwerkersovereenkomst)",
   "tekst": "De leverancier schakelt geen andere verwerker in zonder voorafgaande schriftelijke toestemming van de gemeente, en meldt voorgenomen wijzigingen.",
   "uitleg": "De gemeente moet weten wie er nog meer bij de persoonsgegevens kan, ook bij de hoster.",
   "bewijs": "Lijst van subverwerkers met vestigingsland en rol."
  },
  {
   "id": "WET-DA-01",
   "titel": "Overstapvoorwaarden in het contract",
   "type": "eis",
   "onderdeel": "overeenkomst",
   "adressaat": "dienstverlener",
   "levels": [
    "SEAL-1",
    "SEAL-2",
    "SEAL-3",
    "SEAL-4"
   ],
   "als": {
    "dienstmodel": [
     "saas",
     "paas",
     "iaas"
    ]
   },
   "basis": "wet",
   "source": "data-act",
   "locator": "art. 25 lid 1 en lid 2 onder d, e en g",
   "verified": true,
   "tekst": "Het contract legt de overstaprechten schriftelijk vast, met ten minste: een opzegtermijn voor het starten van de overstap van hoogstens twee maanden; een volledige specificatie van de gegevens die worden overgedragen (ten minste alle exporteerbare data); en een termijn van ten minste 30 kalenderdagen om gegevens op te vragen na de overgangsperiode.",
   "uitleg": "De Dataverordening verplicht aanbieders van clouddiensten dit in het contract te zetten. De gemeente hoeft er niet om te onderhandelen, maar moet wel controleren dat het erin staat. Let op: GIBIT 2025 art. 29 regelt het exitplan en de overstap, maar noemt deze termijnen niet. Neem ze daarom ook bij gebruik van de GIBIT expliciet op.",
   "bewijs": "Conceptcontract of algemene voorwaarden van de leverancier."
  },
  {
   "id": "WET-AVG-03",
   "titel": "DPIA vóór contractering, met medewerking van de leverancier",
   "type": "eis",
   "onderdeel": "pve",
   "adressaat": "dienstverlener",
   "levels": [
    "SEAL-1",
    "SEAL-2",
    "SEAL-3",
    "SEAL-4"
   ],
   "als": {
    "bijzondere_persoonsgegevens": true
   },
   "basis": "wet",
   "source": "avg",
   "locator": "art. 35 lid 3 onder b (DPIA bij grootschalige verwerking van bijzondere categorieën); art. 28 lid 3 onder f (bijstand van de verwerker)",
   "verified": true,
   "tekst": "De leverancier verleent de organisatie bijstand bij het uitvoeren van een gegevensbeschermingseffectbeoordeling (DPIA) en levert daarvoor de benodigde informatie over de verwerking, de beveiliging en de subverwerkers.",
   "uitleg": "De DPIA is een plicht van de organisatie zelf, en moet klaar zijn vóór de gunning. Van de leverancier vraag je de informatie die daarvoor nodig is. Gebruik bijvoorbeeld het Model DPIA Rijksdienst.",
   "bewijs": "Ingevulde informatie voor de DPIA (verwerkingen, locaties, beveiliging, subverwerkers)."
  },
  {
   "id": "VNG-G07",
   "titel": "Volledige data-export in een open formaat",
   "type": "eis",
   "onderdeel": "pve",
   "adressaat": "dienstverlener",
   "levels": [
    "SEAL-2",
    "SEAL-3",
    "SEAL-4"
   ],
   "als": {
    "dienstmodel": [
     "saas",
     "paas",
     "iaas"
    ]
   },
   "basis": "baseline",
   "source": "handreiking-cloud",
   "locator": "bijlage 10, G07",
   "verified": true,
   "tekst": "De gemeente kan op elk moment al haar gegevens exporteren, inclusief structuur en metadata, in een open en gedocumenteerd formaat.",
   "uitleg": "Zonder volledige export kun je niet overstappen. Dit maakt de overstaprechten uit de Dataverordening praktisch uitvoerbaar.",
   "bewijs": "Beschrijving van de exportfunctie en het formaat.",
   "kan_gunningscriterium": "EMVI2 Portabiliteit en lock-in"
  },
  {
   "id": "VNG-G09",
   "titel": "Exitplan vooraf geregeld",
   "type": "eis",
   "onderdeel": "overeenkomst",
   "adressaat": "dienstverlener",
   "levels": [
    "SEAL-2",
    "SEAL-3",
    "SEAL-4"
   ],
   "als": {
    "dienstmodel": [
     "saas",
     "paas",
     "iaas"
    ]
   },
   "basis": "baseline",
   "source": "handreiking-cloud",
   "locator": "bijlage 10, G09",
   "verified": true,
   "gibit": "art. 29 (Exit-plan, overstap, beperkte voortzetting)",
   "tekst": "Exit en migratie zijn vooraf contractueel geregeld, inclusief ondersteuning door de leverancier.",
   "uitleg": "Een exitplan maak je bij het begin, niet als het misgaat.",
   "bewijs": "Exitplan."
  },
  {
   "id": "VNG-S05",
   "titel": "Dienst blijft beschikbaar tijdens de exitfase",
   "type": "eis",
   "onderdeel": "overeenkomst",
   "adressaat": "dienstverlener",
   "levels": [
    "SEAL-3",
    "SEAL-4"
   ],
   "als": {
    "dienstmodel": "saas"
   },
   "basis": "baseline",
   "source": "handreiking-cloud",
   "locator": "bijlage 10, S05",
   "verified": true,
   "tekst": "De dienst blijft volledig beschikbaar tot de migratie naar een nieuwe leverancier is afgerond.",
   "uitleg": "Voorkomt dat de gemeente tijdens een overstap zonder systeem zit.",
   "bewijs": "Exitplan."
  },
  {
   "id": "GEZ-01",
   "titel": "Gegevens per deelnemer gescheiden en apart over te dragen",
   "type": "eis",
   "onderdeel": "pve",
   "adressaat": "dienstverlener",
   "levels": [
    "SEAL-1",
    "SEAL-2",
    "SEAL-3",
    "SEAL-4"
   ],
   "als": {
    "gezamenlijke_inkoop": true,
    "dienstmodel": [
     "saas",
     "paas",
     "iaas"
    ]
   },
   "basis": "baseline",
   "source": "handreiking-cloud",
   "locator": "bijlage 10, S01 en G07 (toegepast per deelnemer)",
   "verified": true,
   "tekst": "De gegevens van elke deelnemende organisatie zijn logisch gescheiden en kunnen per deelnemer worden geëxporteerd en overgedragen, zonder medewerking van de andere deelnemers.",
   "uitleg": "Bij een gezamenlijke inkoop moet één deelnemer kunnen uitstappen (bijvoorbeeld na een herindeling) zonder de anderen mee te slepen. Dit is een toepassing van twee VNG-eisen op de gezamenlijke situatie (eigen afleiding van het team).",
   "bewijs": "Beschrijving van het datamodel en de exportfunctie per tenant."
  },
  {
   "id": "VNG-S03",
   "titel": "Inzicht in subverwerkers en locaties",
   "type": "eis",
   "onderdeel": "pve",
   "adressaat": "dienstverlener",
   "levels": [
    "SEAL-2",
    "SEAL-3",
    "SEAL-4"
   ],
   "als": {
    "dienstmodel": "saas"
   },
   "basis": "baseline",
   "source": "handreiking-cloud",
   "locator": "bijlage 10, S03",
   "verified": true,
   "tekst": "De leverancier geeft een volledig overzicht van subverwerkers, hostingpartijen en de locaties waar gegevens worden opgeslagen en verwerkt.",
   "uitleg": "Ook als er geen persoonsgegevens zijn, wil je weten waar de registratie draait en wie erbij kan.",
   "bewijs": "Subverwerkerslijst met locaties."
  },
  {
   "id": "VNG-S09",
   "titel": "Wijzigingen in subverwerkers actief melden",
   "type": "eis",
   "onderdeel": "overeenkomst",
   "adressaat": "dienstverlener",
   "levels": [
    "SEAL-3",
    "SEAL-4"
   ],
   "als": {
    "dienstmodel": "saas"
   },
   "basis": "baseline",
   "source": "handreiking-cloud",
   "locator": "bijlage 10, S09",
   "verified": true,
   "tekst": "De leverancier meldt voorgenomen wijzigingen in subverwerkers en hostinglocaties vooraf aan de gemeente.",
   "uitleg": "Een overstap van de hoster naar een ander land of bedrijf mag niet ongemerkt gebeuren.",
   "bewijs": "Meldprocedure."
  },
  {
   "id": "KETEN-01",
   "titel": "Eisen gelden ook voor de hoster",
   "type": "eis",
   "onderdeel": "overeenkomst",
   "adressaat": "dienstverlener",
   "levels": [
    "SEAL-2",
    "SEAL-3",
    "SEAL-4"
   ],
   "als": {
    "hosting_door_derde": true
   },
   "basis": "referentie",
   "source": "ibd-plc",
   "locator": "Classificatieproces PLC, §2.2 Ketenpositie",
   "verified": true,
   "tekst": "De leverancier legt de eisen over locatie, beveiliging, back-up en exit ook op aan de partij die de dienst host, en toont dat aan.",
   "uitleg": "Een eis aan de leverancier raakt de hoster niet vanzelf. De IBD noemt dit de ketenpositie: hoe meer partijen in de keten, hoe meer je moet doorvragen.",
   "bewijs": "Overzicht van de keten met de doorgelegde afspraken."
  },
  {
   "id": "VNG-G11",
   "titel": "Data en dienstverlening onder EU-recht",
   "type": "eis",
   "onderdeel": "pve",
   "adressaat": "dienstverlener",
   "levels": [
    "SEAL-3",
    "SEAL-4"
   ],
   "als": {
    "dienstmodel": [
     "saas",
     "paas",
     "iaas"
    ]
   },
   "basis": "baseline",
   "source": "handreiking-cloud",
   "locator": "bijlage 10, G11",
   "verified": true,
   "tekst": "Gegevens en dienstverlening vallen onder EU-recht, of onder een aantoonbaar gelijkwaardig beschermingsniveau.",
   "uitleg": "Hoort bij SEAL-3: EU-recht is van toepassing en afdwingbaar.",
   "bewijs": "Beschrijving van de juridische structuur.",
   "kan_gunningscriterium": "EMVI3 Juridische soevereiniteit"
  },
  {
   "id": "VNG-G16",
   "titel": "Niet-EU-leveranciers alleen als er geen alternatief is",
   "type": "aandachtspunt",
   "adressaat": "gemeente",
   "levels": [
    "SEAL-3",
    "SEAL-4"
   ],
   "als": {
    "dienstmodel": [
     "saas",
     "paas",
     "iaas"
    ]
   },
   "basis": "baseline",
   "source": "handreiking-cloud",
   "locator": "bijlage 10, G16",
   "verified": true,
   "gevoelig": "herkomst",
   "tekst": "Niet als knock-out-eis opnemen. Weeg herkomst mee via EMVI3, of besluit vooraf, gemotiveerd in de aanbestedingsstukken, om ondernemers uit derde landen zonder handelsakkoord uit te sluiten.",
   "uitleg": "Een eis over de herkomst van de leverancier is juridisch gevoelig. Ondernemers uit landen met een handelsakkoord (GPA) hebben recht op gelijke toegang. Zie PIANOo, 'Aanbesteden en derde landen'.",
   "bewijs": "n.v.t."
  },
  {
   "id": "RES-01",
   "titel": "Bij een reseller liggen de eisen bij de softwaremaker en de hoster",
   "type": "aandachtspunt",
   "adressaat": "gemeente",
   "levels": [
    "SEAL-1",
    "SEAL-2",
    "SEAL-3",
    "SEAL-4"
   ],
   "als": {
    "rol_leverancier": "reseller"
   },
   "basis": "referentie",
   "source": "ibd-plc",
   "locator": "Classificatieproces PLC, §2.2 Ketenpositie",
   "verified": true,
   "tekst": "Vraag de reseller de voorwaarden van de producent te leveren, en beoordeel per nadere overeenkomst of het product een clouddienst is. Is dat zo, stel de eisen voor dat dienstmodel dan aan de producent of de hoster, via de reseller.",
   "uitleg": "Een reseller verkoopt licenties en draait niets. Eisen over data, locatie, back-up en exit raken hem niet. De IBD noemt dit de ketenpositie.",
   "bewijs": "n.v.t."
  },
  {
   "id": "VNG-G26",
   "titel": "Continuïteit en incidentafhandeling met responstijden",
   "type": "eis",
   "onderdeel": "overeenkomst",
   "adressaat": "dienstverlener",
   "levels": [
    "SEAL-1",
    "SEAL-2",
    "SEAL-3",
    "SEAL-4"
   ],
   "als": {
    "dienstmodel": [
     "saas",
     "paas",
     "iaas"
    ]
   },
   "basis": "baseline",
   "source": "handreiking-cloud",
   "locator": "bijlage 10, G26",
   "verified": true,
   "tekst": "Continuïteit en incidentafhandeling zijn contractueel geregeld, inclusief responstijden en hersteltijden.",
   "uitleg": "Basis voor elke dienst, en nodig om de wettelijke termijnen te halen.",
   "bewijs": "Continuïteitsplan en dienstverleningsovereenkomst."
  },
  {
   "id": "VNG-G32",
   "titel": "Inzicht in back-up en herstel",
   "type": "eis",
   "onderdeel": "pve",
   "adressaat": "dienstverlener",
   "levels": [
    "SEAL-1",
    "SEAL-2",
    "SEAL-3",
    "SEAL-4"
   ],
   "als": {
    "dienstmodel": [
     "saas",
     "paas",
     "iaas"
    ]
   },
   "basis": "baseline",
   "source": "handreiking-cloud",
   "locator": "bijlage 10, G32",
   "verified": true,
   "tekst": "De leverancier beschrijft hoe back-up en herstel zijn ingericht: frequentie, bewaartermijn, locatie en hersteltijd.",
   "uitleg": "De gemeente moet weten hoeveel gegevens ze kwijt kan raken en hoe lang herstel duurt.",
   "bewijs": "Beschrijving van back-up en herstel."
  },
  {
   "id": "VNG-G35",
   "titel": "Herstel aantoonbaar getest",
   "type": "eis",
   "onderdeel": "overeenkomst",
   "adressaat": "dienstverlener",
   "levels": [
    "SEAL-2",
    "SEAL-3",
    "SEAL-4"
   ],
   "als": {
    "continuiteit": [
     "midden",
     "hoog"
    ],
    "dienstmodel": [
     "saas",
     "paas",
     "iaas"
    ]
   },
   "basis": "baseline",
   "source": "handreiking-cloud",
   "locator": "bijlage 10, G35",
   "verified": true,
   "tekst": "De leverancier test het herstel van de dienst ten minste jaarlijks en deelt de uitkomst met de gemeente.",
   "uitleg": "Een back-up die nooit is teruggezet, is een hoop, geen garantie.",
   "bewijs": "Verklaring of rapport van de laatste hersteltest.",
   "kan_gunningscriterium": "EMVI6 Continuïteit en herstel"
  },
  {
   "id": "VNG-G29",
   "titel": "Geo-redundantie",
   "type": "eis",
   "onderdeel": "pve",
   "adressaat": "dienstverlener",
   "levels": [
    "SEAL-3",
    "SEAL-4"
   ],
   "als": {
    "continuiteit": "hoog",
    "dienstmodel": [
     "saas",
     "paas",
     "iaas"
    ]
   },
   "basis": "baseline",
   "source": "handreiking-cloud",
   "locator": "bijlage 10, G29",
   "verified": true,
   "tekst": "De dienst draait in ten minste twee geografisch gescheiden datacenters binnen de EU, met automatische uitwijk.",
   "uitleg": "Alleen nodig als een dag uitval niet acceptabel is. Anders is het duur en beperkt het de markt onnodig.",
   "bewijs": "Ontwerp voor noodherstel (DR)."
  },
  {
   "id": "GIBIT-39",
   "titel": "Continuïteit bij faillissement van de leverancier",
   "type": "eis",
   "onderdeel": "overeenkomst",
   "adressaat": "dienstverlener",
   "levels": [
    "SEAL-2",
    "SEAL-3",
    "SEAL-4"
   ],
   "als": {
    "dienstmodel": "saas"
   },
   "basis": "contract",
   "source": "gibit",
   "locator": "GIBIT 2025, art. 39 (Waarborgen continuïteit); vgl. VNG bijlage 10, S10 (escrow)",
   "verified": true,
   "gibit": "art. 39 (Waarborgen continuïteit)",
   "tekst": "De leverancier maakt op verzoek aanvullende afspraken om het continuïteitsrisico bij faillissement te beperken, zoals data-escrow, een borgstelling door een derde, of een regeling waarmee een derde de dienst kan overnemen.",
   "uitleg": "Bij een kleine markt en een wettelijke registratie wil je niet afhankelijk zijn van het voortbestaan van één bedrijf.",
   "bewijs": "Escrowregeling of een vergelijkbare afspraak."
  },
  {
   "id": "BEV-01",
   "titel": "Informatiebeveiliging aantoonbaar",
   "type": "eis",
   "onderdeel": "pve",
   "adressaat": "dienstverlener",
   "levels": [
    "SEAL-1",
    "SEAL-2",
    "SEAL-3",
    "SEAL-4"
   ],
   "als": {},
   "basis": "contract",
   "source": "gibit",
   "locator": "GIBIT 2025, art. 32 (Informatiebeveiliging) en art. 38 (Periodieke derdenverklaring); dit is het bewijs bij inschrijving, de GIBIT regelt de verplichting tijdens het contract",
   "verified": true,
   "tekst": "De leverancier toont aan dat zijn informatiebeveiliging is ingericht volgens ISO/IEC 27001 of een gelijkwaardige norm.",
   "uitleg": "Vraag 'of gelijkwaardig' en accepteer ander bewijs. Een certificaat is voor een kleine leverancier duur; de Gids Proportionaliteit vraagt alternatieven toe te laten.",
   "bewijs": "ISO/IEC 27001-certificaat met een passende scope.",
   "alternatief_bewijs": "ISAE 3402 type II- of SOC 2-verklaring; of een onderbouwde eigen verklaring (IBD PLC: volstaat bij een lager borgingsniveau)."
  },
  {
   "id": "GIBIT-25",
   "titel": "Software Bill of Materials (SBOM)",
   "type": "eis",
   "onderdeel": "overeenkomst",
   "adressaat": "softwaremaker",
   "levels": [
    "SEAL-3",
    "SEAL-4"
   ],
   "als": {},
   "basis": "contract",
   "source": "gibit",
   "locator": "GIBIT 2025, art. 25",
   "verified": true,
   "gibit": "art. 25 (Software Bill of Materials)",
   "tekst": "De leverancier onderhoudt een SBOM van de geleverde software en stelt die kosteloos beschikbaar.",
   "uitleg": "Laat zien welke onderdelen van derden in de software zitten, zodat je bij een kwetsbaarheid snel weet of je geraakt bent.",
   "bewijs": "SBOM."
  },
  {
   "id": "GIBIT-26",
   "titel": "Overname van de leverancier",
   "type": "eis",
   "onderdeel": "overeenkomst",
   "adressaat": "dienstverlener",
   "levels": [
    "SEAL-3",
    "SEAL-4"
   ],
   "als": {},
   "basis": "contract",
   "source": "gibit",
   "locator": "GIBIT 2025, art. 26.1",
   "verified": true,
   "gibit": "art. 26 (Overname van onderneming)",
   "tekst": "Na een overname van de leverancier blijft de leverancier aan alle contractuele eisen voldoen, en blijft de continuïteit geborgd.",
   "uitleg": "Een overname door een partij buiten de EU kan de afspraken over locatie en zeggenschap ongemerkt veranderen.",
   "bewijs": "n.v.t. (contractbepaling)"
  },
  {
   "id": "VNG-S04",
   "titel": "Toegang van de leverancier beperkt, gecontroleerd en gelogd",
   "type": "eis",
   "onderdeel": "pve",
   "adressaat": "dienstverlener",
   "levels": [
    "SEAL-2",
    "SEAL-3",
    "SEAL-4"
   ],
   "als": {
    "beheertoegang_leverancier": true,
    "dienstmodel": "saas"
   },
   "basis": "baseline",
   "source": "handreiking-cloud",
   "locator": "bijlage 10, S04",
   "verified": true,
   "tekst": "Toegang van de leverancier tot gegevens van de organisatie is beperkt tot wat nodig is, vooraf geautoriseerd en wordt gelogd. De organisatie kan de logging inzien.",
   "uitleg": "Wie beheertoegang heeft, kan bij de gegevens. Dat moet uitzondering zijn, niet regel.",
   "bewijs": "Beschrijving van het toegangsmodel en de logging."
  },
  {
   "id": "SVB-O2",
   "titel": "Privileged access tot infrastructuurbeheer (PAM/PIM)",
   "type": "eis",
   "onderdeel": "pve",
   "adressaat": "hoster",
   "levels": [
    "SEAL-3",
    "SEAL-4"
   ],
   "als": {
    "beheertoegang_leverancier": true,
    "dienstmodel": [
     "paas",
     "iaas"
    ]
   },
   "basis": "referentie",
   "source": "svb-checklists",
   "locator": "checklist profiel B, O2 Privileged access tot infrastructuurbeheer (PAM/PIM)",
   "verified": false,
   "tekst": "Beheeraccounts met verhoogde rechten worden beheerd via privileged access management: persoonsgebonden, tijdelijk toegekend, met sterke authenticatie, en alle handelingen worden gelogd.",
   "uitleg": "Bij hosting en technisch beheer heeft de leverancier de sleutels van het hele landschap. In de SVB-checklist is dit een aansluitverplichting voor het hele landschap. De toetspunten zijn nog niet door het team nagelezen.",
   "bewijs": "Beschrijving van de PAM-inrichting en een voorbeeld van de logging."
  },
  {
   "id": "AI-01",
   "titel": "Geen training op gegevens van de gemeente",
   "type": "eis",
   "onderdeel": "pve",
   "adressaat": "dienstverlener",
   "levels": [
    "SEAL-2",
    "SEAL-3",
    "SEAL-4"
   ],
   "als": {
    "ai": true
   },
   "basis": "referentie",
   "source": "svb-maatregelenbibliotheek",
   "locator": "§4.6 profiel B; checklist profiel B, D1.5",
   "verified": true,
   "tekst": "Gegevens van de gemeente worden niet gebruikt om AI-modellen te trainen of te verbeteren. De locatie van de AI-verwerking en de bewaartermijn van in- en uitvoer zijn vastgelegd.",
   "uitleg": "Bij AI wil je weten wat er met je gegevens gebeurt, en waar.",
   "bewijs": "Contractbepaling en technische instellingen."
  },
  {
   "id": "EMVI-2",
   "titel": "Gunningscriterium: portabiliteit en lock-in",
   "type": "gunningscriterium",
   "adressaat": "dienstverlener",
   "levels": [
    "SEAL-2",
    "SEAL-3",
    "SEAL-4"
   ],
   "als": {
    "dienstmodel": [
     "saas",
     "paas",
     "iaas"
    ]
   },
   "basis": "baseline",
   "source": "handreiking-cloud",
   "locator": "bijlage 11, EMVI2",
   "verified": true,
   "tekst": "Beoordeeld worden: het gebruik van open standaarden, de volledigheid en bruikbaarheid van de data-export, en de reproduceerbaarheid van de dienst bij een andere aanbieder (score 1, 3 of 5).",
   "uitleg": "Beloont leveranciers die overstappen makkelijk maken, zonder iemand uit te sluiten.",
   "bewijs": "Plan van aanpak van de inschrijver."
  },
  {
   "id": "EMVI-6",
   "titel": "Gunningscriterium: continuïteit en herstel",
   "type": "gunningscriterium",
   "adressaat": "dienstverlener",
   "levels": [
    "SEAL-3",
    "SEAL-4"
   ],
   "als": {
    "continuiteit": [
     "midden",
     "hoog"
    ]
   },
   "basis": "baseline",
   "source": "handreiking-cloud",
   "locator": "bijlage 11, EMVI6",
   "verified": true,
   "tekst": "Beoordeeld worden: de continuïteitsarchitectuur, de herstelcapaciteit, en de testbaarheid en validatie daarvan (score 1, 3 of 5).",
   "uitleg": "Laat leveranciers laten zien hoe goed ze herstel geregeld hebben, in plaats van één oplossing voor te schrijven.",
   "bewijs": "Plan van aanpak van de inschrijver."
  },
  {
   "id": "VNG-P01",
   "titel": "Infrastructure as Code",
   "type": "eis",
   "onderdeel": "pve",
   "adressaat": "hoster",
   "levels": [
    "SEAL-2",
    "SEAL-3",
    "SEAL-4"
   ],
   "als": {
    "dienstmodel": [
     "paas",
     "iaas"
    ]
   },
   "basis": "baseline",
   "source": "handreiking-cloud",
   "locator": "bijlage 10, P01",
   "verified": true,
   "tekst": "De infrastructuur is beschreven als code en kan daarmee opnieuw worden opgebouwd, ook bij een andere aanbieder.",
   "uitleg": "Alleen zinvol als je zelf een platform of infrastructuur afneemt.",
   "bewijs": "Voorbeeld van de IaC."
  },
  {
   "id": "LOC-01",
   "titel": "Gegevens aantoonbaar binnen de EER",
   "type": "eis",
   "onderdeel": "pve",
   "adressaat": "dienstverlener",
   "levels": [
    "SEAL-1",
    "SEAL-2",
    "SEAL-3",
    "SEAL-4"
   ],
   "als": {
    "dienstmodel": [
     "saas",
     "paas",
     "iaas"
    ]
   },
   "basis": "baseline",
   "source": "ibd-plc",
   "locator": "Contracteisen PLC, H4 normatieve basisset, ketentransparantie (locatie dataverwerking EER)",
   "verified": true,
   "tekst": "De locatie waar de leverancier gegevens verwerkt en opslaat ligt aantoonbaar binnen de Europese Economische Ruimte. De leverancier meldt een wijziging van locatie vooraf aan de gemeente.",
   "uitleg": "De IBD zet dit in de basisset voor alle leveranciers, maar de GIBIT regelt het niet standaard: je moet het zelf opnemen. De AVG verbiedt opslag buiten de EU niet; dit is dus een eis aan de locatie, geen eis aan de herkomst van de leverancier. DICTU, CADA en ABRO rekenen ook metadata, telemetrie en logs mee; wil je dat, scherp de tekst dan aan.",
   "bewijs": "Beschrijving van de locaties van opslag en verwerking, inclusief hostingpartijen."
  },
  {
   "id": "KEY-01",
   "titel": "Gunningscriterium: wie beheert de sleutels",
   "type": "gunningscriterium",
   "adressaat": "dienstverlener",
   "levels": [
    "SEAL-3",
    "SEAL-4"
   ],
   "als": {
    "dienstmodel": [
     "saas",
     "paas",
     "iaas"
    ]
   },
   "basis": "referentie",
   "source": "dictu-toetsingsinstrument",
   "locator": "5.2.2 Technische toegangsbeveiliging",
   "verified": true,
   "tekst": "Beoordeeld wordt hoe de cryptografische sleutels worden beheerd: door de leverancier, met eigen sleutels van de gemeente (BYOK), met een externe HSM onder controle van de gemeente, of zo dat sleutels de leverancier nooit bereiken (HYOK, met confidential computing).",
   "uitleg": "Het rijksbrede cloudbeleid zegt dat bij vertrouwelijke gegevens het sleutelbeheer bij voorkeur niet bij de cloudleverancier ligt. 'Bij voorkeur' is geen eis, dus beloon je het met punten.",
   "bewijs": "Beschrijving van de sleutelarchitectuur."
  },
  {
   "id": "ABRO-01",
   "titel": "Gerubriceerde gegevens blijven in Nederland of de EER",
   "type": "eis",
   "onderdeel": "pve",
   "adressaat": "dienstverlener",
   "levels": [
    "SEAL-3",
    "SEAL-4"
   ],
   "als": {
    "gerubriceerd": true,
    "dienstmodel": [
     "saas",
     "paas",
     "iaas"
    ]
   },
   "basis": "referentie",
   "source": "abro",
   "locator": "H5, 5.1.4 en 5.1.5",
   "verified": true,
   "tekst": "Gegevens van de gemeente, inclusief metadata en telemetrie, blijven at-rest, in-transit en in-use in Nederland of, na goedkeuring door de gemeente, in de EER. Beheer en onderhoud vinden plaats binnen de EER.",
   "uitleg": "De ABRO geldt voor het Rijk en alleen bij opdrachten die de nationale veiligheid raken. Voor gerubriceerde gegevens is ze een bruikbare referentie.",
   "bewijs": "Beschrijving van locaties van opslag, verwerking en beheer."
  },
  {
   "id": "ABRO-02",
   "titel": "Sleutelbeheer door de gemeente of een derde partij",
   "type": "eis",
   "onderdeel": "pve",
   "adressaat": "dienstverlener",
   "levels": [
    "SEAL-3",
    "SEAL-4"
   ],
   "als": {
    "gerubriceerd": true,
    "dienstmodel": [
     "saas",
     "paas",
     "iaas"
    ]
   },
   "basis": "referentie",
   "source": "abro",
   "locator": "H5, 5.4.1",
   "verified": true,
   "tekst": "De dienst ondersteunt sleutelbeheer dat volledig door de gemeente wordt uitgevoerd, of dat de gemeente door een andere partij dan de leverancier kan laten uitvoeren.",
   "uitleg": "Bij gerubriceerde gegevens is sleutelbeheer bij de leverancier niet genoeg.",
   "bewijs": "Beschrijving van de sleutelarchitectuur."
  },
  {
   "id": "JUR-01",
   "titel": "Verzoeken van autoriteiten buiten de EU melden en aanvechten",
   "type": "eis",
   "onderdeel": "overeenkomst",
   "adressaat": "dienstverlener",
   "levels": [
    "SEAL-3",
    "SEAL-4"
   ],
   "als": {
    "jurisdictie_keten": true
   },
   "basis": "referentie",
   "source": "dictu-toetsingsinstrument",
   "locator": "5.2.3 Juridische toegangsbeveiliging (niveau 3 en 4)",
   "verified": true,
   "tekst": "De leverancier meldt elk verzoek van een autoriteit buiten de EU/EER om gegevens van de gemeente te verstrekken of er toegang toe te geven, voor zover de wet dat toestaat, en vecht zo'n verzoek aan voor zover de wet dat toelaat.",
   "uitleg": "Dit werkt ongeacht wie de leverancier is, en vraagt dus niets over herkomst. De wet steunt het: AVG art. 48 (persoonsgegevens) en Data Act art. 32 (andere gegevens) laten overdracht op bevel van een derde land alleen toe op grond van een verdrag.",
   "bewijs": "Contractbepaling en de interne procedure van de leverancier."
  },
  {
   "id": "JUR-02",
   "titel": "Leg per schakel in de keten de jurisdictie vast",
   "type": "aandachtspunt",
   "adressaat": "gemeente",
   "levels": [
    "SEAL-2",
    "SEAL-3",
    "SEAL-4"
   ],
   "als": {
    "jurisdictie_keten": true
   },
   "basis": "referentie",
   "source": "svb-checklists",
   "locator": "Voorvraag J, jurisdictie en zeggenschap",
   "verified": true,
   "tekst": "Stel per schakel (leverancier, moeder, kritieke onderaannemer, control plane, support, sleutelbeheer) vast of die onder recht buiten de EU/EER valt. De uitkomst is één van vier: maatregelen volstaan; uitzondering met acceptatie van het restrisico; herplaatsing, scheiding of alternatief; niet passend voor het profiel.",
   "uitleg": "De SVB behandelt jurisdictie als voorvraag, vóór de maatregelen: sommige combinaties kun je niet met maatregelen oplossen. De SVB-bron is een concept.",
   "bewijs": "n.v.t."
  },
  {
   "id": "KRIT-01",
   "titel": "Kritieke processen en jurisdictie buiten de EU",
   "type": "aandachtspunt",
   "adressaat": "gemeente",
   "levels": [
    "SEAL-2",
    "SEAL-3",
    "SEAL-4"
   ],
   "als": {
    "kritieke_entiteit": true
   },
   "basis": "referentie",
   "source": "rijks-cloudbeleid",
   "locator": "§4.3 Kritieke of Essentiële Entiteiten",
   "verified": true,
   "gevoelig": "herkomst",
   "tekst": "Het rijksbrede cloudbeleid raadt af om voor het primaire proces diensten af te nemen van een leverancier die (deels) onder een jurisdictie buiten de EU/EER valt. Voor gemeenten is dit geen verplichting: weeg het mee in de risicoanalyse en leg de keuze vast met een motivering.",
   "uitleg": "Een eis aan de herkomst van de leverancier is juridisch gevoelig. Vertaal het liever naar functionele eisen (melden en aanvechten, sleutelbeheer, Europese fall-back) of een gunningscriterium.",
   "bewijs": "n.v.t."
  },
  {
   "id": "BBN-01",
   "titel": "BBN2 en BBN3 en diensten buiten EU-recht",
   "type": "aandachtspunt",
   "adressaat": "gemeente",
   "levels": [
    "SEAL-2",
    "SEAL-3",
    "SEAL-4"
   ],
   "als": {
    "bbn": [
     "bbn2",
     "bbn3"
    ]
   },
   "basis": "baseline",
   "source": "handreiking-cloud",
   "locator": "§4.3 en bijlage 7, BBN2 en BBN3",
   "verified": true,
   "gevoelig": "herkomst",
   "tekst": "Volgens de VNG-handreiking is een dienst die niet onder EU-recht valt bij BBN3 niet toegestaan, en bij BBN2 alleen als het risico beheerst is en er een aantoonbaar migratiepad naar de EU is. Maak hier geen knock-out op herkomst van: vraag om de maatregelen en weeg het mee in het gunningscriterium.",
   "uitleg": "De BBN bepaalt in de VNG-matrix welke eisen vereist of gewenst zijn. Een gemeente die van de handreiking afwijkt, motiveert dat.",
   "bewijs": "n.v.t."
  },
  {
   "id": "PERS-01",
   "titel": "Beheer met toegang tot gegevens vanuit de EER en onder EU-recht",
   "type": "eis",
   "onderdeel": "overeenkomst",
   "adressaat": "dienstverlener",
   "levels": [
    "SEAL-3",
    "SEAL-4"
   ],
   "als": {
    "beheertoegang_leverancier": true
   },
   "basis": "referentie",
   "source": "dictu-toetsingsinstrument",
   "locator": "5.4.2, functioneel geherformuleerd (zie bronnen/regels-informatie-naar-eis.md, herkomstladder, trede 1)",
   "verified": true,
   "tekst": "Beheerwerkzaamheden met toegang tot gegevens van de gemeente worden uitgevoerd vanuit de EER door personeel dat onder EU-recht werkt. De leverancier legt vast dat een autoriteit buiten de EU/EER hem niet kan dwingen beheertoegang te verlenen, en meldt uitzonderingen vooraf.",
   "uitleg": "DICTU vraagt uitsluitend EU-burgers. Dat is een eis aan de herkomst van personen en is juridisch riskant. Dit is het effect waar het om gaat, zonder naar nationaliteit te vragen.",
   "bewijs": "Beschrijving van de beheerorganisatie en de locaties van beheer."
  },
  {
   "id": "PERS-02",
   "titel": "Gunningscriterium: Europees beheerpersoneel",
   "type": "gunningscriterium",
   "adressaat": "dienstverlener",
   "levels": [
    "SEAL-3",
    "SEAL-4"
   ],
   "als": {
    "beheertoegang_leverancier": true
   },
   "basis": "referentie",
   "source": "dictu-toetsingsinstrument",
   "locator": "5.4.2 Exclusief Europees personeel (niveau 3 tot 5)",
   "verified": true,
   "gevoelig": "herkomst",
   "tekst": "Beoordeeld wordt welk deel van het beheer met privileged access wordt uitgevoerd door personeel in dienst van een EU-entiteit, werkend vanuit Europa, en of dat is geaudit.",
   "uitleg": "De herkomst van personeel mag als gunningscriterium meetellen, als knock-out is het riskant.",
   "bewijs": "Beschrijving van de beheerorganisatie."
  },
  {
   "id": "BIO-EXIT",
   "titel": "Exitstrategie in elk contract",
   "type": "eis",
   "onderdeel": "overeenkomst",
   "adressaat": "dienstverlener",
   "levels": [
    "SEAL-1",
    "SEAL-2",
    "SEAL-3",
    "SEAL-4"
   ],
   "als": {
    "rol_leverancier": [
     "dienstverlener",
     "softwaremaker"
    ]
   },
   "basis": "baseline",
   "source": "bio2",
   "locator": "BIO2 v1.3, overheidsmaatregel 5.20.06",
   "verified": true,
   "tekst": "Het contract bevat een uitgewerkte exitstrategie: welke gegevens, configuratie en documentatie bij het einde worden overgedragen, in welk formaat, binnen welke termijn, en welke medewerking de leverancier daarbij verleent.",
   "uitleg": "De BIO2 maakt een uitgewerkte exitstrategie een vast onderdeel van elk contract, ongeacht het niveau of het dienstmodel. Bij een clouddienst vanaf SEAL-2 vult VNG-G09 dit verder in; met de GIBIT activeer je art. 29 met de IBD-brief B.",
   "bewijs": "Exitstrategie als bijlage bij de overeenkomst."
  },
  {
   "id": "AUDIT-01",
   "titel": "Periodiek auditrecht, ook zonder aanleiding",
   "type": "eis",
   "onderdeel": "overeenkomst",
   "adressaat": "dienstverlener",
   "levels": [
    "SEAL-2",
    "SEAL-3",
    "SEAL-4"
   ],
   "als": {
    "rol_leverancier": [
     "dienstverlener",
     "softwaremaker"
    ]
   },
   "basis": "baseline",
   "source": "bio2",
   "locator": "BIO2 v1.3, overheidsmaatregel 5.20.04; vgl. GIBIT 2025 art. 28.3 en IBD GIBIT-activeringstemplates PLC v1.0, brief D",
   "verified": true,
   "tekst": "Opdrachtgever mag ten minste jaarlijks de naleving van de beveiligingsverplichtingen laten controleren door een onafhankelijke deskundige, zonder dat daarvoor gerede twijfel over de nakoming nodig is. De leverancier verleent daaraan medewerking.",
   "uitleg": "De BIO2 vraagt dat je zelf kunt controleren, ook ter validatie van wat de leverancier rapporteert. GIBIT art. 28.3 staat een controle pas toe bij gerede twijfel of een gerechtvaardigd belang. De GIBIT dekt dit dus maar deels: neem het ook met de GIBIT als eigen bepaling op. De IBD heeft hiervoor brief D.",
   "bewijs": "Auditclausule in de overeenkomst."
  },
  {
   "id": "AUDIT-02",
   "titel": "Auditrecht per kwartaal bij toegang tot een bronsysteem of het BSN",
   "type": "eis",
   "onderdeel": "overeenkomst",
   "adressaat": "dienstverlener",
   "levels": [
    "SEAL-2",
    "SEAL-3",
    "SEAL-4"
   ],
   "als": {
    "bronsysteem_toegang": true
   },
   "basis": "referentie",
   "source": "ibd-plc",
   "locator": "Register leveranciersclassificatie PLC v1.0, legenda (ketenpositie, borgingsniveau 3); GIBIT-activeringstemplates PLC v1.0, brief D",
   "verified": true,
   "tekst": "Opdrachtgever mag ieder kwartaal de naleving van de beveiligingsverplichtingen laten controleren door een onafhankelijke deskundige, zonder dat daarvoor gerede twijfel nodig is.",
   "uitleg": "Een leverancier met directe toegang tot een bronsysteem of het BSN, of die een single point of failure is, heeft volgens de IBD een kritieke ketenpositie. Dan hoort een zwaarder borgingsniveau, met een audit per kwartaal in plaats van jaarlijks.",
   "bewijs": "Auditclausule in de overeenkomst."
  },
  {
   "id": "GIBIT-NORM",
   "titel": "Verklaar de beveiligingsnormen van toepassing",
   "type": "aandachtspunt",
   "adressaat": "gemeente",
   "levels": [
    "SEAL-1",
    "SEAL-2",
    "SEAL-3",
    "SEAL-4"
   ],
   "als": {
    "gibit": true
   },
   "basis": "contract",
   "source": "gibit",
   "locator": "GIBIT 2025 art. 8.1 en 32.1; Toelichting per artikel bij art. 8",
   "verified": true,
   "tekst": "Noem in de overeenkomst welke normen voor informatiebeveiliging gelden (bijvoorbeeld de Gemeentelijke ICT-kwaliteitsnormen of de BIO2).",
   "uitleg": "Sinds de GIBIT 2025 gelden de Gemeentelijke ICT-kwaliteitsnormen alleen als partijen ze kiezen. Art. 32.1 laat de leverancier instaan voor 'de normen uit art. 8.1': noem je geen normen, dan is die bepaling leeg."
  },
  {
   "id": "LOOP-01",
   "titel": "Korte looptijd bij weinig alternatieven",
   "type": "aandachtspunt",
   "adressaat": "gemeente",
   "levels": [
    "SEAL-1",
    "SEAL-2",
    "SEAL-3",
    "SEAL-4"
   ],
   "als": {
    "vervangbaarheid": "laag"
   },
   "basis": "referentie",
   "source": "quickscan-soevereiniteit",
   "locator": "VNG, 'Digitale autonomie: wat kunnen gemeenten nu al doen?' (8 juli 2026), onder 'Gebruik inkoop als strategisch instrument'",
   "verified": true,
   "tekst": "Kies een korte basislooptijd met opties tot verlenging, en leg vast op welke momenten je de keuze voor deze leverancier heroverweegt.",
   "uitleg": "De VNG raadt aan terughoudend te zijn met lange looptijden, zodat er ruimte blijft om over te stappen. Dat weegt het zwaarst als er weinig alternatieven zijn."
  },
  {
   "id": "FUNC-01",
   "titel": "Nieuwe functies met gegevensdeling staan standaard uit",
   "type": "eis",
   "onderdeel": "overeenkomst",
   "adressaat": "dienstverlener",
   "levels": [
    "SEAL-2",
    "SEAL-3",
    "SEAL-4"
   ],
   "als": {
    "dienstmodel": "saas"
   },
   "basis": "referentie",
   "source": "vng-position-paper-digitale-autonomie",
   "locator": "Position paper digitale autonomie (okt 2025), §5 'Strategische keuzes'",
   "verified": true,
   "tekst": "Nieuwe functies die gegevens van opdrachtgever naar andere verwerkers of AI-diensten sturen, staan standaard uit. De leverancier kondigt ze vooraf aan en zet ze alleen aan na schriftelijke toestemming van opdrachtgever.",
   "uitleg": "De VNG noemt als concreet risico dat ongewenste functies, zoals generatieve AI, worden uitgerold zonder dat de gemeente daarvoor kiest. Zo houd je die keuze zelf.",
   "bewijs": "Bepaling in de overeenkomst; beschrijving van het releasebeleid."
  },
  {
   "id": "AUT-01",
   "titel": "Uitgewerkt exitplan met datamigratie en export van configuratie",
   "type": "eis",
   "onderdeel": "overeenkomst",
   "adressaat": "dienstverlener",
   "levels": [
    "SEAL-2",
    "SEAL-3",
    "SEAL-4"
   ],
   "als": {
    "portabiliteit": "laag"
   },
   "basis": "referentie",
   "source": "ibd-plc",
   "locator": "Contracteisen PLC, §6.3 borgingsniveau 3; Introductie PLC, §9.4.1 en tabel 6",
   "verified": true,
   "gibit": "art. 29 (Exit-plan, overstap, beperkte voortzetting)",
   "tekst": "De leverancier stelt een uitgewerkt exitplan op, inclusief datamigratie en export van de configuratie, en werkt mee aan de uitvoering ervan.",
   "uitleg": "Bij lage portabiliteit (eigen formaten, geen standaard export) is een plan op papier niet genoeg: het moet ook de configuratie bevatten.",
   "bewijs": "Exitplan met de te migreren gegevens en de te exporteren configuratie."
  },
  {
   "id": "AUT-02",
   "titel": "Escrow ook van configuraties en sleutels",
   "type": "eis",
   "onderdeel": "overeenkomst",
   "adressaat": "dienstverlener",
   "levels": [
    "SEAL-3",
    "SEAL-4"
   ],
   "als": {
    "vervangbaarheid": "laag"
   },
   "basis": "referentie",
   "source": "ibd-plc",
   "locator": "Contracteisen PLC, §6.3 borgingsniveau 3; Introductie PLC, §9.4.2 en tabel 7",
   "verified": true,
   "tekst": "Naast de broncode zijn ook de configuraties en de encryptiesleutels die de gemeente nodig heeft om de dienst voort te zetten, onder een escrow-regeling gebracht.",
   "uitleg": "Als er geen reëel alternatief is, moet je bij een faillissement of overname kunnen doorwerken. GIBIT art. 39 noemt data-escrow, maar geen escrow van broncode, configuraties of sleutels, en art. 29.5 sluit afgifte van broncode bij de overstap uit. Neem dit daarom altijd als eigen eis op.",
   "bewijs": "Escrow-overeenkomst met de inhoud."
  },
  {
   "id": "APP-01",
   "titel": "Gegevens van verbonden apparaten toegankelijk voor de gemeente",
   "type": "eis",
   "onderdeel": "pve",
   "adressaat": "softwaremaker",
   "levels": [
    "SEAL-1",
    "SEAL-2",
    "SEAL-3",
    "SEAL-4"
   ],
   "als": {
    "verbonden_apparaten": true
   },
   "basis": "wet",
   "source": "data-act",
   "locator": "art. 3 lid 1 en lid 2",
   "verified": true,
   "tekst": "De apparaten en bijbehorende diensten stellen de gegevens die ze genereren, met de metagegevens die nodig zijn om ze te gebruiken, standaard, kosteloos, veilig en in een gestructureerd, machineleesbaar formaat beschikbaar aan de gemeente. De verkoper vermeldt vooraf type, formaat en geraamd volume van die gegevens, en hoe de gemeente ze kan raadplegen of opvragen.",
   "uitleg": "De Data Act verplicht dit voor verbonden producten. Zonder deze eis zit je vast aan de leverancier voor je eigen sensorgegevens.",
   "bewijs": "Productbeschrijving met de gegevensverstrekking, en de voorafgaande informatie van de verkoper."
  },
  {
   "id": "DICTU-5.1.1",
   "titel": "Vestiging (juridisch)",
   "adressaat": "dienstverlener",
   "als": {
    "dienstmodel": [
     "saas",
     "paas",
     "iaas"
    ]
   },
   "basis": "referentie",
   "source": "dictu-toetsingsinstrument",
   "locator": "H5, criterium 5.1.1",
   "thema": "Eigendom, zeggenschap, change of control",
   "verified": false,
   "kandidaat": true,
   "tekst": "Zit de uiteindelijke moedermaatschappij juridisch in de EU/EER/EFTA, met het hoofdkantoor daar? Beoordeel op de schaal 1-5 van DICTU; niveau 4-5: 4: moeder en hoofdkantoor in de EU; 5: idem plus een vestiging in NL.",
   "uitleg": "Kandidaat uit het DICTU-toetsingsinstrument (rijksinstrument voor clouddiensten, samengevat). DICTU geeft schalen, geen eisteksten. Dit criterium gaat over de herkomst van de onderneming of het personeel: alleen als gunningscriterium, of functioneel formuleren (zie pianoo-derde-landen).",
   "bewijs": "Beantwoording van de leidende vraag met onderbouwing.",
   "type": "gunningscriterium",
   "levels": [
    "SEAL-3",
    "SEAL-4"
   ],
   "gevoelig": "herkomst"
  },
  {
   "id": "DICTU-5.1.2",
   "titel": "Zeggen- en eigenaarschap (juridisch)",
   "adressaat": "dienstverlener",
   "als": {
    "dienstmodel": [
     "saas",
     "paas",
     "iaas"
    ]
   },
   "basis": "referentie",
   "source": "dictu-toetsingsinstrument",
   "locator": "H5, criterium 5.1.2",
   "thema": "Eigendom, zeggenschap, change of control",
   "verified": false,
   "kandidaat": true,
   "tekst": "Is de aanbieder de jure én de facto vrij van niet-EU-controle? Beoordeel op de schaal 1-5 van DICTU; niveau 4-5: 4: meerderheid EU; 5: volledig EU.",
   "uitleg": "Kandidaat uit het DICTU-toetsingsinstrument (rijksinstrument voor clouddiensten, samengevat). DICTU geeft schalen, geen eisteksten. Dit criterium gaat over de herkomst van de onderneming of het personeel: alleen als gunningscriterium, of functioneel formuleren (zie pianoo-derde-landen).",
   "bewijs": "Beantwoording van de leidende vraag met onderbouwing.",
   "type": "gunningscriterium",
   "levels": [
    "SEAL-3",
    "SEAL-4"
   ],
   "gevoelig": "herkomst"
  },
  {
   "id": "DICTU-5.1.3",
   "titel": "Toepasselijk recht (juridisch)",
   "adressaat": "dienstverlener",
   "als": {
    "dienstmodel": [
     "saas",
     "paas",
     "iaas"
    ]
   },
   "basis": "referentie",
   "source": "dictu-toetsingsinstrument",
   "locator": "H5, criterium 5.1.3",
   "thema": "Overig",
   "verified": false,
   "kandidaat": true,
   "tekst": "Beschermd tegen extraterritoriale wetgeving (CLOUD Act, FISA 702)? Beoordeel op de schaal 1-5 van DICTU; niveau 4-5: Binair: 1 of 5. Een \"harde randvoorwaarde\".",
   "uitleg": "Kandidaat uit het DICTU-toetsingsinstrument (rijksinstrument voor clouddiensten, samengevat). DICTU geeft schalen, geen eisteksten. Dit criterium gaat over de herkomst van de onderneming of het personeel: alleen als gunningscriterium, of functioneel formuleren (zie pianoo-derde-landen).",
   "bewijs": "Beantwoording van de leidende vraag met onderbouwing.",
   "type": "gunningscriterium",
   "levels": [
    "SEAL-3",
    "SEAL-4"
   ],
   "gevoelig": "herkomst"
  },
  {
   "id": "DICTU-5.2.1",
   "titel": "Data residency (data en ai)",
   "adressaat": "dienstverlener",
   "als": {
    "dienstmodel": [
     "saas",
     "paas",
     "iaas"
    ]
   },
   "basis": "referentie",
   "source": "dictu-toetsingsinstrument",
   "locator": "H5, criterium 5.2.1",
   "thema": "Datalocatie EU/EER",
   "verified": false,
   "kandidaat": true,
   "tekst": "Alle klantdata, inclusief back-ups, metadata en logs, alleen in de EU? Beoordeel op de schaal 1-5 van DICTU; niveau 4-5: 4: alles in de EU, ook geen transfer voor analytics of training; 5: idem plus de keuze voor lokale opslag.",
   "uitleg": "Kandidaat uit het DICTU-toetsingsinstrument (rijksinstrument voor clouddiensten, samengevat). DICTU geeft schalen, geen eisteksten.",
   "bewijs": "Beantwoording van de leidende vraag met onderbouwing.",
   "type": "eis",
   "onderdeel": "pve",
   "levels": [
    "SEAL-4"
   ],
   "wens": [
    "SEAL-2",
    "SEAL-3"
   ]
  },
  {
   "id": "DICTU-5.2.2",
   "titel": "Technische toegangsbeveiliging (data en ai)",
   "adressaat": "dienstverlener",
   "als": {
    "dienstmodel": [
     "saas",
     "paas",
     "iaas"
    ]
   },
   "basis": "referentie",
   "source": "dictu-toetsingsinstrument",
   "locator": "H5, criterium 5.2.2",
   "thema": "Sleutelbeheer bij de klant",
   "verified": false,
   "kandidaat": true,
   "tekst": "Is onversleutelde data technisch voor niemand toegankelijk, ook niet voor de aanbieder? Beoordeel op de schaal 1-5 van DICTU; niveau 4-5: 3: BYOK/CMK; 4: externe HSM onder klantcontrole; 5: HYOK plus confidential computing.",
   "uitleg": "Kandidaat uit het DICTU-toetsingsinstrument (rijksinstrument voor clouddiensten, samengevat). DICTU geeft schalen, geen eisteksten.",
   "bewijs": "Beantwoording van de leidende vraag met onderbouwing.",
   "type": "eis",
   "onderdeel": "pve",
   "levels": [
    "SEAL-4"
   ],
   "wens": [
    "SEAL-2",
    "SEAL-3"
   ]
  },
  {
   "id": "DICTU-5.2.3",
   "titel": "Juridische toegangsbeveiliging (data en ai)",
   "adressaat": "dienstverlener",
   "als": {
    "dienstmodel": [
     "saas",
     "paas",
     "iaas"
    ]
   },
   "basis": "referentie",
   "source": "dictu-toetsingsinstrument",
   "locator": "H5, criterium 5.2.3",
   "thema": "Datavorderingen betwisten en melden",
   "verified": false,
   "kandidaat": true,
   "tekst": "Is de aanbieder verplicht niet-EU-verzoeken aan te vechten en te melden? Beoordeel op de schaal 1-5 van DICTU; niveau 4-5: 3: verplicht melden; 4: melden en weigeren; 5: idem plus doorverwijzen naar MLAT.",
   "uitleg": "Kandidaat uit het DICTU-toetsingsinstrument (rijksinstrument voor clouddiensten, samengevat). DICTU geeft schalen, geen eisteksten.",
   "bewijs": "Beantwoording van de leidende vraag met onderbouwing.",
   "type": "eis",
   "onderdeel": "pve",
   "levels": [
    "SEAL-4"
   ],
   "wens": [
    "SEAL-2",
    "SEAL-3"
   ]
  },
  {
   "id": "DICTU-5.3.1",
   "titel": "Interoperabiliteit en portabiliteit (technologie)",
   "adressaat": "dienstverlener",
   "als": {
    "dienstmodel": [
     "saas",
     "paas",
     "iaas"
    ]
   },
   "basis": "referentie",
   "source": "dictu-toetsingsinstrument",
   "locator": "H5, criterium 5.3.1",
   "thema": "Data-export en portabiliteit",
   "verified": false,
   "kandidaat": true,
   "tekst": "Gebouwd op open standaarden, zodat je kunt wisselen of meerdere aanbieders gebruiken? Beoordeel op de schaal 1-5 van DICTU; niveau 4-5: 4: alles open standaarden; 5: de meest gangbare.",
   "uitleg": "Kandidaat uit het DICTU-toetsingsinstrument (rijksinstrument voor clouddiensten, samengevat). DICTU geeft schalen, geen eisteksten.",
   "bewijs": "Beantwoording van de leidende vraag met onderbouwing.",
   "type": "eis",
   "onderdeel": "pve",
   "levels": [
    "SEAL-4"
   ],
   "wens": [
    "SEAL-2",
    "SEAL-3"
   ]
  },
  {
   "id": "DICTU-5.3.2",
   "titel": "Open source (technologie)",
   "adressaat": "dienstverlener",
   "als": {
    "dienstmodel": [
     "saas",
     "paas",
     "iaas"
    ]
   },
   "basis": "referentie",
   "source": "dictu-toetsingsinstrument",
   "locator": "H5, criterium 5.3.2",
   "thema": "Open source en broncode",
   "verified": false,
   "kandidaat": true,
   "tekst": "Zijn de kerncomponenten open source? Beoordeel op de schaal 1-5 van DICTU; niveau 4-5: 4: volledig open source met actieve communities; 5: idem plus grote bijdrager.",
   "uitleg": "Kandidaat uit het DICTU-toetsingsinstrument (rijksinstrument voor clouddiensten, samengevat). DICTU geeft schalen, geen eisteksten.",
   "bewijs": "Beantwoording van de leidende vraag met onderbouwing.",
   "type": "gunningscriterium",
   "levels": [
    "SEAL-2",
    "SEAL-3",
    "SEAL-4"
   ]
  },
  {
   "id": "DICTU-5.3.3",
   "titel": "Softwaretransparantie (technologie)",
   "adressaat": "dienstverlener",
   "als": {
    "dienstmodel": [
     "saas",
     "paas",
     "iaas"
    ]
   },
   "basis": "referentie",
   "source": "dictu-toetsingsinstrument",
   "locator": "H5, criterium 5.3.3",
   "thema": "Escrow en continuïteit bij faillissement",
   "verified": false,
   "kandidaat": true,
   "tekst": "Broncode van de kerntechnologie in te zien (publiek of via escrow)? Uitlegbaarheid van AI Beoordeel op de schaal 1-5 van DICTU; niveau 4-5: 3: broncode in te zien; 4: plus de supply chain traceerbaar; 5: plus reproduceerbaar en periodiek geaudit.",
   "uitleg": "Kandidaat uit het DICTU-toetsingsinstrument (rijksinstrument voor clouddiensten, samengevat). DICTU geeft schalen, geen eisteksten.",
   "bewijs": "Beantwoording van de leidende vraag met onderbouwing.",
   "type": "gunningscriterium",
   "levels": [
    "SEAL-2",
    "SEAL-3",
    "SEAL-4"
   ]
  },
  {
   "id": "DICTU-5.3.4",
   "titel": "Operationele omkeerbaarheid (technologie)",
   "adressaat": "dienstverlener",
   "als": {
    "dienstmodel": [
     "saas",
     "paas",
     "iaas"
    ]
   },
   "basis": "referentie",
   "source": "dictu-toetsingsinstrument",
   "locator": "H5, criterium 5.3.4",
   "thema": "Exit en migratieplan",
   "verified": false,
   "kandidaat": true,
   "tekst": "Kan een derde de dienst overnemen op basis van documentatie en ontwerp? Beoordeel op de schaal 1-5 van DICTU; niveau 4-5: 4: volledig overdraagbaar; 5: idem en getest.",
   "uitleg": "Kandidaat uit het DICTU-toetsingsinstrument (rijksinstrument voor clouddiensten, samengevat). DICTU geeft schalen, geen eisteksten.",
   "bewijs": "Beantwoording van de leidende vraag met onderbouwing.",
   "type": "eis",
   "onderdeel": "pve",
   "levels": [
    "SEAL-4"
   ],
   "wens": [
    "SEAL-2",
    "SEAL-3"
   ]
  },
  {
   "id": "DICTU-5.4.1",
   "titel": "EU-infrastructuur en control plane (operationeel)",
   "adressaat": "dienstverlener",
   "als": {
    "dienstmodel": [
     "saas",
     "paas",
     "iaas"
    ]
   },
   "basis": "referentie",
   "source": "dictu-toetsingsinstrument",
   "locator": "H5, criterium 5.4.1",
   "thema": "Control plane in de EU",
   "verified": false,
   "kandidaat": true,
   "tekst": "Datacenters, netwerk én control plane fysiek in de EU? Beoordeel op de schaal 1-5 van DICTU; niveau 4-5: 4: gegarandeerd volledig in de EU; 5: idem plus periodieke audit.",
   "uitleg": "Kandidaat uit het DICTU-toetsingsinstrument (rijksinstrument voor clouddiensten, samengevat). DICTU geeft schalen, geen eisteksten.",
   "bewijs": "Beantwoording van de leidende vraag met onderbouwing.",
   "type": "eis",
   "onderdeel": "pve",
   "levels": [
    "SEAL-4"
   ],
   "wens": [
    "SEAL-2",
    "SEAL-3"
   ]
  },
  {
   "id": "DICTU-5.4.2",
   "titel": "Exclusief Europees personeel (operationeel)",
   "adressaat": "dienstverlener",
   "als": {
    "dienstmodel": [
     "saas",
     "paas",
     "iaas"
    ]
   },
   "basis": "referentie",
   "source": "dictu-toetsingsinstrument",
   "locator": "H5, criterium 5.4.2",
   "thema": "Privileged access en personeel",
   "verified": false,
   "kandidaat": true,
   "tekst": "Al het beheer met privileged access door EU-burgers en -ingezetenen, in dienst van een EU-entiteit, werkend vanuit Europa? Beoordeel op de schaal 1-5 van DICTU; niveau 4-5: 3–4: 100% (uitzondering bij kritieke storingen); 5: idem plus audit.",
   "uitleg": "Kandidaat uit het DICTU-toetsingsinstrument (rijksinstrument voor clouddiensten, samengevat). DICTU geeft schalen, geen eisteksten. Dit criterium gaat over de herkomst van de onderneming of het personeel: alleen als gunningscriterium, of functioneel formuleren (zie pianoo-derde-landen).",
   "bewijs": "Beantwoording van de leidende vraag met onderbouwing.",
   "type": "gunningscriterium",
   "levels": [
    "SEAL-3",
    "SEAL-4"
   ],
   "gevoelig": "herkomst"
  },
  {
   "id": "DICTU-5.4.3",
   "titel": "Supply chain resilience (operationeel)",
   "adressaat": "dienstverlener",
   "als": {
    "dienstmodel": [
     "saas",
     "paas",
     "iaas"
    ]
   },
   "basis": "referentie",
   "source": "dictu-toetsingsinstrument",
   "locator": "H5, criterium 5.4.3",
   "thema": "Subverwerkers en keten",
   "verified": false,
   "kandidaat": true,
   "tekst": "Aantoonbare strategie tegen afhankelijkheid van niet-EU-hardware en -software? Beoordeel op de schaal 1-5 van DICTU; niveau 4-5: 4: gedocumenteerd en geaudit; 5: plus continuïteit voor een afgesproken termijn.",
   "uitleg": "Kandidaat uit het DICTU-toetsingsinstrument (rijksinstrument voor clouddiensten, samengevat). DICTU geeft schalen, geen eisteksten.",
   "bewijs": "Beantwoording van de leidende vraag met onderbouwing.",
   "type": "eis",
   "onderdeel": "pve",
   "levels": [
    "SEAL-4"
   ],
   "wens": [
    "SEAL-2",
    "SEAL-3"
   ]
  },
  {
   "id": "DICTU-5.5.1",
   "titel": "Training, certificering en screening (mens)",
   "adressaat": "dienstverlener",
   "als": {
    "dienstmodel": [
     "saas",
     "paas",
     "iaas"
    ]
   },
   "basis": "referentie",
   "source": "dictu-toetsingsinstrument",
   "locator": "H5, criterium 5.5.1",
   "thema": "Privileged access en personeel",
   "verified": false,
   "kandidaat": true,
   "tekst": "Is personeel met toegang tot kritieke systemen gescreend, gecertificeerd en getraind? Beoordeel op de schaal 1-5 van DICTU; niveau 4-5: 4: auditeerbaar; 5: periodiek geaudit.",
   "uitleg": "Kandidaat uit het DICTU-toetsingsinstrument (rijksinstrument voor clouddiensten, samengevat). DICTU geeft schalen, geen eisteksten.",
   "bewijs": "Beantwoording van de leidende vraag met onderbouwing.",
   "type": "eis",
   "onderdeel": "pve",
   "levels": [
    "SEAL-4"
   ],
   "wens": [
    "SEAL-2",
    "SEAL-3"
   ]
  },
  {
   "id": "DICTU-5.5.2",
   "titel": "Capaciteit en vaardigheden (mens)",
   "adressaat": "dienstverlener",
   "als": {
    "dienstmodel": [
     "saas",
     "paas",
     "iaas"
    ]
   },
   "basis": "referentie",
   "source": "dictu-toetsingsinstrument",
   "locator": "H5, criterium 5.5.2",
   "thema": "Overig",
   "verified": false,
   "kandidaat": true,
   "tekst": "Genoeg EU-capaciteit om zelf te bouwen, beheren en door te ontwikkelen? Beoordeel op de schaal 1-5 van DICTU; niveau 4-5: 4: een volwaardig EU-team; 5: plus lokale (NL) capaciteit.",
   "uitleg": "Kandidaat uit het DICTU-toetsingsinstrument (rijksinstrument voor clouddiensten, samengevat). DICTU geeft schalen, geen eisteksten. Dit criterium gaat over de herkomst van de onderneming of het personeel: alleen als gunningscriterium, of functioneel formuleren (zie pianoo-derde-landen).",
   "bewijs": "Beantwoording van de leidende vraag met onderbouwing.",
   "type": "gunningscriterium",
   "levels": [
    "SEAL-3",
    "SEAL-4"
   ],
   "gevoelig": "herkomst"
  },
  {
   "id": "IBD-B01",
   "titel": "Schriftelijke beveiligingsafspraken en GIBIT van toepassing",
   "type": "eis",
   "onderdeel": "overeenkomst",
   "adressaat": "dienstverlener",
   "levels": [
    "SEAL-1",
    "SEAL-2",
    "SEAL-3",
    "SEAL-4"
   ],
   "als": {
    "dienstmodel": [
     "saas",
     "paas",
     "iaas",
     "licentie"
    ],
    "rol_leverancier": [
     "dienstverlener",
     "softwaremaker"
    ]
   },
   "basis": "baseline",
   "source": "ibd-plc",
   "locator": "Contracteisen PLC v1.0 (28-09-2026), §4.1, domein Contractuele basis",
   "thema": "Beveiliging (basis)",
   "verified": false,
   "kandidaat": true,
   "tekst": "De GIBIT is van toepassing verklaard, beveiligingsafspraken zijn schriftelijk vastgelegd, en bij verwerking van persoonsgegevens is een verwerkersovereenkomst van toepassing.",
   "uitleg": "Kandidaat uit de IBD-contracteisen (samengevat door het team). Normatieve basisset: de wettelijke ondergrens (Cbw, BIO2, AVG, GIBIT) voor elke leverancier.",
   "bewijs": "Getekende overeenkomst met de verklaarde voorwaarden.",
   "gibit": "art. 2 (toepasselijkheid), art. 31 en art. 32"
  },
  {
   "id": "IBD-B02",
   "titel": "SBOM bijgehouden en kosteloos beschikbaar",
   "type": "eis",
   "onderdeel": "overeenkomst",
   "adressaat": "softwaremaker",
   "levels": [
    "SEAL-1",
    "SEAL-2",
    "SEAL-3",
    "SEAL-4"
   ],
   "als": {
    "dienstmodel": [
     "saas",
     "paas",
     "iaas",
     "licentie"
    ],
    "rol_leverancier": [
     "dienstverlener",
     "softwaremaker"
    ]
   },
   "basis": "baseline",
   "source": "ibd-plc",
   "locator": "Contracteisen PLC v1.0 (28-09-2026), §4.1, domein SBOM",
   "thema": "Subverwerkers en keten",
   "verified": false,
   "kandidaat": true,
   "tekst": "De leverancier houdt een Software Bill of Materials bij en stelt die kosteloos beschikbaar; bij een incident direct aan de gemeente of het CSIRT.",
   "uitleg": "Kandidaat uit de IBD-contracteisen (samengevat door het team). Normatieve basisset: de wettelijke ondergrens (Cbw, BIO2, AVG, GIBIT) voor elke leverancier. Vraag de SBOM actief op.",
   "bewijs": "Voorbeeld-SBOM en de afspraak over levering bij incidenten.",
   "gibit": "art. 25 (SBOM)"
  },
  {
   "id": "IBD-B03",
   "titel": "Ketentransparantie: subverwerkers, cloudketen en datalocatie",
   "type": "eis",
   "onderdeel": "overeenkomst",
   "adressaat": "dienstverlener",
   "levels": [
    "SEAL-1",
    "SEAL-2",
    "SEAL-3",
    "SEAL-4"
   ],
   "als": {
    "dienstmodel": [
     "saas",
     "paas",
     "iaas"
    ]
   },
   "basis": "baseline",
   "source": "ibd-plc",
   "locator": "Contracteisen PLC v1.0 (28-09-2026), §4.1, domein Ketentransparantie",
   "thema": "Subverwerkers en keten",
   "verified": false,
   "kandidaat": true,
   "tekst": "De leverancier geeft een lijst van subverwerkers en cloudketens, toont de locatie van de dataverwerking aan, en meldt wijzigingen in subverwerkers.",
   "uitleg": "Kandidaat uit de IBD-contracteisen (samengevat door het team). Normatieve basisset: de wettelijke ondergrens (Cbw, BIO2, AVG, GIBIT) voor elke leverancier. Datalocatie in de EER staat niet standaard in de GIBIT en moet je expliciet opnemen.",
   "bewijs": "Subverwerkersoverzicht met locaties.",
   "gibit": "art. 7 (derde partijen), alleen als grondslag"
  },
  {
   "id": "IBD-B04",
   "titel": "Toegangsbeheer: unieke accounts, logging en MFA",
   "type": "eis",
   "onderdeel": "pve",
   "adressaat": "dienstverlener",
   "levels": [
    "SEAL-1",
    "SEAL-2",
    "SEAL-3",
    "SEAL-4"
   ],
   "als": {
    "dienstmodel": [
     "saas",
     "paas",
     "iaas"
    ]
   },
   "basis": "baseline",
   "source": "ibd-plc",
   "locator": "Contracteisen PLC v1.0 (28-09-2026), §4.1, domein Toegangsbeheer (BIO2 5.17.01)",
   "thema": "Beveiliging (basis)",
   "verified": false,
   "kandidaat": true,
   "tekst": "Accounts zijn uniek en persoonsgebonden, logging wordt minimaal een jaar bewaard, is exporteerbaar en beschermd tegen wijziging, en MFA is verplicht voor beheerders en voor accounts op via internet bereikbare voorzieningen.",
   "uitleg": "Kandidaat uit de IBD-contracteisen (samengevat door het team). Normatieve basisset: de wettelijke ondergrens (Cbw, BIO2, AVG, GIBIT) voor elke leverancier. MFA staat niet in de GIBIT: altijd expliciet opnemen.",
   "bewijs": "Beschrijving van het toegangsbeheer en de logging; MFA aantoonbaar (bijv. testaccount)."
  },
  {
   "id": "IBD-B05",
   "titel": "Screening van personeel met toegang",
   "type": "eis",
   "onderdeel": "overeenkomst",
   "adressaat": "dienstverlener",
   "levels": [
    "SEAL-1",
    "SEAL-2",
    "SEAL-3",
    "SEAL-4"
   ],
   "als": {
    "dienstmodel": [
     "saas",
     "paas",
     "iaas"
    ]
   },
   "basis": "baseline",
   "source": "ibd-plc",
   "locator": "Contracteisen PLC v1.0 (28-09-2026), §4.1, domein Personele screening",
   "thema": "Privileged access en personeel",
   "verified": false,
   "kandidaat": true,
   "tekst": "Medewerkers en ingehuurde derden met toegang tot systemen of gegevens van de gemeente hebben een VOG of gelijkwaardige screening; zwaarder bij verhoogde bevoegdheden.",
   "uitleg": "Kandidaat uit de IBD-contracteisen (samengevat door het team). Normatieve basisset: de wettelijke ondergrens (Cbw, BIO2, AVG, GIBIT) voor elke leverancier. Geen GIBIT-artikel: altijd expliciet opnemen.",
   "bewijs": "Screeningsbeleid van de leverancier."
  },
  {
   "id": "IBD-B06",
   "titel": "Beleid voor het melden van kwetsbaarheden (CVD)",
   "type": "eis",
   "onderdeel": "pve",
   "adressaat": "softwaremaker",
   "levels": [
    "SEAL-1",
    "SEAL-2",
    "SEAL-3",
    "SEAL-4"
   ],
   "als": {
    "dienstmodel": [
     "saas",
     "paas",
     "iaas",
     "licentie"
    ],
    "rol_leverancier": [
     "dienstverlener",
     "softwaremaker"
    ]
   },
   "basis": "baseline",
   "source": "ibd-plc",
   "locator": "Contracteisen PLC v1.0 (28-09-2026), §4.1, domein Kwetsbaarhedenmelding (CVD)",
   "thema": "Beveiliging (basis)",
   "verified": false,
   "kandidaat": true,
   "tekst": "De leverancier heeft een Coordinated Vulnerability Disclosure-beleid met een vast, bereikbaar meldpunt.",
   "uitleg": "Kandidaat uit de IBD-contracteisen (samengevat door het team). Normatieve basisset: de wettelijke ondergrens (Cbw, BIO2, AVG, GIBIT) voor elke leverancier.",
   "bewijs": "Gepubliceerd CVD-beleid en meldpunt."
  },
  {
   "id": "IBD-B07",
   "titel": "Kwetsbaarheidsbeheer en patchen",
   "type": "eis",
   "onderdeel": "overeenkomst",
   "adressaat": "dienstverlener",
   "levels": [
    "SEAL-1",
    "SEAL-2",
    "SEAL-3",
    "SEAL-4"
   ],
   "als": {
    "dienstmodel": [
     "saas",
     "paas",
     "iaas",
     "licentie"
    ],
    "rol_leverancier": [
     "dienstverlener",
     "softwaremaker"
    ]
   },
   "basis": "baseline",
   "source": "ibd-plc",
   "locator": "Contracteisen PLC v1.0 (28-09-2026), §4.1, domein Kwetsbaarheidsbeheer (BIO2 8.08.04/8.08.05)",
   "thema": "Beveiliging (basis)",
   "verified": false,
   "kandidaat": true,
   "tekst": "De leverancier heeft een gedocumenteerd patchproces, scant minimaal jaarlijks op kwetsbaarheden, test internet-facing systemen bij elke release, en volgt NCSC-adviezen op. Hoog-risicobevindingen die niet te mitigeren zijn, gaan niet in productie.",
   "uitleg": "Kandidaat uit de IBD-contracteisen (samengevat door het team). Normatieve basisset: de wettelijke ondergrens (Cbw, BIO2, AVG, GIBIT) voor elke leverancier.",
   "bewijs": "Patchbeleid, scanrapportage.",
   "gibit": "art. 10.14 (NCSC-adviezen opvolgen), deels"
  },
  {
   "id": "IBD-B08",
   "titel": "Incidenten binnen 24 uur melden",
   "type": "eis",
   "onderdeel": "overeenkomst",
   "adressaat": "dienstverlener",
   "levels": [
    "SEAL-1",
    "SEAL-2",
    "SEAL-3",
    "SEAL-4"
   ],
   "als": {
    "dienstmodel": [
     "saas",
     "paas",
     "iaas"
    ]
   },
   "basis": "baseline",
   "source": "ibd-plc",
   "locator": "Contracteisen PLC v1.0 (28-09-2026), §4.1, domein Incidentmeldplicht",
   "thema": "Continuïteit en incidentrespons",
   "verified": false,
   "kandidaat": true,
   "tekst": "De leverancier meldt een beveiligingsincident binnen 24 uur na ontdekking aan de CISO van de gemeente; datalekken onverwijld, zodat de gemeente binnen 72 uur kan melden.",
   "uitleg": "Kandidaat uit de IBD-contracteisen (samengevat door het team). Normatieve basisset: de wettelijke ondergrens (Cbw, BIO2, AVG, GIBIT) voor elke leverancier. Vul aan: ook melden bij niet-significante incidenten met impact op de gemeente.",
   "bewijs": "Incidentproces met meldtermijnen.",
   "gibit": "art. 32.7, alleen voor significante incidenten"
  },
  {
   "id": "IBD-B09",
   "titel": "Data retour in open formaat en bevestigde vernietiging",
   "type": "eis",
   "onderdeel": "overeenkomst",
   "adressaat": "dienstverlener",
   "levels": [
    "SEAL-1",
    "SEAL-2",
    "SEAL-3",
    "SEAL-4"
   ],
   "als": {
    "dienstmodel": [
     "saas",
     "paas",
     "iaas"
    ]
   },
   "basis": "baseline",
   "source": "ibd-plc",
   "locator": "Contracteisen PLC v1.0 (28-09-2026), §4.1, domein Exit en dataretour",
   "thema": "Exit en migratieplan",
   "verified": false,
   "kandidaat": true,
   "tekst": "Bij beëindiging levert de leverancier de data terug in een gestructureerd, open formaat en bevestigt schriftelijk dat resterende kopieën vernietigd zijn.",
   "uitleg": "Kandidaat uit de IBD-contracteisen (samengevat door het team). Normatieve basisset: de wettelijke ondergrens (Cbw, BIO2, AVG, GIBIT) voor elke leverancier. Het exit-plan bestaat 'op verzoek': vraag het actief op.",
   "bewijs": "Exit-paragraaf met termijn en formaat.",
   "gibit": "art. 29 (exit-plan op verzoek), art. 22 (toegang tot data)"
  },
  {
   "id": "IBD-B10",
   "titel": "Internet-facing systemen volgens de open standaarden",
   "type": "eis",
   "onderdeel": "pve",
   "adressaat": "dienstverlener",
   "levels": [
    "SEAL-1",
    "SEAL-2",
    "SEAL-3",
    "SEAL-4"
   ],
   "als": {
    "dienstmodel": [
     "saas",
     "paas",
     "iaas"
    ]
   },
   "basis": "baseline",
   "source": "ibd-plc",
   "locator": "Contracteisen PLC v1.0 (28-09-2026), §4.1, domein Internetfacing-beveiliging (BIO2 5.14.01/5.14.02)",
   "thema": "Beveiliging (basis)",
   "verified": false,
   "kandidaat": true,
   "tekst": "Internet-facing systemen waarmee de dienst geleverd wordt, voldoen aantoonbaar aan de standaarden van het Forum Standaardisatie (o.a. DNSSEC, HTTPS, STARTTLS); bij gevoelige gegevens minimaal OV- of PKIoverheid-certificaten.",
   "uitleg": "Kandidaat uit de IBD-contracteisen (samengevat door het team). Normatieve basisset: de wettelijke ondergrens (Cbw, BIO2, AVG, GIBIT) voor elke leverancier.",
   "bewijs": "Score op internet.nl."
  },
  {
   "id": "IBD-B11",
   "titel": "Back-up met bescherming tegen ransomware, jaarlijks hersteltest",
   "type": "eis",
   "onderdeel": "pve",
   "adressaat": "dienstverlener",
   "levels": [
    "SEAL-1",
    "SEAL-2",
    "SEAL-3",
    "SEAL-4"
   ],
   "als": {
    "dienstmodel": [
     "saas",
     "paas",
     "iaas"
    ]
   },
   "basis": "baseline",
   "source": "ibd-plc",
   "locator": "Contracteisen PLC v1.0 (28-09-2026), §4.1, domein Back-up en herstel (BIO2 8.13.01-8.13.04)",
   "thema": "Back-up en onafhankelijk herstel",
   "verified": false,
   "kandidaat": true,
   "tekst": "Er is een back-upbeleid met bescherming tegen ransomware, vastgestelde RPO en RTO, opslag gescheiden van productie, en een hersteltest minimaal jaarlijks of na een grote wijziging.",
   "uitleg": "Kandidaat uit de IBD-contracteisen (samengevat door het team). Normatieve basisset: de wettelijke ondergrens (Cbw, BIO2, AVG, GIBIT) voor elke leverancier.",
   "bewijs": "Back-upbeleid en verslag van de laatste hersteltest.",
   "gibit": "art. 32.5, alleen RPO/RTO voor SaaS"
  },
  {
   "id": "IBD-B12",
   "titel": "Recht op een externe audit",
   "type": "eis",
   "onderdeel": "overeenkomst",
   "adressaat": "dienstverlener",
   "levels": [
    "SEAL-1",
    "SEAL-2",
    "SEAL-3",
    "SEAL-4"
   ],
   "als": {
    "dienstmodel": [
     "saas",
     "paas",
     "iaas"
    ]
   },
   "basis": "baseline",
   "source": "ibd-plc",
   "locator": "Contracteisen PLC v1.0 (28-09-2026), §4.1, domein Auditrecht (BIO2 5.20.04)",
   "thema": "Auditrecht",
   "verified": false,
   "kandidaat": true,
   "tekst": "De gemeente kan een externe audit laten uitvoeren om de rapportages van de leverancier te valideren.",
   "uitleg": "Kandidaat uit de IBD-contracteisen (samengevat door het team). Normatieve basisset: de wettelijke ondergrens (Cbw, BIO2, AVG, GIBIT) voor elke leverancier.",
   "bewijs": "Auditclausule.",
   "gibit": "art. 28 (auditrecht bij gegronde twijfel)"
  },
  {
   "id": "IBD-B13",
   "titel": "Leveranciersregister en risicoanalyse bijhouden",
   "type": "aandachtspunt",
   "adressaat": "gemeente",
   "levels": [
    "SEAL-1",
    "SEAL-2",
    "SEAL-3",
    "SEAL-4"
   ],
   "als": {
    "dienstmodel": [
     "saas",
     "paas",
     "iaas"
    ]
   },
   "basis": "baseline",
   "source": "ibd-plc",
   "locator": "Contracteisen PLC v1.0 (28-09-2026), §4.1, domein Aantoonbaarheid (Cbw art. 21 lid 3 sub d; Cbb art. 10); §6.1, tabel 6",
   "thema": "Eigen organisatie (geen eis aan de leverancier)",
   "verified": false,
   "kandidaat": true,
   "tekst": "Leg de leverancier vast in het leveranciersregister (contactpersoon informatiebeveiliging, borgingsniveau, classificatiedatum) met een onderbouwde risicoanalyse, en plan een review: tweejaarlijks, of jaarlijks bij dienstkritiek midden of hoog.",
   "uitleg": "Kandidaat uit de IBD-contracteisen (samengevat door het team). De bewijslast ligt bij de gemeente.",
   "bewijs": "n.v.t."
  },
  {
   "id": "IBD-N2-01",
   "titel": "ISO 27001 die de dienst dekt, maximaal 3 jaar oud",
   "type": "eis",
   "onderdeel": "pve",
   "adressaat": "dienstverlener",
   "levels": [
    "SEAL-2",
    "SEAL-3",
    "SEAL-4"
   ],
   "als": {
    "dienstmodel": [
     "saas",
     "paas",
     "iaas"
    ],
    "continuiteit": [
     "midden",
     "hoog"
    ]
   },
   "basis": "baseline",
   "source": "ibd-plc",
   "locator": "Contracteisen PLC v1.0 (28-09-2026), §6.2, tabel 7",
   "thema": "Certificering (ISO 27001, SOC 2)",
   "verified": false,
   "kandidaat": true,
   "tekst": "De leverancier heeft een ISO 27001-certificaat waarvan de scope de gecontracteerde dienst dekt, niet ouder dan drie jaar.",
   "uitleg": "Kandidaat uit de IBD-contracteisen (samengevat door het team). Borgingsniveau 2 (verhoogde borging). Wij koppelen dat aan continuïteit midden of hoog en SEAL-2 of hoger: een aanname van het team; de IBD bepaalt het niveau met dienstkritiek, ketenpositie en digitale autonomie (§4.2).",
   "bewijs": "Certificaat met scopeverklaring.",
   "gibit": "art. 38 (TPM of ISO 27001 bij SaaS)",
   "alternatief_bewijs": "Tijdelijk: CYRA-IT Intermediate, volwassenheid 3, gevalideerd door een CCV-erkende instelling, met een tijdpad naar certificering."
  },
  {
   "id": "IBD-N2-02",
   "titel": "Phishing-resistente authenticatie voor beheerders",
   "type": "eis",
   "onderdeel": "pve",
   "adressaat": "dienstverlener",
   "levels": [
    "SEAL-2",
    "SEAL-3",
    "SEAL-4"
   ],
   "als": {
    "dienstmodel": [
     "saas",
     "paas",
     "iaas"
    ],
    "continuiteit": [
     "midden",
     "hoog"
    ]
   },
   "basis": "baseline",
   "source": "ibd-plc",
   "locator": "Contracteisen PLC v1.0 (28-09-2026), §6.2, tabel 7",
   "thema": "Privileged access en personeel",
   "verified": false,
   "kandidaat": true,
   "tekst": "Beheerders gebruiken phishing-resistente authenticatie (FIDO2/passkeys of gelijkwaardig), eindgebruikers MFA, en verhoogde rechten worden just-in-time toegekend.",
   "uitleg": "Kandidaat uit de IBD-contracteisen (samengevat door het team). Borgingsniveau 2 (verhoogde borging). Wij koppelen dat aan continuïteit midden of hoog en SEAL-2 of hoger: een aanname van het team; de IBD bepaalt het niveau met dienstkritiek, ketenpositie en digitale autonomie (§4.2). Niet in de GIBIT.",
   "bewijs": "Beschrijving van het authenticatiemodel."
  },
  {
   "id": "IBD-N2-03",
   "titel": "Versleuteling in rust en transport, netwerksegmentatie",
   "type": "eis",
   "onderdeel": "pve",
   "adressaat": "dienstverlener",
   "levels": [
    "SEAL-2",
    "SEAL-3",
    "SEAL-4"
   ],
   "als": {
    "dienstmodel": [
     "saas",
     "paas",
     "iaas"
    ],
    "continuiteit": [
     "midden",
     "hoog"
    ]
   },
   "basis": "baseline",
   "source": "ibd-plc",
   "locator": "Contracteisen PLC v1.0 (28-09-2026), §6.2, tabel 7",
   "thema": "Beveiliging (basis)",
   "verified": false,
   "kandidaat": true,
   "tekst": "Gegevens zijn versleuteld in rust en tijdens transport en het netwerk is aantoonbaar gesegmenteerd.",
   "uitleg": "Kandidaat uit de IBD-contracteisen (samengevat door het team). Borgingsniveau 2 (verhoogde borging). Wij koppelen dat aan continuïteit midden of hoog en SEAL-2 of hoger: een aanname van het team; de IBD bepaalt het niveau met dienstkritiek, ketenpositie en digitale autonomie (§4.2).",
   "bewijs": "Beveiligingsbeschrijving.",
   "gibit": "art. 32.1 (kwaliteitsnormen), specificeren"
  },
  {
   "id": "IBD-N2-04",
   "titel": "Getest BCP en DRP, RTO maximaal 24 uur, 99,5% beschikbaar",
   "type": "eis",
   "onderdeel": "overeenkomst",
   "adressaat": "dienstverlener",
   "levels": [
    "SEAL-2",
    "SEAL-3",
    "SEAL-4"
   ],
   "als": {
    "dienstmodel": [
     "saas",
     "paas",
     "iaas"
    ],
    "continuiteit": [
     "midden",
     "hoog"
    ]
   },
   "basis": "baseline",
   "source": "ibd-plc",
   "locator": "Contracteisen PLC v1.0 (28-09-2026), §6.2, tabel 7",
   "thema": "Continuïteit en incidentrespons",
   "verified": false,
   "kandidaat": true,
   "tekst": "De leverancier heeft een getest bedrijfscontinuïteits- en noodherstelplan, een hersteltijd van maximaal 24 uur, en een beschikbaarheid van minimaal 99,5% per jaar.",
   "uitleg": "Kandidaat uit de IBD-contracteisen (samengevat door het team). Borgingsniveau 2 (verhoogde borging). Wij koppelen dat aan continuïteit midden of hoog en SEAL-2 of hoger: een aanname van het team; de IBD bepaalt het niveau met dienstkritiek, ketenpositie en digitale autonomie (§4.2).",
   "bewijs": "BCP/DRP en testverslag; SLA.",
   "gibit": "art. 32.5 (standaard RTO 16 uur bij SaaS)"
  },
  {
   "id": "IBD-N2-05",
   "titel": "Jaarlijks auditrecht, ook zonder aanleiding",
   "type": "eis",
   "onderdeel": "overeenkomst",
   "adressaat": "dienstverlener",
   "levels": [
    "SEAL-2",
    "SEAL-3",
    "SEAL-4"
   ],
   "als": {
    "dienstmodel": [
     "saas",
     "paas",
     "iaas"
    ],
    "continuiteit": [
     "midden",
     "hoog"
    ]
   },
   "basis": "baseline",
   "source": "ibd-plc",
   "locator": "Contracteisen PLC v1.0 (28-09-2026), §6.2, tabel 7; bijlage A.3",
   "thema": "Auditrecht",
   "verified": false,
   "kandidaat": true,
   "tekst": "De gemeente mag jaarlijks een audit laten uitvoeren, ook zonder gegronde twijfel.",
   "uitleg": "Kandidaat uit de IBD-contracteisen (samengevat door het team). Borgingsniveau 2 (verhoogde borging). Wij koppelen dat aan continuïteit midden of hoog en SEAL-2 of hoger: een aanname van het team; de IBD bepaalt het niveau met dienstkritiek, ketenpositie en digitale autonomie (§4.2). GIBIT art. 28 vraagt 'gegronde twijfel': aanvullende clausule nodig.",
   "bewijs": "Auditclausule."
  },
  {
   "id": "IBD-N2-06",
   "titel": "Melden van een wijziging in eigendom of zeggenschap",
   "type": "eis",
   "onderdeel": "overeenkomst",
   "adressaat": "dienstverlener",
   "levels": [
    "SEAL-2",
    "SEAL-3",
    "SEAL-4"
   ],
   "als": {
    "dienstmodel": [
     "saas",
     "paas",
     "iaas"
    ],
    "continuiteit": [
     "midden",
     "hoog"
    ]
   },
   "basis": "baseline",
   "source": "ibd-plc",
   "locator": "Contracteisen PLC v1.0 (28-09-2026), §6.2, tabel 7; bijlage A.6",
   "thema": "Eigendom, zeggenschap, change of control",
   "verified": false,
   "kandidaat": true,
   "tekst": "De leverancier meldt een wijziging in eigendom of zeggenschap.",
   "uitleg": "Kandidaat uit de IBD-contracteisen (samengevat door het team). Borgingsniveau 2 (verhoogde borging). Wij koppelen dat aan continuïteit midden of hoog en SEAL-2 of hoger: een aanname van het team; de IBD bepaalt het niveau met dienstkritiek, ketenpositie en digitale autonomie (§4.2). Niet in de GIBIT: altijd expliciet opnemen.",
   "bewijs": "Clausule zeggenschapswijziging."
  },
  {
   "id": "IBD-N3-01",
   "titel": "Derdenverklaring (TPM) naast ISO 27001",
   "type": "eis",
   "onderdeel": "pve",
   "adressaat": "dienstverlener",
   "levels": [
    "SEAL-3",
    "SEAL-4"
   ],
   "als": {
    "dienstmodel": [
     "saas",
     "paas",
     "iaas"
    ],
    "continuiteit": "hoog"
   },
   "basis": "baseline",
   "source": "ibd-plc",
   "locator": "Contracteisen PLC v1.0 (28-09-2026), §6.3, tabel 8",
   "thema": "Certificering (ISO 27001, SOC 2)",
   "verified": false,
   "kandidaat": true,
   "tekst": "De leverancier levert jaarlijks een derdenverklaring (TPM) naast het ISO 27001-certificaat.",
   "uitleg": "Kandidaat uit de IBD-contracteisen (samengevat door het team). Borgingsniveau 3 (maximale borging). Wij koppelen dat aan continuïteit hoog en SEAL-3 of hoger: een aanname van het team (zie §4.2 van de bron).",
   "bewijs": "TPM-rapport."
  },
  {
   "id": "IBD-N3-02",
   "titel": "Exit-plan uitgewerkt en jaarlijks getest",
   "type": "eis",
   "onderdeel": "overeenkomst",
   "adressaat": "dienstverlener",
   "levels": [
    "SEAL-3",
    "SEAL-4"
   ],
   "als": {
    "dienstmodel": [
     "saas",
     "paas",
     "iaas"
    ],
    "continuiteit": "hoog"
   },
   "basis": "baseline",
   "source": "ibd-plc",
   "locator": "Contracteisen PLC v1.0 (28-09-2026), §6.3, tabel 8; bijlage A.2",
   "thema": "Exit en migratieplan",
   "verified": false,
   "kandidaat": true,
   "tekst": "Er is een uitgewerkt exit-plan inclusief datamigratie, dat jaarlijks wordt bijgewerkt en getest (simulatie of echt).",
   "uitleg": "Kandidaat uit de IBD-contracteisen (samengevat door het team). Borgingsniveau 3 (maximale borging). Wij koppelen dat aan continuïteit hoog en SEAL-3 of hoger: een aanname van het team (zie §4.2 van de bron).",
   "bewijs": "Exit-plan en testverslag.",
   "gibit": "art. 29 (grondslag; test expliciet bedingen)"
  },
  {
   "id": "IBD-N3-03",
   "titel": "Escrow voor broncode en encryptiesleutels",
   "type": "eis",
   "onderdeel": "overeenkomst",
   "adressaat": "dienstverlener",
   "levels": [
    "SEAL-3",
    "SEAL-4"
   ],
   "als": {
    "dienstmodel": [
     "saas",
     "paas",
     "iaas"
    ],
    "continuiteit": "hoog"
   },
   "basis": "baseline",
   "source": "ibd-plc",
   "locator": "Contracteisen PLC v1.0 (28-09-2026), §6.3, tabel 8",
   "thema": "Escrow en continuïteit bij faillissement",
   "verified": false,
   "kandidaat": true,
   "tekst": "Er is een escrow-regeling voor broncode en encryptiesleutels.",
   "uitleg": "Kandidaat uit de IBD-contracteisen (samengevat door het team). Borgingsniveau 3 (maximale borging). Wij koppelen dat aan continuïteit hoog en SEAL-3 of hoger: een aanname van het team (zie §4.2 van de bron).",
   "bewijs": "Escrowovereenkomst.",
   "gibit": "art. 39.2 (grondslag)"
  },
  {
   "id": "IBD-N3-04",
   "titel": "Alle verwerking binnen de EER, ook back-ups, beheer en sleutels",
   "type": "eis",
   "onderdeel": "pve",
   "adressaat": "dienstverlener",
   "levels": [
    "SEAL-3",
    "SEAL-4"
   ],
   "als": {
    "dienstmodel": [
     "saas",
     "paas",
     "iaas"
    ],
    "continuiteit": "hoog"
   },
   "basis": "baseline",
   "source": "ibd-plc",
   "locator": "Contracteisen PLC v1.0 (28-09-2026), §6.3, tabel 8; bijlage A.5",
   "thema": "Datalocatie EU/EER",
   "verified": false,
   "kandidaat": true,
   "tekst": "Alle verwerking vindt plaats binnen de EER, inclusief back-ups, DR-kopieën, beheer, onderhoud en sleutelbeheer.",
   "uitleg": "Kandidaat uit de IBD-contracteisen (samengevat door het team). Borgingsniveau 3 (maximale borging). Wij koppelen dat aan continuïteit hoog en SEAL-3 of hoger: een aanname van het team (zie §4.2 van de bron). Niet in de GIBIT. Afwijken alleen na een gemotiveerd collegebesluit.",
   "bewijs": "Overzicht van locaties en beheerlocaties."
  },
  {
   "id": "IBD-N3-05",
   "titel": "Zeggenschapswijziging 90 dagen vooraf, met ontbindingsrecht",
   "type": "eis",
   "onderdeel": "overeenkomst",
   "adressaat": "dienstverlener",
   "levels": [
    "SEAL-3",
    "SEAL-4"
   ],
   "als": {
    "dienstmodel": [
     "saas",
     "paas",
     "iaas"
    ],
    "continuiteit": "hoog"
   },
   "basis": "baseline",
   "source": "ibd-plc",
   "locator": "Contracteisen PLC v1.0 (28-09-2026), §6.3, tabel 8; bijlage A.6",
   "thema": "Eigendom, zeggenschap, change of control",
   "verified": false,
   "kandidaat": true,
   "tekst": "De leverancier meldt een wijziging in zeggenschap negentig dagen vooraf; de gemeente krijgt recht op een aanvullende risicobeoordeling of kosteloze ontbinding.",
   "uitleg": "Kandidaat uit de IBD-contracteisen (samengevat door het team). Borgingsniveau 3 (maximale borging). Wij koppelen dat aan continuïteit hoog en SEAL-3 of hoger: een aanname van het team (zie §4.2 van de bron).",
   "bewijs": "Clausule zeggenschapswijziging."
  },
  {
   "id": "IBD-N3-06",
   "titel": "SOC 24/7 en SIEM-koppeling met de gemeente",
   "type": "eis",
   "onderdeel": "overeenkomst",
   "adressaat": "dienstverlener",
   "levels": [
    "SEAL-3",
    "SEAL-4"
   ],
   "als": {
    "dienstmodel": [
     "saas",
     "paas",
     "iaas"
    ],
    "continuiteit": "hoog"
   },
   "basis": "baseline",
   "source": "ibd-plc",
   "locator": "Contracteisen PLC v1.0 (28-09-2026), §6.3, tabel 8",
   "thema": "Logging en monitoring voor de klant",
   "verified": false,
   "kandidaat": true,
   "tekst": "De leverancier monitort 24/7 vanuit een SOC en koppelt de SIEM met de gemeentelijke omgeving.",
   "uitleg": "Kandidaat uit de IBD-contracteisen (samengevat door het team). Borgingsniveau 3 (maximale borging). Wij koppelen dat aan continuïteit hoog en SEAL-3 of hoger: een aanname van het team (zie §4.2 van de bron).",
   "bewijs": "SLA-bepaling en beschrijving van de koppeling."
  },
  {
   "id": "IBD-N3-07",
   "titel": "Jaarlijkse onafhankelijke whitebox-pentest",
   "type": "eis",
   "onderdeel": "overeenkomst",
   "adressaat": "dienstverlener",
   "levels": [
    "SEAL-3",
    "SEAL-4"
   ],
   "als": {
    "dienstmodel": [
     "saas",
     "paas",
     "iaas"
    ],
    "continuiteit": "hoog"
   },
   "basis": "baseline",
   "source": "ibd-plc",
   "locator": "Contracteisen PLC v1.0 (28-09-2026), §6.3, tabel 8",
   "thema": "Beveiliging (basis)",
   "verified": false,
   "kandidaat": true,
   "tekst": "Jaarlijks voert een partij met het CCV-keurmerk Pentesten een whitebox-pentest uit op de applicatie en de onderliggende infrastructuur.",
   "uitleg": "Kandidaat uit de IBD-contracteisen (samengevat door het team). Borgingsniveau 3 (maximale borging). Wij koppelen dat aan continuïteit hoog en SEAL-3 of hoger: een aanname van het team (zie §4.2 van de bron).",
   "bewijs": "Pentestrapport."
  },
  {
   "id": "IBD-N3-08",
   "titel": "RTO maximaal 4 uur, geo-redundant, 99,9% beschikbaar",
   "type": "eis",
   "onderdeel": "overeenkomst",
   "adressaat": "dienstverlener",
   "levels": [
    "SEAL-3",
    "SEAL-4"
   ],
   "als": {
    "dienstmodel": [
     "saas",
     "paas",
     "iaas"
    ],
    "continuiteit": "hoog"
   },
   "basis": "baseline",
   "source": "ibd-plc",
   "locator": "Contracteisen PLC v1.0 (28-09-2026), §6.3, tabel 8",
   "thema": "Geo-redundantie en uitwijk",
   "verified": false,
   "kandidaat": true,
   "tekst": "De hersteltijd is maximaal 4 uur, de dienst draait op geografisch redundante datacenters, met minimaal 99,9% beschikbaarheid per jaar.",
   "uitleg": "Kandidaat uit de IBD-contracteisen (samengevat door het team). Borgingsniveau 3 (maximale borging). Wij koppelen dat aan continuïteit hoog en SEAL-3 of hoger: een aanname van het team (zie §4.2 van de bron).",
   "bewijs": "SLA en architectuurbeschrijving.",
   "gibit": "art. 32.5 (standaard RTO 16 uur: onvoldoende)"
  },
  {
   "id": "IBD-N3-09",
   "titel": "Auditrecht per kwartaal",
   "type": "eis",
   "onderdeel": "overeenkomst",
   "adressaat": "dienstverlener",
   "levels": [
    "SEAL-3",
    "SEAL-4"
   ],
   "als": {
    "dienstmodel": [
     "saas",
     "paas",
     "iaas"
    ],
    "continuiteit": "hoog"
   },
   "basis": "baseline",
   "source": "ibd-plc",
   "locator": "Contracteisen PLC v1.0 (28-09-2026), §6.3, tabel 8; bijlage A.3",
   "thema": "Auditrecht",
   "verified": false,
   "kandidaat": true,
   "tekst": "De gemeente mag elk kwartaal een audit laten uitvoeren, ook zonder aanleiding.",
   "uitleg": "Kandidaat uit de IBD-contracteisen (samengevat door het team). Borgingsniveau 3 (maximale borging). Wij koppelen dat aan continuïteit hoog en SEAL-3 of hoger: een aanname van het team (zie §4.2 van de bron).",
   "bewijs": "Auditclausule."
  },
  {
   "id": "IBD-N3-10",
   "titel": "Bestuurlijk bekrachtigen en jaarlijks rapporteren",
   "type": "aandachtspunt",
   "adressaat": "gemeente",
   "levels": [
    "SEAL-3",
    "SEAL-4"
   ],
   "als": {
    "dienstmodel": [
     "saas",
     "paas",
     "iaas"
    ],
    "continuiteit": "hoog"
   },
   "basis": "baseline",
   "source": "ibd-plc",
   "locator": "Contracteisen PLC v1.0 (28-09-2026), §6.3, tabel 8",
   "thema": "Eigen organisatie (geen eis aan de leverancier)",
   "verified": false,
   "kandidaat": true,
   "tekst": "Laat het college de classificatie bekrachtigen en rapporteer jaarlijks over de leverancier.",
   "uitleg": "Kandidaat uit de IBD-contracteisen (samengevat door het team). Borgingsniveau 3 (maximale borging). Wij koppelen dat aan continuïteit hoog en SEAL-3 of hoger: een aanname van het team (zie §4.2 van de bron).",
   "bewijs": "n.v.t."
  },
  {
   "id": "SVB-A-DS-01",
   "titel": "Informatiebeveiliging en toegangsbeperking",
   "type": "eis",
   "onderdeel": "pve",
   "adressaat": "dienstverlener",
   "levels": [
    "SEAL-2",
    "SEAL-3",
    "SEAL-4"
   ],
   "als": {
    "dienstmodel": [
     "saas",
     "paas",
     "iaas"
    ]
   },
   "basis": "baseline",
   "source": "svb-maatregelenbibliotheek",
   "locator": "maatregel A-DS-01 (profiel A); onderliggend: BIO2 | 8.03.01 / 8.03.02 | basis",
   "thema": "Overig (data)",
   "verified": false,
   "kandidaat": true,
   "tekst": "Informatie met specifiek belang wordt fysiek en/of logisch gescheiden; toegang blijft beperkt tot gebruikers die die informatie voor hun taak nodig hebben.",
   "uitleg": "Kandidaat uit de SVB-maatregelenbibliotheek (concept), dimensie data.",
   "bewijs": "Toegangsbeleid, rollenmatrix, logische segmentatiedocumentatie"
  },
  {
   "id": "SVB-A-DS-02",
   "titel": "Basislogging ingericht",
   "type": "eis",
   "onderdeel": "pve",
   "adressaat": "dienstverlener",
   "levels": [
    "SEAL-2",
    "SEAL-3",
    "SEAL-4"
   ],
   "als": {
    "dienstmodel": [
     "saas",
     "paas",
     "iaas"
    ]
   },
   "basis": "baseline",
   "source": "svb-maatregelenbibliotheek",
   "locator": "maatregel A-DS-02 (profiel A); onderliggend: BIO2 | 8.15.01 t/m 8.15.04 | basis",
   "thema": "Logging en monitoring voor de klant",
   "verified": false,
   "kandidaat": true,
   "tekst": "Logging wordt minimaal en herleidbaar ingericht, inclusief verplichte logelementen, overzicht van logbestanden en risicogedreven bewaartermijnen, mede afgestemd op langdurige aanwezigheid van aanvallers.",
   "uitleg": "Kandidaat uit de SVB-maatregelenbibliotheek (concept), dimensie data.",
   "bewijs": "Logbeleid, logoverzicht, vastgelegde bewaartermijnen"
  },
  {
   "id": "SVB-A-DS-03",
   "titel": "Verwerking en datalocatie contractueel herleidbaar",
   "type": "eis",
   "onderdeel": "overeenkomst",
   "adressaat": "dienstverlener",
   "levels": [
    "SEAL-2",
    "SEAL-3",
    "SEAL-4"
   ],
   "als": {
    "dienstmodel": [
     "saas",
     "paas",
     "iaas"
    ]
   },
   "basis": "referentie",
   "source": "svb-maatregelenbibliotheek",
   "locator": "maatregel A-DS-03 (profiel A); onderliggend: EU | SOV-3 | SEAL-2 basis",
   "thema": "Datalocatie EU/EER",
   "sov": [
    "SOV-3"
   ],
   "verified": false,
   "kandidaat": true,
   "tekst": "Verwerking, opslag en toegang zijn contractueel en technisch herleidbaar ingericht binnen het gekozen juridische kader, inclusief expliciete vastlegging van datalocatie waar relevant.",
   "uitleg": "Kandidaat uit de SVB-maatregelenbibliotheek (concept), dimensie data.",
   "bewijs": "Verwerkersovereenkomst, contractbepaling datalocatie, DPA-aantoonbaarheid"
  },
  {
   "id": "SVB-A-DS-04",
   "titel": "Inzicht in verwerkte gegevenscategorieën",
   "type": "eis",
   "onderdeel": "pve",
   "adressaat": "dienstverlener",
   "levels": [
    "SEAL-2",
    "SEAL-3",
    "SEAL-4"
   ],
   "als": {
    "dienstmodel": [
     "saas",
     "paas",
     "iaas"
    ]
   },
   "basis": "referentie",
   "source": "svb-maatregelenbibliotheek",
   "locator": "maatregel A-DS-04 (profiel A); onderliggend: EU | SOV-3 | SEAL-2 basis",
   "thema": "Overig (data)",
   "sov": [
    "SOV-3"
   ],
   "verified": false,
   "kandidaat": true,
   "tekst": "Er is inzicht in welke gegevenscategorieën worden verwerkt, inclusief metadata, logging en beheerinformatie voor zover die gevoeligheden blootleggen.",
   "uitleg": "Kandidaat uit de SVB-maatregelenbibliotheek (concept), dimensie data.",
   "bewijs": "Verwerkingsregister, data-inventarisatie, DPIA-samenvatting"
  },
  {
   "id": "SVB-A-DS-05",
   "titel": "Lifecycle-controls voor data",
   "type": "eis",
   "onderdeel": "pve",
   "adressaat": "dienstverlener",
   "levels": [
    "SEAL-2",
    "SEAL-3",
    "SEAL-4"
   ],
   "als": {
    "dienstmodel": [
     "saas",
     "paas",
     "iaas"
    ]
   },
   "basis": "referentie",
   "source": "svb-maatregelenbibliotheek",
   "locator": "maatregel A-DS-05 (profiel A); onderliggend: EU | SOV-3 / SOV-6 | SEAL-2 basis",
   "thema": "Data-export en portabiliteit",
   "sov": [
    "SOV-3",
    "SOV-6"
   ],
   "verified": false,
   "kandidaat": true,
   "tekst": "Lifecycle-controls voor export, bewaartermijnen, vernietiging en beëindiging zijn vastgelegd en uitvoerbaar.",
   "uitleg": "Kandidaat uit de SVB-maatregelenbibliotheek (concept), dimensie data.",
   "bewijs": "Data lifecycle-beleid, exportprocedure, vernietigingsprocedure"
  },
  {
   "id": "SVB-A-DS-06",
   "titel": "Privileged access op data beperkt en gelogd",
   "type": "eis",
   "onderdeel": "pve",
   "adressaat": "dienstverlener",
   "levels": [
    "SEAL-2",
    "SEAL-3",
    "SEAL-4"
   ],
   "als": {
    "dienstmodel": [
     "saas",
     "paas",
     "iaas"
    ]
   },
   "basis": "referentie",
   "source": "svb-maatregelenbibliotheek",
   "locator": "maatregel A-DS-06 (profiel A); onderliggend: EU | SOV-3 / SOV-4 | SEAL-2 basis",
   "thema": "Privileged access en personeel",
   "sov": [
    "SOV-3",
    "SOV-4"
   ],
   "verified": false,
   "kandidaat": true,
   "tekst": "Privileged access op data en beheerfuncties is beperkt, gelogd en periodiek herbeoordeeld.",
   "uitleg": "Kandidaat uit de SVB-maatregelenbibliotheek (concept), dimensie data.",
   "bewijs": "PAM-beleid, toegangslog, periodieke review-rapportage"
  },
  {
   "id": "SVB-A-DS-07",
   "titel": "BIA en PIA als onderdeel risicoanalyse",
   "type": "eis",
   "onderdeel": "pve",
   "adressaat": "dienstverlener",
   "levels": [
    "SEAL-2",
    "SEAL-3",
    "SEAL-4"
   ],
   "als": {
    "dienstmodel": [
     "saas",
     "paas",
     "iaas"
    ]
   },
   "basis": "referentie",
   "source": "svb-maatregelenbibliotheek",
   "locator": "maatregel A-DS-07 (profiel A); onderliggend: Rijksbrede Handreiking IT-sourcing | randvoorwaarde 1.3 / resultaten fase 1 | basis",
   "thema": "Eigen organisatie (geen eis aan de leverancier)",
   "verified": false,
   "kandidaat": true,
   "tekst": "Een BIA en PIA maken structureel deel uit van de voorafgaande risicoanalyse bij behoeftestelling; de behoeftefase levert daarnaast expliciet BIA, PIA en IB-scan op.",
   "uitleg": "Kandidaat uit de SVB-maatregelenbibliotheek (concept), dimensie data.",
   "bewijs": "BIA-rapport, PIA/DPIA, IB-scan"
  },
  {
   "id": "SVB-A-DS-08",
   "titel": "Monitoring opslag overheidsdata door externe leveranciers",
   "type": "eis",
   "onderdeel": "overeenkomst",
   "adressaat": "dienstverlener",
   "levels": [
    "SEAL-2",
    "SEAL-3",
    "SEAL-4"
   ],
   "als": {
    "dienstmodel": [
     "saas",
     "paas",
     "iaas"
    ]
   },
   "basis": "referentie",
   "source": "svb-maatregelenbibliotheek",
   "locator": "maatregel A-DS-08 (profiel A); onderliggend: Rijksbrede Handreiking IT-sourcing | randvoorwaarde 5.2 | basis",
   "thema": "Eigen organisatie (geen eis aan de leverancier)",
   "verified": false,
   "kandidaat": true,
   "tekst": "Opslag en verwerking van overheidsdata door externe leveranciers worden gemonitord en periodiek geëvalueerd.",
   "uitleg": "Kandidaat uit de SVB-maatregelenbibliotheek (concept), dimensie data.",
   "bewijs": "Leveranciersevaluatie, monitoring-rapportage, contractreviews"
  },
  {
   "id": "SVB-A-DS-09",
   "titel": "Risicoanalyse, classificatie en cryptografie vastgesteld",
   "type": "eis",
   "onderdeel": "pve",
   "adressaat": "dienstverlener",
   "levels": [
    "SEAL-2",
    "SEAL-3",
    "SEAL-4"
   ],
   "als": {
    "dienstmodel": [
     "saas",
     "paas",
     "iaas"
    ]
   },
   "basis": "referentie",
   "source": "svb-maatregelenbibliotheek",
   "locator": "maatregel A-DS-09 (profiel A); onderliggend: Cbw/Cbb | Risicoanalyse, classificatie en cryptografie (Cbw art. 21 lid 3a, h en i; Cbb art. 7, 13 en 16) | wettelijke ondergrens",
   "thema": "Overig (data)",
   "verified": false,
   "kandidaat": true,
   "tekst": "Op basis van een schriftelijk vastgelegde risicoanalyse zijn beveiligingseisen voor gegevensverwerking, classificatie van assets en inzet van cryptografie vastgesteld en aantoonbaar toegepast.",
   "uitleg": "Kandidaat uit de SVB-maatregelenbibliotheek (concept), dimensie data. De SVB noemt dit wettelijk; dat geldt alleen voor wie onder die wet valt (bijv. Cbw/Wwke na aanwijzing).",
   "bewijs": "Risicoanalyse, classificatiematrix, cryptografiebeleid"
  },
  {
   "id": "SVB-A-OS-01",
   "titel": "Jaarlijkse leverancierscontrole en auditrecht",
   "type": "eis",
   "onderdeel": "overeenkomst",
   "adressaat": "dienstverlener",
   "levels": [
    "SEAL-2",
    "SEAL-3",
    "SEAL-4"
   ],
   "als": {
    "dienstmodel": [
     "saas",
     "paas",
     "iaas"
    ]
   },
   "basis": "baseline",
   "source": "svb-maatregelenbibliotheek",
   "locator": "maatregel A-OS-01 (profiel A); onderliggend: BIO2 | 5.20.03 / 5.20.04 | basis",
   "thema": "Auditrecht",
   "verified": false,
   "kandidaat": true,
   "tekst": "Leveranciers tonen jaarlijks in opzet, bestaan en werking aan dat zij aan de gestelde eisen voldoen; de entiteit voert daarnaast zelfstandig validatieonderzoek uit en borgt de mogelijkheid tot externe audit.",
   "uitleg": "Kandidaat uit de SVB-maatregelenbibliotheek (concept), dimensie operationeel.",
   "bewijs": "Auditrapport leverancier (SOC2, ISO27001 of gelijkwaardig), auditclausule in contract"
  },
  {
   "id": "SVB-A-OS-02",
   "titel": "Incidentafhandelingsproces ingericht",
   "type": "eis",
   "onderdeel": "pve",
   "adressaat": "dienstverlener",
   "levels": [
    "SEAL-2",
    "SEAL-3",
    "SEAL-4"
   ],
   "als": {
    "dienstmodel": [
     "saas",
     "paas",
     "iaas"
    ]
   },
   "basis": "baseline",
   "source": "svb-maatregelenbibliotheek",
   "locator": "maatregel A-OS-02 (profiel A); onderliggend: BIO2 | 5.24.01 t/m 5.24.05 | basis",
   "thema": "Continuïteit en incidentrespons",
   "verified": false,
   "kandidaat": true,
   "tekst": "Er is een toegankelijk meldloket, een formele meldprocedure, expliciete proceseigenaarschap voor incidentoplossing, maandelijkse rapportage en koppeling met crisisbeheersing.",
   "uitleg": "Kandidaat uit de SVB-maatregelenbibliotheek (concept), dimensie operationeel.",
   "bewijs": "Incidentprocedure, meldloket gedocumenteerd, escalatieroute"
  },
  {
   "id": "SVB-A-OS-03",
   "titel": "Rollen, verantwoordelijkheden en escalatiepaden vastgelegd",
   "type": "eis",
   "onderdeel": "pve",
   "adressaat": "dienstverlener",
   "levels": [
    "SEAL-2",
    "SEAL-3",
    "SEAL-4"
   ],
   "als": {
    "dienstmodel": [
     "saas",
     "paas",
     "iaas"
    ]
   },
   "basis": "referentie",
   "source": "svb-maatregelenbibliotheek",
   "locator": "maatregel A-OS-03 (profiel A); onderliggend: EU | SOV-4 | SEAL-2 basis",
   "thema": "Overig (operationeel)",
   "sov": [
    "SOV-4"
   ],
   "verified": false,
   "kandidaat": true,
   "tekst": "Rollen, verantwoordelijkheden en escalatiepaden in de beheerketen zijn expliciet vastgelegd.",
   "uitleg": "Kandidaat uit de SVB-maatregelenbibliotheek (concept), dimensie operationeel.",
   "bewijs": "RACI-matrix, beheerhandboek, escalatieprocedure"
  },
  {
   "id": "SVB-A-OS-04",
   "titel": "Incidentafhandeling, logging en monitoring basisniveau",
   "type": "eis",
   "onderdeel": "pve",
   "adressaat": "dienstverlener",
   "levels": [
    "SEAL-2",
    "SEAL-3",
    "SEAL-4"
   ],
   "als": {
    "dienstmodel": [
     "saas",
     "paas",
     "iaas"
    ]
   },
   "basis": "referentie",
   "source": "svb-maatregelenbibliotheek",
   "locator": "maatregel A-OS-04 (profiel A); onderliggend: EU | SOV-4 / SOV-7 | SEAL-2 basis",
   "thema": "Continuïteit en incidentrespons",
   "sov": [
    "SOV-4",
    "SOV-7"
   ],
   "verified": false,
   "kandidaat": true,
   "tekst": "Incidentafhandeling, logging en monitoring zijn aantoonbaar ingericht op basisniveau.",
   "uitleg": "Kandidaat uit de SVB-maatregelenbibliotheek (concept), dimensie operationeel.",
   "bewijs": "Monitoringconfiguratie, incidentregister, logging-overzicht"
  },
  {
   "id": "SVB-A-OS-05",
   "titel": "Jurisdictionele context beoordeeld",
   "type": "eis",
   "onderdeel": "overeenkomst",
   "adressaat": "dienstverlener",
   "levels": [
    "SEAL-2",
    "SEAL-3",
    "SEAL-4"
   ],
   "als": {
    "dienstmodel": [
     "saas",
     "paas",
     "iaas"
    ]
   },
   "basis": "referentie",
   "source": "svb-maatregelenbibliotheek",
   "locator": "maatregel A-OS-05 (profiel A); onderliggend: EU | SOV-2 | SEAL-1/2 basis",
   "thema": "Overig (operationeel)",
   "sov": [
    "SOV-2"
   ],
   "verified": false,
   "kandidaat": true,
   "tekst": "Voor de leverancier, verwerker, relevante onderaannemers, supportketen en contractuele leveringsketen is vastgesteld welk recht van toepassing is, welke jurisdicties feitelijk kunnen doorwerken en of sprake is van materiële blootstelling aan niet-EU/EER-bevoegdheden, sanctieregimes of leveringsbeperkingen.",
   "uitleg": "Kandidaat uit de SVB-maatregelenbibliotheek (concept), dimensie operationeel.",
   "bewijs": "Jurisdictionele analyse, leveranciersprofiel, contractuele borgingsclausules"
  },
  {
   "id": "SVB-A-OS-06",
   "titel": "Eigendom en zeggenschap leverancier inzichtelijk",
   "type": "eis",
   "onderdeel": "pve",
   "adressaat": "dienstverlener",
   "levels": [
    "SEAL-2",
    "SEAL-3",
    "SEAL-4"
   ],
   "als": {
    "dienstmodel": [
     "saas",
     "paas",
     "iaas"
    ]
   },
   "basis": "referentie",
   "source": "svb-maatregelenbibliotheek",
   "locator": "maatregel A-OS-06 (profiel A); onderliggend: EU | SOV-1 / SOV-5 | SEAL-2 basis",
   "thema": "Eigendom, zeggenschap, change of control",
   "sov": [
    "SOV-1",
    "SOV-5"
   ],
   "verified": false,
   "kandidaat": true,
   "tekst": "Eigendom, zeggenschap, moedermaatschappij, kritieke onderaannemers, supportmodel en relevante change-of-control-risico's zijn op basisniveau inzichtelijk en worden betrokken bij de plaatsings- en risicoafweging.",
   "uitleg": "Kandidaat uit de SVB-maatregelenbibliotheek (concept), dimensie operationeel.",
   "bewijs": "Leveranciersprofiel, eigendomsstructuur, change-of-control-clausule"
  },
  {
   "id": "SVB-A-OS-07",
   "titel": "Sourcing-leveringsvorm sluit aan op regieorganisatie",
   "type": "eis",
   "onderdeel": "pve",
   "adressaat": "dienstverlener",
   "levels": [
    "SEAL-2",
    "SEAL-3",
    "SEAL-4"
   ],
   "als": {
    "dienstmodel": [
     "saas",
     "paas",
     "iaas"
    ]
   },
   "basis": "referentie",
   "source": "svb-maatregelenbibliotheek",
   "locator": "maatregel A-OS-07 (profiel A); onderliggend: Rijksbrede Handreiking IT-sourcing | 2.4 / 2.5 | basis",
   "thema": "Overig (operationeel)",
   "verified": false,
   "kandidaat": true,
   "tekst": "De gekozen sourcing-leveringsvorm sluit aan op de regieorganisatie van de organisatie; overheidsbrede ketenverantwoordelijkheid wordt altijd meegenomen in sourcingbeslissingen.",
   "uitleg": "Kandidaat uit de SVB-maatregelenbibliotheek (concept), dimensie operationeel.",
   "bewijs": "Sourcingdocument, regieorganisatiemodel, ketenverantwoordelijkheidsmatrix"
  },
  {
   "id": "SVB-A-OS-08",
   "titel": "Financiële status leveranciers periodiek gecontroleerd",
   "type": "eis",
   "onderdeel": "pve",
   "adressaat": "dienstverlener",
   "levels": [
    "SEAL-2",
    "SEAL-3",
    "SEAL-4"
   ],
   "als": {
    "dienstmodel": [
     "saas",
     "paas",
     "iaas"
    ]
   },
   "basis": "referentie",
   "source": "svb-maatregelenbibliotheek",
   "locator": "maatregel A-OS-08 (profiel A); onderliggend: Rijksbrede Handreiking IT-sourcing | 5.1 | basis",
   "thema": "Financiële gezondheid leverancier",
   "verified": false,
   "kandidaat": true,
   "tekst": "Financiële status en digitale soevereiniteit van gecontracteerde leveranciers worden periodiek gecontroleerd en geëvalueerd.",
   "uitleg": "Kandidaat uit de SVB-maatregelenbibliotheek (concept), dimensie operationeel.",
   "bewijs": "Leveranciersevaluatie-rapportage, financiële beoordeling"
  },
  {
   "id": "SVB-A-OS-09",
   "titel": "Incidentbehandeling schriftelijk vastgelegd",
   "type": "eis",
   "onderdeel": "pve",
   "adressaat": "dienstverlener",
   "levels": [
    "SEAL-2",
    "SEAL-3",
    "SEAL-4"
   ],
   "als": {
    "dienstmodel": [
     "saas",
     "paas",
     "iaas"
    ]
   },
   "basis": "referentie",
   "source": "svb-maatregelenbibliotheek",
   "locator": "maatregel A-OS-09 (profiel A); onderliggend: Cbw/Cbb | Incidentenbehandeling (Cbw art. 21 lid 3b; Cbb art. 8) | wettelijke ondergrens",
   "thema": "Overig (operationeel)",
   "verified": false,
   "kandidaat": true,
   "tekst": "Incidentenbehandeling is schriftelijk ingericht, inclusief detectie, registratie, opvolging, proportionele logging en vastlegging van leerpunten.",
   "uitleg": "Kandidaat uit de SVB-maatregelenbibliotheek (concept), dimensie operationeel. De SVB noemt dit wettelijk; dat geldt alleen voor wie onder die wet valt (bijv. Cbw/Wwke na aanwijzing).",
   "bewijs": "Incidentregister, procesbeschrijving, leerpuntenlog"
  },
  {
   "id": "SVB-A-OS-10",
   "titel": "Dreigingsinformatie beoordeeld en gedocumenteerd",
   "type": "eis",
   "onderdeel": "pve",
   "adressaat": "dienstverlener",
   "levels": [
    "SEAL-2",
    "SEAL-3",
    "SEAL-4"
   ],
   "als": {
    "dienstmodel": [
     "saas",
     "paas",
     "iaas"
    ]
   },
   "basis": "referentie",
   "source": "svb-maatregelenbibliotheek",
   "locator": "maatregel A-OS-10 (profiel A); onderliggend: Cbw/Cbb | Dreigingsinformatie en beveiligingsadviezen (Cbb art. 17) | wettelijke ondergrens",
   "thema": "Eigen organisatie (geen eis aan de leverancier)",
   "verified": false,
   "kandidaat": true,
   "tekst": "Gerichte attenderingen, beveiligingsadviezen en dreigingsinformatie worden beoordeeld; uitkomsten en eventuele aanpassingen van maatregelen worden schriftelijk vastgelegd.",
   "uitleg": "Kandidaat uit de SVB-maatregelenbibliotheek (concept), dimensie operationeel. De SVB noemt dit wettelijk; dat geldt alleen voor wie onder die wet valt (bijv. Cbw/Wwke na aanwijzing).",
   "bewijs": "Dreigingslog, beoordelingsrapportage, maatregelenregister"
  },
  {
   "id": "SVB-A-TS-01",
   "titel": "Exit-strategie vastgelegd in contract",
   "type": "eis",
   "onderdeel": "overeenkomst",
   "adressaat": "dienstverlener",
   "levels": [
    "SEAL-2",
    "SEAL-3",
    "SEAL-4"
   ],
   "als": {
    "dienstmodel": [
     "saas",
     "paas",
     "iaas"
    ]
   },
   "basis": "baseline",
   "source": "svb-maatregelenbibliotheek",
   "locator": "maatregel A-TS-01 (profiel A); onderliggend: BIO2 | 5.20.06 | basis",
   "thema": "Exit en migratieplan",
   "verified": false,
   "kandidaat": true,
   "tekst": "Voorafgaand aan contractering wordt beoordeeld of leveranciersafhankelijkheid beheersbaar is; een expliciet uitgewerkte exit-strategie is vast onderdeel van het contract.",
   "uitleg": "Kandidaat uit de SVB-maatregelenbibliotheek (concept), dimensie technologisch.",
   "bewijs": "Exit-clausule in contract, exit-plan (minimaal uitgewerkt)"
  },
  {
   "id": "SVB-A-TS-02",
   "titel": "Back-up en herstelbeleid ingericht",
   "type": "eis",
   "onderdeel": "pve",
   "adressaat": "dienstverlener",
   "levels": [
    "SEAL-2",
    "SEAL-3",
    "SEAL-4"
   ],
   "als": {
    "dienstmodel": [
     "saas",
     "paas",
     "iaas"
    ]
   },
   "basis": "baseline",
   "source": "svb-maatregelenbibliotheek",
   "locator": "maatregel A-TS-02 (profiel A); onderliggend: BIO2 | 8.13.01 t/m 8.13.04 | basis",
   "thema": "Back-up en onafhankelijk herstel",
   "verified": false,
   "kandidaat": true,
   "tekst": "Back-upbeleid, expliciete RPO/RTO-afweging, gescheiden back-uplocatie en minimaal jaarlijkse hersteltest zijn verplicht ingericht.",
   "uitleg": "Kandidaat uit de SVB-maatregelenbibliotheek (concept), dimensie technologisch.",
   "bewijs": "Back-upbeleid, RPO/RTO-definitie, herstelltest-rapportage"
  },
  {
   "id": "SVB-A-TS-03",
   "titel": "Kritieke koppelingen en platformafhankelijkheden in kaart",
   "type": "eis",
   "onderdeel": "pve",
   "adressaat": "dienstverlener",
   "levels": [
    "SEAL-2",
    "SEAL-3",
    "SEAL-4"
   ],
   "als": {
    "dienstmodel": [
     "saas",
     "paas",
     "iaas"
    ]
   },
   "basis": "referentie",
   "source": "svb-maatregelenbibliotheek",
   "locator": "maatregel A-TS-03 (profiel A); onderliggend: EU | SOV-6 | SEAL-2 basis",
   "thema": "Overig (technologisch)",
   "sov": [
    "SOV-6"
   ],
   "verified": false,
   "kandidaat": true,
   "tekst": "Er is een expliciet overzicht van kritieke koppelingen, platformafhankelijkheden en benodigde skills.",
   "uitleg": "Kandidaat uit de SVB-maatregelenbibliotheek (concept), dimensie technologisch.",
   "bewijs": "Afhankelijkheidsoverzicht, architectuurschets, skills-inventarisatie"
  },
  {
   "id": "SVB-A-TS-04",
   "titel": "Minimaal exitplan aanwezig",
   "type": "eis",
   "onderdeel": "pve",
   "adressaat": "dienstverlener",
   "levels": [
    "SEAL-2",
    "SEAL-3",
    "SEAL-4"
   ],
   "als": {
    "dienstmodel": [
     "saas",
     "paas",
     "iaas"
    ]
   },
   "basis": "referentie",
   "source": "svb-maatregelenbibliotheek",
   "locator": "maatregel A-TS-04 (profiel A); onderliggend: EU | SOV-6 | SEAL-2 basis",
   "thema": "Exit en migratieplan",
   "sov": [
    "SOV-6"
   ],
   "verified": false,
   "kandidaat": true,
   "tekst": "Een exitplan voor geplande beëindiging bestaat en is minimaal uitgewerkt.",
   "uitleg": "Kandidaat uit de SVB-maatregelenbibliotheek (concept), dimensie technologisch.",
   "bewijs": "Exitplan (concept), retransitie-overwegingen"
  },
  {
   "id": "SVB-A-TS-05",
   "titel": "Leveranciersspecifieke afhankelijkheden zichtbaar gemaakt",
   "type": "eis",
   "onderdeel": "pve",
   "adressaat": "dienstverlener",
   "levels": [
    "SEAL-2",
    "SEAL-3",
    "SEAL-4"
   ],
   "als": {
    "dienstmodel": [
     "saas",
     "paas",
     "iaas"
    ]
   },
   "basis": "referentie",
   "source": "svb-maatregelenbibliotheek",
   "locator": "maatregel A-TS-05 (profiel A); onderliggend: EU | SOV-6 | SEAL-2 basis",
   "thema": "Overig (technologisch)",
   "sov": [
    "SOV-6"
   ],
   "verified": false,
   "kandidaat": true,
   "tekst": "Onnodige leveranciersspecifieke afhankelijkheden worden in ontwerp en selectie zichtbaar gemaakt, ook als zij in dit profiel nog niet zwaar worden beperkt.",
   "uitleg": "Kandidaat uit de SVB-maatregelenbibliotheek (concept), dimensie technologisch.",
   "bewijs": "Lock-in analyse, architectuurtoets, selectiedocumentatie"
  },
  {
   "id": "SVB-A-TS-06",
   "titel": "Gebruik van standaarden en interoperabiliteit geborgd",
   "type": "eis",
   "onderdeel": "overeenkomst",
   "adressaat": "dienstverlener",
   "levels": [
    "SEAL-2",
    "SEAL-3",
    "SEAL-4"
   ],
   "als": {
    "dienstmodel": [
     "saas",
     "paas",
     "iaas"
    ]
   },
   "basis": "referentie",
   "source": "svb-maatregelenbibliotheek",
   "locator": "maatregel A-TS-06 (profiel A); onderliggend: Rijksbrede Handreiking IT-sourcing | 2.2 / 2.6 | basis",
   "thema": "Open standaarden en interoperabiliteit",
   "verified": false,
   "kandidaat": true,
   "tekst": "Gebruik van standaarden en interoperabiliteit wordt in sourcing geborgd; de mate van overdraagbaarheid van diensten wordt expliciet meegenomen in de keuze van de sourcing-leveringsvorm.",
   "uitleg": "Kandidaat uit de SVB-maatregelenbibliotheek (concept), dimensie technologisch.",
   "bewijs": "Standaardenlijst, interoperabiliteitseisen in contract, overdraagbaarheidsanalyse"
  },
  {
   "id": "SVB-A-TS-07",
   "titel": "Formeel exit-plan en uitwijkmogelijkheden bij uitbesteding",
   "type": "eis",
   "onderdeel": "pve",
   "adressaat": "dienstverlener",
   "levels": [
    "SEAL-2",
    "SEAL-3",
    "SEAL-4"
   ],
   "als": {
    "dienstmodel": [
     "saas",
     "paas",
     "iaas"
    ]
   },
   "basis": "referentie",
   "source": "svb-maatregelenbibliotheek",
   "locator": "maatregel A-TS-07 (profiel A); onderliggend: Rijksbrede Handreiking IT-sourcing | 3.4 / 4.1 | basis",
   "thema": "Exit en migratieplan",
   "verified": false,
   "kandidaat": true,
   "tekst": "Uitbesteding vindt alleen plaats als er een formeel exit-plan, uitwijkmogelijkheden en risicoanalyses zijn ontwikkeld; beschikbaarheid en continuïteit worden tijdens implementatie geborgd.",
   "uitleg": "Kandidaat uit de SVB-maatregelenbibliotheek (concept), dimensie technologisch.",
   "bewijs": "Exit-plan, uitwijkscenario, risicoanalyse uitbesteding"
  },
  {
   "id": "SVB-A-TS-08",
   "titel": "Bedrijfscontinuïteitsbeleid en herstelafspraken vastgesteld",
   "type": "eis",
   "onderdeel": "pve",
   "adressaat": "dienstverlener",
   "levels": [
    "SEAL-2",
    "SEAL-3",
    "SEAL-4"
   ],
   "als": {
    "dienstmodel": [
     "saas",
     "paas",
     "iaas"
    ]
   },
   "basis": "referentie",
   "source": "svb-maatregelenbibliotheek",
   "locator": "maatregel A-TS-08 (profiel A); onderliggend: Cbw/Cbb | Bedrijfscontinuïteit en crisisbeheer (Cbw art. 21 lid 3c; Cbb art. 9) | wettelijke ondergrens",
   "thema": "Overig (technologisch)",
   "verified": false,
   "kandidaat": true,
   "tekst": "Bedrijfscontinuïteitsbeleid, back-up- en herstelafspraken zijn vastgesteld, schriftelijk vastgelegd en aantoonbaar toegepast.",
   "uitleg": "Kandidaat uit de SVB-maatregelenbibliotheek (concept), dimensie technologisch. De SVB noemt dit wettelijk; dat geldt alleen voor wie onder die wet valt (bijv. Cbw/Wwke na aanwijzing).",
   "bewijs": "BCM-beleid, BCP-document, hersteltest-rapportage"
  },
  {
   "id": "SVB-A-TS-09",
   "titel": "Toegangsbeleid en assetbeheer vastgelegd",
   "type": "eis",
   "onderdeel": "pve",
   "adressaat": "dienstverlener",
   "levels": [
    "SEAL-2",
    "SEAL-3",
    "SEAL-4"
   ],
   "als": {
    "dienstmodel": [
     "saas",
     "paas",
     "iaas"
    ]
   },
   "basis": "referentie",
   "source": "svb-maatregelenbibliotheek",
   "locator": "maatregel A-TS-09 (profiel A); onderliggend: Cbw/Cbb | Toegangsbeleid en assetbeheer (Cbw art. 21 lid 3i; Cbb art. 15 en 16) | wettelijke ondergrens",
   "thema": "Overig (technologisch)",
   "verified": false,
   "kandidaat": true,
   "tekst": "Logische en fysieke toegang en het beheer van kritieke assets zijn beleidsmatig vastgelegd en aantoonbaar toegepast.",
   "uitleg": "Kandidaat uit de SVB-maatregelenbibliotheek (concept), dimensie technologisch. De SVB noemt dit wettelijk; dat geldt alleen voor wie onder die wet valt (bijv. Cbw/Wwke na aanwijzing).",
   "bewijs": "Toegangsbeleid, assetregister, access-reviews"
  },
  {
   "id": "SVB-B-DS-01",
   "titel": "Data inclusief metadata binnen EER — contractueel en technisch",
   "type": "eis",
   "onderdeel": "overeenkomst",
   "adressaat": "dienstverlener",
   "levels": [
    "SEAL-3",
    "SEAL-4"
   ],
   "als": {
    "dienstmodel": [
     "saas",
     "paas",
     "iaas"
    ]
   },
   "basis": "referentie",
   "source": "svb-maatregelenbibliotheek",
   "locator": "maatregel B-DS-01 (profiel B); onderliggend: ABRO | 5.1.4 / 5.1.5",
   "thema": "Datalocatie EU/EER",
   "verified": false,
   "kandidaat": true,
   "tekst": "Data van de opdrachtgever, inclusief metadata en telemetrie, worden waar passend contractueel en technisch binnen Nederland of — na expliciete besluitvorming — de EER gehouden; beheer en onderhoud van de relevante clouddienst vinden binnen de EER plaats.",
   "uitleg": "Kandidaat uit de SVB-maatregelenbibliotheek (concept), dimensie data.",
   "bewijs": "Contractbepaling datalocatie EER, technische verificatie, leveranciersverklaring"
  },
  {
   "id": "SVB-B-DS-02",
   "titel": "Sleutelbeheer onder regie organisatie of goedgekeurde derde",
   "type": "eis",
   "onderdeel": "overeenkomst",
   "adressaat": "dienstverlener",
   "levels": [
    "SEAL-3",
    "SEAL-4"
   ],
   "als": {
    "dienstmodel": [
     "saas",
     "paas",
     "iaas"
    ]
   },
   "basis": "referentie",
   "source": "svb-maatregelenbibliotheek",
   "locator": "maatregel B-DS-02 (profiel B); onderliggend: ABRO | 5.4.1",
   "thema": "Sleutelbeheer bij de klant",
   "verified": false,
   "kandidaat": true,
   "tekst": "Sleutelbeheer staat aantoonbaar onder regie van de opdrachtgever of van een expliciet goedgekeurde derde partij, niet van de CSP zelf.",
   "uitleg": "Kandidaat uit de SVB-maatregelenbibliotheek (concept), dimensie data.",
   "bewijs": "Sleutelbeheerbeleid, HSM/BYOK-documentatie, leverancierscontract sleutelbeheer"
  },
  {
   "id": "SVB-B-DS-03",
   "titel": "Logintegriteit geborgd",
   "type": "eis",
   "onderdeel": "pve",
   "adressaat": "dienstverlener",
   "levels": [
    "SEAL-3",
    "SEAL-4"
   ],
   "als": {
    "dienstmodel": [
     "saas",
     "paas",
     "iaas"
    ]
   },
   "basis": "baseline",
   "source": "svb-maatregelenbibliotheek",
   "locator": "maatregel B-DS-03 (profiel B); onderliggend: BIO2 | 8.15.05 / 8.15.06 | versterkt",
   "thema": "Logging en monitoring voor de klant",
   "verified": false,
   "kandidaat": true,
   "tekst": "Oneigenlijke wijziging of verwijdering van loggegevens wordt als informatiebeveiligingsincident behandeld; de entiteit bepaalt risicogedreven periodieke integriteitstoetsing door een onafhankelijke functionaris.",
   "uitleg": "Kandidaat uit de SVB-maatregelenbibliotheek (concept), dimensie data.",
   "bewijs": "Log-integriteitscontrole, SIEM-configuratie, onafhankelijke toetsing"
  },
  {
   "id": "SVB-B-DS-04",
   "titel": "Cryptografiebeleid met sleutelbeheerverantwoordelijkheid",
   "type": "eis",
   "onderdeel": "pve",
   "adressaat": "dienstverlener",
   "levels": [
    "SEAL-3",
    "SEAL-4"
   ],
   "als": {
    "dienstmodel": [
     "saas",
     "paas",
     "iaas"
    ]
   },
   "basis": "baseline",
   "source": "svb-maatregelenbibliotheek",
   "locator": "maatregel B-DS-04 (profiel B); onderliggend: BIO2 | 8.24.01 / 8.24.04 | versterkt",
   "thema": "Sleutelbeheer bij de klant",
   "verified": false,
   "kandidaat": true,
   "tekst": "Cryptografiebeleid legt vast wanneer cryptografie wordt toegepast, wie sleutelbeheer uitvoert en op welke normen en sterkte het beschermingsniveau is gebaseerd.",
   "uitleg": "Kandidaat uit de SVB-maatregelenbibliotheek (concept), dimensie data.",
   "bewijs": "Cryptografiebeleid, sleutelbeheerprocedure, normreferentie"
  },
  {
   "id": "SVB-B-DS-05",
   "titel": "Aanvullende transparantie bij support- en beheerdata-toegang",
   "type": "eis",
   "onderdeel": "overeenkomst",
   "adressaat": "dienstverlener",
   "levels": [
    "SEAL-3",
    "SEAL-4"
   ],
   "als": {
    "dienstmodel": [
     "saas",
     "paas",
     "iaas"
    ]
   },
   "basis": "referentie",
   "source": "svb-maatregelenbibliotheek",
   "locator": "maatregel B-DS-05 (profiel B); onderliggend: DigiD/change-of-control | aanvullend",
   "thema": "Overig (data)",
   "verified": false,
   "kandidaat": true,
   "tekst": "Voor toegang tot gegevens via support- of beheersituaties gelden aanvullende transparantie- en meldafspraken, inclusief informatieplicht waar juridisch mogelijk bij informatieverzoeken van buitenlandse overheden.",
   "uitleg": "Kandidaat uit de SVB-maatregelenbibliotheek (concept), dimensie data.",
   "bewijs": "Meldafspraken in contract, informatieplichtclausule, transparantieprotocol"
  },
  {
   "id": "SVB-B-DS-06",
   "titel": "Aanvullende datacontroles waar risico dat vereist",
   "type": "eis",
   "onderdeel": "pve",
   "adressaat": "dienstverlener",
   "levels": [
    "SEAL-3",
    "SEAL-4"
   ],
   "als": {
    "dienstmodel": [
     "saas",
     "paas",
     "iaas"
    ]
   },
   "basis": "referentie",
   "source": "svb-maatregelenbibliotheek",
   "locator": "maatregel B-DS-06 (profiel B); onderliggend: EU | SOV-3 | SEAL-3 versterkt",
   "thema": "Overig (data)",
   "sov": [
    "SOV-3"
   ],
   "verified": false,
   "kandidaat": true,
   "tekst": "Aanvullende datacontroles worden toegepast waar risico of gevoeligheid dat vereist, zoals segmentatie, pseudonimisering, scheiding van datasets of verscherpte export- en verwijdermechanismen.",
   "uitleg": "Kandidaat uit de SVB-maatregelenbibliotheek (concept), dimensie data.",
   "bewijs": "Segmentatieontwerp, pseudonimiseringsbeleid, technische controles"
  },
  {
   "id": "SVB-B-DS-07",
   "titel": "AI-diensten: datagebruik contractueel en technisch beheerst",
   "type": "eis",
   "onderdeel": "overeenkomst",
   "adressaat": "dienstverlener",
   "levels": [
    "SEAL-3",
    "SEAL-4"
   ],
   "als": {
    "dienstmodel": [
     "saas",
     "paas",
     "iaas"
    ]
   },
   "basis": "referentie",
   "source": "svb-maatregelenbibliotheek",
   "locator": "maatregel B-DS-07 (profiel B); onderliggend: EU | SOV-3 | SEAL-3 versterkt",
   "thema": "AI: datagebruik en modellen",
   "sov": [
    "SOV-3"
   ],
   "verified": false,
   "kandidaat": true,
   "tekst": "Voor AI-diensten zijn datagebruik, no-training/no-retention, inferentielocatie, logging, modeltelemetrie, embeddings, fine-tuning, verwijderbaarheid en gebruik voor modelverbetering contractueel, technisch en bewijsbaar beheerst.",
   "uitleg": "Kandidaat uit de SVB-maatregelenbibliotheek (concept), dimensie data.",
   "bewijs": "AI-contractclausules, DPA voor AI, no-training-verklaring leverancier"
  },
  {
   "id": "SVB-B-DS-08",
   "titel": "Klantdata exclusief binnen EU — technisch verifieerbaar",
   "type": "eis",
   "onderdeel": "pve",
   "adressaat": "dienstverlener",
   "levels": [
    "SEAL-3",
    "SEAL-4"
   ],
   "als": {
    "dienstmodel": [
     "saas",
     "paas",
     "iaas"
    ]
   },
   "basis": "referentie",
   "source": "svb-maatregelenbibliotheek",
   "locator": "maatregel B-DS-08 (profiel B); onderliggend: EuroStack | Buy European Framework §2 IV | versterkt",
   "thema": "Datalocatie EU/EER",
   "verified": false,
   "kandidaat": true,
   "tekst": "Alle klantdata, inclusief metadata en back-ups, verblijven exclusief binnen de EU; er zijn verifieerbare technische maatregelen die toegang van de provider tot onversleutelde klantdata cryptografisch onmogelijk maken.",
   "uitleg": "Kandidaat uit de SVB-maatregelenbibliotheek (concept), dimensie data.",
   "bewijs": "Technische verificatie EU-datalocatie, cryptografische scheiding provider-toegang"
  },
  {
   "id": "SVB-B-DS-09",
   "titel": "Aanvullende contracteisen bij vitale diensten of bijzondere gegevens",
   "type": "eis",
   "onderdeel": "overeenkomst",
   "adressaat": "dienstverlener",
   "levels": [
    "SEAL-3",
    "SEAL-4"
   ],
   "als": {
    "dienstmodel": [
     "saas",
     "paas",
     "iaas"
    ]
   },
   "basis": "referentie",
   "source": "svb-maatregelenbibliotheek",
   "locator": "maatregel B-DS-09 (profiel B); onderliggend: Rijksbrede Handreiking IT-sourcing | 3.5 | versterkt",
   "thema": "Overig (data)",
   "verified": false,
   "kandidaat": true,
   "tekst": "Bij vitale diensten of diensten met bijzondere gegevens worden aanvullende contractuele voorwaarden opgenomen rond onderaannemers, informatiebeveiliging en auditrechten.",
   "uitleg": "Kandidaat uit de SVB-maatregelenbibliotheek (concept), dimensie data.",
   "bewijs": "Verzwaarde contractclausules, subverwerker-eisen, auditrecht"
  },
  {
   "id": "SVB-B-DS-10",
   "titel": "Classificatie en cryptografie gekoppeld aan workload-risicoanalyse",
   "type": "eis",
   "onderdeel": "pve",
   "adressaat": "dienstverlener",
   "levels": [
    "SEAL-3",
    "SEAL-4"
   ],
   "als": {
    "dienstmodel": [
     "saas",
     "paas",
     "iaas"
    ]
   },
   "basis": "referentie",
   "source": "svb-maatregelenbibliotheek",
   "locator": "maatregel B-DS-10 (profiel B); onderliggend: Cbw/Cbb | classificatie, cryptografie en workloadspecifieke beveiligingseisen (Cbw art. 21 lid 3a, h en i; Cbb art. 7, 13 en 16) | wettelijke ondergrens/versterkt",
   "thema": "Overig (data)",
   "verified": false,
   "kandidaat": true,
   "tekst": "Voor gevoelige datasets zijn classificatie, cryptografie en beveiligingseisen expliciet gekoppeld aan de workload-risicoanalyse; wijzigingen hierin zijn beheerst en herleidbaar.",
   "uitleg": "Kandidaat uit de SVB-maatregelenbibliotheek (concept), dimensie data. De SVB noemt dit wettelijk; dat geldt alleen voor wie onder die wet valt (bijv. Cbw/Wwke na aanwijzing).",
   "bewijs": "Workload-risicoanalyse, classificatiematrix gekoppeld aan cryptografie, wijzigingslog"
  },
  {
   "id": "SVB-B-OS-01",
   "titel": "Risicoanalyse inclusief statelijke dreigingen",
   "type": "eis",
   "onderdeel": "pve",
   "adressaat": "dienstverlener",
   "levels": [
    "SEAL-3",
    "SEAL-4"
   ],
   "als": {
    "dienstmodel": [
     "saas",
     "paas",
     "iaas"
    ]
   },
   "basis": "referentie",
   "source": "svb-maatregelenbibliotheek",
   "locator": "maatregel B-OS-01 (profiel B); onderliggend: ABRO | 5.2.1",
   "thema": "Overig (operationeel)",
   "verified": false,
   "kandidaat": true,
   "tekst": "Een risicoanalyse op het gebruik van de clouddienst, inclusief relevante dreigingen en statelijke actoren, ligt ten grondslag aan de gekozen maatregelen en is verwerkt in het beveiligingsplan.",
   "uitleg": "Kandidaat uit de SVB-maatregelenbibliotheek (concept), dimensie operationeel.",
   "bewijs": "Dreigingsanalyse, cloudrisico-assessment, beveiligingsplan"
  },
  {
   "id": "SVB-B-OS-02",
   "titel": "SOC 2 Type II of gelijkwaardig, plus CSA CCM-implementatie",
   "type": "eis",
   "onderdeel": "pve",
   "adressaat": "dienstverlener",
   "levels": [
    "SEAL-3",
    "SEAL-4"
   ],
   "als": {
    "dienstmodel": [
     "saas",
     "paas",
     "iaas"
    ]
   },
   "basis": "referentie",
   "source": "svb-maatregelenbibliotheek",
   "locator": "maatregel B-OS-02 (profiel B); onderliggend: ABRO | 5.2.2 / 5.2.3 / 5.2.4 / 5.2.5",
   "thema": "Certificering (ISO 27001, SOC 2)",
   "verified": false,
   "kandidaat": true,
   "tekst": "De leverancier beschikt gedurende de contractperiode over een SOC 2 type 2-rapport of een door NBIV als gelijkwaardig beoordeelde verklaring voor de relevante scope, en maakt aantoonbaar hoe de meest recente CSA Cloud Controls Matrix (CSA CCM) is geïmplementeerd, inclusief opzet, bestaan en werking, afwijkingen en wijzigingen die voorafgaande beoordeling vereisen.",
   "uitleg": "Kandidaat uit de SVB-maatregelenbibliotheek (concept), dimensie operationeel.",
   "bewijs": "SOC 2 Type II rapport, CSA CCM-implementatiedocument, equivalentiebeoordeling NBIV"
  },
  {
   "id": "SVB-B-OS-03",
   "titel": "Privileged access via PAM, herleidbaar naar individuen",
   "type": "eis",
   "onderdeel": "pve",
   "adressaat": "dienstverlener",
   "levels": [
    "SEAL-3",
    "SEAL-4"
   ],
   "als": {
    "dienstmodel": [
     "saas",
     "paas",
     "iaas"
    ]
   },
   "basis": "referentie",
   "source": "svb-maatregelenbibliotheek",
   "locator": "maatregel B-OS-03 (profiel B); onderliggend: ABRO | 4.3.9 / 4.3.16 / 4.3.18 / 4.3.20",
   "thema": "Privileged access en personeel",
   "verified": false,
   "kandidaat": true,
   "tekst": "Privileged access wordt beperkt via PAM, periodiek herbeoordeeld en gelogd; activiteiten vanaf beheerdersaccounts zijn herleidbaar naar individuen. Serviceaccounts zijn geregistreerd, periodiek beoordeeld en aan voorwaarden gebonden; break-glass-toegang is procedureel en aantoonbaar afgeschermd.",
   "uitleg": "Kandidaat uit de SVB-maatregelenbibliotheek (concept), dimensie operationeel.",
   "bewijs": "PAM-configuratie, break-glass-procedure, periodieke toegangsreview, serviceaccount-register"
  },
  {
   "id": "SVB-B-OS-04",
   "titel": "Verzwaarde monitoring en logging met herleidbare detectie",
   "type": "eis",
   "onderdeel": "pve",
   "adressaat": "dienstverlener",
   "levels": [
    "SEAL-3",
    "SEAL-4"
   ],
   "als": {
    "dienstmodel": [
     "saas",
     "paas",
     "iaas"
    ]
   },
   "basis": "referentie",
   "source": "svb-maatregelenbibliotheek",
   "locator": "maatregel B-OS-04 (profiel B); onderliggend: ABRO | 5.3.3 + H4 logging-eisen",
   "thema": "Logging en monitoring voor de klant",
   "verified": false,
   "kandidaat": true,
   "tekst": "Monitoring en logging zijn verzwaard ingericht; systeem- en gebruikersactiviteiten zijn herleidbaar en relevante detectie- en alarmeringsmaatregelen zijn aanwezig.",
   "uitleg": "Kandidaat uit de SVB-maatregelenbibliotheek (concept), dimensie operationeel.",
   "bewijs": "SIEM-configuratie, detectieregels, alarmering-documentatie, logaudit"
  },
  {
   "id": "SVB-B-OS-05",
   "titel": "Ketentransparantie toeleveranciers verplicht",
   "type": "eis",
   "onderdeel": "overeenkomst",
   "adressaat": "dienstverlener",
   "levels": [
    "SEAL-3",
    "SEAL-4"
   ],
   "als": {
    "dienstmodel": [
     "saas",
     "paas",
     "iaas"
    ]
   },
   "basis": "baseline",
   "source": "svb-maatregelenbibliotheek",
   "locator": "maatregel B-OS-05 (profiel B); onderliggend: BIO2 | 5.21.02 t/m 5.21.05 | versterkt",
   "thema": "Subverwerkers en keten",
   "verified": false,
   "kandidaat": true,
   "tekst": "Voorafgaand aan en tijdens de looptijd is ketentransparantie over toeleveranciers verplicht; beveiligingseisen werken door in de supply chain en de beveiliging van toeleveringsketens is expliciet onderdeel van de risicoanalyse.",
   "uitleg": "Kandidaat uit de SVB-maatregelenbibliotheek (concept), dimensie operationeel.",
   "bewijs": "Subverwerkerlijst, supply chain-risicobeoordeling, contractuele doorsijpelclausule"
  },
  {
   "id": "SVB-B-OS-06",
   "titel": "Jaarlijkse leveranciersbeoordeling op IB-eisen",
   "type": "eis",
   "onderdeel": "overeenkomst",
   "adressaat": "dienstverlener",
   "levels": [
    "SEAL-3",
    "SEAL-4"
   ],
   "als": {
    "dienstmodel": [
     "saas",
     "paas",
     "iaas"
    ]
   },
   "basis": "baseline",
   "source": "svb-maatregelenbibliotheek",
   "locator": "maatregel B-OS-06 (profiel B); onderliggend: BIO2 | 5.22.01 / 5.22.02 | versterkt",
   "thema": "Auditrecht",
   "verified": false,
   "kandidaat": true,
   "tekst": "De proceseigenaar beoordeelt jaarlijks of leveranciers aan de informatiebeveiligingseisen voldoen, stelt risico's vast, laat mitigerende maatregelen nemen en houdt een actueel register van leveranciers en contracten bij.",
   "uitleg": "Kandidaat uit de SVB-maatregelenbibliotheek (concept), dimensie operationeel.",
   "bewijs": "Jaarlijkse leveranciersbeoordeling, leveranciersregister, contractregister"
  },
  {
   "id": "SVB-B-OS-07",
   "titel": "Netwerktoegang externe leveranciers risicogestuurd en tijdelijk",
   "type": "eis",
   "onderdeel": "pve",
   "adressaat": "dienstverlener",
   "levels": [
    "SEAL-3",
    "SEAL-4"
   ],
   "als": {
    "dienstmodel": [
     "saas",
     "paas",
     "iaas"
    ]
   },
   "basis": "baseline",
   "source": "svb-maatregelenbibliotheek",
   "locator": "maatregel B-OS-07 (profiel B); onderliggend: BIO2 | 8.05.01 | versterkt",
   "thema": "Privileged access en personeel",
   "verified": false,
   "kandidaat": true,
   "tekst": "Netwerktoegang voor externe leveranciers is uitsluitend toegestaan na voorafgaande risicoafweging, onder expliciete voorwaarden en voor een afgebakende duur, met registratie van toegekende rechten.",
   "uitleg": "Kandidaat uit de SVB-maatregelenbibliotheek (concept), dimensie operationeel.",
   "bewijs": "Toegangsverleningsprocedure, toegangslog externe leveranciers, tijdsbegrensing"
  },
  {
   "id": "SVB-B-OS-08",
   "titel": "Extra governance op changes, incidenten en noodwijzigingen",
   "type": "eis",
   "onderdeel": "pve",
   "adressaat": "dienstverlener",
   "levels": [
    "SEAL-3",
    "SEAL-4"
   ],
   "als": {
    "dienstmodel": [
     "saas",
     "paas",
     "iaas"
    ]
   },
   "basis": "referentie",
   "source": "svb-maatregelenbibliotheek",
   "locator": "maatregel B-OS-08 (profiel B); onderliggend: EU | SOV-4 | SEAL-3 versterkt",
   "thema": "Overig (operationeel)",
   "sov": [
    "SOV-4"
   ],
   "verified": false,
   "kandidaat": true,
   "tekst": "Extra governance op changes, incidenten, noodwijzigingen en beheersing van operationele afhankelijkheden is ingericht.",
   "uitleg": "Kandidaat uit de SVB-maatregelenbibliotheek (concept), dimensie operationeel.",
   "bewijs": "Change-managementproces, noodwijzigingsprocedure, incidentescalatiematrix"
  },
  {
   "id": "SVB-B-OS-09",
   "titel": "Service delivery chain aantoonbaar inzichtelijk",
   "type": "eis",
   "onderdeel": "pve",
   "adressaat": "dienstverlener",
   "levels": [
    "SEAL-3",
    "SEAL-4"
   ],
   "als": {
    "dienstmodel": [
     "saas",
     "paas",
     "iaas"
    ]
   },
   "basis": "referentie",
   "source": "svb-maatregelenbibliotheek",
   "locator": "maatregel B-OS-09 (profiel B); onderliggend: EU | SOV-5 | SEAL-3 versterkt",
   "thema": "Subverwerkers en keten",
   "sov": [
    "SOV-5"
   ],
   "verified": false,
   "kandidaat": true,
   "tekst": "Voor kritieke leveranciers, onderaannemers, supportpartijen, softwareleveranciers en beheerketenpartijen is de service delivery chain aantoonbaar inzichtelijk, inclusief locatie, jurisdictie, toegangspaden, afhankelijkheden, auditrechten en meldplichten bij materiële wijzigingen.",
   "uitleg": "Kandidaat uit de SVB-maatregelenbibliotheek (concept), dimensie operationeel.",
   "bewijs": "Ketenkaart, leveranciersprofiel per kritieke partij, meldplichtafspraken"
  },
  {
   "id": "SVB-B-OS-10",
   "titel": "Wijzigingen eigendom, zeggenschap en control plane gemeld",
   "type": "eis",
   "onderdeel": "pve",
   "adressaat": "hoster",
   "levels": [
    "SEAL-3",
    "SEAL-4"
   ],
   "als": {
    "dienstmodel": [
     "paas",
     "iaas"
    ]
   },
   "basis": "referentie",
   "source": "svb-maatregelenbibliotheek",
   "locator": "maatregel B-OS-10 (profiel B); onderliggend: EU | SOV-1 / SOV-2 / SOV-5 | SEAL-3 versterkt",
   "thema": "Eigendom, zeggenschap, change of control",
   "sov": [
    "SOV-1",
    "SOV-2",
    "SOV-5"
   ],
   "verified": false,
   "kandidaat": true,
   "tekst": "Wijzigingen in eigendom, zeggenschap, financiering, onderaanneming, supportmodel, control plane, sanctiepositie of toepasselijk recht worden vooraf of onverwijld gemeld en beoordeeld op soevereiniteitsimpact.",
   "uitleg": "Kandidaat uit de SVB-maatregelenbibliotheek (concept), dimensie operationeel.",
   "bewijs": "Change-of-control-clausule, meldprotocol, soevereiniteitsimpact-beoordeling"
  },
  {
   "id": "SVB-B-OS-11",
   "titel": "Security operations onder voldoende organisatie/EU-regie",
   "type": "eis",
   "onderdeel": "pve",
   "adressaat": "dienstverlener",
   "levels": [
    "SEAL-3",
    "SEAL-4"
   ],
   "als": {
    "dienstmodel": [
     "saas",
     "paas",
     "iaas"
    ]
   },
   "basis": "referentie",
   "source": "svb-maatregelenbibliotheek",
   "locator": "maatregel B-OS-11 (profiel B); onderliggend: EU | SOV-7 | SEAL-3 versterkt",
   "thema": "Overig (operationeel)",
   "sov": [
    "SOV-7"
   ],
   "verified": false,
   "kandidaat": true,
   "tekst": "Security operations, logging, monitoring, kwetsbaarhedenbeheer, patching, incidentonderzoek en compliancebewijs zijn aantoonbaar ingericht onder voldoende organisatie- of EU-regie, inclusief toegang tot relevante logdata, detecties, auditsporen, kwetsbaarheidsinformatie en verantwoordingsinformatie.",
   "uitleg": "Kandidaat uit de SVB-maatregelenbibliotheek (concept), dimensie operationeel.",
   "bewijs": "SecOps-verantwoordelijkheidsmatrix, SIEM-toegang organisatie, auditspoor-toegang"
  },
  {
   "id": "SVB-B-OS-12",
   "titel": "Volledige service delivery chain vanuit Europees grondgebied",
   "type": "eis",
   "onderdeel": "pve",
   "adressaat": "hoster",
   "levels": [
    "SEAL-3",
    "SEAL-4"
   ],
   "als": {
    "dienstmodel": [
     "paas",
     "iaas"
    ]
   },
   "basis": "referentie",
   "source": "svb-maatregelenbibliotheek",
   "locator": "maatregel B-OS-12 (profiel B); onderliggend: EuroStack | Buy European Framework §2 III | versterkt",
   "thema": "Control plane in de EU",
   "verified": false,
   "kandidaat": true,
   "tekst": "De volledige service delivery chain, inclusief datacenters, operational control plane en privileged personnel, is gelokaliseerd en wordt beheerd vanuit Europees grondgebied.",
   "uitleg": "Kandidaat uit de SVB-maatregelenbibliotheek (concept), dimensie operationeel.",
   "bewijs": "Locatiedocumentatie datacenters, control plane-locatie, personeelslocatie beheerteam"
  },
  {
   "id": "SVB-B-OS-13",
   "titel": "Operationele soevereiniteitseisen in inkoopcriteria",
   "type": "eis",
   "onderdeel": "pve",
   "adressaat": "dienstverlener",
   "levels": [
    "SEAL-3",
    "SEAL-4"
   ],
   "als": {
    "dienstmodel": [
     "saas",
     "paas",
     "iaas"
    ]
   },
   "basis": "referentie",
   "source": "svb-maatregelenbibliotheek",
   "locator": "maatregel B-OS-13 (profiel B); onderliggend: EuroStack | Buy European Framework §2 / §5 step 2 | versterkt",
   "thema": "Overig (operationeel)",
   "verified": false,
   "kandidaat": true,
   "tekst": "Voor strategische inkoop worden operationele soevereiniteitseisen expliciet opgenomen als technische specificaties en/of gunningscriteria, zodat de mate van feitelijke operationele beheersing meeweegt in de selectie.",
   "uitleg": "Kandidaat uit de SVB-maatregelenbibliotheek (concept), dimensie operationeel.",
   "bewijs": "Aanbestedingsdocument, technische specificaties, gunningscriteria"
  },
  {
   "id": "SVB-B-OS-14",
   "titel": "Leveranciersconcentratie en financiële gezondheid bewaakt",
   "type": "eis",
   "onderdeel": "pve",
   "adressaat": "dienstverlener",
   "levels": [
    "SEAL-3",
    "SEAL-4"
   ],
   "als": {
    "dienstmodel": [
     "saas",
     "paas",
     "iaas"
    ]
   },
   "basis": "referentie",
   "source": "svb-maatregelenbibliotheek",
   "locator": "maatregel B-OS-14 (profiel B); onderliggend: Rijksbrede Handreiking IT-sourcing | 3.3 / 5.3 | versterkt",
   "thema": "Multi-vendor en concentratie",
   "verified": false,
   "kandidaat": true,
   "tekst": "Leveranciersconcentratie, financiële gezondheid van leveranciers en passende herbeoordeling bij onvoorziene of aanzienlijke veranderingen bij de dienstverlener maken expliciet deel uit van het beheersregime.",
   "uitleg": "Kandidaat uit de SVB-maatregelenbibliotheek (concept), dimensie operationeel.",
   "bewijs": "Concentratieanalyse, financiële monitoringrapportage, herbeoordelingstriggers"
  },
  {
   "id": "SVB-B-OS-17",
   "titel": "Toeleveranciersbeveiliging aantoonbaar beoordeeld",
   "type": "eis",
   "onderdeel": "overeenkomst",
   "adressaat": "dienstverlener",
   "levels": [
    "SEAL-3",
    "SEAL-4"
   ],
   "als": {
    "dienstmodel": [
     "saas",
     "paas",
     "iaas"
    ]
   },
   "basis": "referentie",
   "source": "svb-maatregelenbibliotheek",
   "locator": "maatregel B-OS-17 (profiel B); onderliggend: Cbw/Cbb | beveiliging van de toeleveringsketen (Cbw art. 21 lid 3d; Cbb art. 10) | wettelijke ondergrens/versterkt",
   "thema": "Subverwerkers en keten",
   "verified": false,
   "kandidaat": true,
   "tekst": "Voor rechtstreekse leveranciers en dienstverleners is aantoonbaar beoordeeld hoe afhankelijkheden, toegang, kwetsbaarheden en contractuele mitigerende maatregelen doorwerken op de beveiliging van de workload.",
   "uitleg": "Kandidaat uit de SVB-maatregelenbibliotheek (concept), dimensie operationeel. De SVB noemt dit wettelijk; dat geldt alleen voor wie onder die wet valt (bijv. Cbw/Wwke na aanwijzing).",
   "bewijs": "Supply chain-risicoanalyse, leveranciersbeoordeling, contractuele mitigaties"
  },
  {
   "id": "SVB-B-OS-18",
   "titel": "Beveiligingseisen toegepast bij verwerving en onderhoud",
   "type": "eis",
   "onderdeel": "pve",
   "adressaat": "dienstverlener",
   "levels": [
    "SEAL-3",
    "SEAL-4"
   ],
   "als": {
    "dienstmodel": [
     "saas",
     "paas",
     "iaas"
    ]
   },
   "basis": "referentie",
   "source": "svb-maatregelenbibliotheek",
   "locator": "maatregel B-OS-18 (profiel B); onderliggend: Cbw/Cbb | secure acquisition, development en maintenance (Cbw art. 21 lid 3e; Cbb art. 11) | wettelijke ondergrens/versterkt",
   "thema": "Overig (operationeel)",
   "verified": false,
   "kandidaat": true,
   "tekst": "Beveiligingseisen uit de risicoanalyse worden toegepast bij verwerving, ontwikkeling, wijziging en onderhoud van netwerk- en informatiesystemen, inclusief omgang met kwetsbaarheden.",
   "uitleg": "Kandidaat uit de SVB-maatregelenbibliotheek (concept), dimensie operationeel. De SVB noemt dit wettelijk; dat geldt alleen voor wie onder die wet valt (bijv. Cbw/Wwke na aanwijzing).",
   "bewijs": "SSDLC-documentatie, kwetsbaarheidsbeheerproces, verwerving-checklist"
  },
  {
   "id": "SVB-B-OS-19",
   "titel": "Doeltreffendheid maatregelen periodiek geëvalueerd",
   "type": "eis",
   "onderdeel": "pve",
   "adressaat": "dienstverlener",
   "levels": [
    "SEAL-3",
    "SEAL-4"
   ],
   "als": {
    "dienstmodel": [
     "saas",
     "paas",
     "iaas"
    ]
   },
   "basis": "referentie",
   "source": "svb-maatregelenbibliotheek",
   "locator": "maatregel B-OS-19 (profiel B); onderliggend: Cbw | evaluatie van effectiviteit (Cbb art. 19) | wettelijke ondergrens/versterkt",
   "thema": "Overig (operationeel)",
   "verified": false,
   "kandidaat": true,
   "tekst": "De doeltreffendheid van getroffen maatregelen wordt periodiek geëvalueerd en waar nodig aangepast op basis van risico's, incidenten en praktijkervaring.",
   "uitleg": "Kandidaat uit de SVB-maatregelenbibliotheek (concept), dimensie operationeel. De SVB noemt dit wettelijk; dat geldt alleen voor wie onder die wet valt (bijv. Cbw/Wwke na aanwijzing).",
   "bewijs": "Effectiviteitsevaluatie, verbeterplan, actualisatie maatregelenset"
  },
  {
   "id": "SVB-B-OS-20",
   "titel": "Ernstige verstoringen geïdentificeerd voor continuïteitskritieke voorzieningen",
   "type": "eis",
   "onderdeel": "pve",
   "adressaat": "dienstverlener",
   "levels": [
    "SEAL-3",
    "SEAL-4"
   ],
   "als": {
    "dienstmodel": [
     "saas",
     "paas",
     "iaas"
    ]
   },
   "basis": "referentie",
   "source": "svb-maatregelenbibliotheek",
   "locator": "maatregel B-OS-20 (profiel B); onderliggend: Wwke/CER | risicobeoordeling",
   "thema": "Continuïteit en incidentrespons",
   "verified": false,
   "kandidaat": true,
   "tekst": "Voor voorzieningen met verhoogde continuïteitsimpact, burgerimpact of ketenafhankelijkheid wordt expliciet beoordeeld welke ernstige verstoringen de dienstverlening materieel kunnen raken; daarbij worden in ieder geval leveranciersketen, beheerketen, connectiviteit, identity/toegang, data-uitwisseling en herstelafhankelijkheden betrokken.",
   "uitleg": "Kandidaat uit de SVB-maatregelenbibliotheek (concept), dimensie operationeel. De SVB noemt dit anticiperend: vooruitlopend op wetgeving.",
   "bewijs": "Verstoringsscenario-analyse, ketenrisicobeoordeling, BIA-uitkomst"
  },
  {
   "id": "SVB-B-OS-21",
   "titel": "Verstoringsscenario's vertaald naar herstel- en escalatieprocedures",
   "type": "eis",
   "onderdeel": "pve",
   "adressaat": "dienstverlener",
   "levels": [
    "SEAL-3",
    "SEAL-4"
   ],
   "als": {
    "dienstmodel": [
     "saas",
     "paas",
     "iaas"
    ]
   },
   "basis": "referentie",
   "source": "svb-maatregelenbibliotheek",
   "locator": "maatregel B-OS-21 (profiel B); onderliggend: Wwke/CER | crisisbestendigheid",
   "thema": "Continuïteit en incidentrespons",
   "verified": false,
   "kandidaat": true,
   "tekst": "Voor kritieke of gevoelige voorzieningen zijn verstoringsscenario's vertaald naar uitvoerbare herstel-, escalatie- en communicatieprocedures; de werking daarvan wordt proportioneel aangetoond via bijvoorbeeld een tabletop, ketenoefening of beperkte technische hersteltest.",
   "uitleg": "Kandidaat uit de SVB-maatregelenbibliotheek (concept), dimensie operationeel. De SVB noemt dit anticiperend: vooruitlopend op wetgeving.",
   "bewijs": "Crisisprocedures, oefenrapport tabletop/ketenoefening, hersteltest-resultaten"
  },
  {
   "id": "SVB-B-OS-22",
   "titel": "Ketenafspraken over escalatie en herstelondersteuning",
   "type": "eis",
   "onderdeel": "overeenkomst",
   "adressaat": "dienstverlener",
   "levels": [
    "SEAL-3",
    "SEAL-4"
   ],
   "als": {
    "dienstmodel": [
     "saas",
     "paas",
     "iaas"
    ]
   },
   "basis": "referentie",
   "source": "svb-maatregelenbibliotheek",
   "locator": "maatregel B-OS-22 (profiel B); onderliggend: Wwke/CER | ketenafhankelijkheid",
   "thema": "Continuïteit en incidentrespons",
   "verified": false,
   "kandidaat": true,
   "tekst": "Met leveranciers en relevante ketenpartijen zijn afspraken vastgelegd over escalatie, informatievoorziening, meldroutes, beschikbaarheid van sleutelrollen, ondersteuning bij verstoring en samenwerking bij herstel.",
   "uitleg": "Kandidaat uit de SVB-maatregelenbibliotheek (concept), dimensie operationeel. De SVB noemt dit anticiperend: vooruitlopend op wetgeving.",
   "bewijs": "Ketenafspraken, SLA-herstelondersteuning, meldroute-documentatie"
  },
  {
   "id": "SVB-B-TS-01",
   "titel": "Opdrachtspecifieke architectuur beschikbaar",
   "type": "eis",
   "onderdeel": "pve",
   "adressaat": "hoster",
   "levels": [
    "SEAL-3",
    "SEAL-4"
   ],
   "als": {
    "dienstmodel": [
     "paas",
     "iaas"
    ]
   },
   "basis": "referentie",
   "source": "svb-maatregelenbibliotheek",
   "locator": "maatregel B-TS-01 (profiel B); onderliggend: ABRO | 5.3.1 | referentiepunt / versterkt",
   "thema": "Overig (technologisch)",
   "verified": false,
   "kandidaat": true,
   "tekst": "Voor Profiel B-voorzieningen met verhoogde afhankelijkheid, gegevensgevoeligheid of continuïteitsimpact is een actuele opdrachtspecifieke architectuur beschikbaar. Deze bevat ten minste de relevante locaties van verwerking, opslag, transport, beheeractiviteiten, gebruikte infrastructuur- en systeemcomponenten, toegewezen IT-functies, beheerketens en materiële subverwerkers.",
   "uitleg": "Kandidaat uit de SVB-maatregelenbibliotheek (concept), dimensie technologisch.",
   "bewijs": "Architectuurdocument, deployment-diagram, subverwerkeroverzicht"
  },
  {
   "id": "SVB-B-TS-02",
   "titel": "Leverancier ondersteunt exit- en retransitiestrategie",
   "type": "eis",
   "onderdeel": "pve",
   "adressaat": "dienstverlener",
   "levels": [
    "SEAL-3",
    "SEAL-4"
   ],
   "als": {
    "dienstmodel": [
     "saas",
     "paas",
     "iaas"
    ]
   },
   "basis": "referentie",
   "source": "svb-maatregelenbibliotheek",
   "locator": "maatregel B-TS-02 (profiel B); onderliggend: ABRO | 5.5.3 | referentiepunt / versterkt",
   "thema": "Exit en migratieplan",
   "verified": false,
   "kandidaat": true,
   "tekst": "Voor Profiel B-voorzieningen ondersteunt de leverancier de exit- en retransitiestrategie van de organisatie met actuele documentatie, overdraagbare configuratie- en datainformatie, redelijke medewerking, testbare overdrachtsafspraken en inzicht in afhankelijkheden die exit kunnen belemmeren.",
   "uitleg": "Kandidaat uit de SVB-maatregelenbibliotheek (concept), dimensie technologisch.",
   "bewijs": "Exit-ondersteuningsclausule, overdrachtsprotocol, migratiedocumentatie"
  },
  {
   "id": "SVB-B-TS-03",
   "titel": "CSP-beleid voor clouddienstenselectie en -beëindiging",
   "type": "eis",
   "onderdeel": "pve",
   "adressaat": "dienstverlener",
   "levels": [
    "SEAL-3",
    "SEAL-4"
   ],
   "als": {
    "dienstmodel": [
     "saas",
     "paas",
     "iaas"
    ]
   },
   "basis": "baseline",
   "source": "svb-maatregelenbibliotheek",
   "locator": "maatregel B-TS-03 (profiel B); onderliggend: BIO2 | 5.23.01 | versterkt",
   "thema": "Overig (technologisch)",
   "verified": false,
   "kandidaat": true,
   "tekst": "Er is specifiek CSP-beleid (Cloud Service Providers) voor inventariseren, classificeren, selecteren, beoordelen, managen én beëindigen van cloud-dienstverlening; het beleid wordt minimaal eens per drie jaar herzien en herbeoordeling is verplicht bij belangrijke leverancierswijzigingen.",
   "uitleg": "Kandidaat uit de SVB-maatregelenbibliotheek (concept), dimensie technologisch.",
   "bewijs": "CSP-beleid, leveranciersregister, driejaarlijkse herziening"
  },
  {
   "id": "SVB-B-TS-04",
   "titel": "Hoog-risico kwetsbaarheden versneld gemitigeerd",
   "type": "eis",
   "onderdeel": "pve",
   "adressaat": "dienstverlener",
   "levels": [
    "SEAL-3",
    "SEAL-4"
   ],
   "als": {
    "dienstmodel": [
     "saas",
     "paas",
     "iaas"
    ]
   },
   "basis": "baseline",
   "source": "svb-maatregelenbibliotheek",
   "locator": "maatregel B-TS-04 (profiel B); onderliggend: BIO2 | 8.08.01 t/m 8.08.05 | versterkt",
   "thema": "Overig (technologisch)",
   "verified": false,
   "kandidaat": true,
   "tekst": "Hoog-risico kwetsbaarheden worden versneld gemitigeerd; internetfacing systemen worden periodiek en release-gebonden getest, en bij niet-mitigeerbare high-risk bevindingen mag geen productiegang plaatsvinden.",
   "uitleg": "Kandidaat uit de SVB-maatregelenbibliotheek (concept), dimensie technologisch.",
   "bewijs": "Kwetsbaarhedenregister, pentestrapport, release-gate documentatie"
  },
  {
   "id": "SVB-B-TS-05",
   "titel": "Aanvullende governance bij change of control",
   "type": "eis",
   "onderdeel": "pve",
   "adressaat": "dienstverlener",
   "levels": [
    "SEAL-3",
    "SEAL-4"
   ],
   "als": {
    "dienstmodel": [
     "saas",
     "paas",
     "iaas"
    ]
   },
   "basis": "referentie",
   "source": "svb-maatregelenbibliotheek",
   "locator": "maatregel B-TS-05 (profiel B); onderliggend: DigiD/change-of-control | aanvullend",
   "thema": "Eigendom, zeggenschap, change of control",
   "verified": false,
   "kandidaat": true,
   "tekst": "In contractering en governance worden aanvullende maatregelen overwogen of toegepast rond change of control, significante wijzigingen in eigendom of zeggenschap en de gevolgen daarvan voor vertrouwelijkheid, veiligheid en AVG-naleving.",
   "uitleg": "Kandidaat uit de SVB-maatregelenbibliotheek (concept), dimensie technologisch.",
   "bewijs": "Change-of-control-procedure, eigendomswijziging-protocol, AVG-impactbeoordeling"
  },
  {
   "id": "SVB-B-TS-06",
   "titel": "Concreet alternatief landingpad voor kritieke onderdelen",
   "type": "eis",
   "onderdeel": "pve",
   "adressaat": "hoster",
   "levels": [
    "SEAL-3",
    "SEAL-4"
   ],
   "als": {
    "dienstmodel": [
     "paas",
     "iaas"
    ]
   },
   "basis": "referentie",
   "source": "svb-maatregelenbibliotheek",
   "locator": "maatregel B-TS-06 (profiel B); onderliggend: EU | SOV-6 | SEAL-3 versterkt",
   "thema": "Geo-redundantie en uitwijk",
   "sov": [
    "SOV-6"
   ],
   "verified": false,
   "kandidaat": true,
   "tekst": "Voor kritieke onderdelen bestaat een concreet alternatief landingpad of migratiespoor.",
   "uitleg": "Kandidaat uit de SVB-maatregelenbibliotheek (concept), dimensie technologisch.",
   "bewijs": "Alternatief landingspadanalyse, migratieplan (concept), second-source-assessment"
  },
  {
   "id": "SVB-B-TS-07",
   "titel": "Open standaarden en open-source ter beperking lock-in",
   "type": "eis",
   "onderdeel": "pve",
   "adressaat": "dienstverlener",
   "levels": [
    "SEAL-3",
    "SEAL-4"
   ],
   "als": {
    "dienstmodel": [
     "saas",
     "paas",
     "iaas"
    ]
   },
   "basis": "referentie",
   "source": "svb-maatregelenbibliotheek",
   "locator": "maatregel B-TS-07 (profiel B); onderliggend: EuroStack | Buy European Framework §2 II | versterkt",
   "thema": "Open standaarden en interoperabiliteit",
   "verified": false,
   "kandidaat": true,
   "tekst": "Diensten worden gebouwd op open standaarden en overwegend open-source software om vendor lock-in te beperken, interoperabiliteit te borgen en operationele reversibility mogelijk te maken.",
   "uitleg": "Kandidaat uit de SVB-maatregelenbibliotheek (concept), dimensie technologisch.",
   "bewijs": "Architectuurprincipes open standaarden, open-source-beleid, interoperabiliteitstoets"
  },
  {
   "id": "SVB-B-TS-08",
   "titel": "Modulaire sourcing en multi-leverancier-aanpak",
   "type": "eis",
   "onderdeel": "pve",
   "adressaat": "dienstverlener",
   "levels": [
    "SEAL-3",
    "SEAL-4"
   ],
   "als": {
    "dienstmodel": [
     "saas",
     "paas",
     "iaas"
    ]
   },
   "basis": "referentie",
   "source": "svb-maatregelenbibliotheek",
   "locator": "maatregel B-TS-08 (profiel B); onderliggend: Rijksbrede Handreiking IT-sourcing | 2.9 / 2.13 | versterkt",
   "thema": "Multi-vendor en concentratie",
   "verified": false,
   "kandidaat": true,
   "tekst": "Sourcing wordt waar mogelijk modulair toegepast en gericht op een multi-leverancier/multi-technologie-aanpak, zodat afhankelijkheden worden gespreid en leveringsvormen per kavel kunnen wijzigen zonder grote impact.",
   "uitleg": "Kandidaat uit de SVB-maatregelenbibliotheek (concept), dimensie technologisch.",
   "bewijs": "Sourcingarchitectuur, kavelsplitsing, multi-leveranciersstrategie"
  },
  {
   "id": "SVB-B-TS-09",
   "titel": "Lock-in actief beperkt via portabiliteit en overdraagbaarheid",
   "type": "eis",
   "onderdeel": "overeenkomst",
   "adressaat": "dienstverlener",
   "levels": [
    "SEAL-3",
    "SEAL-4"
   ],
   "als": {
    "dienstmodel": [
     "saas",
     "paas",
     "iaas"
    ]
   },
   "basis": "referentie",
   "source": "svb-maatregelenbibliotheek",
   "locator": "maatregel B-TS-09 (profiel B); onderliggend: Rijksbrede Handreiking IT-sourcing | 3.4 / 4.1 / 4.2 / 4.3 / 5.2 | versterkt",
   "thema": "Exit en migratieplan",
   "verified": false,
   "kandidaat": true,
   "tekst": "Lock-in wordt actief beperkt via interoperabiliteit, overdraagbaarheid, beheersing van huidige en toekomstige retransitierisico's en maatregelen om continuïteit tijdens overdracht te waarborgen.",
   "uitleg": "Kandidaat uit de SVB-maatregelenbibliotheek (concept), dimensie technologisch.",
   "bewijs": "Portabiliteitseis in contract, retransitierisicoanalyse, overdrachtsplan"
  },
  {
   "id": "SVB-B-TS-10",
   "titel": "MFA en beveiligde communicatie op beheer- en supportkanalen",
   "type": "eis",
   "onderdeel": "pve",
   "adressaat": "dienstverlener",
   "levels": [
    "SEAL-3",
    "SEAL-4"
   ],
   "als": {
    "dienstmodel": [
     "saas",
     "paas",
     "iaas"
    ]
   },
   "basis": "referentie",
   "source": "svb-maatregelenbibliotheek",
   "locator": "maatregel B-TS-10 (profiel B); onderliggend: Cbw/Cbb | MFA en beveiligde communicatie waar passend (Cbw art. 21 lid 3j) | wettelijke ondergrens/versterkt",
   "thema": "Overig (technologisch)",
   "verified": false,
   "kandidaat": true,
   "tekst": "Waar passend worden multifactorauthenticatie, continue authenticatie en beveiligde communicatie toegepast op beheer-, support- en crisiscommunicatiekanalen.",
   "uitleg": "Kandidaat uit de SVB-maatregelenbibliotheek (concept), dimensie technologisch. De SVB noemt dit wettelijk; dat geldt alleen voor wie onder die wet valt (bijv. Cbw/Wwke na aanwijzing).",
   "bewijs": "MFA-configuratie, beveiligde kanaalspecificatie, authenticatiebeleid"
  },
  {
   "id": "SVB-B-TS-11",
   "titel": "Herstel- en continuïteitsmaatregelen aantoonbaar verbeterd",
   "type": "eis",
   "onderdeel": "pve",
   "adressaat": "dienstverlener",
   "levels": [
    "SEAL-3",
    "SEAL-4"
   ],
   "als": {
    "dienstmodel": [
     "saas",
     "paas",
     "iaas"
    ]
   },
   "basis": "referentie",
   "source": "svb-maatregelenbibliotheek",
   "locator": "maatregel B-TS-11 (profiel B); onderliggend: Cbw/Cbb | continuïteit en herstel voor kritieke diensten (Cbw art. 21 lid 3c; Cbb art. 9) | wettelijke ondergrens/versterkt",
   "thema": "Overig (technologisch)",
   "verified": false,
   "kandidaat": true,
   "tekst": "Voor kritieke diensten zijn herstel- en continuïteitsmaatregelen zodanig ingericht dat verstoring, herstel en afhankelijkheid van leveranciers aantoonbaar beter beheersbaar zijn.",
   "uitleg": "Kandidaat uit de SVB-maatregelenbibliotheek (concept), dimensie technologisch. De SVB noemt dit wettelijk; dat geldt alleen voor wie onder die wet valt (bijv. Cbw/Wwke na aanwijzing).",
   "bewijs": "BCP, hersteltest-rapportage, leveranciersafhankelijkheidsreductie-plan"
  },
  {
   "id": "SVB-B-TS-12",
   "titel": "Herstel- en doorstartcomponenten benoemd voor continuïteitskritieke voorzieningen",
   "type": "eis",
   "onderdeel": "pve",
   "adressaat": "dienstverlener",
   "levels": [
    "SEAL-3",
    "SEAL-4"
   ],
   "als": {
    "dienstmodel": [
     "saas",
     "paas",
     "iaas"
    ]
   },
   "basis": "referentie",
   "source": "svb-maatregelenbibliotheek",
   "locator": "maatregel B-TS-12 (profiel B); onderliggend: Wwke/CER | herstel/uitwijk/doorstart",
   "thema": "Geo-redundantie en uitwijk",
   "verified": false,
   "kandidaat": true,
   "tekst": "Voor voorzieningen met verhoogde continuïteitsimpact is aantoonbaar gemaakt welke componenten, data, configuratie, documentatie en beheerinformatie nodig zijn om herstel, uitwijk of gecontroleerde doorstart binnen de vereiste continuïteitsdoelen mogelijk te maken.",
   "uitleg": "Kandidaat uit de SVB-maatregelenbibliotheek (concept), dimensie technologisch. De SVB noemt dit anticiperend: vooruitlopend op wetgeving.",
   "bewijs": "Herstelinventarisatie, BIA-uitkomst, uitwijkscenario met componentenlijst"
  },
  {
   "id": "SVB-C-DS-01",
   "titel": "Nederland als voorkeurslocatie voor kroonjuweel-data",
   "type": "eis",
   "onderdeel": "overeenkomst",
   "adressaat": "dienstverlener",
   "levels": [
    "SEAL-4"
   ],
   "als": {
    "dienstmodel": [
     "saas",
     "paas",
     "iaas"
    ]
   },
   "basis": "referentie",
   "source": "svb-maatregelenbibliotheek",
   "locator": "maatregel C-DS-01 (profiel C); onderliggend: ABRO | 5.1.4 | referentiepunt / mogelijke contractuele ondergrens",
   "thema": "Datalocatie EU/EER",
   "verified": false,
   "kandidaat": true,
   "tekst": "Voor Profiel C-componenten geldt Nederland als voorkeurslocatie voor data van de organisatie, inclusief metadata, telemetrie, logging-, beheer- en supportdata. Verwerking binnen de EER kan bestuurlijk acceptabel zijn wanneer aantoonbaar wordt voldaan aan eisen voor gegevenslocatie, toegang, beheer, logging, support, subverwerkers, sleutelbeheer, exit en toetsing en verantwoording. Afwijkingen buiten de EER vragen expliciete besluitvorming, mitigerende maatregelen en restrisicoacceptatie. Indien ABRO formeel van toepassing wordt verklaard, gelden de ABRO-eisen als contractuele ondergrens.",
   "uitleg": "Kandidaat uit de SVB-maatregelenbibliotheek (concept), dimensie data.",
   "bewijs": "Locatiecontractbepaling Nederland/EER, technische verificatie, bestuurlijk besluit bij afwijking"
  },
  {
   "id": "SVB-C-DS-02",
   "titel": "Sleutelbeheer bij organisatie — BYOK/HYOK/HSM/dual control",
   "type": "eis",
   "onderdeel": "pve",
   "adressaat": "dienstverlener",
   "levels": [
    "SEAL-4"
   ],
   "als": {
    "dienstmodel": [
     "saas",
     "paas",
     "iaas"
    ]
   },
   "basis": "referentie",
   "source": "svb-maatregelenbibliotheek",
   "locator": "maatregel C-DS-02 (profiel C); onderliggend: ABRO | 5.4.1 | referentiepunt / Profiel C",
   "thema": "Sleutelbeheer bij de klant",
   "verified": false,
   "kandidaat": true,
   "tekst": "Voor Profiel C-componenten ligt de regie op sleutelbeheer bij de organisatie of bij een expliciet goedgekeurde derde partij met contractuele, technische en organisatorische waarborgen. De cloud- of hostingprovider is niet de enige sleutelhouder en mag niet zelfstandig kunnen beschikken over sleutelmateriaal, herstelmogelijkheden of kritieke decryptiebevoegdheden. Waar passend worden BYOK, HYOK, HSM, gescheiden sleutelbeheer, dual control, break-glass-procedures en periodieke sleutelbeheer-assurance toegepast.",
   "uitleg": "Kandidaat uit de SVB-maatregelenbibliotheek (concept), dimensie data.",
   "bewijs": "BYOK/HYOK-implementatie, HSM-documentatie, sleutelbeheerprocedure, periodieke assurance"
  },
  {
   "id": "SVB-C-DS-03",
   "titel": "Cryptografie en cryptografische continuïteit verzwaard",
   "type": "eis",
   "onderdeel": "pve",
   "adressaat": "dienstverlener",
   "levels": [
    "SEAL-4"
   ],
   "als": {
    "dienstmodel": [
     "saas",
     "paas",
     "iaas"
    ]
   },
   "basis": "baseline",
   "source": "svb-maatregelenbibliotheek",
   "locator": "maatregel C-DS-03 (profiel C); onderliggend: BIO2 | 8.24.01 / 8.24.04 / 8.24.05 | selectieve verzwaring",
   "thema": "Overig (data)",
   "verified": false,
   "kandidaat": true,
   "tekst": "Voor kritieke gegevensverwerking worden cryptografiebeleid, sleutelbeheer en cryptografische continuïteit verzwaard ingericht; waar nodig zijn afspraken over reservecertificaten van een alternatieve leverancier onderdeel van BCM-gereedheid.",
   "uitleg": "Kandidaat uit de SVB-maatregelenbibliotheek (concept), dimensie data.",
   "bewijs": "Verzwaard cryptografiebeleid, reservecertificaten-afspraken, BCM-cryptografie-component"
  },
  {
   "id": "SVB-C-DS-04",
   "titel": "Bestuurlijke governance bij informatieverzoeken en eigendomswijzigingen",
   "type": "eis",
   "onderdeel": "overeenkomst",
   "adressaat": "dienstverlener",
   "levels": [
    "SEAL-4"
   ],
   "als": {
    "dienstmodel": [
     "saas",
     "paas",
     "iaas"
    ]
   },
   "basis": "referentie",
   "source": "svb-maatregelenbibliotheek",
   "locator": "maatregel C-DS-04 (profiel C); onderliggend: DigiD/change-of-control | aanvullend",
   "thema": "Datavorderingen betwisten en melden",
   "verified": false,
   "kandidaat": true,
   "tekst": "Voor informatieverzoeken van overheidsinstanties, data-toegang en eigendomswijzigingen gelden aanvullende governance-eisen, inclusief escalatie, bestuurlijke betrokkenheid en waar passend contractuele verzet- en meldplichten.",
   "uitleg": "Kandidaat uit de SVB-maatregelenbibliotheek (concept), dimensie data.",
   "bewijs": "Informatieverzoek-protocol, bestuurlijke escalatieprocedure, contractuele meldplicht"
  },
  {
   "id": "SVB-C-DS-05",
   "titel": "Maximale regie op toegang en verwerking kroonjuwelen",
   "type": "eis",
   "onderdeel": "pve",
   "adressaat": "dienstverlener",
   "levels": [
    "SEAL-4"
   ],
   "als": {
    "dienstmodel": [
     "saas",
     "paas",
     "iaas"
    ]
   },
   "basis": "referentie",
   "source": "svb-maatregelenbibliotheek",
   "locator": "maatregel C-DS-05 (profiel C); onderliggend: EU | SOV-3 | SEAL-4 maximaal",
   "thema": "Overig (data)",
   "sov": [
    "SOV-3"
   ],
   "verified": false,
   "kandidaat": true,
   "tekst": "Voor de betreffende kroonjuwelen wordt maximale regie op toegang en verwerking verlangd; kritieke data, metadata en beheerinformatie worden zwaarder gescheiden of beperkt behandeld.",
   "uitleg": "Kandidaat uit de SVB-maatregelenbibliotheek (concept), dimensie data.",
   "bewijs": "Toegangscontrolematrix voor kroonjuwelen, scheiding kritieke data, technische afscherming"
  },
  {
   "id": "SVB-C-DS-06",
   "titel": "AI-verwerking Profiel C maximaal of selectief gescheiden beheerst",
   "type": "eis",
   "onderdeel": "pve",
   "adressaat": "dienstverlener",
   "levels": [
    "SEAL-4"
   ],
   "als": {
    "dienstmodel": [
     "saas",
     "paas",
     "iaas"
    ]
   },
   "basis": "referentie",
   "source": "svb-maatregelenbibliotheek",
   "locator": "maatregel C-DS-06 (profiel C); onderliggend: EU | SOV-3 | SEAL-4 maximaal",
   "thema": "AI: datagebruik en modellen",
   "sov": [
    "SOV-3"
   ],
   "verified": false,
   "kandidaat": true,
   "tekst": "Voor kritieke AI-toepassingen of AI-verwerking binnen Profiel C worden datagebruik, promptdata, embeddings, modeltelemetrie, inferentie, modelhosting, sleutelbeheer, logging, verwijderbaarheid en beheerketen maximaal of selectief gescheiden beheerst. Gebruik voor training, modelverbetering of niet-SVB-doeleinden is uitgesloten tenzij expliciet en bestuurlijk gemotiveerd afgeweken wordt.",
   "uitleg": "Kandidaat uit de SVB-maatregelenbibliotheek (concept), dimensie data.",
   "bewijs": "AI-governance Profiel C, no-training-verklaring, beheerketen-scheiding AI"
  },
  {
   "id": "SVB-C-DS-07",
   "titel": "Sovereignty washing voorkomen — volledige datacontrole inclusief metadata",
   "type": "eis",
   "onderdeel": "pve",
   "adressaat": "dienstverlener",
   "levels": [
    "SEAL-4"
   ],
   "als": {
    "dienstmodel": [
     "saas",
     "paas",
     "iaas"
    ]
   },
   "basis": "referentie",
   "source": "svb-maatregelenbibliotheek",
   "locator": "maatregel C-DS-07 (profiel C); onderliggend: EuroStack | Buy European Framework §1 / §2 IV | maximaal",
   "thema": "Datalocatie EU/EER",
   "verified": false,
   "kandidaat": true,
   "tekst": "Voor kroonjuwelen is louter EU-datalocatie onvoldoende; datacontrole inclusief metadata, back-ups en onversleutelde provider-toegang moet zodanig zijn ingericht dat 'sovereignty washing' en schijnbescherming worden voorkomen.",
   "uitleg": "Kandidaat uit de SVB-maatregelenbibliotheek (concept), dimensie data.",
   "bewijs": "Sovereignty-assessment, technische verificatie geen provider-toegang onversleuteld, metadata-controle"
  },
  {
   "id": "SVB-C-DS-08",
   "titel": "Verzwaarde contracteisen onderaannemers als harde voorwaarde",
   "type": "eis",
   "onderdeel": "overeenkomst",
   "adressaat": "dienstverlener",
   "levels": [
    "SEAL-4"
   ],
   "als": {
    "dienstmodel": [
     "saas",
     "paas",
     "iaas"
    ]
   },
   "basis": "referentie",
   "source": "svb-maatregelenbibliotheek",
   "locator": "maatregel C-DS-08 (profiel C); onderliggend: Rijksbrede Handreiking IT-sourcing | 3.5 | maximaal",
   "thema": "Subverwerkers en keten",
   "verified": false,
   "kandidaat": true,
   "tekst": "Voor vitale diensten of diensten met bijzondere gegevens worden verzwaarde contracteisen rondom onderaannemers, informatiebeveiliging en auditrechten niet als nice-to-have maar als harde voorwaarde gehanteerd.",
   "uitleg": "Kandidaat uit de SVB-maatregelenbibliotheek (concept), dimensie data.",
   "bewijs": "Verplichte contractclausules onderaannemers, knock-out-criteria aanbesteding"
  },
  {
   "id": "SVB-C-DS-09",
   "titel": "Cryptografische behendigheid voor trust anchors",
   "type": "eis",
   "onderdeel": "pve",
   "adressaat": "dienstverlener",
   "levels": [
    "SEAL-4"
   ],
   "als": {
    "dienstmodel": [
     "saas",
     "paas",
     "iaas"
    ]
   },
   "basis": "referentie",
   "source": "svb-maatregelenbibliotheek",
   "locator": "maatregel C-DS-09 (profiel C); onderliggend: Cbw/Cbb | cryptografie en cryptografische behendigheid (Cbw art. 21 lid 3h; Cbb art. 13) | wettelijke ondergrens/maximaal",
   "thema": "Overig (data)",
   "verified": false,
   "kandidaat": true,
   "tekst": "Voor trust anchors en kroonjuwelen is cryptografiebeleid uitgewerkt op zodanig niveau dat sleutel- en encryptiekeuzes snel en beheerst kunnen worden aangepast aan veranderende dreiging, kwetsbaarheden of normering.",
   "uitleg": "Kandidaat uit de SVB-maatregelenbibliotheek (concept), dimensie data. De SVB noemt dit wettelijk; dat geldt alleen voor wie onder die wet valt (bijv. Cbw/Wwke na aanwijzing).",
   "bewijs": "Crypto-agility-beleid, sleutelrotatieprocedure, kwantumresilience-assessment"
  },
  {
   "id": "SVB-C-OS-01",
   "titel": "Public cloud Profiel C: aantoonbaar of alternatieve plaatsing",
   "type": "eis",
   "onderdeel": "pve",
   "adressaat": "dienstverlener",
   "levels": [
    "SEAL-4"
   ],
   "als": {
    "dienstmodel": [
     "saas",
     "paas",
     "iaas"
    ]
   },
   "basis": "referentie",
   "source": "svb-maatregelenbibliotheek",
   "locator": "maatregel C-OS-01 (profiel C); onderliggend: ABRO | 5.1.1 | referentiepunt / mogelijke contractuele ondergrens",
   "thema": "Overig (operationeel)",
   "verified": false,
   "kandidaat": true,
   "tekst": "Voor Profiel C-componenten wordt public cloud alleen passend geacht wanneer de vereiste mate van scheiding, operationele regie, toegangsbeheersing, logging, sleutelregie, exit-vermogen, continuïteit en beperking van externe afhankelijkheden aantoonbaar kan worden gerealiseerd. Waar dat niet aantoonbaar kan worden gemaakt, is alternatieve plaatsing nodig: gescheiden hosting, colocatie, managed private cloud, soevereine cloudvariant of hybride patroon.",
   "uitleg": "Kandidaat uit de SVB-maatregelenbibliotheek (concept), dimensie operationeel.",
   "bewijs": "Cloud-soevereiniteitsassessment of alternatieve plaatsingsonderbouwing"
  },
  {
   "id": "SVB-C-OS-02",
   "titel": "Beheer op afstand maximaal beperkt en volledig herleidbaar",
   "type": "eis",
   "onderdeel": "pve",
   "adressaat": "dienstverlener",
   "levels": [
    "SEAL-4"
   ],
   "als": {
    "dienstmodel": [
     "saas",
     "paas",
     "iaas"
    ]
   },
   "basis": "referentie",
   "source": "svb-maatregelenbibliotheek",
   "locator": "maatregel C-OS-02 (profiel C); onderliggend: ABRO | samenstel van eisen",
   "thema": "Privileged access en personeel",
   "verified": false,
   "kandidaat": true,
   "tekst": "Beheer op afstand, onderhoud en toegang door leveranciers of toeleveranciers zijn maximaal beperkt, alleen procedureel toegestaan en volledig herleidbaar.",
   "uitleg": "Kandidaat uit de SVB-maatregelenbibliotheek (concept), dimensie operationeel.",
   "bewijs": "Remote access-procedure, volledige audit trail beheer op afstand, sessieopname"
  },
  {
   "id": "SVB-C-OS-03",
   "titel": "Leveranciers en afhankelijkheden volledig zichtbaar per te beschermen belang",
   "type": "eis",
   "onderdeel": "overeenkomst",
   "adressaat": "dienstverlener",
   "levels": [
    "SEAL-4"
   ],
   "als": {
    "dienstmodel": [
     "saas",
     "paas",
     "iaas"
    ]
   },
   "basis": "referentie",
   "source": "svb-maatregelenbibliotheek",
   "locator": "maatregel C-OS-03 (profiel C); onderliggend: ABRO | samenstel van eisen",
   "thema": "Subverwerkers en keten",
   "verified": false,
   "kandidaat": true,
   "tekst": "Leveranciers, onderaannemers en operationele afhankelijkheden zijn volledig zichtbaar; per betrokken partij is inzichtelijk tot welke te beschermen belangen toegang bestaat en welke eisen contractueel zijn doorgelegd.",
   "uitleg": "Kandidaat uit de SVB-maatregelenbibliotheek (concept), dimensie operationeel.",
   "bewijs": "Volledig leveranciersregister, toegangsmatrix per te beschermen belang, contractdoorlegging"
  },
  {
   "id": "SVB-C-OS-04",
   "titel": "Eigendom en zeggenschap meldplichtig bij wijzigingen",
   "type": "eis",
   "onderdeel": "pve",
   "adressaat": "dienstverlener",
   "levels": [
    "SEAL-4"
   ],
   "als": {
    "dienstmodel": [
     "saas",
     "paas",
     "iaas"
    ]
   },
   "basis": "referentie",
   "source": "svb-maatregelenbibliotheek",
   "locator": "maatregel C-OS-04 (profiel C); onderliggend: ABRO | samenstel van eisen",
   "thema": "Eigendom, zeggenschap, change of control",
   "verified": false,
   "kandidaat": true,
   "tekst": "Eigendom, zeggenschap, bestuursstructuur en voorgenomen wijzigingen daarin worden expliciet gemeld en beoordeeld; samenwerking met buitenlandse bedrijven of overheden is meldplichtig.",
   "uitleg": "Kandidaat uit de SVB-maatregelenbibliotheek (concept), dimensie operationeel.",
   "bewijs": "Meldplichtprocedure eigendom/zeggenschap, beoordeling buitenlandse samenwerking"
  },
  {
   "id": "SVB-C-OS-05",
   "titel": "Speciale bevoegdheden kwartaalbeoordeling, externe toegang strikt tijdelijk",
   "type": "eis",
   "onderdeel": "pve",
   "adressaat": "dienstverlener",
   "levels": [
    "SEAL-4"
   ],
   "als": {
    "dienstmodel": [
     "saas",
     "paas",
     "iaas"
    ]
   },
   "basis": "baseline",
   "source": "svb-maatregelenbibliotheek",
   "locator": "maatregel C-OS-05 (profiel C); onderliggend: BIO2 | 8.02.01 / 8.05.01 | selectieve verzwaring",
   "thema": "Privileged access en personeel",
   "verified": false,
   "kandidaat": true,
   "tekst": "Speciale bevoegdheden worden minimaal ieder kwartaal beoordeeld; externe leveranciers krijgen alleen strikt risicogestuurd, tijdelijk en voorwaardelijk netwerktoegang.",
   "uitleg": "Kandidaat uit de SVB-maatregelenbibliotheek (concept), dimensie operationeel.",
   "bewijs": "Kwartaalreviews speciale bevoegdheden, tijdelijke toegangsregistratie externe partijen"
  },
  {
   "id": "SVB-C-OS-06",
   "titel": "Wettelijke CSIRT-meldingen en CVD-procedure ingericht",
   "type": "eis",
   "onderdeel": "pve",
   "adressaat": "dienstverlener",
   "levels": [
    "SEAL-4"
   ],
   "als": {
    "dienstmodel": [
     "saas",
     "paas",
     "iaas"
    ]
   },
   "basis": "baseline",
   "source": "svb-maatregelenbibliotheek",
   "locator": "maatregel C-OS-06 (profiel C); onderliggend: BIO2 | 5.24.07 / 5.24.08 | selectieve verzwaring",
   "thema": "Overig (operationeel)",
   "verified": false,
   "kandidaat": true,
   "tekst": "Voor kritieke voorzieningen omvat de incidentprocedure expliciet wettelijke CSIRT-meldingen, verwerking van meldingen in risicobehandeling en een ingerichte CVD-procedure (Coordinated Vulnerability Disclosure).",
   "uitleg": "Kandidaat uit de SVB-maatregelenbibliotheek (concept), dimensie operationeel.",
   "bewijs": "CSIRT-meldprocedure, CVD-beleid, integratie meldingen in risicobehandeling"
  },
  {
   "id": "SVB-C-OS-07",
   "titel": "Bestuurlijke besluitplicht bij change of control kritieke categorie",
   "type": "eis",
   "onderdeel": "pve",
   "adressaat": "dienstverlener",
   "levels": [
    "SEAL-4"
   ],
   "als": {
    "dienstmodel": [
     "saas",
     "paas",
     "iaas"
    ]
   },
   "basis": "referentie",
   "source": "svb-maatregelenbibliotheek",
   "locator": "maatregel C-OS-07 (profiel C); onderliggend: DigiD/change-of-control | aanvullend",
   "thema": "Eigendom, zeggenschap, change of control",
   "verified": false,
   "kandidaat": true,
   "tekst": "Voor change of control, fusies, verkoop of significante wijzigingen in eigendom, zeggenschap of operationele afhankelijkheden geldt bestuurlijke besluitplicht. Daarbij wordt expliciet beoordeeld of aanvullende maatregelen volstaan of dat herplaatsing of exit nodig is.",
   "uitleg": "Kandidaat uit de SVB-maatregelenbibliotheek (concept), dimensie operationeel.",
   "bewijs": "Bestuurlijk besluitprotocol change of control, herplaatsings- of exitbeoordeling"
  },
  {
   "id": "SVB-C-OS-08",
   "titel": "Kritieke beheer- en supporttaken onder zwaardere organisatie/EU-regie",
   "type": "eis",
   "onderdeel": "pve",
   "adressaat": "dienstverlener",
   "levels": [
    "SEAL-4"
   ],
   "als": {
    "dienstmodel": [
     "saas",
     "paas",
     "iaas"
    ]
   },
   "basis": "referentie",
   "source": "svb-maatregelenbibliotheek",
   "locator": "maatregel C-OS-08 (profiel C); onderliggend: EU | SOV-4 | SEAL-4 maximaal",
   "thema": "Overig (operationeel)",
   "sov": [
    "SOV-4"
   ],
   "verified": false,
   "kandidaat": true,
   "tekst": "Kritieke beheer- en supporttaken staan aantoonbaar onder zwaardere organisatie- of EU-regie en worden periodiek getoetst op uitvoerbaarheid bij verstoring.",
   "uitleg": "Kandidaat uit de SVB-maatregelenbibliotheek (concept), dimensie operationeel.",
   "bewijs": "Regiemodel kritieke beheertaken, periodieke uitvoeringstoets, regie-escalatiematrix"
  },
  {
   "id": "SVB-C-OS-09",
   "titel": "Security operations Profiel C onder maximale of gescheiden organisatie/EU-regie",
   "type": "eis",
   "onderdeel": "pve",
   "adressaat": "dienstverlener",
   "levels": [
    "SEAL-4"
   ],
   "als": {
    "dienstmodel": [
     "saas",
     "paas",
     "iaas"
    ]
   },
   "basis": "referentie",
   "source": "svb-maatregelenbibliotheek",
   "locator": "maatregel C-OS-09 (profiel C); onderliggend: EU | SOV-7 | SEAL-4 maximaal",
   "thema": "Overig (operationeel)",
   "sov": [
    "SOV-7"
   ],
   "verified": false,
   "kandidaat": true,
   "tekst": "Voor kritieke Profiel C-componenten staan security operations, logging, monitoring, kwetsbaarhedenbeheer, patching, incidentonderzoek, forensische toegang en compliancebewijs onder maximale of selectief gescheiden organisatie- of EU-regie. De de organisatie beschikt, of kan via een geaccepteerde partij beschikken, over zelfstandige toegang tot relevante logdata, detecties, auditsporen, kwetsbaarheidsinformatie en verantwoordingsinformatie.",
   "uitleg": "Kandidaat uit de SVB-maatregelenbibliotheek (concept), dimensie operationeel.",
   "bewijs": "SecOps-scheiding Profiel C, zelfstandige organisatie-logdata-toegang, forensisch protocol"
  },
  {
   "id": "SVB-C-OS-10",
   "titel": "Jurisdiction & Governance als knock-outcriterium",
   "type": "eis",
   "onderdeel": "pve",
   "adressaat": "dienstverlener",
   "levels": [
    "SEAL-4"
   ],
   "als": {
    "dienstmodel": [
     "saas",
     "paas",
     "iaas"
    ]
   },
   "basis": "referentie",
   "source": "svb-maatregelenbibliotheek",
   "locator": "maatregel C-OS-10 (profiel C); onderliggend: EuroStack | Buy European Framework §2 I / §5 step 1 | maximaal",
   "thema": "Overig (operationeel)",
   "verified": false,
   "kandidaat": true,
   "tekst": "Jurisdiction & Governance wordt als knock-outcriterium toegepast: ultimate parent in EU/EEA/EFTA, juridisch gevestigd in Europa en vrij van decisive non-EU control; wie hier niet aan voldoet, valt uit de tender.",
   "uitleg": "Kandidaat uit de SVB-maatregelenbibliotheek (concept), dimensie operationeel.",
   "bewijs": "Aanbestedingsdocument met knock-outcriteria, ultimate beneficial owner-verklaring"
  },
  {
   "id": "SVB-C-OS-11",
   "titel": "Vitale dienstverlening alleen onder strikte voorwaarden uitbesteed",
   "type": "eis",
   "onderdeel": "pve",
   "adressaat": "dienstverlener",
   "levels": [
    "SEAL-4"
   ],
   "als": {
    "dienstmodel": [
     "saas",
     "paas",
     "iaas"
    ]
   },
   "basis": "referentie",
   "source": "svb-maatregelenbibliotheek",
   "locator": "maatregel C-OS-11 (profiel C); onderliggend: Rijksbrede Handreiking IT-sourcing | 2.1 / 2.2 | maximaal",
   "thema": "Overig (operationeel)",
   "verified": false,
   "kandidaat": true,
   "tekst": "Vitale dienstverlening kan alleen onder voorwaarden worden uitbesteed; resultaatverantwoordelijkheid voor vitale diensten blijft binnen de overheid.",
   "uitleg": "Kandidaat uit de SVB-maatregelenbibliotheek (concept), dimensie operationeel.",
   "bewijs": "Uitbestedingstoets vitale diensten, resultaatverantwoordelijkheidsmatrix"
  },
  {
   "id": "SVB-C-OS-12",
   "titel": "Geschiktheidstest en risicoanalyse bij overname leverancier",
   "type": "eis",
   "onderdeel": "pve",
   "adressaat": "dienstverlener",
   "levels": [
    "SEAL-4"
   ],
   "als": {
    "dienstmodel": [
     "saas",
     "paas",
     "iaas"
    ]
   },
   "basis": "referentie",
   "source": "svb-maatregelenbibliotheek",
   "locator": "maatregel C-OS-12 (profiel C); onderliggend: Rijksbrede Handreiking IT-sourcing | 6.1 / 6.2 | maximaal",
   "thema": "Eigendom, zeggenschap, change of control",
   "verified": false,
   "kandidaat": true,
   "tekst": "Bij beëindiging wordt continuïteit expliciet geborgd; bij overnames van gecontracteerde leveranciers volgt opnieuw een geschiktheidstest en risicoanalyse.",
   "uitleg": "Kandidaat uit de SVB-maatregelenbibliotheek (concept), dimensie operationeel.",
   "bewijs": "Continuïteitsplan beëindiging, geschiktheidstest bij overname, risicoanalyse"
  },
  {
   "id": "SVB-C-OS-14",
   "titel": "Dreigingsinformatie kroonjuwelen leidt tot versnelde besluitvorming",
   "type": "eis",
   "onderdeel": "pve",
   "adressaat": "dienstverlener",
   "levels": [
    "SEAL-4"
   ],
   "als": {
    "dienstmodel": [
     "saas",
     "paas",
     "iaas"
    ]
   },
   "basis": "referentie",
   "source": "svb-maatregelenbibliotheek",
   "locator": "maatregel C-OS-14 (profiel C); onderliggend: Cbw/Cbb | gerichte dreigingsinformatie en versnelde opvolging (Cbb art. 17) | wettelijke ondergrens/maximaal",
   "thema": "Overig (operationeel)",
   "verified": false,
   "kandidaat": true,
   "tekst": "Gerichte attenderingen, beveiligingsadviezen en dreigingsinformatie voor kroonjuwelen en trust anchors leiden tot versnelde beoordeling, expliciete besluitvorming en aantoonbare aanpassing van maatregelen.",
   "uitleg": "Kandidaat uit de SVB-maatregelenbibliotheek (concept), dimensie operationeel. De SVB noemt dit wettelijk; dat geldt alleen voor wie onder die wet valt (bijv. Cbw/Wwke na aanwijzing).",
   "bewijs": "Versneld dreigingsresponsprotocol, besluitdocumentatie, maatregelaanpassing-log"
  },
  {
   "id": "SVB-C-OS-15",
   "titel": "Expliciete beoordeling leveranciers met onaanvaardbare risico's",
   "type": "eis",
   "onderdeel": "pve",
   "adressaat": "dienstverlener",
   "levels": [
    "SEAL-4"
   ],
   "als": {
    "dienstmodel": [
     "saas",
     "paas",
     "iaas"
    ]
   },
   "basis": "referentie",
   "source": "svb-maatregelenbibliotheek",
   "locator": "maatregel C-OS-15 (profiel C); onderliggend: Cbw/Cbb | leveranciers met nationale-veiligheidsrisico's (Cbb art. 18) | selectieve verzwaring",
   "thema": "Overig (operationeel)",
   "verified": false,
   "kandidaat": true,
   "tekst": "Voor kritieke componenten wordt expliciet beoordeeld of producten of diensten van specifieke leveranciers onaanvaardbare risico's meebrengen; waar nodig wordt toegewerkt naar vervanging, uitsluiting of een alternatief pad.",
   "uitleg": "Kandidaat uit de SVB-maatregelenbibliotheek (concept), dimensie operationeel. De SVB noemt dit wettelijk; dat geldt alleen voor wie onder die wet valt (bijv. Cbw/Wwke na aanwijzing).",
   "bewijs": "Leveranciers-veiligheidsrisicoanalyse, vervangingsplan, uitsluiting-documentatie"
  },
  {
   "id": "SVB-C-OS-16",
   "titel": "Langdurige uitvalscenario's uitgewerkt voor kroonjuwelen",
   "type": "eis",
   "onderdeel": "pve",
   "adressaat": "dienstverlener",
   "levels": [
    "SEAL-4"
   ],
   "als": {
    "dienstmodel": [
     "saas",
     "paas",
     "iaas"
    ]
   },
   "basis": "referentie",
   "source": "svb-maatregelenbibliotheek",
   "locator": "maatregel C-OS-16 (profiel C); onderliggend: Wwke/CER | crisisbestendigheid",
   "thema": "Continuïteit en incidentrespons",
   "verified": false,
   "kandidaat": true,
   "tekst": "Voor kroonjuwelen, vertrouwensvoorzieningen en voorzieningen met disproportionele maatschappelijke of continuïteitsimpact zijn scenario's uitgewerkt voor langdurige onbeschikbaarheid, sabotage, ketenuitval, verlies van beheercontrole, verstoring van identity/toegang, datatoegang of uitval van kritieke leveranciers.",
   "uitleg": "Kandidaat uit de SVB-maatregelenbibliotheek (concept), dimensie operationeel. De SVB noemt dit anticiperend: vooruitlopend op wetgeving.",
   "bewijs": "Crisisdraaiboeken langdurige uitval, scenario-uitwerkingen, oefenrapportages"
  },
  {
   "id": "SVB-C-OS-17",
   "titel": "Kritieke afhankelijkheden niet volledig bij één onbeheersbare partij",
   "type": "eis",
   "onderdeel": "pve",
   "adressaat": "dienstverlener",
   "levels": [
    "SEAL-4"
   ],
   "als": {
    "dienstmodel": [
     "saas",
     "paas",
     "iaas"
    ]
   },
   "basis": "referentie",
   "source": "svb-maatregelenbibliotheek",
   "locator": "maatregel C-OS-17 (profiel C); onderliggend: Wwke/CER | ketenafhankelijkheid",
   "thema": "Multi-vendor en concentratie",
   "verified": false,
   "kandidaat": true,
   "tekst": "Kritieke operationele afhankelijkheden in beheerketen, support, monitoring, logging, identity, privileged access en herstelprocessen mogen niet zonder expliciet besluit volledig samenvallen bij één onbeheersbare leverancier, jurisdictie, platform of beheerketen.",
   "uitleg": "Kandidaat uit de SVB-maatregelenbibliotheek (concept), dimensie operationeel. De SVB noemt dit anticiperend: vooruitlopend op wetgeving.",
   "bewijs": "Concentratierisicoanalyse, spreiding-architectuurontwerp, bestuurlijk besluit bij concentratie"
  },
  {
   "id": "SVB-C-OS-18",
   "titel": "Crisisbestendige regie- en escalatieafspraken voor geselecteerde voorzieningen",
   "type": "eis",
   "onderdeel": "overeenkomst",
   "adressaat": "dienstverlener",
   "levels": [
    "SEAL-4"
   ],
   "als": {
    "dienstmodel": [
     "saas",
     "paas",
     "iaas"
    ]
   },
   "basis": "referentie",
   "source": "svb-maatregelenbibliotheek",
   "locator": "maatregel C-OS-18 (profiel C); onderliggend: Wwke/CER | escalatie en melding",
   "thema": "Continuïteit en incidentrespons",
   "verified": false,
   "kandidaat": true,
   "tekst": "Voor geselecteerde voorzieningen zijn crisisbestendige regie- en escalatieafspraken ingericht, inclusief prioritaire ondersteuning, toegang tot configuratie- en herstelinformatie, bestuurlijke escalatie, noodwijzigingen, overdracht en melding waar dat juridisch of bestuurlijk vereist is.",
   "uitleg": "Kandidaat uit de SVB-maatregelenbibliotheek (concept), dimensie operationeel. De SVB noemt dit anticiperend: vooruitlopend op wetgeving.",
   "bewijs": "Crisisdraaiboek per voorziening, escalatie-SLA, overdrachtsprotocol noodsituatie"
  },
  {
   "id": "SVB-C-OS-19",
   "titel": "Periodieke rapportage crisisbestendigheid Profiel C",
   "type": "eis",
   "onderdeel": "pve",
   "adressaat": "dienstverlener",
   "levels": [
    "SEAL-4"
   ],
   "als": {
    "dienstmodel": [
     "saas",
     "paas",
     "iaas"
    ]
   },
   "basis": "referentie",
   "source": "svb-maatregelenbibliotheek",
   "locator": "maatregel C-OS-19 (profiel C); onderliggend: Wwke/CER | aantoonbaarheid",
   "thema": "Overig (operationeel)",
   "verified": false,
   "kandidaat": true,
   "tekst": "Voor Profiel C-voorzieningen wordt periodiek gerapporteerd over de actuele staat van crisisbestendigheid, openstaande afhankelijkheden, testresultaten, restrisico's, uitzonderingen en verbetermaatregelen.",
   "uitleg": "Kandidaat uit de SVB-maatregelenbibliotheek (concept), dimensie operationeel. De SVB noemt dit anticiperend: vooruitlopend op wetgeving.",
   "bewijs": "Periodieke crisisbestendigheidsrapportage, restrisico-overzicht, verbetermaatregelenplan"
  },
  {
   "id": "SVB-C-TS-01",
   "titel": "Aantoonbare leveranciersondersteuning exit, architectuurtransparantie en toetsing",
   "type": "eis",
   "onderdeel": "pve",
   "adressaat": "hoster",
   "levels": [
    "SEAL-4"
   ],
   "als": {
    "dienstmodel": [
     "paas",
     "iaas"
    ]
   },
   "basis": "referentie",
   "source": "svb-maatregelenbibliotheek",
   "locator": "maatregel C-TS-01 (profiel C); onderliggend: ABRO | 5.5.3 / 5.3.1 / 5.5.1 | referentiepunt / Profiel C",
   "thema": "Exit en migratieplan",
   "verified": false,
   "kandidaat": true,
   "tekst": "Voor Profiel C-componenten levert de leverancier aantoonbare ondersteuning voor exit, compliance-onderzoeken, architectuurtransparantie en toetsing van relevante wijzigingen. De de organisatie beschikt over actuele en toetsbare informatie over architectuur, beheerketen, locaties, subverwerkers, kritieke systeemcomponenten, control-plane-afhankelijkheden, logging, sleutelbeheer, continuïteitsvoorzieningen en exit-afhankelijkheden. Wijzigingen worden vooraf beoordeeld op soevereiniteitsimpact en restrisico.",
   "uitleg": "Kandidaat uit de SVB-maatregelenbibliotheek (concept), dimensie technologisch.",
   "bewijs": "Architectuurtransparantie-clausule, exit-ondersteuningsprotocol, wijzigingsbeoordeling soevereiniteitsimpact"
  },
  {
   "id": "SVB-C-TS-02",
   "titel": "Exit kroonjuwelen verbonden met hersteldoelen en getoetst herstelvermogen",
   "type": "eis",
   "onderdeel": "pve",
   "adressaat": "dienstverlener",
   "levels": [
    "SEAL-4"
   ],
   "als": {
    "dienstmodel": [
     "saas",
     "paas",
     "iaas"
    ]
   },
   "basis": "baseline",
   "source": "svb-maatregelenbibliotheek",
   "locator": "maatregel C-TS-02 (profiel C); onderliggend: BIO2 | 5.20.06 / 8.13.02 t/m 8.13.04 | selectieve verzwaring",
   "thema": "Exit en migratieplan",
   "verified": false,
   "kandidaat": true,
   "tekst": "Voor kroonjuwelen is exit niet alleen contractueel benoemd, maar verbonden met expliciete hersteldoelen, gescheiden back-upopslag en periodiek getoetst herstelvermogen.",
   "uitleg": "Kandidaat uit de SVB-maatregelenbibliotheek (concept), dimensie technologisch.",
   "bewijs": "Exitplan met hersteldoelen, gescheiden back-upopslag, periodieke hersteltest-rapportage"
  },
  {
   "id": "SVB-C-TS-03",
   "titel": "Portabiliteit-by-design; leveranciersafhankelijkheden op expliciet besluit",
   "type": "eis",
   "onderdeel": "pve",
   "adressaat": "dienstverlener",
   "levels": [
    "SEAL-4"
   ],
   "als": {
    "dienstmodel": [
     "saas",
     "paas",
     "iaas"
    ]
   },
   "basis": "referentie",
   "source": "svb-maatregelenbibliotheek",
   "locator": "maatregel C-TS-03 (profiel C); onderliggend: EU | SOV-6 | SEAL-4 maximaal",
   "thema": "Data-export en portabiliteit",
   "sov": [
    "SOV-6"
   ],
   "verified": false,
   "kandidaat": true,
   "tekst": "Portabiliteit-by-design is uitgangspunt voor de betreffende component; leveranciersspecifieke afhankelijkheden zijn alleen toegestaan op basis van expliciet besluit.",
   "uitleg": "Kandidaat uit de SVB-maatregelenbibliotheek (concept), dimensie technologisch.",
   "bewijs": "Portabiliteitsontwerp, architectuurprincipe portabiliteit-by-design, besluitdocument leveranciersafhankelijkheid"
  },
  {
   "id": "SVB-C-TS-04",
   "titel": "Aantoonbaar alternatief landingpad, second source of gescheiden voorziening",
   "type": "eis",
   "onderdeel": "overeenkomst",
   "adressaat": "hoster",
   "levels": [
    "SEAL-4"
   ],
   "als": {
    "dienstmodel": [
     "paas",
     "iaas"
    ]
   },
   "basis": "referentie",
   "source": "svb-maatregelenbibliotheek",
   "locator": "maatregel C-TS-04 (profiel C); onderliggend: EU | SOV-6 | SEAL-4 maximaal",
   "thema": "Geo-redundantie en uitwijk",
   "sov": [
    "SOV-6"
   ],
   "verified": false,
   "kandidaat": true,
   "tekst": "Er bestaat een aantoonbaar alternatief landingpad, second source, fallback of gescheiden/hybride voorziening waar dat nodig is om handelingsvermogen bij verstoring te borgen.",
   "uitleg": "Kandidaat uit de SVB-maatregelenbibliotheek (concept), dimensie technologisch.",
   "bewijs": "Alternatief landingspad-analyse, second-source-overeenkomst of -assessment, gescheiden/hybride architectuurontwerp"
  },
  {
   "id": "SVB-C-TS-05",
   "titel": "Sovereign prison niet geaccepteerd voor kritieke digitale voorzieningen",
   "type": "eis",
   "onderdeel": "pve",
   "adressaat": "dienstverlener",
   "levels": [
    "SEAL-4"
   ],
   "als": {
    "dienstmodel": [
     "saas",
     "paas",
     "iaas"
    ]
   },
   "basis": "referentie",
   "source": "svb-maatregelenbibliotheek",
   "locator": "maatregel C-TS-05 (profiel C); onderliggend: EuroStack | Buy European Framework §1 / §2 II | maximaal",
   "thema": "Overig (technologisch)",
   "verified": false,
   "kandidaat": true,
   "tekst": "Voor kritieke digitale voorzieningen wordt een 'sovereign prison' niet geaccepteerd: EU-opslag op gesloten, propriëtaire buitenlandse kerntechnologie zonder reversibility is expliciet een onwenselijk risicopatroon.",
   "uitleg": "Kandidaat uit de SVB-maatregelenbibliotheek (concept), dimensie technologisch.",
   "bewijs": "Sovereign prison-risicoanalyse, reversibility-assessment, architectuurtoets op propriëtaire afhankelijkheden"
  },
  {
   "id": "SVB-C-TS-06",
   "titel": "Minimumniveaus soevereiniteit als technische specificaties in aanbesteding",
   "type": "eis",
   "onderdeel": "pve",
   "adressaat": "dienstverlener",
   "levels": [
    "SEAL-4"
   ],
   "als": {
    "dienstmodel": [
     "saas",
     "paas",
     "iaas"
    ]
   },
   "basis": "referentie",
   "source": "svb-maatregelenbibliotheek",
   "locator": "maatregel C-TS-06 (profiel C); onderliggend: EuroStack | Buy European Framework §5 step 2 | maximaal",
   "thema": "Overig (technologisch)",
   "verified": false,
   "kandidaat": true,
   "tekst": "Voor strategische aanbestedingen worden minimumniveaus voor technische, operationele en data-soevereiniteit rechtstreeks in de uitvraag gezet als technische specificaties en scoringscriteria.",
   "uitleg": "Kandidaat uit de SVB-maatregelenbibliotheek (concept), dimensie technologisch.",
   "bewijs": "Aanbestedingsdocument met soevereiniteitsspecificaties, scoringscriteria soevereiniteit"
  },
  {
   "id": "SVB-C-TS-07",
   "titel": "Exit-plannen periodiek getest",
   "type": "eis",
   "onderdeel": "pve",
   "adressaat": "dienstverlener",
   "levels": [
    "SEAL-4"
   ],
   "als": {
    "dienstmodel": [
     "saas",
     "paas",
     "iaas"
    ]
   },
   "basis": "referentie",
   "source": "svb-maatregelenbibliotheek",
   "locator": "maatregel C-TS-07 (profiel C); onderliggend: Rijksbrede Handreiking IT-sourcing | 6.3 | maximaal",
   "thema": "Exit en migratieplan",
   "verified": false,
   "kandidaat": true,
   "tekst": "Exit-plannen worden periodiek getest; bevindingen leiden tot een bijgewerkte versie van het exit-plan.",
   "uitleg": "Kandidaat uit de SVB-maatregelenbibliotheek (concept), dimensie technologisch.",
   "bewijs": "Exit-testrapportage, bijgewerkt exit-plan, verbeteracties uit tests"
  },
  {
   "id": "SVB-C-TS-08",
   "titel": "Dubbele dijkbewaking bij overdracht dienstverlening",
   "type": "eis",
   "onderdeel": "pve",
   "adressaat": "dienstverlener",
   "levels": [
    "SEAL-4"
   ],
   "als": {
    "dienstmodel": [
     "saas",
     "paas",
     "iaas"
    ]
   },
   "basis": "referentie",
   "source": "svb-maatregelenbibliotheek",
   "locator": "maatregel C-TS-08 (profiel C); onderliggend: Rijksbrede Handreiking IT-sourcing | fase 6, activiteit 2 / dubbele dijkbewaking | maximaal",
   "thema": "Overig (technologisch)",
   "verified": false,
   "kandidaat": true,
   "tekst": "Bij overdracht van dienstverlening wordt 'dubbele dijkbewaking' geborgd, zodat kennis en kundigheid niet direct wegvallen na decharge van de latende partij.",
   "uitleg": "Kandidaat uit de SVB-maatregelenbibliotheek (concept), dimensie technologisch.",
   "bewijs": "Overdrachtplan met dubbele dijkbewaking, kennisborging-protocol, decharge-procedure"
  },
  {
   "id": "SVB-C-TS-10",
   "titel": "Noodvoorzieningen en crisiscommunicatie voor trust anchors ingericht",
   "type": "eis",
   "onderdeel": "overeenkomst",
   "adressaat": "dienstverlener",
   "levels": [
    "SEAL-4"
   ],
   "als": {
    "dienstmodel": [
     "saas",
     "paas",
     "iaas"
    ]
   },
   "basis": "referentie",
   "source": "svb-maatregelenbibliotheek",
   "locator": "maatregel C-TS-10 (profiel C); onderliggend: Cbw/Cbb | continuïteit, noodvoorzieningen en crisiscommunicatie (Cbw art. 21 lid 3c en j; Cbb art. 9) | wettelijke ondergrens/maximaal",
   "thema": "Overig (technologisch)",
   "verified": false,
   "kandidaat": true,
   "tekst": "Voor trust anchors en kroonjuwelen zijn noodvoorzieningen, crisiscommunicatie en herstelvoorzieningen expliciet ingericht voor doordraai bij verstoring van primaire beheer- of leverancierskanalen.",
   "uitleg": "Kandidaat uit de SVB-maatregelenbibliotheek (concept), dimensie technologisch. De SVB noemt dit wettelijk; dat geldt alleen voor wie onder die wet valt (bijv. Cbw/Wwke na aanwijzing).",
   "bewijs": "Noodvoorzieningsplan, crisiscommunicatieprotocol, alternatief beheerkanaal"
  },
  {
   "id": "SVB-C-TS-11",
   "titel": "Kritieke beheerrollen en privileged access gescheiden en zwaarder gemonitord",
   "type": "eis",
   "onderdeel": "pve",
   "adressaat": "dienstverlener",
   "levels": [
    "SEAL-4"
   ],
   "als": {
    "dienstmodel": [
     "saas",
     "paas",
     "iaas"
    ]
   },
   "basis": "referentie",
   "source": "svb-maatregelenbibliotheek",
   "locator": "maatregel C-TS-11 (profiel C); onderliggend: Cbw/Cbb | scheiding van kritieke rollen en toegangen (Cbw art. 21 lid 3i en j; Cbb art. 6, 14 en 15) | wettelijke ondergrens/maximaal",
   "thema": "Privileged access en personeel",
   "verified": false,
   "kandidaat": true,
   "tekst": "Kritieke beheerrollen, privileged access en noodtoegang zijn expliciet aangewezen, zoveel mogelijk gescheiden en zwaarder gemonitord; waar volledige scheiding niet mogelijk is, wordt dit onderbouwd en voorzien van compenserende maatregelen.",
   "uitleg": "Kandidaat uit de SVB-maatregelenbibliotheek (concept), dimensie technologisch. De SVB noemt dit wettelijk; dat geldt alleen voor wie onder die wet valt (bijv. Cbw/Wwke na aanwijzing).",
   "bewijs": "Rolscheiding-architectuur, monitoring kritieke rollen, compenserende maatregelen bij niet-scheiding"
  },
  {
   "id": "SVB-C-TS-12",
   "titel": "Aantoonbaar uitvoerbaar uitwijk- en doorstartpad voor kritieke componenten",
   "type": "eis",
   "onderdeel": "pve",
   "adressaat": "dienstverlener",
   "levels": [
    "SEAL-4"
   ],
   "als": {
    "dienstmodel": [
     "saas",
     "paas",
     "iaas"
    ]
   },
   "basis": "referentie",
   "source": "svb-maatregelenbibliotheek",
   "locator": "maatregel C-TS-12 (profiel C); onderliggend: Wwke/CER | herstel/uitwijk/doorstart",
   "thema": "Geo-redundantie en uitwijk",
   "verified": false,
   "kandidaat": true,
   "tekst": "Voor kritieke componenten volstaat een papieren exitplan niet; er is een aantoonbaar uitvoerbaar uitwijk-, doorstart- of alternatief handelingspad waarmee de de organisatie de dienstverlening kan herstellen, tijdelijk gecontroleerd kan voortzetten of naar een alternatief kan overbrengen wanneer de reguliere keten niet beschikbaar is.",
   "uitleg": "Kandidaat uit de SVB-maatregelenbibliotheek (concept), dimensie technologisch. De SVB noemt dit anticiperend: vooruitlopend op wetgeving.",
   "bewijs": "Getoetst uitwijkplan, doorstart-oefening, alternatief handelingspad met testresultaten"
  },
  {
   "id": "SVB-C-TS-13",
   "titel": "Hersteldata kroonjuwelen niet volledig afhankelijk van één leverancier",
   "type": "eis",
   "onderdeel": "pve",
   "adressaat": "dienstverlener",
   "levels": [
    "SEAL-4"
   ],
   "als": {
    "dienstmodel": [
     "saas",
     "paas",
     "iaas"
    ]
   },
   "basis": "referentie",
   "source": "svb-maatregelenbibliotheek",
   "locator": "maatregel C-TS-13 (profiel C); onderliggend: Wwke/CER | herstel/uitwijk/doorstart",
   "thema": "Back-up en onafhankelijk herstel",
   "verified": false,
   "kandidaat": true,
   "tekst": "Voor kroonjuwelen en vertrouwensvoorzieningen zijn hersteldata, configuratie, documentatie, exportmogelijkheden, sleutelmaterialen en beheerinformatie zodanig geborgd dat herstel of doorstart niet volledig afhankelijk is van de beschikbaarheid of medewerking van één kritieke leverancier of beheerketen.",
   "uitleg": "Kandidaat uit de SVB-maatregelenbibliotheek (concept), dimensie technologisch. De SVB noemt dit anticiperend: vooruitlopend op wetgeving.",
   "bewijs": "Onafhankelijke hersteldata-opslag, exporttest, configuratie-backup buiten leverancierssystemen"
  },
  {
   "id": "VNG-G01",
   "titel": "Contract laat andere leveranciers toe, geen afhankelijkheid van één partij",
   "type": "eis",
   "onderdeel": "overeenkomst",
   "adressaat": "dienstverlener",
   "levels": [
    "SEAL-2",
    "SEAL-3",
    "SEAL-4"
   ],
   "wens": [
    "SEAL-1"
   ],
   "bbn": {
    "eis": [
     "bbn2",
     "bbn3"
    ],
    "wens": [
     "bbn1"
    ]
   },
   "als": {
    "dienstmodel": [
     "saas",
     "paas",
     "iaas"
    ]
   },
   "basis": "baseline",
   "source": "handreiking-cloud",
   "locator": "bijlage 10, G01 (risico R1); selectie per BBN §4.3",
   "thema": "Multi-vendor en concentratie",
   "verified": false,
   "kandidaat": true,
   "tekst": "Contract laat andere leveranciers toe, geen afhankelijkheid van één partij.",
   "uitleg": "Kandidaat uit VNG Handreiking cloud, bijlage 10 (samengevat door het team). Formuleer de bestektekst op basis van de handreiking zelf.",
   "bewijs": "Conceptcontract"
  },
  {
   "id": "VNG-G02",
   "titel": "Meerdere leveranciers gelijktijdig in te zetten",
   "type": "eis",
   "onderdeel": "pve",
   "adressaat": "dienstverlener",
   "levels": [
    "SEAL-2",
    "SEAL-3",
    "SEAL-4"
   ],
   "wens": [
    "SEAL-1"
   ],
   "bbn": {
    "eis": [
     "bbn2",
     "bbn3"
    ],
    "wens": [
     "bbn1"
    ]
   },
   "als": {
    "dienstmodel": [
     "saas",
     "paas",
     "iaas"
    ]
   },
   "basis": "baseline",
   "source": "handreiking-cloud",
   "locator": "bijlage 10, G02 (risico R1); selectie per BBN §4.3",
   "thema": "Multi-vendor en concentratie",
   "verified": false,
   "kandidaat": true,
   "tekst": "Meerdere leveranciers gelijktijdig in te zetten.",
   "uitleg": "Kandidaat uit VNG Handreiking cloud, bijlage 10 (samengevat door het team). Formuleer de bestektekst op basis van de handreiking zelf.",
   "bewijs": "Architectuurbeschrijving"
  },
  {
   "id": "VNG-G03",
   "titel": "Volledig inzicht in infrastructuur, subverwerkers en afhankelijkheden",
   "type": "eis",
   "onderdeel": "pve",
   "adressaat": "dienstverlener",
   "levels": [
    "SEAL-2",
    "SEAL-3",
    "SEAL-4"
   ],
   "wens": [
    "SEAL-1"
   ],
   "bbn": {
    "eis": [
     "bbn2",
     "bbn3"
    ],
    "wens": [
     "bbn1"
    ]
   },
   "als": {
    "dienstmodel": [
     "saas",
     "paas",
     "iaas"
    ]
   },
   "basis": "baseline",
   "source": "handreiking-cloud",
   "locator": "bijlage 10, G03 (risico R1); selectie per BBN §4.3",
   "thema": "Subverwerkers en keten",
   "verified": false,
   "kandidaat": true,
   "tekst": "Volledig inzicht in infrastructuur, subverwerkers en afhankelijkheden.",
   "uitleg": "Kandidaat uit VNG Handreiking cloud, bijlage 10 (samengevat door het team). Formuleer de bestektekst op basis van de handreiking zelf.",
   "bewijs": "Subverwerkersoverzicht"
  },
  {
   "id": "VNG-G04",
   "titel": "Kritieke workloads technisch te spreiden over omgevingen",
   "type": "eis",
   "onderdeel": "pve",
   "adressaat": "dienstverlener",
   "levels": [
    "SEAL-2",
    "SEAL-3",
    "SEAL-4"
   ],
   "wens": [
    "SEAL-1"
   ],
   "bbn": {
    "eis": [
     "bbn2",
     "bbn3"
    ],
    "wens": [
     "bbn1"
    ]
   },
   "als": {
    "dienstmodel": [
     "saas",
     "paas",
     "iaas"
    ]
   },
   "basis": "baseline",
   "source": "handreiking-cloud",
   "locator": "bijlage 10, G04 (risico R1); selectie per BBN §4.3",
   "thema": "Multi-vendor en concentratie",
   "verified": false,
   "kandidaat": true,
   "tekst": "Kritieke workloads technisch te spreiden over omgevingen.",
   "uitleg": "Kandidaat uit VNG Handreiking cloud, bijlage 10 (samengevat door het team). Formuleer de bestektekst op basis van de handreiking zelf.",
   "bewijs": "Architectuurprincipe"
  },
  {
   "id": "VNG-G05",
   "titel": "Verkaveling over logisch gescheiden omgevingen (tegen cascade failures)",
   "type": "eis",
   "onderdeel": "pve",
   "adressaat": "dienstverlener",
   "levels": [
    "SEAL-2",
    "SEAL-3",
    "SEAL-4"
   ],
   "wens": [
    "SEAL-1"
   ],
   "bbn": {
    "eis": [
     "bbn2",
     "bbn3"
    ],
    "wens": [
     "bbn1"
    ]
   },
   "als": {
    "dienstmodel": [
     "saas",
     "paas",
     "iaas"
    ]
   },
   "basis": "baseline",
   "source": "handreiking-cloud",
   "locator": "bijlage 10, G05 (risico R1); selectie per BBN §4.3",
   "thema": "Multi-vendor en concentratie",
   "verified": false,
   "kandidaat": true,
   "tekst": "Verkaveling over logisch gescheiden omgevingen (tegen cascade failures).",
   "uitleg": "Kandidaat uit VNG Handreiking cloud, bijlage 10 (samengevat door het team). Formuleer de bestektekst op basis van de handreiking zelf.",
   "bewijs": "Ontwerpbeschrijving"
  },
  {
   "id": "VNG-G06",
   "titel": "Open standaarden",
   "type": "eis",
   "onderdeel": "pve",
   "adressaat": "dienstverlener",
   "levels": [
    "SEAL-2",
    "SEAL-3",
    "SEAL-4"
   ],
   "wens": [
    "SEAL-1"
   ],
   "bbn": {
    "eis": [
     "bbn2",
     "bbn3"
    ],
    "wens": [
     "bbn1"
    ]
   },
   "als": {
    "dienstmodel": [
     "saas",
     "paas",
     "iaas"
    ]
   },
   "basis": "baseline",
   "source": "handreiking-cloud",
   "locator": "bijlage 10, G06 (risico R2); selectie per BBN §4.3",
   "thema": "Open standaarden en interoperabiliteit",
   "verified": false,
   "kandidaat": true,
   "tekst": "Open standaarden.",
   "uitleg": "Kandidaat uit VNG Handreiking cloud, bijlage 10 (samengevat door het team). Formuleer de bestektekst op basis van de handreiking zelf.",
   "bewijs": "Technische beschrijving"
  },
  {
   "id": "VNG-G08",
   "titel": "Toegang tot configuraties, scripts en technische documentatie",
   "type": "eis",
   "onderdeel": "pve",
   "adressaat": "dienstverlener",
   "levels": [
    "SEAL-2",
    "SEAL-3",
    "SEAL-4"
   ],
   "wens": [
    "SEAL-1"
   ],
   "bbn": {
    "eis": [
     "bbn2",
     "bbn3"
    ],
    "wens": [
     "bbn1"
    ]
   },
   "als": {
    "dienstmodel": [
     "saas",
     "paas",
     "iaas"
    ]
   },
   "basis": "baseline",
   "source": "handreiking-cloud",
   "locator": "bijlage 10, G08 (risico R2); selectie per BBN §4.3",
   "thema": "Data-export en portabiliteit",
   "verified": false,
   "kandidaat": true,
   "tekst": "Toegang tot configuraties, scripts en technische documentatie.",
   "uitleg": "Kandidaat uit VNG Handreiking cloud, bijlage 10 (samengevat door het team). Formuleer de bestektekst op basis van de handreiking zelf.",
   "bewijs": "Verklaring toegang"
  },
  {
   "id": "VNG-G10",
   "titel": "Geen afhankelijkheid van leveranciersspecifieke componenten",
   "type": "eis",
   "onderdeel": "pve",
   "adressaat": "dienstverlener",
   "levels": [
    "SEAL-2",
    "SEAL-3",
    "SEAL-4"
   ],
   "wens": [
    "SEAL-1"
   ],
   "bbn": {
    "eis": [
     "bbn2",
     "bbn3"
    ],
    "wens": [
     "bbn1"
    ]
   },
   "als": {
    "dienstmodel": [
     "saas",
     "paas",
     "iaas"
    ]
   },
   "basis": "baseline",
   "source": "handreiking-cloud",
   "locator": "bijlage 10, G10 (risico R2); selectie per BBN §4.3",
   "thema": "Open standaarden en interoperabiliteit",
   "verified": false,
   "kandidaat": true,
   "tekst": "Geen afhankelijkheid van leveranciersspecifieke componenten.",
   "uitleg": "Kandidaat uit VNG Handreiking cloud, bijlage 10 (samengevat door het team). Formuleer de bestektekst op basis van de handreiking zelf.",
   "bewijs": "Architectuurtoelichting"
  },
  {
   "id": "VNG-G12",
   "titel": "Inzicht in eigendom en zeggenschap",
   "type": "eis",
   "onderdeel": "pve",
   "adressaat": "dienstverlener",
   "levels": [
    "SEAL-3",
    "SEAL-4"
   ],
   "wens": [
    "SEAL-2"
   ],
   "bbn": {
    "eis": [
     "bbn3"
    ],
    "wens": [
     "bbn2"
    ]
   },
   "als": {
    "dienstmodel": [
     "saas",
     "paas",
     "iaas"
    ]
   },
   "basis": "baseline",
   "source": "handreiking-cloud",
   "locator": "bijlage 10, G12 (risico R3); selectie per BBN §4.3",
   "thema": "Eigendom, zeggenschap, change of control",
   "verified": false,
   "kandidaat": true,
   "tekst": "Inzicht in eigendom en zeggenschap.",
   "uitleg": "Kandidaat uit VNG Handreiking cloud, bijlage 10 (samengevat door het team). Formuleer de bestektekst op basis van de handreiking zelf.",
   "bewijs": "Eigendomsstructuur"
  },
  {
   "id": "VNG-G13",
   "titel": "Alle data blijft eigendom van de gemeente",
   "type": "eis",
   "onderdeel": "pve",
   "adressaat": "dienstverlener",
   "levels": [
    "SEAL-3",
    "SEAL-4"
   ],
   "wens": [
    "SEAL-2"
   ],
   "bbn": {
    "eis": [
     "bbn3"
    ],
    "wens": [
     "bbn2"
    ]
   },
   "als": {
    "dienstmodel": [
     "saas",
     "paas",
     "iaas"
    ]
   },
   "basis": "baseline",
   "source": "handreiking-cloud",
   "locator": "bijlage 10, G13 (risico R3); selectie per BBN §4.3",
   "thema": "Data-eigendom bij de gemeente",
   "verified": false,
   "kandidaat": true,
   "tekst": "Alle data blijft eigendom van de gemeente.",
   "uitleg": "Kandidaat uit VNG Handreiking cloud, bijlage 10 (samengevat door het team). Formuleer de bestektekst op basis van de handreiking zelf.",
   "bewijs": "Verklaring"
  },
  {
   "id": "VNG-G14",
   "titel": "Leverancier betwist externe datavorderingen juridisch en informeert de gemeente",
   "type": "eis",
   "onderdeel": "pve",
   "adressaat": "dienstverlener",
   "levels": [
    "SEAL-3",
    "SEAL-4"
   ],
   "wens": [
    "SEAL-2"
   ],
   "bbn": {
    "eis": [
     "bbn3"
    ],
    "wens": [
     "bbn2"
    ]
   },
   "als": {
    "dienstmodel": [
     "saas",
     "paas",
     "iaas"
    ]
   },
   "basis": "baseline",
   "source": "handreiking-cloud",
   "locator": "bijlage 10, G14 (risico R3); selectie per BBN §4.3",
   "thema": "Datavorderingen betwisten en melden",
   "verified": false,
   "kandidaat": true,
   "tekst": "Leverancier betwist externe datavorderingen juridisch en informeert de gemeente.",
   "uitleg": "Kandidaat uit VNG Handreiking cloud, bijlage 10 (samengevat door het team). Formuleer de bestektekst op basis van de handreiking zelf.",
   "bewijs": "Leveranciersverklaring"
  },
  {
   "id": "VNG-G15",
   "titel": "EU-by-design als uitgangspunt bij architectuurkeuzes",
   "type": "eis",
   "onderdeel": "pve",
   "adressaat": "dienstverlener",
   "levels": [
    "SEAL-3",
    "SEAL-4"
   ],
   "wens": [
    "SEAL-2"
   ],
   "bbn": {
    "eis": [
     "bbn3"
    ],
    "wens": [
     "bbn2"
    ]
   },
   "als": {
    "dienstmodel": [
     "saas",
     "paas",
     "iaas"
    ]
   },
   "basis": "baseline",
   "source": "handreiking-cloud",
   "locator": "bijlage 10, G15 (risico R3); selectie per BBN §4.3",
   "thema": "Overig",
   "verified": false,
   "kandidaat": true,
   "tekst": "EU-by-design als uitgangspunt bij architectuurkeuzes.",
   "uitleg": "Kandidaat uit VNG Handreiking cloud, bijlage 10 (samengevat door het team). Formuleer de bestektekst op basis van de handreiking zelf.",
   "bewijs": "Architectuurkeuze"
  },
  {
   "id": "VNG-G17",
   "titel": "Geen contractuele blokkades voor overstap",
   "type": "eis",
   "onderdeel": "overeenkomst",
   "adressaat": "dienstverlener",
   "levels": [
    "SEAL-2",
    "SEAL-3",
    "SEAL-4"
   ],
   "wens": [
    "SEAL-1"
   ],
   "bbn": {
    "eis": [
     "bbn2",
     "bbn3"
    ],
    "wens": [
     "bbn1"
    ]
   },
   "als": {
    "dienstmodel": [
     "saas",
     "paas",
     "iaas"
    ]
   },
   "basis": "baseline",
   "source": "handreiking-cloud",
   "locator": "bijlage 10, G17 (risico R4); selectie per BBN §4.3",
   "thema": "Exit en migratieplan",
   "verified": false,
   "kandidaat": true,
   "tekst": "Geen contractuele blokkades voor overstap.",
   "uitleg": "Kandidaat uit VNG Handreiking cloud, bijlage 10 (samengevat door het team). Formuleer de bestektekst op basis van de handreiking zelf.",
   "bewijs": "Contract"
  },
  {
   "id": "VNG-G18",
   "titel": "Recht op periodieke heroverweging",
   "type": "eis",
   "onderdeel": "pve",
   "adressaat": "dienstverlener",
   "wens": [
    "SEAL-1",
    "SEAL-2",
    "SEAL-3",
    "SEAL-4"
   ],
   "bbn": {
    "eis": [],
    "wens": [
     "bbn1",
     "bbn2",
     "bbn3"
    ]
   },
   "als": {
    "dienstmodel": [
     "saas",
     "paas",
     "iaas"
    ]
   },
   "basis": "baseline",
   "source": "handreiking-cloud",
   "locator": "bijlage 10, G18 (risico R4); selectie per BBN §4.3",
   "thema": "Overig",
   "verified": false,
   "kandidaat": true,
   "tekst": "Recht op periodieke heroverweging.",
   "uitleg": "Kandidaat uit VNG Handreiking cloud, bijlage 10 (samengevat door het team). Formuleer de bestektekst op basis van de handreiking zelf. De VNG noemt dit een wens.",
   "bewijs": "Herijkingsmechanisme"
  },
  {
   "id": "VNG-G19",
   "titel": "Leverancier levert informatie om alternatieven te vergelijken",
   "type": "eis",
   "onderdeel": "pve",
   "adressaat": "dienstverlener",
   "wens": [
    "SEAL-1",
    "SEAL-2",
    "SEAL-3",
    "SEAL-4"
   ],
   "bbn": {
    "eis": [],
    "wens": [
     "bbn1",
     "bbn2",
     "bbn3"
    ]
   },
   "als": {
    "dienstmodel": [
     "saas",
     "paas",
     "iaas"
    ]
   },
   "basis": "baseline",
   "source": "handreiking-cloud",
   "locator": "bijlage 10, G19 (risico R4); selectie per BBN §4.3",
   "thema": "Overig",
   "verified": false,
   "kandidaat": true,
   "tekst": "Leverancier levert informatie om alternatieven te vergelijken.",
   "uitleg": "Kandidaat uit VNG Handreiking cloud, bijlage 10 (samengevat door het team). Formuleer de bestektekst op basis van de handreiking zelf. De VNG noemt dit een wens.",
   "bewijs": "Beschrijving aanpak"
  },
  {
   "id": "VNG-G20",
   "titel": "Toetsbaar en uitvoerbaar migratieplan",
   "type": "eis",
   "onderdeel": "pve",
   "adressaat": "dienstverlener",
   "levels": [
    "SEAL-2",
    "SEAL-3",
    "SEAL-4"
   ],
   "wens": [
    "SEAL-1"
   ],
   "bbn": {
    "eis": [
     "bbn2",
     "bbn3"
    ],
    "wens": [
     "bbn1"
    ]
   },
   "als": {
    "dienstmodel": [
     "saas",
     "paas",
     "iaas"
    ]
   },
   "basis": "baseline",
   "source": "handreiking-cloud",
   "locator": "bijlage 10, G20 (risico R4); selectie per BBN §4.3",
   "thema": "Exit en migratieplan",
   "verified": false,
   "kandidaat": true,
   "tekst": "Toetsbaar en uitvoerbaar migratieplan.",
   "uitleg": "Kandidaat uit VNG Handreiking cloud, bijlage 10 (samengevat door het team). Formuleer de bestektekst op basis van de handreiking zelf.",
   "bewijs": "Migratieplan"
  },
  {
   "id": "VNG-G21",
   "titel": "Niet-EU-oplossing expliciet tijdelijk, periodiek heroverwogen ⚠️",
   "type": "eis",
   "onderdeel": "pve",
   "adressaat": "dienstverlener",
   "levels": [
    "SEAL-2",
    "SEAL-3",
    "SEAL-4"
   ],
   "wens": [
    "SEAL-1"
   ],
   "bbn": {
    "eis": [
     "bbn2",
     "bbn3"
    ],
    "wens": [
     "bbn1"
    ]
   },
   "als": {
    "dienstmodel": [
     "saas",
     "paas",
     "iaas"
    ]
   },
   "basis": "baseline",
   "source": "handreiking-cloud",
   "locator": "bijlage 10, G21 (risico R4); selectie per BBN §4.3",
   "thema": "Overig",
   "verified": false,
   "kandidaat": true,
   "tekst": "Niet-EU-oplossing expliciet tijdelijk, periodiek heroverwogen ⚠️.",
   "uitleg": "Kandidaat uit VNG Handreiking cloud, bijlage 10 (samengevat door het team). Formuleer de bestektekst op basis van de handreiking zelf.",
   "bewijs": "Motivatie"
  },
  {
   "id": "VNG-G22",
   "titel": "Audit door onafhankelijke partijen",
   "type": "eis",
   "onderdeel": "pve",
   "adressaat": "dienstverlener",
   "levels": [
    "SEAL-2",
    "SEAL-3",
    "SEAL-4"
   ],
   "wens": [
    "SEAL-1"
   ],
   "bbn": {
    "eis": [
     "bbn2",
     "bbn3"
    ],
    "wens": [
     "bbn1"
    ]
   },
   "als": {
    "dienstmodel": [
     "saas",
     "paas",
     "iaas"
    ]
   },
   "basis": "baseline",
   "source": "handreiking-cloud",
   "locator": "bijlage 10, G22 (risico R5); selectie per BBN §4.3",
   "thema": "Auditrecht",
   "verified": false,
   "kandidaat": true,
   "tekst": "Audit door onafhankelijke partijen.",
   "uitleg": "Kandidaat uit VNG Handreiking cloud, bijlage 10 (samengevat door het team). Formuleer de bestektekst op basis van de handreiking zelf.",
   "bewijs": "Auditafspraken"
  },
  {
   "id": "VNG-G23",
   "titel": "Logging en processen volledig inzichtelijk",
   "type": "eis",
   "onderdeel": "pve",
   "adressaat": "dienstverlener",
   "levels": [
    "SEAL-2",
    "SEAL-3",
    "SEAL-4"
   ],
   "wens": [
    "SEAL-1"
   ],
   "bbn": {
    "eis": [
     "bbn2",
     "bbn3"
    ],
    "wens": [
     "bbn1"
    ]
   },
   "als": {
    "dienstmodel": [
     "saas",
     "paas",
     "iaas"
    ]
   },
   "basis": "baseline",
   "source": "handreiking-cloud",
   "locator": "bijlage 10, G23 (risico R5); selectie per BBN §4.3",
   "thema": "Logging en monitoring voor de klant",
   "verified": false,
   "kandidaat": true,
   "tekst": "Logging en processen volledig inzichtelijk.",
   "uitleg": "Kandidaat uit VNG Handreiking cloud, bijlage 10 (samengevat door het team). Formuleer de bestektekst op basis van de handreiking zelf.",
   "bewijs": "Loggingbeschrijving"
  },
  {
   "id": "VNG-G24",
   "titel": "Geen beperkingen op toezicht door derden",
   "type": "eis",
   "onderdeel": "pve",
   "adressaat": "dienstverlener",
   "levels": [
    "SEAL-2",
    "SEAL-3",
    "SEAL-4"
   ],
   "wens": [
    "SEAL-1"
   ],
   "bbn": {
    "eis": [
     "bbn2",
     "bbn3"
    ],
    "wens": [
     "bbn1"
    ]
   },
   "als": {
    "dienstmodel": [
     "saas",
     "paas",
     "iaas"
    ]
   },
   "basis": "baseline",
   "source": "handreiking-cloud",
   "locator": "bijlage 10, G24 (risico R5); selectie per BBN §4.3",
   "thema": "Auditrecht",
   "verified": false,
   "kandidaat": true,
   "tekst": "Geen beperkingen op toezicht door derden.",
   "uitleg": "Kandidaat uit VNG Handreiking cloud, bijlage 10 (samengevat door het team). Formuleer de bestektekst op basis van de handreiking zelf.",
   "bewijs": "Verklaring"
  },
  {
   "id": "VNG-G25",
   "titel": "Beheer kan onafhankelijk van de leverancier (gescheiden control-plane)",
   "type": "eis",
   "onderdeel": "pve",
   "adressaat": "dienstverlener",
   "levels": [
    "SEAL-2",
    "SEAL-3",
    "SEAL-4"
   ],
   "wens": [
    "SEAL-1"
   ],
   "bbn": {
    "eis": [
     "bbn2",
     "bbn3"
    ],
    "wens": [
     "bbn1"
    ]
   },
   "als": {
    "dienstmodel": [
     "saas",
     "paas",
     "iaas"
    ]
   },
   "basis": "baseline",
   "source": "handreiking-cloud",
   "locator": "bijlage 10, G25 (risico R5); selectie per BBN §4.3",
   "thema": "Control plane in de EU",
   "verified": false,
   "kandidaat": true,
   "tekst": "Beheer kan onafhankelijk van de leverancier (gescheiden control-plane).",
   "uitleg": "Kandidaat uit VNG Handreiking cloud, bijlage 10 (samengevat door het team). Formuleer de bestektekst op basis van de handreiking zelf.",
   "bewijs": "Beheermodel"
  },
  {
   "id": "VNG-G27",
   "titel": "Herstel en uitwijk periodiek getest",
   "type": "eis",
   "onderdeel": "pve",
   "adressaat": "dienstverlener",
   "levels": [
    "SEAL-1",
    "SEAL-2",
    "SEAL-3",
    "SEAL-4"
   ],
   "bbn": {
    "eis": [
     "bbn1",
     "bbn2",
     "bbn3"
    ],
    "wens": []
   },
   "als": {
    "dienstmodel": [
     "saas",
     "paas",
     "iaas"
    ]
   },
   "basis": "baseline",
   "source": "handreiking-cloud",
   "locator": "bijlage 10, G27 (risico R6); selectie per BBN §4.3",
   "thema": "Geo-redundantie en uitwijk",
   "verified": false,
   "kandidaat": true,
   "tekst": "Herstel en uitwijk periodiek getest.",
   "uitleg": "Kandidaat uit VNG Handreiking cloud, bijlage 10 (samengevat door het team). Formuleer de bestektekst op basis van de handreiking zelf.",
   "bewijs": "Verklaring"
  },
  {
   "id": "VNG-G28",
   "titel": "Tijdige informatie bij verstoringen",
   "type": "eis",
   "onderdeel": "pve",
   "adressaat": "dienstverlener",
   "levels": [
    "SEAL-1",
    "SEAL-2",
    "SEAL-3",
    "SEAL-4"
   ],
   "bbn": {
    "eis": [
     "bbn1",
     "bbn2",
     "bbn3"
    ],
    "wens": []
   },
   "als": {
    "dienstmodel": [
     "saas",
     "paas",
     "iaas"
    ]
   },
   "basis": "baseline",
   "source": "handreiking-cloud",
   "locator": "bijlage 10, G28 (risico R6); selectie per BBN §4.3",
   "thema": "Continuïteit en incidentrespons",
   "verified": false,
   "kandidaat": true,
   "tekst": "Tijdige informatie bij verstoringen.",
   "uitleg": "Kandidaat uit VNG Handreiking cloud, bijlage 10 (samengevat door het team). Formuleer de bestektekst op basis van de handreiking zelf.",
   "bewijs": "Procesbeschrijving"
  },
  {
   "id": "VNG-G30",
   "titel": "Spreiding over gescheiden regio's (binnen de EU, volgens H6)",
   "type": "eis",
   "onderdeel": "pve",
   "adressaat": "dienstverlener",
   "levels": [
    "SEAL-1",
    "SEAL-2",
    "SEAL-3",
    "SEAL-4"
   ],
   "bbn": {
    "eis": [
     "bbn1",
     "bbn2",
     "bbn3"
    ],
    "wens": []
   },
   "als": {
    "dienstmodel": [
     "saas",
     "paas",
     "iaas"
    ]
   },
   "basis": "baseline",
   "source": "handreiking-cloud",
   "locator": "bijlage 10, G30 (risico R6); selectie per BBN §4.3",
   "thema": "Geo-redundantie en uitwijk",
   "verified": false,
   "kandidaat": true,
   "tekst": "Spreiding over gescheiden regio's (binnen de EU, volgens H6).",
   "uitleg": "Kandidaat uit VNG Handreiking cloud, bijlage 10 (samengevat door het team). Formuleer de bestektekst op basis van de handreiking zelf.",
   "bewijs": "Ontwerp"
  },
  {
   "id": "VNG-G31",
   "titel": "Crisis- en escalatieprocedures",
   "type": "eis",
   "onderdeel": "pve",
   "adressaat": "dienstverlener",
   "levels": [
    "SEAL-1",
    "SEAL-2",
    "SEAL-3",
    "SEAL-4"
   ],
   "bbn": {
    "eis": [
     "bbn1",
     "bbn2",
     "bbn3"
    ],
    "wens": []
   },
   "als": {
    "dienstmodel": [
     "saas",
     "paas",
     "iaas"
    ]
   },
   "basis": "baseline",
   "source": "handreiking-cloud",
   "locator": "bijlage 10, G31 (risico R6); selectie per BBN §4.3",
   "thema": "Continuïteit en incidentrespons",
   "verified": false,
   "kandidaat": true,
   "tekst": "Crisis- en escalatieprocedures.",
   "uitleg": "Kandidaat uit VNG Handreiking cloud, bijlage 10 (samengevat door het team). Formuleer de bestektekst op basis van de handreiking zelf.",
   "bewijs": "Procedures"
  },
  {
   "id": "VNG-G33",
   "titel": "Back-up en herstel niet afhankelijk van één leverancier",
   "type": "eis",
   "onderdeel": "pve",
   "adressaat": "dienstverlener",
   "levels": [
    "SEAL-1",
    "SEAL-2",
    "SEAL-3",
    "SEAL-4"
   ],
   "bbn": {
    "eis": [
     "bbn1",
     "bbn2",
     "bbn3"
    ],
    "wens": []
   },
   "als": {
    "dienstmodel": [
     "saas",
     "paas",
     "iaas"
    ]
   },
   "basis": "baseline",
   "source": "handreiking-cloud",
   "locator": "bijlage 10, G33 (risico R7); selectie per BBN §4.3",
   "thema": "Back-up en onafhankelijk herstel",
   "verified": false,
   "kandidaat": true,
   "tekst": "Back-up en herstel niet afhankelijk van één leverancier.",
   "uitleg": "Kandidaat uit VNG Handreiking cloud, bijlage 10 (samengevat door het team). Formuleer de bestektekst op basis van de handreiking zelf.",
   "bewijs": "Beschrijving"
  },
  {
   "id": "VNG-G34",
   "titel": "Back-up gescheiden van productie",
   "type": "eis",
   "onderdeel": "pve",
   "adressaat": "dienstverlener",
   "levels": [
    "SEAL-1",
    "SEAL-2",
    "SEAL-3",
    "SEAL-4"
   ],
   "bbn": {
    "eis": [
     "bbn1",
     "bbn2",
     "bbn3"
    ],
    "wens": []
   },
   "als": {
    "dienstmodel": [
     "saas",
     "paas",
     "iaas"
    ]
   },
   "basis": "baseline",
   "source": "handreiking-cloud",
   "locator": "bijlage 10, G34 (risico R7); selectie per BBN §4.3",
   "thema": "Back-up en onafhankelijk herstel",
   "verified": false,
   "kandidaat": true,
   "tekst": "Back-up gescheiden van productie.",
   "uitleg": "Kandidaat uit VNG Handreiking cloud, bijlage 10 (samengevat door het team). Formuleer de bestektekst op basis van de handreiking zelf.",
   "bewijs": "Ontwerpbeschrijving"
  },
  {
   "id": "VNG-G36",
   "titel": "Data shattering (gescheiden opslag)",
   "type": "eis",
   "onderdeel": "pve",
   "adressaat": "dienstverlener",
   "levels": [
    "SEAL-1",
    "SEAL-2",
    "SEAL-3",
    "SEAL-4"
   ],
   "bbn": {
    "eis": [
     "bbn1",
     "bbn2",
     "bbn3"
    ],
    "wens": []
   },
   "als": {
    "dienstmodel": [
     "saas",
     "paas",
     "iaas"
    ]
   },
   "basis": "baseline",
   "source": "handreiking-cloud",
   "locator": "bijlage 10, G36 (risico R7); selectie per BBN §4.3",
   "thema": "Back-up en onafhankelijk herstel",
   "verified": false,
   "kandidaat": true,
   "tekst": "Data shattering (gescheiden opslag).",
   "uitleg": "Kandidaat uit VNG Handreiking cloud, bijlage 10 (samengevat door het team). Formuleer de bestektekst op basis van de handreiking zelf.",
   "bewijs": "Beschrijving"
  },
  {
   "id": "VNG-G37",
   "titel": "Herstel zonder de oorspronkelijke leverancier",
   "type": "eis",
   "onderdeel": "pve",
   "adressaat": "dienstverlener",
   "levels": [
    "SEAL-1",
    "SEAL-2",
    "SEAL-3",
    "SEAL-4"
   ],
   "bbn": {
    "eis": [
     "bbn1",
     "bbn2",
     "bbn3"
    ],
    "wens": []
   },
   "als": {
    "dienstmodel": [
     "saas",
     "paas",
     "iaas"
    ]
   },
   "basis": "baseline",
   "source": "handreiking-cloud",
   "locator": "bijlage 10, G37 (risico R7); selectie per BBN §4.3",
   "thema": "Back-up en onafhankelijk herstel",
   "verified": false,
   "kandidaat": true,
   "tekst": "Herstel zonder de oorspronkelijke leverancier.",
   "uitleg": "Kandidaat uit VNG Handreiking cloud, bijlage 10 (samengevat door het team). Formuleer de bestektekst op basis van de handreiking zelf.",
   "bewijs": "Beschrijving"
  },
  {
   "id": "VNG-G38",
   "titel": "Herstel getest buiten de leveranciersomgeving",
   "type": "eis",
   "onderdeel": "pve",
   "adressaat": "dienstverlener",
   "levels": [
    "SEAL-1",
    "SEAL-2",
    "SEAL-3",
    "SEAL-4"
   ],
   "bbn": {
    "eis": [
     "bbn1",
     "bbn2",
     "bbn3"
    ],
    "wens": []
   },
   "als": {
    "dienstmodel": [
     "saas",
     "paas",
     "iaas"
    ]
   },
   "basis": "baseline",
   "source": "handreiking-cloud",
   "locator": "bijlage 10, G38 (risico R7); selectie per BBN §4.3",
   "thema": "Back-up en onafhankelijk herstel",
   "verified": false,
   "kandidaat": true,
   "tekst": "Herstel getest buiten de leveranciersomgeving.",
   "uitleg": "Kandidaat uit VNG Handreiking cloud, bijlage 10 (samengevat door het team). Formuleer de bestektekst op basis van de handreiking zelf.",
   "bewijs": "Rapport"
  },
  {
   "id": "VNG-S01",
   "titel": "Data logisch gescheiden van de applicatie",
   "type": "eis",
   "onderdeel": "pve",
   "adressaat": "dienstverlener",
   "levels": [
    "SEAL-2",
    "SEAL-3",
    "SEAL-4"
   ],
   "wens": [
    "SEAL-1"
   ],
   "bbn": {
    "eis": [
     "bbn2",
     "bbn3"
    ],
    "wens": [
     "bbn1"
    ]
   },
   "als": {
    "dienstmodel": "saas"
   },
   "basis": "baseline",
   "source": "handreiking-cloud",
   "locator": "bijlage 10, S01 (risico R2); selectie per BBN §4.3",
   "thema": "Data-export en portabiliteit",
   "verified": false,
   "kandidaat": true,
   "tekst": "Data logisch gescheiden van de applicatie.",
   "uitleg": "Kandidaat uit VNG Handreiking cloud, bijlage 10 (samengevat door het team). Formuleer de bestektekst op basis van de handreiking zelf.",
   "bewijs": "Datamodel"
  },
  {
   "id": "VNG-S02",
   "titel": "Data blijft bruikbaar na export",
   "type": "eis",
   "onderdeel": "pve",
   "adressaat": "dienstverlener",
   "levels": [
    "SEAL-2",
    "SEAL-3",
    "SEAL-4"
   ],
   "wens": [
    "SEAL-1"
   ],
   "bbn": {
    "eis": [
     "bbn2",
     "bbn3"
    ],
    "wens": [
     "bbn1"
    ]
   },
   "als": {
    "dienstmodel": "saas"
   },
   "basis": "baseline",
   "source": "handreiking-cloud",
   "locator": "bijlage 10, S02 (risico R2); selectie per BBN §4.3",
   "thema": "Data-export en portabiliteit",
   "verified": false,
   "kandidaat": true,
   "tekst": "Data blijft bruikbaar na export.",
   "uitleg": "Kandidaat uit VNG Handreiking cloud, bijlage 10 (samengevat door het team). Formuleer de bestektekst op basis van de handreiking zelf.",
   "bewijs": "Exportbeschrijving"
  },
  {
   "id": "VNG-S06",
   "titel": "Gemeente houdt toegang tot data tijdens migratie",
   "type": "eis",
   "onderdeel": "pve",
   "adressaat": "dienstverlener",
   "levels": [
    "SEAL-3",
    "SEAL-4"
   ],
   "wens": [
    "SEAL-2"
   ],
   "bbn": {
    "eis": [
     "bbn3"
    ],
    "wens": [
     "bbn2"
    ]
   },
   "als": {
    "dienstmodel": "saas"
   },
   "basis": "baseline",
   "source": "handreiking-cloud",
   "locator": "bijlage 10, S06 (risico R6); selectie per BBN §4.3",
   "thema": "Exit en migratieplan",
   "verified": false,
   "kandidaat": true,
   "tekst": "Gemeente houdt toegang tot data tijdens migratie.",
   "uitleg": "Kandidaat uit VNG Handreiking cloud, bijlage 10 (samengevat door het team). Formuleer de bestektekst op basis van de handreiking zelf.",
   "bewijs": "Transitieplan"
  },
  {
   "id": "VNG-S07",
   "titel": "Inzicht in roadmap en lifecycle",
   "type": "eis",
   "onderdeel": "pve",
   "adressaat": "dienstverlener",
   "wens": [
    "SEAL-1",
    "SEAL-2",
    "SEAL-3",
    "SEAL-4"
   ],
   "bbn": {
    "eis": [],
    "wens": [
     "bbn1",
     "bbn2",
     "bbn3"
    ]
   },
   "als": {
    "dienstmodel": "saas"
   },
   "basis": "baseline",
   "source": "handreiking-cloud",
   "locator": "bijlage 10, S07 (risico R4); selectie per BBN §4.3",
   "thema": "Lifecycle en roadmap",
   "verified": false,
   "kandidaat": true,
   "tekst": "Inzicht in roadmap en lifecycle.",
   "uitleg": "Kandidaat uit VNG Handreiking cloud, bijlage 10 (samengevat door het team). Formuleer de bestektekst op basis van de handreiking zelf. De VNG noemt dit een wens.",
   "bewijs": "Roadmap"
  },
  {
   "id": "VNG-S08",
   "titel": "Data te hergebruiken zonder de applicatie",
   "type": "eis",
   "onderdeel": "pve",
   "adressaat": "dienstverlener",
   "levels": [
    "SEAL-2",
    "SEAL-3",
    "SEAL-4"
   ],
   "wens": [
    "SEAL-1"
   ],
   "bbn": {
    "eis": [
     "bbn2",
     "bbn3"
    ],
    "wens": [
     "bbn1"
    ]
   },
   "als": {
    "dienstmodel": "saas"
   },
   "basis": "baseline",
   "source": "handreiking-cloud",
   "locator": "bijlage 10, S08 (risico R2); selectie per BBN §4.3",
   "thema": "Data-export en portabiliteit",
   "verified": false,
   "kandidaat": true,
   "tekst": "Data te hergebruiken zonder de applicatie.",
   "uitleg": "Kandidaat uit VNG Handreiking cloud, bijlage 10 (samengevat door het team). Formuleer de bestektekst op basis van de handreiking zelf.",
   "bewijs": "Beschrijving"
  },
  {
   "id": "VNG-S10",
   "titel": "Escrow of een vergelijkbare regeling bij faillissement",
   "type": "eis",
   "onderdeel": "pve",
   "adressaat": "dienstverlener",
   "levels": [
    "SEAL-2",
    "SEAL-3",
    "SEAL-4"
   ],
   "wens": [
    "SEAL-1"
   ],
   "bbn": {
    "eis": [
     "bbn2",
     "bbn3"
    ],
    "wens": [
     "bbn1"
    ]
   },
   "als": {
    "dienstmodel": "saas"
   },
   "basis": "baseline",
   "source": "handreiking-cloud",
   "locator": "bijlage 10, S10 (risico R1); selectie per BBN §4.3",
   "thema": "Escrow en continuïteit bij faillissement",
   "verified": false,
   "kandidaat": true,
   "tekst": "Escrow of een vergelijkbare regeling bij faillissement.",
   "uitleg": "Kandidaat uit VNG Handreiking cloud, bijlage 10 (samengevat door het team). Formuleer de bestektekst op basis van de handreiking zelf.",
   "bewijs": "Escrowregeling"
  },
  {
   "id": "VNG-P02",
   "titel": "Toegang tot alle configuraties",
   "type": "eis",
   "onderdeel": "pve",
   "adressaat": "hoster",
   "levels": [
    "SEAL-2",
    "SEAL-3",
    "SEAL-4"
   ],
   "bbn": {
    "eis": [
     "bbn2",
     "bbn3"
    ],
    "wens": []
   },
   "als": {
    "dienstmodel": [
     "paas",
     "iaas"
    ]
   },
   "basis": "baseline",
   "source": "handreiking-cloud",
   "locator": "bijlage 10, P02 (risico R2); selectie per BBN §4.3",
   "thema": "Overig",
   "verified": false,
   "kandidaat": true,
   "tekst": "Toegang tot alle configuraties.",
   "uitleg": "Kandidaat uit VNG Handreiking cloud, bijlage 10 (samengevat door het team). Formuleer de bestektekst op basis van de handreiking zelf.",
   "bewijs": "Toegangsmodel"
  },
  {
   "id": "VNG-P03",
   "titel": "Control-plane onder EU-jurisdictie",
   "type": "eis",
   "onderdeel": "pve",
   "adressaat": "hoster",
   "levels": [
    "SEAL-2",
    "SEAL-3",
    "SEAL-4"
   ],
   "bbn": {
    "eis": [
     "bbn2",
     "bbn3"
    ],
    "wens": []
   },
   "als": {
    "dienstmodel": [
     "paas",
     "iaas"
    ]
   },
   "basis": "baseline",
   "source": "handreiking-cloud",
   "locator": "bijlage 10, P03 (risico R3); selectie per BBN §4.3",
   "thema": "Control plane in de EU",
   "verified": false,
   "kandidaat": true,
   "tekst": "Control-plane onder EU-jurisdictie.",
   "uitleg": "Kandidaat uit VNG Handreiking cloud, bijlage 10 (samengevat door het team). Formuleer de bestektekst op basis van de handreiking zelf.",
   "bewijs": "Architectuur"
  },
  {
   "id": "VNG-P04",
   "titel": "Logging en monitoring volledig inzichtelijk",
   "type": "eis",
   "onderdeel": "pve",
   "adressaat": "hoster",
   "levels": [
    "SEAL-3",
    "SEAL-4"
   ],
   "wens": [
    "SEAL-2"
   ],
   "bbn": {
    "eis": [
     "bbn3"
    ],
    "wens": [
     "bbn2"
    ]
   },
   "als": {
    "dienstmodel": [
     "paas",
     "iaas"
    ]
   },
   "basis": "baseline",
   "source": "handreiking-cloud",
   "locator": "bijlage 10, P04 (risico R5); selectie per BBN §4.3",
   "thema": "Logging en monitoring voor de klant",
   "verified": false,
   "kandidaat": true,
   "tekst": "Logging en monitoring volledig inzichtelijk.",
   "uitleg": "Kandidaat uit VNG Handreiking cloud, bijlage 10 (samengevat door het team). Formuleer de bestektekst op basis van de handreiking zelf.",
   "bewijs": "Toolingbeschrijving"
  },
  {
   "id": "VNG-P05",
   "titel": "Geo-redundantie",
   "type": "eis",
   "onderdeel": "pve",
   "adressaat": "hoster",
   "levels": [
    "SEAL-3",
    "SEAL-4"
   ],
   "wens": [
    "SEAL-2"
   ],
   "bbn": {
    "eis": [
     "bbn3"
    ],
    "wens": [
     "bbn2"
    ]
   },
   "als": {
    "dienstmodel": [
     "paas",
     "iaas"
    ]
   },
   "basis": "baseline",
   "source": "handreiking-cloud",
   "locator": "bijlage 10, P05 (risico R6); selectie per BBN §4.3",
   "thema": "Geo-redundantie en uitwijk",
   "verified": false,
   "kandidaat": true,
   "tekst": "Geo-redundantie.",
   "uitleg": "Kandidaat uit VNG Handreiking cloud, bijlage 10 (samengevat door het team). Formuleer de bestektekst op basis van de handreiking zelf.",
   "bewijs": "DR-ontwerp"
  },
  {
   "id": "VNG-P06",
   "titel": "Hersteltests",
   "type": "eis",
   "onderdeel": "pve",
   "adressaat": "hoster",
   "levels": [
    "SEAL-3",
    "SEAL-4"
   ],
   "wens": [
    "SEAL-2"
   ],
   "bbn": {
    "eis": [
     "bbn3"
    ],
    "wens": [
     "bbn2"
    ]
   },
   "als": {
    "dienstmodel": [
     "paas",
     "iaas"
    ]
   },
   "basis": "baseline",
   "source": "handreiking-cloud",
   "locator": "bijlage 10, P06 (risico R6); selectie per BBN §4.3",
   "thema": "Back-up en onafhankelijk herstel",
   "verified": false,
   "kandidaat": true,
   "tekst": "Hersteltests.",
   "uitleg": "Kandidaat uit VNG Handreiking cloud, bijlage 10 (samengevat door het team). Formuleer de bestektekst op basis van de handreiking zelf.",
   "bewijs": "Verklaring"
  },
  {
   "id": "VNG-P07",
   "titel": "Beheer door derden mogelijk",
   "type": "eis",
   "onderdeel": "pve",
   "adressaat": "hoster",
   "levels": [
    "SEAL-2",
    "SEAL-3",
    "SEAL-4"
   ],
   "wens": [
    "SEAL-1"
   ],
   "bbn": {
    "eis": [
     "bbn2",
     "bbn3"
    ],
    "wens": [
     "bbn1"
    ]
   },
   "als": {
    "dienstmodel": [
     "paas",
     "iaas"
    ]
   },
   "basis": "baseline",
   "source": "handreiking-cloud",
   "locator": "bijlage 10, P07 (risico R5); selectie per BBN §4.3",
   "thema": "Overig",
   "verified": false,
   "kandidaat": true,
   "tekst": "Beheer door derden mogelijk.",
   "uitleg": "Kandidaat uit VNG Handreiking cloud, bijlage 10 (samengevat door het team). Formuleer de bestektekst op basis van de handreiking zelf.",
   "bewijs": "Beheermodel"
  },
  {
   "id": "VNG-P08",
   "titel": "Inzicht in de onderliggende infrastructuur",
   "type": "eis",
   "onderdeel": "pve",
   "adressaat": "hoster",
   "wens": [
    "SEAL-1",
    "SEAL-2",
    "SEAL-3",
    "SEAL-4"
   ],
   "bbn": {
    "eis": [],
    "wens": [
     "bbn1",
     "bbn2",
     "bbn3"
    ]
   },
   "als": {
    "dienstmodel": [
     "paas",
     "iaas"
    ]
   },
   "basis": "baseline",
   "source": "handreiking-cloud",
   "locator": "bijlage 10, P08 (risico R1); selectie per BBN §4.3",
   "thema": "Multi-vendor en concentratie",
   "verified": false,
   "kandidaat": true,
   "tekst": "Inzicht in de onderliggende infrastructuur.",
   "uitleg": "Kandidaat uit VNG Handreiking cloud, bijlage 10 (samengevat door het team). Formuleer de bestektekst op basis van de handreiking zelf. De VNG noemt dit een wens.",
   "bewijs": "Infrastructuuroverzicht"
  },
  {
   "id": "VNG-P09",
   "titel": "Omgevingen opnieuw op te bouwen",
   "type": "eis",
   "onderdeel": "pve",
   "adressaat": "hoster",
   "levels": [
    "SEAL-2",
    "SEAL-3",
    "SEAL-4"
   ],
   "wens": [
    "SEAL-1"
   ],
   "bbn": {
    "eis": [
     "bbn2",
     "bbn3"
    ],
    "wens": [
     "bbn1"
    ]
   },
   "als": {
    "dienstmodel": [
     "paas",
     "iaas"
    ]
   },
   "basis": "baseline",
   "source": "handreiking-cloud",
   "locator": "bijlage 10, P09 (risico R2); selectie per BBN §4.3",
   "thema": "Overig",
   "verified": false,
   "kandidaat": true,
   "tekst": "Omgevingen opnieuw op te bouwen.",
   "uitleg": "Kandidaat uit VNG Handreiking cloud, bijlage 10 (samengevat door het team). Formuleer de bestektekst op basis van de handreiking zelf.",
   "bewijs": "Beschrijving"
  },
  {
   "id": "VNG-P10",
   "titel": "Herstel zonder leverancier",
   "type": "eis",
   "onderdeel": "pve",
   "adressaat": "hoster",
   "levels": [
    "SEAL-3",
    "SEAL-4"
   ],
   "bbn": {
    "eis": [
     "bbn3"
    ],
    "wens": []
   },
   "als": {
    "dienstmodel": [
     "paas",
     "iaas"
    ]
   },
   "basis": "baseline",
   "source": "handreiking-cloud",
   "locator": "bijlage 10, P10 (risico R6); selectie per BBN §4.3",
   "thema": "Back-up en onafhankelijk herstel",
   "verified": false,
   "kandidaat": true,
   "tekst": "Herstel zonder leverancier.",
   "uitleg": "Kandidaat uit VNG Handreiking cloud, bijlage 10 (samengevat door het team). Formuleer de bestektekst op basis van de handreiking zelf.",
   "bewijs": "Beschrijving"
  },
  {
   "id": "VNG-P11",
   "titel": "Parallelle multi-stack voor directe failover",
   "type": "eis",
   "onderdeel": "pve",
   "adressaat": "hoster",
   "levels": [
    "SEAL-2",
    "SEAL-3",
    "SEAL-4"
   ],
   "wens": [
    "SEAL-1"
   ],
   "bbn": {
    "eis": [
     "bbn2",
     "bbn3"
    ],
    "wens": [
     "bbn1"
    ]
   },
   "als": {
    "dienstmodel": [
     "paas",
     "iaas"
    ]
   },
   "basis": "baseline",
   "source": "handreiking-cloud",
   "locator": "bijlage 10, P11 (risico R6); selectie per BBN §4.3",
   "thema": "Geo-redundantie en uitwijk",
   "verified": false,
   "kandidaat": true,
   "tekst": "Parallelle multi-stack voor directe failover.",
   "uitleg": "Kandidaat uit VNG Handreiking cloud, bijlage 10 (samengevat door het team). Formuleer de bestektekst op basis van de handreiking zelf.",
   "bewijs": "Architectuurbeschrijving"
  },
  {
   "id": "WET-DA-02",
   "titel": "Maatregelen tegen toegang door overheden van derde landen",
   "type": "eis",
   "onderdeel": "overeenkomst",
   "adressaat": "dienstverlener",
   "levels": [
    "SEAL-1",
    "SEAL-2",
    "SEAL-3",
    "SEAL-4"
   ],
   "als": {
    "dienstmodel": [
     "saas",
     "paas",
     "iaas"
    ]
   },
   "basis": "wet",
   "source": "data-act",
   "locator": "art. 32 lid 1 en lid 5",
   "thema": "Datavorderingen betwisten en melden",
   "verified": false,
   "kandidaat": true,
   "tekst": "De leverancier neemt adequate technische, organisatorische en juridische maatregelen om toegang door overheden van derde landen tot niet-persoonsgebonden gegevens van de gemeente te voorkomen als die in strijd is met het Unierecht, en informeert de gemeente over een verzoek voordat hij eraan voldoet (tenzij dat voor rechtshandhaving niet mag).",
   "uitleg": "De Data Act legt dit op aan aanbieders van dataverwerkingsdiensten. Neem het op zodat je het kunt toetsen en handhaven. Artikeltekst gelezen op 9 dec 2026 (bronnen/cache/txt); de vertaling naar een eis is van het team en moet nog worden bevestigd.",
   "bewijs": "Beschrijving van de maatregelen en van de procedure bij verzoeken van autoriteiten."
  },
  {
   "id": "WET-AVG-04",
   "titel": "Doorgifte buiten de EU alleen onder de voorwaarden van de AVG",
   "type": "eis",
   "onderdeel": "overeenkomst",
   "adressaat": "dienstverlener",
   "levels": [
    "SEAL-1",
    "SEAL-2",
    "SEAL-3",
    "SEAL-4"
   ],
   "als": {
    "persoonsgegevens": true
   },
   "basis": "wet",
   "source": "avg",
   "locator": "art. 44 (algemeen beginsel inzake doorgiften)",
   "thema": "Datalocatie EU/EER",
   "verified": false,
   "kandidaat": true,
   "tekst": "Persoonsgegevens worden alleen naar een land buiten de EU/EER of een internationale organisatie doorgegeven als aan de voorwaarden van hoofdstuk V AVG is voldaan (adequaatheidsbesluit of passende waarborgen), ook bij verdere doorgifte door subverwerkers.",
   "uitleg": "Doorgifte is alleen toegestaan onder de voorwaarden van hoofdstuk V; de gemeente blijft daarvoor verantwoordelijk. Artikeltekst gelezen op 9 dec 2026 (bronnen/cache/txt); de vertaling naar een eis is van het team en moet nog worden bevestigd.",
   "bewijs": "Overzicht van doorgiften met de grondslag per doorgifte."
  },
  {
   "id": "WET-CBW-01",
   "titel": "Leverancier past in je zorgplicht voor de toeleveringsketen",
   "type": "aandachtspunt",
   "adressaat": "gemeente",
   "levels": [
    "SEAL-1",
    "SEAL-2",
    "SEAL-3",
    "SEAL-4"
   ],
   "als": {},
   "basis": "wet",
   "source": "cbw",
   "locator": "art. 8 onder h (gemeenten essentiële entiteit) jo. art. 21 lid 3 onder d (toeleveringsketen)",
   "thema": "Eigen organisatie (geen eis aan de leverancier)",
   "verified": false,
   "kandidaat": true,
   "tekst": "Leg vast welke beveiligingsrisico's deze leverancier meebrengt en welke maatregelen je afspreekt. Gemeenten zijn essentiële entiteit onder de Cbw; de zorgplicht omvat de beveiliging van de toeleveringsketen.",
   "uitleg": "Dit is een plicht van de gemeente zelf, geen eis aan de leverancier. De IBD-contracteisen werken uit wat je daarvoor bedingt. Artikeltekst gelezen op 9 dec 2026 (bronnen/cache/txt); de vertaling naar een eis is van het team en moet nog worden bevestigd.",
   "bewijs": "n.v.t."
  },
  {
   "id": "WET-ARCH-01",
   "titel": "Gegevens blijven toegankelijk en duurzaam te bewaren",
   "type": "eis",
   "onderdeel": "pve",
   "adressaat": "dienstverlener",
   "levels": [
    "SEAL-1",
    "SEAL-2",
    "SEAL-3",
    "SEAL-4"
   ],
   "als": {
    "dienstmodel": [
     "saas",
     "paas",
     "iaas"
    ]
   },
   "basis": "wet",
   "source": "archiefwet",
   "locator": "art. 3",
   "thema": "Data-export en portabiliteit",
   "verified": false,
   "kandidaat": true,
   "tekst": "De dienst maakt het mogelijk dat archiefbescheiden van de gemeente in goede, geordende en toegankelijke staat worden bewaard, inclusief metadata, en dat vernietiging volgens de geldende selectielijst kan plaatsvinden.",
   "uitleg": "De Archiefwet verplicht de gemeente haar archiefbescheiden goed, geordend en toegankelijk te bewaren. Dat geldt ook als die bij een leverancier staan. Artikeltekst gelezen op 9 dec 2026 (bronnen/cache/txt); de vertaling naar een eis is van het team en moet nog worden bevestigd.",
   "bewijs": "Beschrijving van bewaren, exporteren met metadata en vernietigen."
  }
 ],
 "bronnen": {
  "aanbestedingsrichtlijn-2014-24": {
   "name": "Directive 2014/24/EU on public procurement",
   "url": "https://eur-lex.europa.eu/eli/dir/2014/24/oj",
   "rol": "achtergrond",
   "toelichting": "Omgezet in de Aanbestedingswet 2012."
  },
  "aanbestedingswet": {
   "name": "Aanbestedingswet 2012 and Aanbestedingsbesluit",
   "url": "https://wetten.overheid.nl/BWBR0032203",
   "rol": "regels",
   "toelichting": "Proportionaliteit: art. 2.90 (omzeteis), art. 1.5 (percelen)."
  },
  "abro": {
   "name": "Algemene Beveiligingseisen voor Rijksoverheidsopdrachten (ABRO 2026)",
   "url": "https://open.overheid.nl/details/a13699d9-fcf4-43ef-b282-ece9519e9b81",
   "rol": "onderliggend",
   "toelichting": "Onderliggend bij 15 SVB-maatregelen. De ABRO geldt voor rijksopdrachten, niet direct voor gemeenten."
  },
  "ai-act": {
   "name": "AI Act (EU)",
   "url": "https://eur-lex.europa.eu/eli/reg/2024/1689/oj",
   "rol": "niet",
   "toelichting": "Nog niet uitgewerkt; de AI-vraag gebruikt nu een SVB-maatregel."
  },
  "ams-inkooptool-lijst": {
   "name": "Requirement library of the DACC procurement-requirements tool",
   "url": null,
   "rol": "niet",
   "toelichting": "Lijst van tools; geen eisen."
  },
  "arbit": {
   "name": "ARBIT-2022 (Algemene Rijksvoorwaarden bij IT-overeenkomsten)",
   "url": "https://wetten.overheid.nl/BWBR0047124/2022-09-10",
   "rol": "achtergrond",
   "toelichting": "Rijksvoorwaarden bij IT; pilot 1 werkt met de GIBIT (gemeenten)."
  },
  "archiefwet": {
   "name": "Archiefwet",
   "url": "https://zoek.officielebekendmakingen.nl/stb-2026-149.html",
   "rol": "wet",
   "toelichting": "Art. 3: archiefbescheiden goed, geordend en toegankelijk bewaren."
  },
  "arvodi": {
   "name": "ARVODI-2025 (Algemene Rijksvoorwaarden voor het verstrekken van opdrachten tot het verrichten van diensten)",
   "url": "https://wetten.overheid.nl/BWBR0050901/2025-03-29",
   "rol": "achtergrond",
   "toelichting": "Rijksvoorwaarden voor diensten; pilot 1 werkt met de GIBIT (gemeenten)."
  },
  "atlas-svb": {
   "name": "ATLAS (Assessment Tool voor Leveranciers, Autonomie en Soevereiniteit), SVB",
   "url": "https://github.com/govtechnl/onegov3-inkooptafel/blob/main/resources/svb/ATLAS_v0.7.html",
   "rol": "onderliggend",
   "toelichting": "Bron van data/svb-maatregelen.yaml."
  },
  "avg": {
   "name": "Algemene verordening gegevensbescherming (AVG / GDPR)",
   "url": "https://eur-lex.europa.eu/eli/reg/2016/679/oj",
   "rol": "wet",
   "toelichting": "Art. 28 (verwerker), art. 35 (DPIA), art. 44 (doorgifte)."
  },
  "bio2": {
   "name": "Baseline Informatiebeveiliging Overheid 2 (BIO2)",
   "url": "https://www.bio-overheid.nl",
   "rol": "onderliggend",
   "toelichting": "Onderliggend bij SVB- en IBD-eisen (o.a. 5.14, 5.17, 8.08, 8.13, 8.15), en direct bron van BIO-EXIT (5.20.06) en AUDIT-01 (5.20.04). Het document zelf moet handmatig worden gedownload."
  },
  "boamp": {
   "name": "BOAMP (Bulletin officiel des annonces des marchés publics), France",
   "url": "https://boamp-datadila.opendatasoft.com/api/explore/v2.1/catalog/datasets/boamp/records",
   "rol": "niet",
   "toelichting": "Zoekdienst voor aankondigingen; geen eisen."
  },
  "bzk-referentiekader": {
   "name": "Referentiekader digitale autonomie (BZK)",
   "url": null,
   "rol": "niet",
   "toelichting": "Niet uitgewerkt."
  },
  "cada": {
   "name": "Cloud and AI Development Act (CADA, EU proposal)",
   "url": "https://digital-strategy.ec.europa.eu/en/library/proposal-cloud-and-ai-development-act-cada",
   "rol": "niet",
   "toelichting": "Voorstel van de Commissie, nog geen geldend recht."
  },
  "cbw": {
   "name": "Cyberbeveiligingswet (Cbw, Dutch implementation of NIS2)",
   "url": "https://www.eerstekamer.nl/wetsvoorstel/36764_cyberbeveiligingswet",
   "rol": "wet",
   "toelichting": "Gemeenten zijn essentiële entiteit (art. 8 onder h); zorgplicht voor de toeleveringsketen (art. 21). Ook onderliggend bij SVB- en IBD-eisen."
  },
  "cer-richtlijn": {
   "name": "Critical Entities Resilience directive (EU) 2022/2557",
   "url": "https://eur-lex.europa.eu/eli/dir/2022/2557/oj",
   "rol": "onderliggend",
   "toelichting": "Omgezet in de Wwke."
  },
  "cra": {
   "name": "Cyber Resilience Act (EU)",
   "url": "https://eur-lex.europa.eu/eli/reg/2024/2847/oj",
   "rol": "niet",
   "toelichting": "Nog niet uitgewerkt; de verplichtingen gelden gefaseerd. SBOM en CVD komen nu via de IBD en de GIBIT."
  },
  "dacc-volwassenheidsmodel": {
   "name": "Volwassenheidsmodel Digitale Autonomie (DACC)",
   "url": "https://vng.nl/nieuws/nieuw-model-geeft-gemeenten-meer-grip-op-digitale-autonomie",
   "rol": "niet",
   "toelichting": "Bonusvraag van de challenge; niet uitgewerkt."
  },
  "data-act": {
   "name": "Data Act (EU)",
   "url": "https://eur-lex.europa.eu/eli/reg/2023/2854/oj",
   "rol": "wet",
   "toelichting": "Art. 25 (overstapvoorwaarden) en art. 32 (internationale overheidstoegang)."
  },
  "dictu-toetsingsinstrument": {
   "name": "Toetsingsinstrument Soevereiniteit Clouddiensten (DICTU)",
   "url": "https://www.dictu.nl/sites/default/files/bestanden/website/DICTU%20Toetsingsinstrument%20Soevereiniteit%20Clouddiensten%20v1.0.1.pdf",
   "rol": "eisen",
   "toelichting": "15 criteria met schaal 1-5: functionele criteria als eis (SEAL-4) of wens; herkomstcriteria alleen als gunningscriterium."
  },
  "dora": {
   "name": "Digital Operational Resilience Act (DORA)",
   "url": "https://eur-lex.europa.eu/eli/reg/2022/2554/oj",
   "rol": "niet",
   "toelichting": "Geldt voor de financiële sector, niet voor gemeenten."
  },
  "dpia-framework": {
   "name": "DPIA framework",
   "url": "https://www.kcbr.nl/sites/default/files/2026-08/088_T1_20260818%20Model%20DPIA%20Rijksdienst.pdf",
   "rol": "achtergrond",
   "toelichting": "Model DPIA Rijksdienst: genoemd bij de DPIA-eis (WET-AVG-03)."
  },
  "ecsf": {
   "name": "European Cloud Sovereignty Framework (SEAL levels)",
   "url": "https://commission.europa.eu/document/download/09579818-64a6-4dd5-9577-446ab6219113_en?filename=Cloud-Sovereignty-Framework.pdf",
   "rol": "regels",
   "toelichting": "Definitie van SEAL-0 t/m 4 en de soevereiniteitsdoelen SOV-1 t/m 8; geeft geen eisteksten. Onderliggend bij SVB-maatregelen."
  },
  "eurostack-buy-european": {
   "name": "EuroStack: A Proposed Framework for a 'Buy European' Regulation of Strategic Digital Procurement",
   "url": "https://eurostack.eu/wp-content/uploads/2025/09/a-proposed-framework-for-a-buy-european-regulation-of-strategic-digital-procurement-29-09-25.pdf",
   "rol": "onderliggend",
   "toelichting": "Onderliggend bij SVB-maatregelen (verzwarend) en de basis van het DICTU-instrument."
  },
  "gemma": {
   "name": "GEMMA (Gemeentelijke Model Architectuur)",
   "url": "https://www.gemmaonline.nl",
   "rol": "achtergrond",
   "toelichting": "Architectuur; de S1-S4-indeling staat in de samenvatting van de Handreiking cloud."
  },
  "gibit": {
   "name": "GIBIT (Gemeentelijke Inkoopvoorwaarden bij IT)",
   "url": "https://vng.nl/artikelen/gebruik-vng-model-algemene-inkoopvoorwaarden-of-gibit",
   "rol": "contract",
   "toelichting": "Bij elke eis staat welk GIBIT-artikel hem al regelt; met de GIBIT activeer je die in plaats van ze opnieuw te eisen."
  },
  "gids-proportionaliteit": {
   "name": "Gids Proportionaliteit, 3e herziening",
   "url": "https://www.pianoo.nl/sites/default/files/media/documents/2021-10/gids_proportionaliteit_3e_herziening-januari2022.pdf",
   "rol": "regels",
   "toelichting": "Voorschrift 3.5 G (referentie maximaal 60%), certificaten met 'of gelijkwaardig' (kwaliteitscheck)."
  },
  "handreiking-cloud": {
   "name": "Handreiking Cloud",
   "url": "https://vng.nl/sites/default/files/2026-07/handreiking-cloud-voor-gemeenten.pdf",
   "rol": "eisen",
   "toelichting": "Bijlage 10 (59 eisen, met BBN-selectie per niveau) en bijlage 11 (EMVI). De belangrijkste bron voor gemeenten."
  },
  "handreiking-exit": {
   "name": "Handreiking exitstrategie en tijdlijnen / technologierisico's",
   "url": null,
   "rol": "niet",
   "toelichting": "Niet openbaar gevonden; exit komt nu via VNG, IBD, GIBIT en Data Act."
  },
  "handreikingen-ict-sourcing": {
   "name": "Rijksbrede handreiking IT-sourcing (BZK)",
   "url": "https://www.digitaleoverheid.nl/wp-content/uploads/sites/8/2026/02/85096-BZK-Rijksbrede-Handreiking-IT-sourcing-TG.pdf",
   "rol": "onderliggend",
   "toelichting": "Onderliggend bij 15 SVB-maatregelen; de leveringsvormen staan in bronnen/dimensies.md. Nog niet direct als eisen opgenomen."
  },
  "hent-amsterdam": {
   "name": "HenT tender (Hosting en Technisch applicatiebeheer), gemeente Amsterdam",
   "url": "https://www.tenderned.nl/aankondigingen/overzicht/391737",
   "rol": "achtergrond",
   "toelichting": "Casus (TenderNed); gebruikt als testcasus."
  },
  "ibd-bio2-kritieke-processen": {
   "name": "BIO2 kritieke processen gemeenten (IBD)",
   "url": "https://www.informatiebeveiligingsdienst.nl/product/bio2-kritieke-processen-gemeenten/",
   "rol": "achtergrond",
   "toelichting": "Lijst van kritieke processen met RTO/RPO: bruikbaar om de vraag naar continuïteit te onderbouwen; nog niet als vraag uitgewerkt."
  },
  "ibd-plc": {
   "name": "Proportioneel Leveranciers- en Contractmanagement (PLC), IBD",
   "url": "https://www.informatiebeveiligingsdienst.nl/plc-proportioneel-leveranciers-en-contractmanagement/",
   "rol": "eisen",
   "toelichting": "Contracteisen PLC: normatieve basisset (§4.1) en borgingsniveau 1-3 (§6); ketenpositie (classificatieproces §2.2)."
  },
  "nis2": {
   "name": "NIS2 directive (EU) 2022/2555",
   "url": "https://eur-lex.europa.eu/eli/dir/2022/2555/oj",
   "rol": "onderliggend",
   "toelichting": "Omgezet in de Cbw; via de Cbw toegepast."
  },
  "nora": {
   "name": "NORA (Nederlandse Overheid Referentie Architectuur)",
   "url": "https://www.noraonline.nl",
   "rol": "niet",
   "toelichting": "Architectuurkader; geen eisen voor deze tool."
  },
  "oeffentlichevergabe": {
   "name": "Bekanntmachungsservice (oeffentlichevergabe.de), Germany",
   "url": "https://oeffentlichevergabe.de/api/notice-exports",
   "rol": "niet",
   "toelichting": "Zoekdienst voor aankondigingen; geen eisen."
  },
  "pianoo": {
   "name": "PIANOo Expertisecentrum Aanbesteden",
   "url": "https://www.pianoo.nl/",
   "rol": "achtergrond",
   "toelichting": "Algemene inkoopkennis."
  },
  "pianoo-derde-landen": {
   "name": "PIANOo: Aanbesteden en derde landen",
   "url": "https://www.pianoo.nl/nl/inkoopproces/fase-1-voorbereiden/inkoopstrategie/aanbesteden-en-derde-landen",
   "rol": "regels",
   "toelichting": "Herkomst van de leverancier nooit als knock-out: de kwaliteitscheck weigert zo'n eis."
  },
  "quickscan-soevereiniteit": {
   "name": "Quick scan soevereiniteit (Gemeente Venlo / VNG)",
   "url": "https://vng.nl/artikelen/digitale-autonomie-wat-kunnen-gemeenten-nu-al-doen",
   "rol": "eisen",
   "toelichting": "De quick scan zelf is niet uitgewerkt; de VNG-pagina waarop hij staat levert het aandachtspunt over korte looptijden (LOOP-01)."
  },
  "rijks-cloudbeleid": {
   "name": "Rijksbreed cloudbeleid (revision of 3 July 2026)",
   "url": "https://www.tweedekamer.nl/downloads/document?id=2026D35295",
   "rol": "achtergrond",
   "toelichting": "Rijksbeleid; geen eisen voor gemeenten."
  },
  "service-bund": {
   "name": "service.bund.de, tenders of German federal bodies",
   "url": "https://service.bund.de/ausschreibungen",
   "rol": "niet",
   "toelichting": "Zoekdienst voor aankondigingen; geen eisen."
  },
  "svb-checklists": {
   "name": "Checklists soevereiniteit Profiel A, B en C (SVB, concept)",
   "url": "https://github.com/govtechnl/onegov3-inkooptafel/tree/main/resources/svb",
   "rol": "onderliggend",
   "toelichting": "De checklistcriteria overlappen met de maatregelen; de structuur kern/verdieping/signaal is nog niet als regel gebruikt."
  },
  "svb-handreiking-profielen": {
   "name": "Handreiking Soevereiniteitsprofielen (SVB, hackathonversie)",
   "url": "https://github.com/govtechnl/onegov3-inkooptafel/blob/main/resources/svb/Handreiking_Soevereiniteitsprofielen.pdf",
   "rol": "regels",
   "toelichting": "Koppeling profiel A/B/C aan SEAL-2/3/4 (§2.4.1, indicatief), stelknoppen en workloadfamilies."
  },
  "svb-kadernota": {
   "name": "Kadernota bestuurlijke bandbreedtes digitale voorzieningenplaatsing (SVB, concept)",
   "url": null,
   "rol": "niet",
   "toelichting": "Alleen gedeeld via Alkemio; mag niet in de repository of de tool."
  },
  "svb-maatregelenbibliotheek": {
   "name": "Handreiking Maatregelen- en bewijsvoering Digitale Soevereiniteit (SVB, hackathonversie)",
   "url": "https://github.com/govtechnl/onegov3-inkooptafel/blob/main/resources/svb/Handreiking_Maatregelen_en_bewijsvoering.pdf",
   "rol": "eisen",
   "toelichting": "113 maatregelen per profiel A/B/C, via data/svb-maatregelen.yaml; 4 organisatiespecifieke overgeslagen."
  },
  "ted": {
   "name": "TED (Tenders Electronic Daily), EU procurement notices",
   "url": "https://api.ted.europa.eu/v3/notices/search",
   "rol": "niet",
   "toelichting": "Zoekdienst voor aankondigingen; geen eisen."
  },
  "tenderned": {
   "name": "TenderNed (announcements and tender documents)",
   "url": "https://www.tenderned.nl/papi/tenderned-rs-tns/v2/publicaties",
   "rol": "niet",
   "toelichting": "Zoekdienst voor aankondigingen; geen eisen."
  },
  "tn-339749": {
   "name": "Datacenter, Koning Willem I College (TenderNed)",
   "url": "https://www.tenderned.nl/aankondigingen/overzicht/339749",
   "rol": "achtergrond",
   "toelichting": "Echte aanbesteding in de voorwaardendatabank; voorbeeld, geen eisen."
  },
  "tn-342423": {
   "name": "Control- en Procesmodelleringsapplicatie, Gemeente Hoeksche Waard (TenderNed)",
   "url": "https://www.tenderned.nl/aankondigingen/overzicht/342423",
   "rol": "achtergrond",
   "toelichting": "Echte aanbesteding in de voorwaardendatabank; voorbeeld, geen eisen."
  },
  "tn-343710": {
   "name": "Hosting, storage en kantoorinfrastructuur voor Belastingsamenwerking Gemeenten en Waterschappen (BsGW), Belastingsamenwerking voor Gemeenten en Waterschappen (BsGW) (TenderNed)",
   "url": "https://www.tenderned.nl/aankondigingen/overzicht/343710",
   "rol": "achtergrond",
   "toelichting": "Echte aanbesteding in de voorwaardendatabank; voorbeeld, geen eisen."
  },
  "tn-372209": {
   "name": "Zaak- en VTH applicatie op basis van open source software, Omgevingsdienst Noord-Holland Noord (TenderNed)",
   "url": "https://www.tenderned.nl/aankondigingen/overzicht/372209",
   "rol": "achtergrond",
   "toelichting": "Echte aanbesteding in de voorwaardendatabank; voorbeeld, geen eisen."
  },
  "tn-410389": {
   "name": "SaaS BAG applicatie gemeente Purmerend, Gemeente Purmerend (TenderNed)",
   "url": "https://www.tenderned.nl/aankondigingen/overzicht/410389",
   "rol": "achtergrond",
   "toelichting": "Casus (TenderNed); gebruikt als testcasus."
  },
  "tn-412980": {
   "name": "Applicatie Schuldhulpverlening  , Gemeente Zevenaar (TenderNed)",
   "url": "https://www.tenderned.nl/aankondigingen/overzicht/412980",
   "rol": "achtergrond",
   "toelichting": "Echte aanbesteding in de voorwaardendatabank; voorbeeld, geen eisen."
  },
  "tn-415883": {
   "name": "Raads en Bestuursinformatiesysteem (RIS/BIS), Gemeente Noordwijk (TenderNed)",
   "url": "https://www.tenderned.nl/aankondigingen/overzicht/415883",
   "rol": "achtergrond",
   "toelichting": "Echte aanbesteding in de voorwaardendatabank; voorbeeld, geen eisen."
  },
  "tn-426720": {
   "name": "Levering Standaardprogrammatuur t.b.v. GGD HN, Gemeenschappelijke Gezondheidsdienst Hollands Noorden (TenderNed)",
   "url": "https://www.tenderned.nl/aankondigingen/overzicht/426720",
   "rol": "achtergrond",
   "toelichting": "Casus (TenderNed); gebruikt als testcasus."
  },
  "tn-427069": {
   "name": "Beeldmateriaal  Sabewa Zeeland en deelnemende gemeenten, Gemeenschappelijke Regeling Belastingsamenwerking SaBeWa Zeeland (TenderNed)",
   "url": "https://www.tenderned.nl/aankondigingen/overzicht/427069",
   "rol": "achtergrond",
   "toelichting": "Echte aanbesteding in de voorwaardendatabank; voorbeeld, geen eisen."
  },
  "tn-440652": {
   "name": "Datafundament gemeente Den Helder, Gemeente Den Helder (TenderNed)",
   "url": "https://www.tenderned.nl/aankondigingen/overzicht/440652",
   "rol": "achtergrond",
   "toelichting": "Echte aanbesteding in de voorwaardendatabank; voorbeeld, geen eisen."
  },
  "tn-451800": {
   "name": "Gemeente Montfoort - Financieel Systeem, Gemeente Montfoort (TenderNed)",
   "url": "https://www.tenderned.nl/aankondigingen/overzicht/451800",
   "rol": "achtergrond",
   "toelichting": "Echte aanbesteding in de voorwaardendatabank; voorbeeld, geen eisen."
  },
  "toezichthouders-digitale-autonomie": {
   "name": "De route naar digitale autonomie (position paper ACM, AFM, AP, DNB and RDI)",
   "url": "https://www.acm.nl/system/files/documents/de-route-naar-digitale-autonomie.pdf",
   "rol": "achtergrond",
   "toelichting": "Visie van toezichthouders; geen eisen."
  },
  "uavg": {
   "name": "Uitvoeringswet Algemene verordening gegevensbescherming (UAVG)",
   "url": "https://wetten.overheid.nl/BWBR0040940",
   "rol": "achtergrond",
   "toelichting": "Geen aanvullende eis voor de inkoop gevonden boven op de AVG."
  },
  "vergabeblog": {
   "name": "Vergabeblog (German procurement law blog)",
   "url": "https://www.vergabeblog.de/",
   "rol": "niet",
   "toelichting": "Duits aanbestedingsrecht; niet van toepassing."
  },
  "vng-bestek-cloud": {
   "name": "VNG handreiking Eisen aan gemeentelijke cloudvoorzieningen (with PvE and award criteria, incl. PaaS / IaaS)",
   "url": "https://vng.nl/sites/default/files/2026-07/handreiking-cloud-voor-gemeenten.pdf",
   "rol": "niet",
   "toelichting": "Nog niet uitgewerkt; overlapt naar verwachting met de Handreiking cloud."
  },
  "vng-position-paper-digitale-autonomie": {
   "name": "VNG position paper Digitale autonomie",
   "url": "https://vng.nl/sites/default/files/2025-10/position-paper-digitale-autonomie.pdf",
   "rol": "eisen",
   "toelichting": "Positie van de VNG. Levert één eis (FUNC-01: nieuwe functies met gegevensdeling staan standaard uit) en de onderbouwing van de vraag naar de hoster."
  },
  "wet-bag": {
   "name": "Wet basisregistratie adressen en gebouwen (Wet BAG)",
   "url": "https://wetten.overheid.nl/BWBR0023466",
   "rol": "wet",
   "toelichting": "Art. 31 jo. 17: aansluiting op de landelijke voorziening, termijn van een werkdag."
  },
  "woo": {
   "name": "Wet open overheid (Woo)",
   "url": "https://wetten.overheid.nl/BWBR0045754",
   "rol": "niet",
   "toelichting": "Nog niet uitgewerkt."
  },
  "wwke": {
   "name": "Wet weerbaarheid kritieke entiteiten (Wwke, Dutch implementation of the EU CER directive)",
   "url": "https://zoek.officielebekendmakingen.nl/kst-36765-3.html",
   "rol": "onderliggend",
   "toelichting": "Geldt alleen voor aangewezen kritieke entiteiten; via SVB-maatregelen (wettelijk/anticiperend)."
  }
 },
 "onderliggend": {
  "BIO2": "bio2",
  "Rijksbrede Handreiking IT-sourcing": "handreikingen-ict-sourcing",
  "Cbw/Cbb": "cbw",
  "Cbw": "cbw",
  "ABRO": "abro",
  "Wwke/CER": "wwke",
  "EuroStack": "eurostack-buy-european",
  "EU": "ecsf"
 },
 "casussen": {
  "bag-purmerend": {
   "naam": "SaaS BAG-applicatie, Purmerend (met Oostzaan, Waterland en Wormerland)",
   "seal": "SEAL-2",
   "feiten": {
    "dienstmodel": "saas",
    "wettelijke_registratie": [
     "bag"
    ],
    "gezamenlijke_inkoop": true,
    "persoonsgegevens": "onbekend",
    "gibit": "onbekend",
    "continuiteit": "midden",
    "ai": false,
    "hosting_door_derde": "onbekend",
    "opdrachtwaarde": 200000,
    "rol_leverancier": "dienstverlener",
    "bijzondere_persoonsgegevens": false,
    "beheertoegang_leverancier": true,
    "raamovereenkomst": false,
    "bbn": "onbekend",
    "kritieke_entiteit": "onbekend",
    "gerubriceerd": false,
    "jurisdictie_keten": "onbekend",
    "bronsysteem_toegang": true,
    "vervangbaarheid": "onbekend",
    "portabiliteit": "onbekend",
    "verbonden_apparaten": false
   }
  },
  "ggd-forensisch": {
   "naam": "Forensische applicatie, GGD (vervanging eigenbouw)",
   "seal": "SEAL-3",
   "feiten": {
    "dienstmodel": "onbekend",
    "persoonsgegevens": true,
    "wettelijke_registratie": [
     "geen"
    ],
    "gezamenlijke_inkoop": true,
    "gibit": "onbekend",
    "continuiteit": "onbekend",
    "ai": "onbekend",
    "hosting_door_derde": "onbekend",
    "opdrachtwaarde": "onbekend",
    "rol_leverancier": "onbekend",
    "bijzondere_persoonsgegevens": true,
    "beheertoegang_leverancier": "onbekend",
    "raamovereenkomst": "onbekend",
    "bbn": "onbekend",
    "kritieke_entiteit": "onbekend",
    "gerubriceerd": "onbekend",
    "jurisdictie_keten": "onbekend",
    "bronsysteem_toegang": "onbekend",
    "vervangbaarheid": "onbekend",
    "portabiliteit": "onbekend",
    "verbonden_apparaten": false
   }
  },
  "hent-amsterdam": {
   "naam": "HenT: hosting en technisch applicatiebeheer, Amsterdam",
   "seal": "SEAL-3",
   "feiten": {
    "dienstmodel": "iaas",
    "persoonsgegevens": true,
    "wettelijke_registratie": "onbekend",
    "gezamenlijke_inkoop": false,
    "gibit": "onbekend",
    "continuiteit": "hoog",
    "ai": "onbekend",
    "hosting_door_derde": false,
    "opdrachtwaarde": 153400000,
    "rol_leverancier": "dienstverlener",
    "bijzondere_persoonsgegevens": true,
    "beheertoegang_leverancier": true,
    "raamovereenkomst": "onbekend",
    "bbn": "onbekend",
    "kritieke_entiteit": "onbekend",
    "gerubriceerd": "onbekend",
    "jurisdictie_keten": "onbekend",
    "bronsysteem_toegang": "onbekend",
    "vervangbaarheid": "onbekend",
    "portabiliteit": "onbekend",
    "verbonden_apparaten": false
   }
  },
  "reseller-standaardprogrammatuur": {
   "naam": "Standaardprogrammatuur via een reseller, GGD Hollands Noorden",
   "seal": "SEAL-2",
   "feiten": {
    "dienstmodel": "licentie",
    "persoonsgegevens": "onbekend",
    "wettelijke_registratie": [
     "geen"
    ],
    "gezamenlijke_inkoop": false,
    "gibit": "onbekend",
    "continuiteit": "midden",
    "ai": "onbekend",
    "hosting_door_derde": "onbekend",
    "opdrachtwaarde": 14000000,
    "rol_leverancier": "reseller",
    "bijzondere_persoonsgegevens": "onbekend",
    "beheertoegang_leverancier": false,
    "raamovereenkomst": true,
    "bbn": "onbekend",
    "kritieke_entiteit": "onbekend",
    "gerubriceerd": "onbekend",
    "jurisdictie_keten": "onbekend",
    "bronsysteem_toegang": false,
    "vervangbaarheid": "onbekend",
    "portabiliteit": "onbekend",
    "verbonden_apparaten": false
   }
  }
 }
};
