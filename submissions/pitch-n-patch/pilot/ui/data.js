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
   "tekst": "De leverancier maakt op verzoek aanvullende afspraken om het continuïteitsrisico bij faillissement te beperken (bijvoorbeeld escrow van broncode en gegevens).",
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
  }
 ],
 "bronnen": {
  "aanbestedingswet": {
   "name": "Aanbestedingswet 2012 and Aanbestedingsbesluit",
   "url": "https://wetten.overheid.nl/BWBR0032203"
  },
  "avg": {
   "name": "Algemene verordening gegevensbescherming (AVG / GDPR)",
   "url": "https://eur-lex.europa.eu/eli/reg/2016/679/oj"
  },
  "data-act": {
   "name": "Data Act (EU)",
   "url": "https://eur-lex.europa.eu/eli/reg/2023/2854/oj"
  },
  "gibit": {
   "name": "GIBIT (Gemeentelijke Inkoopvoorwaarden bij IT)",
   "url": "https://vng.nl/artikelen/gebruik-vng-model-algemene-inkoopvoorwaarden-of-gibit"
  },
  "gids-proportionaliteit": {
   "name": "Gids Proportionaliteit, 3e herziening",
   "url": "https://www.pianoo.nl/sites/default/files/media/documents/2021-10/gids_proportionaliteit_3e_herziening-januari2022.pdf"
  },
  "handreiking-cloud": {
   "name": "Handreiking Cloud",
   "url": "https://vng.nl/sites/default/files/2026-07/handreiking-cloud-voor-gemeenten.pdf"
  },
  "ibd-plc": {
   "name": "Proportioneel Leveranciers- en Contractmanagement (PLC), IBD",
   "url": "https://www.informatiebeveiligingsdienst.nl/plc-proportioneel-leveranciers-en-contractmanagement/"
  },
  "svb-checklists": {
   "name": "Checklists soevereiniteit Profiel A, B en C (SVB, concept)",
   "url": "https://github.com/govtechnl/onegov3-inkooptafel/tree/main/resources/svb"
  },
  "svb-maatregelenbibliotheek": {
   "name": "Handreiking Maatregelen- en bewijsvoering Digitale Soevereiniteit (SVB, hackathonversie)",
   "url": "https://github.com/govtechnl/onegov3-inkooptafel/blob/main/resources/svb/Handreiking_Maatregelen_en_bewijsvoering.pdf"
  },
  "wet-bag": {
   "name": "Wet basisregistratie adressen en gebouwen (Wet BAG)",
   "url": "https://wetten.overheid.nl/BWBR0023466"
  }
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
    "raamovereenkomst": false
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
    "raamovereenkomst": "onbekend"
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
    "raamovereenkomst": "onbekend"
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
    "raamovereenkomst": true
   }
  }
 }
};
