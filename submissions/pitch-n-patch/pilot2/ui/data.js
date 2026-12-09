// Gegenereerd door ui/build.py uit vragen.yaml, bouwstenen.yaml, soevereiniteit.yaml, seal.yaml, casussen/
// en de bibliotheek van pilot 1. Niet met de hand wijzigen.
window.DATA = {
 "vragen": {
  "dienstmodel": {
   "kort": "Wat je inkoopt",
   "vraag": "Wat koop je in?",
   "type": "keuze",
   "opties": {
    "saas": "Software als dienst (SaaS): de leverancier draait de applicatie",
    "platform": "Platform of infrastructuur (PaaS/IaaS): jij of een ander draait er iets op",
    "beheer": "Hosting en/of beheer van je eigen applicaties door de leverancier",
    "licentie": "Alleen licenties: de software draait bij jou"
   },
   "kort_opties": {
    "saas": "SaaS",
    "platform": "PaaS/IaaS",
    "beheer": "hosting en beheer",
    "licentie": "licenties"
   },
   "waarom": "Het dienstmodel bepaalt of de leverancier je gegevens en systemen in handen heeft. Daar hangen de meeste soevereiniteitseisen aan."
  },
  "toegang_gegevens": {
   "kort": "Leverancier kan bij gegevens",
   "vraag": "Kan de leverancier toch bij je gegevens, bijvoorbeeld via support op afstand, telemetrie of een cloudfunctie in de software?",
   "type": "ja_nee",
   "toelichting": "Ook bij software die bij jou draait, kan de leverancier toegang hebben. Kijk naar supportafspraken en of de software gegevens naar de leverancier stuurt.",
   "waarom": "Dan gelden de eisen over toegang, locatie en vorderingen ook bij een licentie."
  },
  "via_reseller": {
   "kort": "Via een reseller",
   "vraag": "Koop je via een tussenpartij (reseller) in plaats van rechtstreeks bij de maker of aanbieder?",
   "type": "ja_nee",
   "waarom": "Een reseller draait niets. De eisen moeten dan bij de maker of aanbieder terechtkomen, en de reseller moet dat aantonen."
  },
  "keten_derde": {
   "kort": "Draait (deels) bij een derde",
   "vraag": "Draait de dienst (deels) bij een andere partij dan de leverancier, bijvoorbeeld een groot cloudplatform?",
   "type": "ja_nee",
   "toelichting": "Vóór de aanbesteding weet je dit vaak uit de marktverkenning: draaien de aanbieders op een eigen datacenter of op een publieke cloud?",
   "waarom": "Dan moeten de eisen door de hele keten gelden, niet alleen bij je contractpartij."
  },
  "persoonsgegevens": {
   "kort": "Persoonsgegevens",
   "vraag": "Worden er persoonsgegevens verwerkt, ook in accounts, logbestanden of dossiers?",
   "type": "ja_nee",
   "waarom": "Dan is de leverancier verwerker (AVG art. 28), en is doorgifte buiten de EER aan regels gebonden."
  },
  "bijzondere_persoonsgegevens": {
   "kort": "Bijzondere persoonsgegevens",
   "vraag": "Gaat het ook om bijzondere persoonsgegevens (gezondheid, strafrechtelijke gegevens) of BSN op grote schaal?",
   "type": "ja_nee",
   "waarom": "Dan weegt wie erbij kan zwaarder: beheer vanuit de EER en sleutelbeheer worden eis of gunningscriterium."
  },
  "gerubriceerd": {
   "kort": "Gerubriceerde informatie",
   "vraag": "Gaat het om gerubriceerde informatie (Departementaal Vertrouwelijk of hoger) of om gegevens die de nationale veiligheid raken?",
   "type": "ja_nee",
   "toelichting": "Voor gewone gemeentelijke gegevens is het antwoord nee.",
   "waarom": "Dan gelden de ABRO-eisen als referentie: gegevens in Nederland of de EER en sleutels bij de gemeente."
  },
  "kritiek_proces": {
   "kort": "Kritiek proces",
   "vraag": "Is dit proces kritiek: staat het op de IBD-lijst kritieke processen gemeenten, of is het een vitaal proces?",
   "type": "ja_nee",
   "toelichting": "Het gaat om dit proces, niet om de gemeente als geheel (elke gemeente valt onder de Cyberbeveiligingswet).",
   "waarom": "Bij kritieke processen raadt het rijksbrede cloudbeleid af om af te nemen onder niet-EU-recht. Dat vraagt een vooraf onderbouwde afweging en zwaardere exit- en continuïteitseisen."
  },
  "niet_eu_markt": {
   "kort": "Aanbieders onder niet-EU-recht in de markt",
   "vraag": "Komen er volgens de marktverkenning aanbieders in aanmerking die (via moeder, platform of support) onder recht van buiten de EU vallen?",
   "type": "ja_nee",
   "toelichting": "Je kent de winnaar nog niet. Het gaat erom of de markt zulke aanbieders bevat: dan moet je vooraf bepalen hoe je dat risico weegt.",
   "waarom": "Herkomst mag geen knock-out zijn. Je legt dan vóór publicatie vast welk restrisico je accepteert, en vraagt functionele maatregelen."
  },
  "continuiteit": {
   "kort": "Gevolgen van een dag uitval",
   "vraag": "Hoe erg is het als de dienst een werkdag niet beschikbaar is?",
   "type": "keuze",
   "opties": {
    "laag": "Vervelend, maar het werk kan wachten",
    "midden": "Hinderlijk: burgers of wettelijke termijnen merken het",
    "hoog": "Ernstig: veiligheid, gezondheid of een wettelijke plicht komt in gevaar"
   },
   "kort_opties": {
    "laag": "laag",
    "midden": "midden",
    "hoog": "hoog"
   },
   "waarom": "Bepaalt hoe zwaar back-up buiten de leverancier, uitwijk en een noodscenario moeten zijn."
  },
  "inrichting": {
   "kort": "Veel inrichting of maatwerk",
   "vraag": "Wordt er veel ingericht, geconfigureerd of maatwerk gebouwd dat je bij een overstap zou kwijtraken?",
   "type": "ja_nee",
   "waarom": "Dan moet ook de inrichting (configuratie, maatwerk, scripts) mee kunnen, niet alleen de gegevens."
  },
  "vervangbaarheid": {
   "kort": "Genoeg alternatieven",
   "vraag": "Zijn er volgens de marktverkenning genoeg alternatieven om later over te stappen?",
   "type": "ja_nee",
   "toelichting": "Nee als er maar één of twee aanbieders zijn, of als een overstap jaren kost.",
   "waarom": "Bij weinig alternatieven moet je de overstap vooraf zwaarder borgen: getest exitplan, escrow."
  },
  "gezamenlijk": {
   "kort": "Samen inkopen",
   "vraag": "Koop je samen met andere organisaties in?",
   "type": "ja_nee",
   "waarom": "Dan moet elke deelnemer zijn eigen gegevens apart kunnen meenemen."
  },
  "ai": {
   "kort": "AI die met je gegevens werkt",
   "vraag": "Zit er AI in de dienst die met je gegevens werkt (bijvoorbeeld een taalmodel of automatische beoordeling)?",
   "type": "ja_nee",
   "waarom": "Dan wil je vastleggen dat je gegevens niet worden gebruikt om modellen te trainen, en waar de AI draait."
  },
  "apparaten": {
   "kort": "Apparaten of sensoren",
   "vraag": "Koop je apparaten of sensoren die gegevens maken (camera's, sensoren, meters)?",
   "type": "ja_nee",
   "waarom": "Dan geeft de Data Act de gemeente recht op die gegevens; dat neem je op."
  },
  "basisregistratie": {
   "kort": "Basisregistratie",
   "vraag": "Gaat het om een basisregistratie (zoals BAG, BRP of BGT)?",
   "type": "ja_nee",
   "waarom": "Het rijksbrede cloudbeleid zegt dat brongegevens van basisregistraties niet (alleen) in een publieke cloud horen. Dat moet je vooraf afwegen."
  }
 },
 "afgeleid": {
  "gegevens_bij_leverancier": {
   "uitleg": "De leverancier heeft je gegevens of systemen in handen",
   "of": [
    {
     "dienstmodel": [
      "saas",
      "platform",
      "beheer"
     ]
    },
    {
     "dienstmodel": "licentie",
     "toegang_gegevens": true
    }
   ]
  },
  "clouddienst": {
   "uitleg": "Een gegevensverwerkingsdienst in de zin van de Data Act (SaaS, PaaS, IaaS, hosting)",
   "of": [
    {
     "dienstmodel": [
      "saas",
      "platform",
      "beheer"
     ]
    }
   ]
  },
  "hoog_risico": {
   "uitleg": "Gevoelig genoeg voor de zwaardere varianten",
   "of": [
    {
     "seal": [
      "SEAL-3",
      "SEAL-4"
     ]
    },
    {
     "kritiek_proces": true
    },
    {
     "persoonsgegevens": true,
     "bijzondere_persoonsgegevens": true
    },
    {
     "gerubriceerd": true
    }
   ]
  }
 },
 "bouwstenen": {
  "B-LOCATIE": {
   "titel": "Datalocatie in de EER",
   "v": [
    "V3"
   ],
   "varianten": {
    "eer": {
     "label": "in de EER",
     "vorm": "eis",
     "tekst": "Opdrachtnemer slaat de gegevens van opdrachtgever op en verwerkt ze uitsluitend binnen de EER. Dit geldt ook voor back-ups, metadata, logbestanden en telemetrie. Opdrachtnemer geeft per locatie aan welke gegevens daar staan."
    },
    "nl_eer_abro": {
     "label": "in Nederland of de EER (ABRO)",
     "vorm": "eis",
     "tekst": "Opdrachtnemer slaat de gegevens op en verwerkt ze uitsluitend in Nederland of, waar de ABRO dat toestaat, binnen de EER, inclusief back-ups, metadata, logbestanden en telemetrie. Toegang van buiten deze locaties is uitgesloten."
    }
   },
   "regels": [
    {
     "als": {
      "gegevens_bij_leverancier": true,
      "gerubriceerd": true
     },
     "dan": "nl_eer_abro",
     "waarom": "Gerubriceerde gegevens: de ABRO geldt als referentie (H5, 5.1.4 en 5.1.5)."
    },
    {
     "als": {
      "gegevens_bij_leverancier": true
     },
     "dan": "eer",
     "waarom": "De leverancier heeft je gegevens. De IBD-basisset vraagt ketentransparantie over locatie; de EER is de ondergrens die past bij AVG-doorgifte (art. 44) zonder herkomsteis."
    }
   ],
   "anders": "De leverancier heeft geen gegevens in handen.",
   "gibit": null,
   "passages": [
    {
     "id": "LOC-01",
     "titel": "Gegevens aantoonbaar binnen de EER",
     "source": "ibd-plc",
     "locator": "Contracteisen PLC, H4 normatieve basisset, ketentransparantie (locatie dataverwerking EER)",
     "nagelezen": true
    },
    {
     "id": "ABRO-01",
     "titel": "Gerubriceerde gegevens blijven in Nederland of de EER",
     "source": "abro",
     "locator": "H5, 5.1.4 en 5.1.5",
     "nagelezen": true
    },
    {
     "id": "DICTU-5.2.1",
     "titel": "Data residency (data en ai)",
     "source": "dictu-toetsingsinstrument",
     "locator": "H5, criterium 5.2.1",
     "nagelezen": false
    },
    {
     "id": "IBD-N3-04",
     "titel": "Alle verwerking binnen de EER, ook back-ups, beheer en sleutels",
     "source": "ibd-plc",
     "locator": "Contracteisen PLC v1.0 (28-09-2026), §6.3, tabel 8; bijlage A.5",
     "nagelezen": false
    },
    {
     "id": "SVB-A-DS-03",
     "titel": "Verwerking en datalocatie contractueel herleidbaar",
     "source": "svb-maatregelenbibliotheek",
     "locator": "maatregel A-DS-03 (profiel A); onderliggend: EU | SOV-3 | SEAL-2 basis",
     "nagelezen": false
    },
    {
     "id": "SVB-B-DS-01",
     "titel": "Data inclusief metadata binnen EER — contractueel en technisch",
     "source": "svb-maatregelenbibliotheek",
     "locator": "maatregel B-DS-01 (profiel B); onderliggend: ABRO | 5.1.4 / 5.1.5",
     "nagelezen": false
    },
    {
     "id": "SVB-B-DS-08",
     "titel": "Klantdata exclusief binnen EU — technisch verifieerbaar",
     "source": "svb-maatregelenbibliotheek",
     "locator": "maatregel B-DS-08 (profiel B); onderliggend: EuroStack | Buy European Framework §2 IV | versterkt",
     "nagelezen": false
    },
    {
     "id": "SVB-C-DS-01",
     "titel": "Nederland als voorkeurslocatie voor kroonjuweel-data",
     "source": "svb-maatregelenbibliotheek",
     "locator": "maatregel C-DS-01 (profiel C); onderliggend: ABRO | 5.1.4 | referentiepunt / mogelijke contractuele ondergrens",
     "nagelezen": false
    },
    {
     "id": "SVB-C-DS-07",
     "titel": "Sovereignty washing voorkomen — volledige datacontrole inclusief metadata",
     "source": "svb-maatregelenbibliotheek",
     "locator": "maatregel C-DS-07 (profiel C); onderliggend: EuroStack | Buy European Framework §1 / §2 IV | maximaal",
     "nagelezen": false
    },
    {
     "id": "WET-AVG-04",
     "titel": "Doorgifte buiten de EU alleen onder de voorwaarden van de AVG",
     "source": "avg",
     "locator": "art. 44 (algemeen beginsel inzake doorgiften)",
     "nagelezen": false
    }
   ]
  },
  "B-CONTROLPLANE": {
   "titel": "Beheeromgeving (control plane) en support in de EER",
   "v": [
    "V3"
   ],
   "varianten": {
    "eis": {
     "vorm": "eis",
     "tekst": "De beheeromgeving (control plane) en de support die toegang heeft tot de omgeving van opdrachtgever bevinden zich binnen de EER."
    }
   },
   "regels": [
    {
     "als": {
      "dienstmodel": [
       "platform",
       "beheer"
      ]
     },
     "dan": "eis",
     "waarom": "Bij platform en beheer staat de beheeromgeving los van de gegevens; de locatie van de gegevens zegt dan niets over waar de controle zit (VNG P03, DICTU 5.4.1)."
    },
    {
     "als": {
      "dienstmodel": "saas",
      "hoog_risico": true
     },
     "dan": "eis",
     "waarom": "Bij SaaS hoort de beheeromgeving bij de dienst; bij een hoog risico vraag je hem toch expliciet."
    }
   ],
   "anders": "Bij SaaS zonder hoog risico valt dit onder de datalocatie; bij licenties is er geen beheeromgeving bij de leverancier.",
   "gibit": null,
   "passages": [
    {
     "id": "DICTU-5.4.1",
     "titel": "EU-infrastructuur en control plane (operationeel)",
     "source": "dictu-toetsingsinstrument",
     "locator": "H5, criterium 5.4.1",
     "nagelezen": false
    },
    {
     "id": "SVB-B-OS-12",
     "titel": "Volledige service delivery chain vanuit Europees grondgebied",
     "source": "svb-maatregelenbibliotheek",
     "locator": "maatregel B-OS-12 (profiel B); onderliggend: EuroStack | Buy European Framework §2 III | versterkt",
     "nagelezen": false
    },
    {
     "id": "VNG-G25",
     "titel": "Beheer kan onafhankelijk van de leverancier (gescheiden control-plane)",
     "source": "handreiking-cloud",
     "locator": "bijlage 10, G25 (risico R5); selectie per BBN §4.3",
     "nagelezen": false
    },
    {
     "id": "VNG-P03",
     "titel": "Control-plane onder EU-jurisdictie",
     "source": "handreiking-cloud",
     "locator": "bijlage 10, P03 (risico R3); selectie per BBN §4.3",
     "nagelezen": false
    }
   ]
  },
  "B-VERWERKER": {
   "titel": "Verwerkersovereenkomst",
   "v": [
    "V1"
   ],
   "varianten": {
    "contract": {
     "vorm": "contract",
     "tekst": "Opdrachtnemer sluit een verwerkersovereenkomst volgens AVG art. 28 lid 3, inclusief subverwerkers alleen met voorafgaande schriftelijke toestemming (lid 2)."
    }
   },
   "regels": [
    {
     "als": {
      "gegevens_bij_leverancier": true,
      "persoonsgegevens": true
     },
     "dan": "contract",
     "waarom": "De leverancier verwerkt persoonsgegevens voor jou: dat is een wettelijke plicht."
    }
   ],
   "anders": "Geen persoonsgegevens bij de leverancier.",
   "gibit": "art. 31 (Verwerkersrelatie)",
   "passages": [
    {
     "id": "WET-AVG-01",
     "titel": "Verwerkersovereenkomst",
     "source": "avg",
     "locator": "art. 28 lid 3",
     "nagelezen": true
    },
    {
     "id": "WET-AVG-02",
     "titel": "Subverwerkers alleen met toestemming",
     "source": "avg",
     "locator": "art. 28 lid 2",
     "nagelezen": true
    }
   ]
  },
  "B-SUBVERWERKERS": {
   "titel": "Subverwerkers en keten inzichtelijk, wijzigingen melden",
   "v": [
    "V1"
   ],
   "varianten": {
    "eis": {
     "vorm": "eis",
     "tekst": "Opdrachtnemer levert een volledig overzicht van subverwerkers en onderaannemers die toegang hebben tot gegevens of systemen, met hun rol, locatie en het recht waaronder zij vallen. Wijzigingen meldt hij vooraf; opdrachtgever kan bezwaar maken."
    }
   },
   "regels": [
    {
     "als": {
      "gegevens_bij_leverancier": true
     },
     "dan": "eis",
     "waarom": "Wie erbij kan, gaat verder dan je contractpartij (VNG S03, S09; AVG art. 28 lid 2)."
    }
   ],
   "anders": "De leverancier heeft geen gegevens in handen.",
   "gibit": null,
   "passages": [
    {
     "id": "VNG-S03",
     "titel": "Inzicht in subverwerkers en locaties",
     "source": "handreiking-cloud",
     "locator": "bijlage 10, S03",
     "nagelezen": true
    },
    {
     "id": "VNG-S09",
     "titel": "Wijzigingen in subverwerkers actief melden",
     "source": "handreiking-cloud",
     "locator": "bijlage 10, S09",
     "nagelezen": true
    },
    {
     "id": "DICTU-5.4.3",
     "titel": "Supply chain resilience (operationeel)",
     "source": "dictu-toetsingsinstrument",
     "locator": "H5, criterium 5.4.3",
     "nagelezen": false
    },
    {
     "id": "IBD-B02",
     "titel": "SBOM bijgehouden en kosteloos beschikbaar",
     "source": "ibd-plc",
     "locator": "Contracteisen PLC v1.0 (28-09-2026), §4.1, domein SBOM",
     "nagelezen": false
    },
    {
     "id": "IBD-B03",
     "titel": "Ketentransparantie: subverwerkers, cloudketen en datalocatie",
     "source": "ibd-plc",
     "locator": "Contracteisen PLC v1.0 (28-09-2026), §4.1, domein Ketentransparantie",
     "nagelezen": false
    },
    {
     "id": "SVB-B-OS-05",
     "titel": "Ketentransparantie toeleveranciers verplicht",
     "source": "svb-maatregelenbibliotheek",
     "locator": "maatregel B-OS-05 (profiel B); onderliggend: BIO2 | 5.21.02 t/m 5.21.05 | versterkt",
     "nagelezen": false
    },
    {
     "id": "SVB-B-OS-09",
     "titel": "Service delivery chain aantoonbaar inzichtelijk",
     "source": "svb-maatregelenbibliotheek",
     "locator": "maatregel B-OS-09 (profiel B); onderliggend: EU | SOV-5 | SEAL-3 versterkt",
     "nagelezen": false
    },
    {
     "id": "SVB-B-OS-17",
     "titel": "Toeleveranciersbeveiliging aantoonbaar beoordeeld",
     "source": "svb-maatregelenbibliotheek",
     "locator": "maatregel B-OS-17 (profiel B); onderliggend: Cbw/Cbb | beveiliging van de toeleveringsketen (Cbw art. 21 lid 3d; Cbb art. 10) | wettelijke ondergrens/versterkt",
     "nagelezen": false
    },
    {
     "id": "SVB-C-DS-08",
     "titel": "Verzwaarde contracteisen onderaannemers als harde voorwaarde",
     "source": "svb-maatregelenbibliotheek",
     "locator": "maatregel C-DS-08 (profiel C); onderliggend: Rijksbrede Handreiking IT-sourcing | 3.5 | maximaal",
     "nagelezen": false
    },
    {
     "id": "SVB-C-OS-03",
     "titel": "Leveranciers en afhankelijkheden volledig zichtbaar per te beschermen belang",
     "source": "svb-maatregelenbibliotheek",
     "locator": "maatregel C-OS-03 (profiel C); onderliggend: ABRO | samenstel van eisen",
     "nagelezen": false
    },
    {
     "id": "VNG-G03",
     "titel": "Volledig inzicht in infrastructuur, subverwerkers en afhankelijkheden",
     "source": "handreiking-cloud",
     "locator": "bijlage 10, G03 (risico R1); selectie per BBN §4.3",
     "nagelezen": false
    }
   ]
  },
  "B-KETEN": {
   "titel": "Eisen gelden door de hele keten",
   "v": [
    "V1"
   ],
   "varianten": {
    "contract": {
     "vorm": "contract",
     "tekst": "Opdrachtnemer legt de soevereiniteitseisen uit deze overeenkomst aantoonbaar op aan iedere partij in de keten die toegang heeft tot gegevens of systemen (hosting, platform, support) en staat in voor de naleving."
    }
   },
   "regels": [
    {
     "als": {
      "gegevens_bij_leverancier": true,
      "keten_derde": true
     },
     "dan": "contract",
     "waarom": "De dienst draait (deels) bij een derde: zonder doorlegging gelden je eisen daar niet (IBD PLC §2.2 ketenpositie)."
    }
   ],
   "anders": "Er is geen derde partij met toegang in de keten.",
   "gibit": null,
   "passages": [
    {
     "id": "KETEN-01",
     "titel": "Eisen gelden ook voor de hoster",
     "source": "ibd-plc",
     "locator": "Classificatieproces PLC, §2.2 Ketenpositie",
     "nagelezen": true
    }
   ]
  },
  "B-RESELLER": {
   "titel": "Bij een reseller: eisen bij de maker of aanbieder",
   "v": [
    "V1"
   ],
   "varianten": {
    "contract": {
     "vorm": "contract",
     "tekst": "De reseller toont aan dat de maker of aanbieder van de software of dienst zich verbindt aan de soevereiniteitseisen uit deze overeenkomst, en legt de relevante voorwaarden van de maker over."
    }
   },
   "regels": [
    {
     "als": {
      "via_reseller": true
     },
     "dan": "contract",
     "waarom": "Een reseller draait niets en kan zelf niet aan de eisen voldoen; ze moeten bij de maker terechtkomen (IBD PLC §2.2)."
    }
   ],
   "anders": "Je koopt rechtstreeks in.",
   "gibit": null,
   "passages": [
    {
     "id": "RES-01",
     "titel": "Bij een reseller liggen de eisen bij de softwaremaker en de hoster",
     "source": "ibd-plc",
     "locator": "Classificatieproces PLC, §2.2 Ketenpositie",
     "nagelezen": true
    }
   ]
  },
  "B-VORDERINGEN": {
   "titel": "Verzoeken van buitenlandse autoriteiten melden en aanvechten",
   "v": [
    "V1",
    "V2"
   ],
   "varianten": {
    "contract": {
     "vorm": "contract",
     "tekst": "Opdrachtnemer meldt ieder verzoek of bevel van een autoriteit buiten de EU om gegevens van opdrachtgever te verstrekken direct aan opdrachtgever (tenzij dat wettelijk verboden is), toetst het aan het EU-recht, vecht het aan waar mogelijk en verstrekt niet meer dan strikt nodig. Hij neemt redelijke technische, juridische en organisatorische maatregelen om onrechtmatige toegang te voorkomen (Data Act art. 32)."
    }
   },
   "regels": [
    {
     "als": {
      "gegevens_bij_leverancier": true
     },
     "dan": "contract",
     "waarom": "Geldt voor elke leverancier, ook een Europese (trede 2 van de herkomstladder): het is functioneel en dus geen herkomsteis. Voor clouddiensten is het een wettelijke plicht (Data Act art. 32)."
    }
   ],
   "anders": "De leverancier heeft geen gegevens in handen.",
   "gibit": null,
   "passages": [
    {
     "id": "JUR-01",
     "titel": "Verzoeken van autoriteiten buiten de EU melden en aanvechten",
     "source": "dictu-toetsingsinstrument",
     "locator": "5.2.3 Juridische toegangsbeveiliging (niveau 3 en 4)",
     "nagelezen": true
    },
    {
     "id": "DICTU-5.2.3",
     "titel": "Juridische toegangsbeveiliging (data en ai)",
     "source": "dictu-toetsingsinstrument",
     "locator": "H5, criterium 5.2.3",
     "nagelezen": false
    },
    {
     "id": "SVB-C-DS-04",
     "titel": "Bestuurlijke governance bij informatieverzoeken en eigendomswijzigingen",
     "source": "svb-maatregelenbibliotheek",
     "locator": "maatregel C-DS-04 (profiel C); onderliggend: DigiD/change-of-control | aanvullend",
     "nagelezen": false
    },
    {
     "id": "VNG-G14",
     "titel": "Leverancier betwist externe datavorderingen juridisch en informeert de gemeente",
     "source": "handreiking-cloud",
     "locator": "bijlage 10, G14 (risico R3); selectie per BBN §4.3",
     "nagelezen": false
    },
    {
     "id": "WET-DA-02",
     "titel": "Maatregelen tegen toegang door overheden van derde landen",
     "source": "data-act",
     "locator": "art. 32 lid 1 en lid 5",
     "nagelezen": false
    }
   ]
  },
  "B-BEHEERTOEGANG": {
   "titel": "Toegang van de leverancier beperkt, gelogd en inzichtelijk",
   "v": [
    "V1"
   ],
   "varianten": {
    "eis": {
     "vorm": "eis",
     "tekst": "Toegang van opdrachtnemer tot gegevens en systemen van opdrachtgever is beperkt tot wat nodig is, persoonsgebonden, met sterke authenticatie, en wordt gelogd. Opdrachtgever kan de toegangslogs inzien."
    }
   },
   "regels": [
    {
     "als": {
      "gegevens_bij_leverancier": true
     },
     "dan": "eis",
     "waarom": "Wie erbij kan, moet je kunnen zien (VNG S04, G23; SVB-checklist profiel B, O2)."
    }
   ],
   "anders": "De leverancier heeft geen toegang.",
   "gibit": null,
   "passages": [
    {
     "id": "VNG-S04",
     "titel": "Toegang van de leverancier beperkt, gecontroleerd en gelogd",
     "source": "handreiking-cloud",
     "locator": "bijlage 10, S04",
     "nagelezen": true
    },
    {
     "id": "SVB-O2",
     "titel": "Privileged access tot infrastructuurbeheer (PAM/PIM)",
     "source": "svb-checklists",
     "locator": "checklist profiel B, O2 Privileged access tot infrastructuurbeheer (PAM/PIM)",
     "nagelezen": true
    },
    {
     "id": "DICTU-5.4.2",
     "titel": "Exclusief Europees personeel (operationeel)",
     "source": "dictu-toetsingsinstrument",
     "locator": "H5, criterium 5.4.2",
     "nagelezen": false
    },
    {
     "id": "DICTU-5.5.1",
     "titel": "Training, certificering en screening (mens)",
     "source": "dictu-toetsingsinstrument",
     "locator": "H5, criterium 5.5.1",
     "nagelezen": false
    },
    {
     "id": "IBD-B05",
     "titel": "Screening van personeel met toegang",
     "source": "ibd-plc",
     "locator": "Contracteisen PLC v1.0 (28-09-2026), §4.1, domein Personele screening",
     "nagelezen": false
    },
    {
     "id": "IBD-N2-02",
     "titel": "Phishing-resistente authenticatie voor beheerders",
     "source": "ibd-plc",
     "locator": "Contracteisen PLC v1.0 (28-09-2026), §6.2, tabel 7",
     "nagelezen": false
    },
    {
     "id": "SVB-A-DS-06",
     "titel": "Privileged access op data beperkt en gelogd",
     "source": "svb-maatregelenbibliotheek",
     "locator": "maatregel A-DS-06 (profiel A); onderliggend: EU | SOV-3 / SOV-4 | SEAL-2 basis",
     "nagelezen": false
    },
    {
     "id": "SVB-B-DS-05",
     "titel": "Aanvullende transparantie bij support- en beheerdata-toegang",
     "source": "svb-maatregelenbibliotheek",
     "locator": "maatregel B-DS-05 (profiel B); onderliggend: DigiD/change-of-control | aanvullend",
     "nagelezen": false
    },
    {
     "id": "SVB-B-OS-03",
     "titel": "Privileged access via PAM, herleidbaar naar individuen",
     "source": "svb-maatregelenbibliotheek",
     "locator": "maatregel B-OS-03 (profiel B); onderliggend: ABRO | 4.3.9 / 4.3.16 / 4.3.18 / 4.3.20",
     "nagelezen": false
    },
    {
     "id": "SVB-B-OS-07",
     "titel": "Netwerktoegang externe leveranciers risicogestuurd en tijdelijk",
     "source": "svb-maatregelenbibliotheek",
     "locator": "maatregel B-OS-07 (profiel B); onderliggend: BIO2 | 8.05.01 | versterkt",
     "nagelezen": false
    },
    {
     "id": "SVB-C-OS-02",
     "titel": "Beheer op afstand maximaal beperkt en volledig herleidbaar",
     "source": "svb-maatregelenbibliotheek",
     "locator": "maatregel C-OS-02 (profiel C); onderliggend: ABRO | samenstel van eisen",
     "nagelezen": false
    },
    {
     "id": "SVB-C-OS-05",
     "titel": "Speciale bevoegdheden kwartaalbeoordeling, externe toegang strikt tijdelijk",
     "source": "svb-maatregelenbibliotheek",
     "locator": "maatregel C-OS-05 (profiel C); onderliggend: BIO2 | 8.02.01 / 8.05.01 | selectieve verzwaring",
     "nagelezen": false
    },
    {
     "id": "SVB-C-TS-11",
     "titel": "Kritieke beheerrollen en privileged access gescheiden en zwaarder gemonitord",
     "source": "svb-maatregelenbibliotheek",
     "locator": "maatregel C-TS-11 (profiel C); onderliggend: Cbw/Cbb | scheiding van kritieke rollen en toegangen (Cbw art. 21 lid 3i en j; Cbb art. 6, 14 en 15) | wettelijke ondergrens/maximaal",
     "nagelezen": false
    },
    {
     "id": "VNG-G23",
     "titel": "Logging en processen volledig inzichtelijk",
     "source": "handreiking-cloud",
     "locator": "bijlage 10, G23 (risico R5); selectie per BBN §4.3",
     "nagelezen": false
    },
    {
     "id": "VNG-P04",
     "titel": "Logging en monitoring volledig inzichtelijk",
     "source": "handreiking-cloud",
     "locator": "bijlage 10, P04 (risico R5); selectie per BBN §4.3",
     "nagelezen": false
    }
   ]
  },
  "B-BEHEER-EER": {
   "titel": "Beheer met toegang tot gegevens vanuit de EER, onder EU-recht",
   "v": [
    "V1",
    "V2"
   ],
   "varianten": {
    "eis": {
     "vorm": "eis",
     "tekst": "Beheer en support met toegang tot gegevens van opdrachtgever worden uitgevoerd vanuit de EER door personen en entiteiten die onder EU-recht vallen, zonder doorzettingsmacht van partijen van buiten de EU."
    },
    "gunning": {
     "vorm": "gunningscriterium",
     "tekst": "Gunningscriterium: in welke mate is het beheer met toegang tot gegevens georganiseerd vanuit de EER en onder EU-recht? Beoordeeld op het ontwerp, met een schaal (vgl. DICTU 5.4.2)."
    }
   },
   "regels": [
    {
     "als": {
      "gegevens_bij_leverancier": true,
      "hoog_risico": true
     },
     "dan": "eis",
     "waarom": "Bij een hoog risico (SEAL-3+, kritiek proces of bijzondere persoonsgegevens) bepaalt wie beheert wie erbij kan. Functioneel geformuleerd, niet als nationaliteit (DICTU 5.4.2, geherformuleerd)."
    },
    {
     "als": {
      "gegevens_bij_leverancier": true,
      "seal": "SEAL-2"
     },
     "dan": "gunning",
     "waarom": "Op SEAL-2 is dit een wens: gunningscriterium in plaats van eis."
    }
   ],
   "anders": "Op SEAL-1 zonder verhoogd risico, of zonder gegevens bij de leverancier, niet nodig.",
   "gibit": null,
   "passages": [
    {
     "id": "PERS-01",
     "titel": "Beheer met toegang tot gegevens vanuit de EER en onder EU-recht",
     "source": "dictu-toetsingsinstrument",
     "locator": "5.4.2, functioneel geherformuleerd (zie bronnen/regels-informatie-naar-eis.md, herkomstladder, trede 1)",
     "nagelezen": true
    },
    {
     "id": "PERS-02",
     "titel": "Gunningscriterium: Europees beheerpersoneel",
     "source": "dictu-toetsingsinstrument",
     "locator": "5.4.2 Exclusief Europees personeel (niveau 3 tot 5)",
     "nagelezen": true
    },
    {
     "id": "DICTU-5.5.2",
     "titel": "Capaciteit en vaardigheden (mens)",
     "source": "dictu-toetsingsinstrument",
     "locator": "H5, criterium 5.5.2",
     "nagelezen": false
    },
    {
     "id": "SVB-B-OS-11",
     "titel": "Security operations onder voldoende organisatie/EU-regie",
     "source": "svb-maatregelenbibliotheek",
     "locator": "maatregel B-OS-11 (profiel B); onderliggend: EU | SOV-7 | SEAL-3 versterkt",
     "nagelezen": false
    },
    {
     "id": "SVB-C-DS-05",
     "titel": "Maximale regie op toegang en verwerking kroonjuwelen",
     "source": "svb-maatregelenbibliotheek",
     "locator": "maatregel C-DS-05 (profiel C); onderliggend: EU | SOV-3 | SEAL-4 maximaal",
     "nagelezen": false
    },
    {
     "id": "SVB-C-OS-08",
     "titel": "Kritieke beheer- en supporttaken onder zwaardere organisatie/EU-regie",
     "source": "svb-maatregelenbibliotheek",
     "locator": "maatregel C-OS-08 (profiel C); onderliggend: EU | SOV-4 | SEAL-4 maximaal",
     "nagelezen": false
    },
    {
     "id": "SVB-C-OS-09",
     "titel": "Security operations Profiel C onder maximale of gescheiden organisatie/EU-regie",
     "source": "svb-maatregelenbibliotheek",
     "locator": "maatregel C-OS-09 (profiel C); onderliggend: EU | SOV-7 | SEAL-4 maximaal",
     "nagelezen": false
    }
   ]
  },
  "B-SLEUTELS": {
   "titel": "Sleutelbeheer",
   "v": [
    "V1"
   ],
   "varianten": {
    "eis": {
     "vorm": "eis",
     "tekst": "De cryptografische sleutels waarmee gegevens van opdrachtgever worden versleuteld, worden beheerd door opdrachtgever of een door hem aangewezen derde, niet door opdrachtnemer (ABRO 5.4.1)."
    },
    "gunning": {
     "vorm": "gunningscriterium",
     "tekst": "Gunningscriterium: wie beheert de sleutels? Schaal: leverancier (0), eigen sleutel aangeleverd (BYOK), sleutel in eigen HSM, sleutel volledig bij opdrachtgever (HYOK) (DICTU 5.2.2)."
    }
   },
   "regels": [
    {
     "als": {
      "gegevens_bij_leverancier": true,
      "gerubriceerd": true
     },
     "dan": "eis",
     "waarom": "Gerubriceerde gegevens: de ABRO vraagt sleutels bij de opdrachtgever."
    },
    {
     "als": {
      "gegevens_bij_leverancier": true,
      "hoog_risico": true
     },
     "dan": "gunning",
     "waarom": "Het rijksbeleid zegt 'bij voorkeur' sleutels bij de klant: dat maakt het een gunningscriterium, geen eis."
    }
   ],
   "anders": "Zonder hoog risico of gerubriceerde gegevens is sleutelbeheer bij de leverancier aanvaardbaar.",
   "gibit": null,
   "passages": [
    {
     "id": "KEY-01",
     "titel": "Gunningscriterium: wie beheert de sleutels",
     "source": "dictu-toetsingsinstrument",
     "locator": "5.2.2 Technische toegangsbeveiliging",
     "nagelezen": true
    },
    {
     "id": "ABRO-02",
     "titel": "Sleutelbeheer door de gemeente of een derde partij",
     "source": "abro",
     "locator": "H5, 5.4.1",
     "nagelezen": true
    },
    {
     "id": "DICTU-5.2.2",
     "titel": "Technische toegangsbeveiliging (data en ai)",
     "source": "dictu-toetsingsinstrument",
     "locator": "H5, criterium 5.2.2",
     "nagelezen": false
    },
    {
     "id": "SVB-B-DS-02",
     "titel": "Sleutelbeheer onder regie organisatie of goedgekeurde derde",
     "source": "svb-maatregelenbibliotheek",
     "locator": "maatregel B-DS-02 (profiel B); onderliggend: ABRO | 5.4.1",
     "nagelezen": false
    },
    {
     "id": "SVB-B-DS-04",
     "titel": "Cryptografiebeleid met sleutelbeheerverantwoordelijkheid",
     "source": "svb-maatregelenbibliotheek",
     "locator": "maatregel B-DS-04 (profiel B); onderliggend: BIO2 | 8.24.01 / 8.24.04 | versterkt",
     "nagelezen": false
    },
    {
     "id": "SVB-C-DS-02",
     "titel": "Sleutelbeheer bij organisatie — BYOK/HYOK/HSM/dual control",
     "source": "svb-maatregelenbibliotheek",
     "locator": "maatregel C-DS-02 (profiel C); onderliggend: ABRO | 5.4.1 | referentiepunt / Profiel C",
     "nagelezen": false
    }
   ]
  },
  "B-AUDIT": {
   "titel": "Auditrecht, ook door een onafhankelijke derde",
   "v": [
    "V1"
   ],
   "varianten": {
    "contract": {
     "vorm": "contract",
     "tekst": "Opdrachtgever heeft het recht de naleving van de soevereiniteitseisen (locatie, toegang, keten) te laten controleren door een onafhankelijke auditor, ook bij onderaannemers. Opdrachtnemer werkt mee en legt geen beperkingen op aan toezicht door derden."
    }
   },
   "regels": [
    {
     "als": {
      "gegevens_bij_leverancier": true
     },
     "dan": "contract",
     "waarom": "Zonder controle zijn de eisen over wie erbij kan niet te verifiëren (VNG G22, G24; IBD-basisset)."
    }
   ],
   "anders": "De leverancier heeft geen gegevens in handen.",
   "gibit": null,
   "passages": [
    {
     "id": "IBD-B12",
     "titel": "Recht op een externe audit",
     "source": "ibd-plc",
     "locator": "Contracteisen PLC v1.0 (28-09-2026), §4.1, domein Auditrecht (BIO2 5.20.04)",
     "nagelezen": false
    },
    {
     "id": "IBD-N2-05",
     "titel": "Jaarlijks auditrecht, ook zonder aanleiding",
     "source": "ibd-plc",
     "locator": "Contracteisen PLC v1.0 (28-09-2026), §6.2, tabel 7; bijlage A.3",
     "nagelezen": false
    },
    {
     "id": "IBD-N3-09",
     "titel": "Auditrecht per kwartaal",
     "source": "ibd-plc",
     "locator": "Contracteisen PLC v1.0 (28-09-2026), §6.3, tabel 8; bijlage A.3",
     "nagelezen": false
    },
    {
     "id": "SVB-A-OS-01",
     "titel": "Jaarlijkse leverancierscontrole en auditrecht",
     "source": "svb-maatregelenbibliotheek",
     "locator": "maatregel A-OS-01 (profiel A); onderliggend: BIO2 | 5.20.03 / 5.20.04 | basis",
     "nagelezen": false
    },
    {
     "id": "VNG-G22",
     "titel": "Audit door onafhankelijke partijen",
     "source": "handreiking-cloud",
     "locator": "bijlage 10, G22 (risico R5); selectie per BBN §4.3",
     "nagelezen": false
    },
    {
     "id": "VNG-G24",
     "titel": "Geen beperkingen op toezicht door derden",
     "source": "handreiking-cloud",
     "locator": "bijlage 10, G24 (risico R5); selectie per BBN §4.3",
     "nagelezen": false
    }
   ]
  },
  "B-AI": {
   "titel": "AI: geen training op je gegevens, bekende plaats van verwerking",
   "v": [
    "V1"
   ],
   "varianten": {
    "eis": {
     "vorm": "eis",
     "tekst": "Opdrachtnemer gebruikt gegevens van opdrachtgever niet om AI-modellen te trainen of te verbeteren. Hij geeft aan welke modellen worden gebruikt, van wie, en waar de verwerking (inferentie) plaatsvindt; die valt onder de eisen voor datalocatie."
    }
   },
   "regels": [
    {
     "als": {
      "ai": true
     },
     "dan": "eis",
     "waarom": "AI in de dienst gebruikt je gegevens; zonder afspraak kunnen ze in een model belanden (SVB §4.6 profiel B)."
    }
   ],
   "anders": "Geen AI in de dienst.",
   "gibit": null,
   "passages": [
    {
     "id": "AI-01",
     "titel": "Geen training op gegevens van de gemeente",
     "source": "svb-maatregelenbibliotheek",
     "locator": "§4.6 profiel B; checklist profiel B, D1.5",
     "nagelezen": true
    },
    {
     "id": "SVB-B-DS-07",
     "titel": "AI-diensten: datagebruik contractueel en technisch beheerst",
     "source": "svb-maatregelenbibliotheek",
     "locator": "maatregel B-DS-07 (profiel B); onderliggend: EU | SOV-3 | SEAL-3 versterkt",
     "nagelezen": false
    },
    {
     "id": "SVB-C-DS-06",
     "titel": "AI-verwerking Profiel C maximaal of selectief gescheiden beheerst",
     "source": "svb-maatregelenbibliotheek",
     "locator": "maatregel C-DS-06 (profiel C); onderliggend: EU | SOV-3 | SEAL-4 maximaal",
     "nagelezen": false
    }
   ]
  },
  "B-OVERNAME": {
   "titel": "Overname of wijziging van zeggenschap melden, met recht op beëindiging",
   "v": [
    "V2"
   ],
   "varianten": {
    "contract": {
     "vorm": "contract",
     "tekst": "Opdrachtnemer meldt een voorgenomen overname of wijziging in zeggenschap (ook van zijn moeder of een kritieke onderaannemer) vooraf. Als daardoor de soevereiniteitseisen niet meer worden nageleefd of het risico op toegang onder niet-EU-recht toeneemt, mag opdrachtgever de overeenkomst beëindigen en de exitregeling inroepen."
    }
   },
   "regels": [
    {
     "als": {
      "dienstmodel": [
       "saas",
       "platform",
       "beheer",
       "licentie"
      ]
     },
     "dan": "contract",
     "waarom": "Een overname kan de jurisdictie van de leverancier van de ene op de andere dag veranderen (GIBIT art. 26; VNG G12). Geldt voor elk dienstmodel: ook support op licenties kan wegvallen."
    }
   ],
   "anders": "Altijd van toepassing zodra het dienstmodel bekend is.",
   "gibit": "art. 26 (Overname van onderneming)",
   "passages": [
    {
     "id": "GIBIT-26",
     "titel": "Overname van de leverancier",
     "source": "gibit",
     "locator": "GIBIT 2025, art. 26.1",
     "nagelezen": true
    },
    {
     "id": "DICTU-5.1.1",
     "titel": "Vestiging (juridisch)",
     "source": "dictu-toetsingsinstrument",
     "locator": "H5, criterium 5.1.1",
     "nagelezen": false
    },
    {
     "id": "DICTU-5.1.2",
     "titel": "Zeggen- en eigenaarschap (juridisch)",
     "source": "dictu-toetsingsinstrument",
     "locator": "H5, criterium 5.1.2",
     "nagelezen": false
    },
    {
     "id": "IBD-N2-06",
     "titel": "Melden van een wijziging in eigendom of zeggenschap",
     "source": "ibd-plc",
     "locator": "Contracteisen PLC v1.0 (28-09-2026), §6.2, tabel 7; bijlage A.6",
     "nagelezen": false
    },
    {
     "id": "IBD-N3-05",
     "titel": "Zeggenschapswijziging 90 dagen vooraf, met ontbindingsrecht",
     "source": "ibd-plc",
     "locator": "Contracteisen PLC v1.0 (28-09-2026), §6.3, tabel 8; bijlage A.6",
     "nagelezen": false
    },
    {
     "id": "SVB-A-OS-06",
     "titel": "Eigendom en zeggenschap leverancier inzichtelijk",
     "source": "svb-maatregelenbibliotheek",
     "locator": "maatregel A-OS-06 (profiel A); onderliggend: EU | SOV-1 / SOV-5 | SEAL-2 basis",
     "nagelezen": false
    },
    {
     "id": "SVB-B-OS-10",
     "titel": "Wijzigingen eigendom, zeggenschap en control plane gemeld",
     "source": "svb-maatregelenbibliotheek",
     "locator": "maatregel B-OS-10 (profiel B); onderliggend: EU | SOV-1 / SOV-2 / SOV-5 | SEAL-3 versterkt",
     "nagelezen": false
    },
    {
     "id": "SVB-B-TS-05",
     "titel": "Aanvullende governance bij change of control",
     "source": "svb-maatregelenbibliotheek",
     "locator": "maatregel B-TS-05 (profiel B); onderliggend: DigiD/change-of-control | aanvullend",
     "nagelezen": false
    },
    {
     "id": "SVB-C-OS-04",
     "titel": "Eigendom en zeggenschap meldplichtig bij wijzigingen",
     "source": "svb-maatregelenbibliotheek",
     "locator": "maatregel C-OS-04 (profiel C); onderliggend: ABRO | samenstel van eisen",
     "nagelezen": false
    },
    {
     "id": "SVB-C-OS-07",
     "titel": "Bestuurlijke besluitplicht bij change of control kritieke categorie",
     "source": "svb-maatregelenbibliotheek",
     "locator": "maatregel C-OS-07 (profiel C); onderliggend: DigiD/change-of-control | aanvullend",
     "nagelezen": false
    },
    {
     "id": "SVB-C-OS-12",
     "titel": "Geschiktheidstest en risicoanalyse bij overname leverancier",
     "source": "svb-maatregelenbibliotheek",
     "locator": "maatregel C-OS-12 (profiel C); onderliggend: Rijksbrede Handreiking IT-sourcing | 6.1 / 6.2 | maximaal",
     "nagelezen": false
    },
    {
     "id": "VNG-G12",
     "titel": "Inzicht in eigendom en zeggenschap",
     "source": "handreiking-cloud",
     "locator": "bijlage 10, G12 (risico R3); selectie per BBN §4.3",
     "nagelezen": false
    }
   ]
  },
  "B-JURISDICTIE-INFO": {
   "titel": "Inschrijver legt de jurisdictie per schakel in de keten vast",
   "v": [
    "V2"
   ],
   "varianten": {
    "eis": {
     "vorm": "eis",
     "tekst": "De inschrijver geeft per schakel in de keten (eigen organisatie, moeder, hosting, platform, support) aan onder welk recht die valt, en welke wetgeving van buiten de EU toegang tot gegevens kan afdwingen."
    }
   },
   "regels": [
    {
     "als": {
      "gegevens_bij_leverancier": true,
      "seal": [
       "SEAL-2",
       "SEAL-3",
       "SEAL-4"
      ]
     },
     "dan": "eis",
     "waarom": "Je kunt het jurisdictierisico alleen wegen als je het kent (SVB-voorvraag J). Het is informatie, geen uitsluitingsgrond."
    },
    {
     "als": {
      "gegevens_bij_leverancier": true,
      "kritiek_proces": true
     },
     "dan": "eis",
     "waarom": "Kritiek proces: ook op SEAL-1 wil je de jurisdictie kennen."
    }
   ],
   "anders": "Op SEAL-1 zonder kritiek proces, of zonder gegevens bij de leverancier, niet nodig.",
   "gibit": null,
   "passages": [
    {
     "id": "JUR-02",
     "titel": "Leg per schakel in de keten de jurisdictie vast",
     "source": "svb-checklists",
     "locator": "Voorvraag J, jurisdictie en zeggenschap",
     "nagelezen": true
    },
    {
     "id": "SVB-A-OS-05",
     "titel": "Jurisdictionele context beoordeeld",
     "source": "svb-maatregelenbibliotheek",
     "locator": "maatregel A-OS-05 (profiel A); onderliggend: EU | SOV-2 | SEAL-1/2 basis",
     "nagelezen": false
    }
   ]
  },
  "B-JURISDICTIE-GUNNING": {
   "titel": "Gunningscriterium: bescherming tegen toegang onder niet-EU-recht",
   "v": [
    "V2"
   ],
   "varianten": {
    "gunning": {
     "vorm": "gunningscriterium",
     "tekst": "Gunningscriterium: hoe goed is de dienst afgeschermd tegen toegang onder recht van buiten de EU? Beoordeeld op functionele maatregelen (zeggenschap, beheer, sleutels, juridische structuur), niet op de nationaliteit van de inschrijver."
    }
   },
   "regels": [
    {
     "als": {
      "gegevens_bij_leverancier": true,
      "hoog_risico": true
     },
     "dan": "gunning",
     "waarom": "Bij een hoog risico weeg je het jurisdictierisico mee. Als eis zou het herkomst zijn (poort 7; PIANOo derde landen); als gunningscriterium op functionele maatregelen mag het (DICTU 5.1.x; VNG G11)."
    }
   ],
   "anders": "Zonder hoog risico weegt de meld- en betwistplicht voldoende.",
   "gibit": null,
   "passages": [
    {
     "id": "VNG-G11",
     "titel": "Data en dienstverlening onder EU-recht",
     "source": "handreiking-cloud",
     "locator": "bijlage 10, G11",
     "nagelezen": true
    },
    {
     "id": "SVB-B-OS-13",
     "titel": "Operationele soevereiniteitseisen in inkoopcriteria",
     "source": "svb-maatregelenbibliotheek",
     "locator": "maatregel B-OS-13 (profiel B); onderliggend: EuroStack | Buy European Framework §2 / §5 step 2 | versterkt",
     "nagelezen": false
    },
    {
     "id": "SVB-C-OS-10",
     "titel": "Jurisdiction & Governance als knock-outcriterium",
     "source": "svb-maatregelenbibliotheek",
     "locator": "maatregel C-OS-10 (profiel C); onderliggend: EuroStack | Buy European Framework §2 I / §5 step 1 | maximaal",
     "nagelezen": false
    },
    {
     "id": "SVB-C-TS-06",
     "titel": "Minimumniveaus soevereiniteit als technische specificaties in aanbesteding",
     "source": "svb-maatregelenbibliotheek",
     "locator": "maatregel C-TS-06 (profiel C); onderliggend: EuroStack | Buy European Framework §5 step 2 | maximaal",
     "nagelezen": false
    }
   ]
  },
  "B-RECHT": {
   "titel": "Nederlands recht en Nederlandse rechter",
   "v": [
    "V2"
   ],
   "varianten": {
    "contract": {
     "vorm": "contract",
     "tekst": "Op de overeenkomst is Nederlands recht van toepassing; geschillen worden voorgelegd aan de bevoegde Nederlandse rechter."
    }
   },
   "regels": [
    {
     "als": {
      "dienstmodel": [
       "saas",
       "platform",
       "beheer",
       "licentie"
      ]
     },
     "dan": "contract",
     "waarom": "Het recht van het contract bepaalt waar je je recht haalt (DICTU 5.1.3). Standaard bij iedere aanbesteding, maar bij leveranciersvoorwaarden van buiten de EU geen vanzelfsprekendheid."
    }
   ],
   "anders": "Altijd van toepassing zodra het dienstmodel bekend is.",
   "gibit": null,
   "passages": [
    {
     "id": "DICTU-5.1.3",
     "titel": "Toepasselijk recht (juridisch)",
     "source": "dictu-toetsingsinstrument",
     "locator": "H5, criterium 5.1.3",
     "nagelezen": false
    }
   ]
  },
  "B-RESTRISICO": {
   "titel": "Vóór publicatie: afweging van het jurisdictierisico vastleggen",
   "v": [
    "V2"
   ],
   "varianten": {
    "motivering": {
     "label": "met motivering (kritiek proces)",
     "vorm": "voorbereiding",
     "tekst": "Leg vóór publicatie vast welk restrisico van toegang onder niet-EU-recht je accepteert, waarom, en welke maatregelen je vraagt. Bij een kritiek proces of BBN3: motiveer waarom een aanbieder onder niet-EU-recht aanvaardbaar is, en of er een Europees alternatief is (rijksbeleid §4.3; VNG G16)."
    },
    "afweging": {
     "label": "afweging restrisico",
     "vorm": "voorbereiding",
     "tekst": "Leg vóór publicatie vast welk restrisico van toegang onder niet-EU-recht je accepteert en welke functionele maatregelen je daarom vraagt (rijksbeleid §3.1)."
    }
   },
   "regels": [
    {
     "als": {
      "niet_eu_markt": true,
      "kritiek_proces": true
     },
     "dan": "motivering",
     "waarom": "Kritiek proces en aanbieders onder niet-EU-recht in de markt: het rijksbeleid raadt af, dus je moet de keuze onderbouwen."
    },
    {
     "als": {
      "niet_eu_markt": true,
      "gegevens_bij_leverancier": true
     },
     "dan": "afweging",
     "waarom": "Er zijn aanbieders onder niet-EU-recht; herkomst mag geen knock-out zijn, dus je bepaalt vooraf welk risico je accepteert."
    }
   ],
   "anders": "Geen aanbieders onder niet-EU-recht in de markt, of geen gegevens bij de leverancier.",
   "gibit": null,
   "passages": [
    {
     "id": "VNG-G16",
     "titel": "Niet-EU-leveranciers alleen als er geen alternatief is",
     "source": "handreiking-cloud",
     "locator": "bijlage 10, G16",
     "nagelezen": true
    },
    {
     "id": "KRIT-01",
     "titel": "Kritieke processen en jurisdictie buiten de EU",
     "source": "rijks-cloudbeleid",
     "locator": "§4.3 Kritieke of Essentiële Entiteiten",
     "nagelezen": true
    },
    {
     "id": "BBN-01",
     "titel": "BBN2 en BBN3 en diensten buiten EU-recht",
     "source": "handreiking-cloud",
     "locator": "§4.3 en bijlage 7, BBN2 en BBN3",
     "nagelezen": true
    },
    {
     "id": "SVB-B-OS-01",
     "titel": "Risicoanalyse inclusief statelijke dreigingen",
     "source": "svb-maatregelenbibliotheek",
     "locator": "maatregel B-OS-01 (profiel B); onderliggend: ABRO | 5.2.1",
     "nagelezen": false
    },
    {
     "id": "SVB-C-OS-01",
     "titel": "Public cloud Profiel C: aantoonbaar of alternatieve plaatsing",
     "source": "svb-maatregelenbibliotheek",
     "locator": "maatregel C-OS-01 (profiel C); onderliggend: ABRO | 5.1.1 | referentiepunt / mogelijke contractuele ondergrens",
     "nagelezen": false
    },
    {
     "id": "SVB-C-OS-11",
     "titel": "Vitale dienstverlening alleen onder strikte voorwaarden uitbesteed",
     "source": "svb-maatregelenbibliotheek",
     "locator": "maatregel C-OS-11 (profiel C); onderliggend: Rijksbrede Handreiking IT-sourcing | 2.1 / 2.2 | maximaal",
     "nagelezen": false
    },
    {
     "id": "SVB-C-OS-15",
     "titel": "Expliciete beoordeling leveranciers met onaanvaardbare risico's",
     "source": "svb-maatregelenbibliotheek",
     "locator": "maatregel C-OS-15 (profiel C); onderliggend: Cbw/Cbb | leveranciers met nationale-veiligheidsrisico's (Cbb art. 18) | selectieve verzwaring",
     "nagelezen": false
    },
    {
     "id": "VNG-G15",
     "titel": "EU-by-design als uitgangspunt bij architectuurkeuzes",
     "source": "handreiking-cloud",
     "locator": "bijlage 10, G15 (risico R3); selectie per BBN §4.3",
     "nagelezen": false
    }
   ]
  },
  "B-HEROVERWEGING": {
   "titel": "Periodieke heroverweging en informatie over alternatieven",
   "v": [
    "V2",
    "V4"
   ],
   "varianten": {
    "contract": {
     "vorm": "contract",
     "tekst": "Opdrachtgever heeft het recht de afhankelijkheid periodiek (bijvoorbeeld bij elke verlenging) te heroverwegen. Opdrachtnemer levert daarvoor de informatie die nodig is om alternatieven te vergelijken."
    }
   },
   "regels": [
    {
     "als": {
      "gegevens_bij_leverancier": true,
      "niet_eu_markt": true,
      "hoog_risico": true
     },
     "dan": "contract",
     "waarom": "Bij een hoog risico en aanbieders onder niet-EU-recht hoort een keuze voor zo'n aanbieder tijdelijk te zijn en opnieuw bekeken te worden (VNG G18, G19, G21)."
    }
   ],
   "anders": "Alleen nodig als je bij een hoog risico mogelijk kiest voor een aanbieder onder niet-EU-recht.",
   "gibit": null,
   "passages": [
    {
     "id": "VNG-G18",
     "titel": "Recht op periodieke heroverweging",
     "source": "handreiking-cloud",
     "locator": "bijlage 10, G18 (risico R4); selectie per BBN §4.3",
     "nagelezen": false
    },
    {
     "id": "VNG-G19",
     "titel": "Leverancier levert informatie om alternatieven te vergelijken",
     "source": "handreiking-cloud",
     "locator": "bijlage 10, G19 (risico R4); selectie per BBN §4.3",
     "nagelezen": false
    },
    {
     "id": "VNG-G21",
     "titel": "Niet-EU-oplossing expliciet tijdelijk, periodiek heroverwogen ⚠️",
     "source": "handreiking-cloud",
     "locator": "bijlage 10, G21 (risico R4); selectie per BBN §4.3",
     "nagelezen": false
    }
   ]
  },
  "B-EXPORT": {
   "titel": "Volledige export in een open formaat, op elk moment",
   "v": [
    "V4"
   ],
   "varianten": {
    "eis": {
     "vorm": "eis",
     "tekst": "Opdrachtgever kan op elk moment, zonder extra kosten, al zijn gegevens inclusief metadata exporteren in een gedocumenteerd, open en machineleesbaar formaat."
    }
   },
   "regels": [
    {
     "als": {
      "dienstmodel": [
       "saas",
       "platform",
       "beheer",
       "licentie"
      ]
     },
     "dan": "eis",
     "waarom": "Zonder export kun je niet weg, ook niet bij software die bij jou draait (VNG G07; DICTU 5.3.1). De gegevens zijn van de gemeente."
    }
   ],
   "anders": "Altijd van toepassing zodra het dienstmodel bekend is.",
   "gibit": null,
   "passages": [
    {
     "id": "VNG-G07",
     "titel": "Volledige data-export in een open formaat",
     "source": "handreiking-cloud",
     "locator": "bijlage 10, G07",
     "nagelezen": true
    },
    {
     "id": "DICTU-5.3.1",
     "titel": "Interoperabiliteit en portabiliteit (technologie)",
     "source": "dictu-toetsingsinstrument",
     "locator": "H5, criterium 5.3.1",
     "nagelezen": false
    },
    {
     "id": "SVB-A-DS-05",
     "titel": "Lifecycle-controls voor data",
     "source": "svb-maatregelenbibliotheek",
     "locator": "maatregel A-DS-05 (profiel A); onderliggend: EU | SOV-3 / SOV-6 | SEAL-2 basis",
     "nagelezen": false
    },
    {
     "id": "SVB-C-TS-03",
     "titel": "Portabiliteit-by-design; leveranciersafhankelijkheden op expliciet besluit",
     "source": "svb-maatregelenbibliotheek",
     "locator": "maatregel C-TS-03 (profiel C); onderliggend: EU | SOV-6 | SEAL-4 maximaal",
     "nagelezen": false
    },
    {
     "id": "VNG-G08",
     "titel": "Toegang tot configuraties, scripts en technische documentatie",
     "source": "handreiking-cloud",
     "locator": "bijlage 10, G08 (risico R2); selectie per BBN §4.3",
     "nagelezen": false
    },
    {
     "id": "VNG-G13",
     "titel": "Alle data blijft eigendom van de gemeente",
     "source": "handreiking-cloud",
     "locator": "bijlage 10, G13 (risico R3); selectie per BBN §4.3",
     "nagelezen": false
    },
    {
     "id": "VNG-S01",
     "titel": "Data logisch gescheiden van de applicatie",
     "source": "handreiking-cloud",
     "locator": "bijlage 10, S01 (risico R2); selectie per BBN §4.3",
     "nagelezen": false
    },
    {
     "id": "VNG-S02",
     "titel": "Data blijft bruikbaar na export",
     "source": "handreiking-cloud",
     "locator": "bijlage 10, S02 (risico R2); selectie per BBN §4.3",
     "nagelezen": false
    },
    {
     "id": "VNG-S08",
     "titel": "Data te hergebruiken zonder de applicatie",
     "source": "handreiking-cloud",
     "locator": "bijlage 10, S08 (risico R2); selectie per BBN §4.3",
     "nagelezen": false
    }
   ]
  },
  "B-STANDAARDEN": {
   "titel": "Open standaarden en interoperabiliteit",
   "v": [
    "V4"
   ],
   "varianten": {
    "eis": {
     "vorm": "eis",
     "tekst": "De oplossing ondersteunt de open standaarden die voor dit domein gelden (pas-toe-of-leg-uit-lijst van het Forum Standaardisatie) en biedt gedocumenteerde koppelvlakken zonder extra licentie."
    }
   },
   "regels": [
    {
     "als": {
      "dienstmodel": [
       "saas",
       "platform",
       "beheer",
       "licentie"
      ]
     },
     "dan": "eis",
     "waarom": "Open standaarden maken overstappen en koppelen mogelijk; ze verminderen lock-in."
    }
   ],
   "anders": "Altijd van toepassing zodra het dienstmodel bekend is.",
   "gibit": null,
   "passages": [
    {
     "id": "SVB-A-TS-06",
     "titel": "Gebruik van standaarden en interoperabiliteit geborgd",
     "source": "svb-maatregelenbibliotheek",
     "locator": "maatregel A-TS-06 (profiel A); onderliggend: Rijksbrede Handreiking IT-sourcing | 2.2 / 2.6 | basis",
     "nagelezen": false
    },
    {
     "id": "SVB-B-TS-07",
     "titel": "Open standaarden en open-source ter beperking lock-in",
     "source": "svb-maatregelenbibliotheek",
     "locator": "maatregel B-TS-07 (profiel B); onderliggend: EuroStack | Buy European Framework §2 II | versterkt",
     "nagelezen": false
    },
    {
     "id": "VNG-G06",
     "titel": "Open standaarden",
     "source": "handreiking-cloud",
     "locator": "bijlage 10, G06 (risico R2); selectie per BBN §4.3",
     "nagelezen": false
    },
    {
     "id": "VNG-G10",
     "titel": "Geen afhankelijkheid van leveranciersspecifieke componenten",
     "source": "handreiking-cloud",
     "locator": "bijlage 10, G10 (risico R2); selectie per BBN §4.3",
     "nagelezen": false
    }
   ]
  },
  "B-EXIT": {
   "titel": "Exitplan en exitondersteuning",
   "v": [
    "V4"
   ],
   "varianten": {
    "getest": {
     "label": "getest exitplan",
     "vorm": "contract",
     "tekst": "Opdrachtnemer levert binnen drie maanden na ingang een exitplan (gegevens, inrichting, migratie, verwijdering met bewijs) en test het met opdrachtgever vóór de eerste verlenging. Bij beëindiging ondersteunt hij de overstap tegen vooraf afgesproken tarieven."
    },
    "basis": {
     "label": "exitplan",
     "vorm": "contract",
     "tekst": "Opdrachtnemer levert een exitplan (gegevens, migratie, verwijdering met bewijs) en ondersteunt bij beëindiging de overstap naar opdrachtgever of een opvolger tegen vooraf afgesproken tarieven."
    }
   },
   "regels": [
    {
     "als": {
      "gegevens_bij_leverancier": true,
      "hoog_risico": true
     },
     "dan": "getest",
     "waarom": "Bij een hoog risico moet je zeker weten dat de exit werkt (IBD PLC borgingsniveau 3)."
    },
    {
     "als": {
      "gegevens_bij_leverancier": true,
      "vervangbaarheid": false
     },
     "dan": "getest",
     "waarom": "Weinig alternatieven: een niet-geteste exit is een papieren exit (IBD PLC §9.4)."
    },
    {
     "als": {
      "gegevens_bij_leverancier": true
     },
     "dan": "basis",
     "waarom": "De leverancier heeft je gegevens: zonder exitplan kun je niet weg (VNG G09)."
    }
   ],
   "anders": "Bij licenties zonder toegang heb je de gegevens zelf; de export volstaat.",
   "gibit": "art. 29 (Exit-plan, overstap, beperkte voortzetting)",
   "passages": [
    {
     "id": "VNG-G09",
     "titel": "Exitplan vooraf geregeld",
     "source": "handreiking-cloud",
     "locator": "bijlage 10, G09",
     "nagelezen": true
    },
    {
     "id": "AUT-01",
     "titel": "Uitgewerkt exitplan met datamigratie en export van configuratie",
     "source": "ibd-plc",
     "locator": "Contracteisen PLC, §6.3 borgingsniveau 3; Introductie PLC, §9.4.1 en tabel 6",
     "nagelezen": true
    },
    {
     "id": "DICTU-5.3.4",
     "titel": "Operationele omkeerbaarheid (technologie)",
     "source": "dictu-toetsingsinstrument",
     "locator": "H5, criterium 5.3.4",
     "nagelezen": false
    },
    {
     "id": "IBD-B09",
     "titel": "Data retour in open formaat en bevestigde vernietiging",
     "source": "ibd-plc",
     "locator": "Contracteisen PLC v1.0 (28-09-2026), §4.1, domein Exit en dataretour",
     "nagelezen": false
    },
    {
     "id": "IBD-N3-02",
     "titel": "Exit-plan uitgewerkt en jaarlijks getest",
     "source": "ibd-plc",
     "locator": "Contracteisen PLC v1.0 (28-09-2026), §6.3, tabel 8; bijlage A.2",
     "nagelezen": false
    },
    {
     "id": "SVB-A-TS-01",
     "titel": "Exit-strategie vastgelegd in contract",
     "source": "svb-maatregelenbibliotheek",
     "locator": "maatregel A-TS-01 (profiel A); onderliggend: BIO2 | 5.20.06 | basis",
     "nagelezen": false
    },
    {
     "id": "SVB-A-TS-04",
     "titel": "Minimaal exitplan aanwezig",
     "source": "svb-maatregelenbibliotheek",
     "locator": "maatregel A-TS-04 (profiel A); onderliggend: EU | SOV-6 | SEAL-2 basis",
     "nagelezen": false
    },
    {
     "id": "SVB-A-TS-07",
     "titel": "Formeel exit-plan en uitwijkmogelijkheden bij uitbesteding",
     "source": "svb-maatregelenbibliotheek",
     "locator": "maatregel A-TS-07 (profiel A); onderliggend: Rijksbrede Handreiking IT-sourcing | 3.4 / 4.1 | basis",
     "nagelezen": false
    },
    {
     "id": "SVB-B-TS-02",
     "titel": "Leverancier ondersteunt exit- en retransitiestrategie",
     "source": "svb-maatregelenbibliotheek",
     "locator": "maatregel B-TS-02 (profiel B); onderliggend: ABRO | 5.5.3 | referentiepunt / versterkt",
     "nagelezen": false
    },
    {
     "id": "SVB-B-TS-03",
     "titel": "CSP-beleid voor clouddienstenselectie en -beëindiging",
     "source": "svb-maatregelenbibliotheek",
     "locator": "maatregel B-TS-03 (profiel B); onderliggend: BIO2 | 5.23.01 | versterkt",
     "nagelezen": false
    },
    {
     "id": "SVB-B-TS-09",
     "titel": "Lock-in actief beperkt via portabiliteit en overdraagbaarheid",
     "source": "svb-maatregelenbibliotheek",
     "locator": "maatregel B-TS-09 (profiel B); onderliggend: Rijksbrede Handreiking IT-sourcing | 3.4 / 4.1 / 4.2 / 4.3 / 5.2 | versterkt",
     "nagelezen": false
    },
    {
     "id": "SVB-C-TS-01",
     "titel": "Aantoonbare leveranciersondersteuning exit, architectuurtransparantie en toetsing",
     "source": "svb-maatregelenbibliotheek",
     "locator": "maatregel C-TS-01 (profiel C); onderliggend: ABRO | 5.5.3 / 5.3.1 / 5.5.1 | referentiepunt / Profiel C",
     "nagelezen": false
    },
    {
     "id": "SVB-C-TS-02",
     "titel": "Exit kroonjuwelen verbonden met hersteldoelen en getoetst herstelvermogen",
     "source": "svb-maatregelenbibliotheek",
     "locator": "maatregel C-TS-02 (profiel C); onderliggend: BIO2 | 5.20.06 / 8.13.02 t/m 8.13.04 | selectieve verzwaring",
     "nagelezen": false
    },
    {
     "id": "SVB-C-TS-05",
     "titel": "Sovereign prison niet geaccepteerd voor kritieke digitale voorzieningen",
     "source": "svb-maatregelenbibliotheek",
     "locator": "maatregel C-TS-05 (profiel C); onderliggend: EuroStack | Buy European Framework §1 / §2 II | maximaal",
     "nagelezen": false
    },
    {
     "id": "SVB-C-TS-07",
     "titel": "Exit-plannen periodiek getest",
     "source": "svb-maatregelenbibliotheek",
     "locator": "maatregel C-TS-07 (profiel C); onderliggend: Rijksbrede Handreiking IT-sourcing | 6.3 | maximaal",
     "nagelezen": false
    },
    {
     "id": "VNG-G17",
     "titel": "Geen contractuele blokkades voor overstap",
     "source": "handreiking-cloud",
     "locator": "bijlage 10, G17 (risico R4); selectie per BBN §4.3",
     "nagelezen": false
    },
    {
     "id": "VNG-G20",
     "titel": "Toetsbaar en uitvoerbaar migratieplan",
     "source": "handreiking-cloud",
     "locator": "bijlage 10, G20 (risico R4); selectie per BBN §4.3",
     "nagelezen": false
    },
    {
     "id": "VNG-S06",
     "titel": "Gemeente houdt toegang tot data tijdens migratie",
     "source": "handreiking-cloud",
     "locator": "bijlage 10, S06 (risico R6); selectie per BBN §4.3",
     "nagelezen": false
    }
   ]
  },
  "B-OVERSTAP-DATAACT": {
   "titel": "Overstapvoorwaarden volgens de Data Act",
   "v": [
    "V4"
   ],
   "varianten": {
    "contract": {
     "vorm": "contract",
     "tekst": "De overeenkomst bevat de overstapvoorwaarden van Data Act art. 25: opzegtermijn van ten hoogste twee maanden, een overgangsperiode van ten minste 30 dagen, volledige overdracht van exporteerbare gegevens en digitale activa, en afbouw van overstapkosten."
    }
   },
   "regels": [
    {
     "als": {
      "clouddienst": true
     },
     "dan": "contract",
     "waarom": "Wettelijke plicht voor gegevensverwerkingsdiensten. GIBIT art. 29 dekt de minimumtermijnen niet volledig."
    }
   ],
   "anders": "Geen clouddienst in de zin van de Data Act.",
   "gibit": null,
   "passages": [
    {
     "id": "WET-DA-01",
     "titel": "Overstapvoorwaarden in het contract",
     "source": "data-act",
     "locator": "art. 25 lid 1 en lid 2 onder d, e en g",
     "nagelezen": true
    }
   ]
  },
  "B-EXIT-CONTINUITEIT": {
   "titel": "Dienst blijft draaien tijdens de exit",
   "v": [
    "V4",
    "V5"
   ],
   "varianten": {
    "contract": {
     "vorm": "contract",
     "tekst": "Tijdens de exitperiode levert opdrachtnemer de dienst ongewijzigd door, zonder de toegang tot gegevens te beperken, tot de overdracht is afgerond."
    }
   },
   "regels": [
    {
     "als": {
      "gegevens_bij_leverancier": true
     },
     "dan": "contract",
     "waarom": "Anders kan de leverancier de exit gebruiken als drukmiddel (VNG S05)."
    }
   ],
   "anders": "De leverancier heeft geen gegevens in handen.",
   "gibit": null,
   "passages": [
    {
     "id": "VNG-S05",
     "titel": "Dienst blijft beschikbaar tijdens de exitfase",
     "source": "handreiking-cloud",
     "locator": "bijlage 10, S05",
     "nagelezen": true
    },
    {
     "id": "SVB-C-TS-08",
     "titel": "Dubbele dijkbewaking bij overdracht dienstverlening",
     "source": "svb-maatregelenbibliotheek",
     "locator": "maatregel C-TS-08 (profiel C); onderliggend: Rijksbrede Handreiking IT-sourcing | fase 6, activiteit 2 / dubbele dijkbewaking | maximaal",
     "nagelezen": false
    }
   ]
  },
  "B-INRICHTING": {
   "titel": "Inrichting en configuratie overdraagbaar",
   "v": [
    "V4"
   ],
   "varianten": {
    "eis": {
     "vorm": "eis",
     "tekst": "Opdrachtgever heeft toegang tot alle configuratie en inrichting. Bij beëindiging levert opdrachtnemer die over in een bruikbare vorm (bij platform en beheer: als infrastructure as code), zodat een andere partij de omgeving kan herbouwen."
    }
   },
   "regels": [
    {
     "als": {
      "dienstmodel": [
       "platform",
       "beheer"
      ]
     },
     "dan": "eis",
     "waarom": "Bij platform en beheer is de omgeving zelf het werk; zonder inrichting kun je niet herbouwen (VNG P01, P02, P09)."
    },
    {
     "als": {
      "gegevens_bij_leverancier": true,
      "inrichting": true
     },
     "dan": "eis",
     "waarom": "Er wordt veel ingericht: alleen de gegevens meenemen is dan geen overstap."
    }
   ],
   "anders": "Weinig inrichting, of licenties zonder toegang.",
   "gibit": null,
   "passages": [
    {
     "id": "VNG-P01",
     "titel": "Infrastructure as Code",
     "source": "handreiking-cloud",
     "locator": "bijlage 10, P01",
     "nagelezen": true
    },
    {
     "id": "SVB-A-TS-03",
     "titel": "Kritieke koppelingen en platformafhankelijkheden in kaart",
     "source": "svb-maatregelenbibliotheek",
     "locator": "maatregel A-TS-03 (profiel A); onderliggend: EU | SOV-6 | SEAL-2 basis",
     "nagelezen": false
    },
    {
     "id": "SVB-A-TS-05",
     "titel": "Leveranciersspecifieke afhankelijkheden zichtbaar gemaakt",
     "source": "svb-maatregelenbibliotheek",
     "locator": "maatregel A-TS-05 (profiel A); onderliggend: EU | SOV-6 | SEAL-2 basis",
     "nagelezen": false
    },
    {
     "id": "VNG-P02",
     "titel": "Toegang tot alle configuraties",
     "source": "handreiking-cloud",
     "locator": "bijlage 10, P02 (risico R2); selectie per BBN §4.3",
     "nagelezen": false
    },
    {
     "id": "VNG-P07",
     "titel": "Beheer door derden mogelijk",
     "source": "handreiking-cloud",
     "locator": "bijlage 10, P07 (risico R5); selectie per BBN §4.3",
     "nagelezen": false
    },
    {
     "id": "VNG-P09",
     "titel": "Omgevingen opnieuw op te bouwen",
     "source": "handreiking-cloud",
     "locator": "bijlage 10, P09 (risico R2); selectie per BBN §4.3",
     "nagelezen": false
    }
   ]
  },
  "B-ESCROW": {
   "titel": "Escrow of broncode bij faillissement of stoppen",
   "v": [
    "V4",
    "V5"
   ],
   "varianten": {
    "contract": {
     "vorm": "contract",
     "tekst": "Er geldt een escrowregeling (of overdracht van broncode) voor de software, het maatwerk en de configuratie, opeisbaar bij faillissement of het stoppen van de dienst, inclusief de middelen om ze te gebruiken."
    }
   },
   "regels": [
    {
     "als": {
      "inrichting": true,
      "vervangbaarheid": false
     },
     "dan": "contract",
     "waarom": "Maatwerk en weinig alternatieven: zonder escrow sta je met lege handen als de leverancier wegvalt (IBD PLC §9.4.2; GIBIT art. 39)."
    },
    {
     "als": {
      "inrichting": true,
      "kritiek_proces": true
     },
     "dan": "contract",
     "waarom": "Maatwerk in een kritiek proces: het mildere middel dan een zware omzeteis (Gids Proportionaliteit)."
    },
    {
     "als": {
      "gegevens_bij_leverancier": true,
      "vervangbaarheid": false,
      "continuiteit": "hoog"
     },
     "dan": "contract",
     "waarom": "Weinig alternatieven en ernstige gevolgen bij uitval: het faillissement van de leverancier is dan het grootste risico, ook bij een standaardproduct (GIBIT art. 39 en verder). Toegevoegd na vergelijking met het gouden advies voor de GGD-casus."
    }
   ],
   "anders": "Geen maatwerk dat verloren gaat, genoeg alternatieven, of geen ernstige gevolgen bij uitval.",
   "gibit": null,
   "passages": [
    {
     "id": "AUT-02",
     "titel": "Escrow ook van configuraties en sleutels",
     "source": "ibd-plc",
     "locator": "Contracteisen PLC, §6.3 borgingsniveau 3; Introductie PLC, §9.4.2 en tabel 7",
     "nagelezen": true
    },
    {
     "id": "DICTU-5.3.2",
     "titel": "Open source (technologie)",
     "source": "dictu-toetsingsinstrument",
     "locator": "H5, criterium 5.3.2",
     "nagelezen": false
    },
    {
     "id": "DICTU-5.3.3",
     "titel": "Softwaretransparantie (technologie)",
     "source": "dictu-toetsingsinstrument",
     "locator": "H5, criterium 5.3.3",
     "nagelezen": false
    },
    {
     "id": "IBD-N3-03",
     "titel": "Escrow voor broncode en encryptiesleutels",
     "source": "ibd-plc",
     "locator": "Contracteisen PLC v1.0 (28-09-2026), §6.3, tabel 8",
     "nagelezen": false
    },
    {
     "id": "VNG-S10",
     "titel": "Escrow of een vergelijkbare regeling bij faillissement",
     "source": "handreiking-cloud",
     "locator": "bijlage 10, S10 (risico R1); selectie per BBN §4.3",
     "nagelezen": false
    }
   ]
  },
  "B-GEZAMENLIJK": {
   "titel": "Gegevens per deelnemer gescheiden en apart over te dragen",
   "v": [
    "V4"
   ],
   "varianten": {
    "eis": {
     "vorm": "eis",
     "tekst": "De gegevens van iedere deelnemende organisatie zijn logisch gescheiden en kunnen per deelnemer afzonderlijk worden geëxporteerd en overgedragen, ook als één deelnemer eerder uitstapt."
    }
   },
   "regels": [
    {
     "als": {
      "gezamenlijk": true
     },
     "dan": "eis",
     "waarom": "Elke deelnemer moet zelfstandig kunnen weggaan (VNG S01 en G07, per deelnemer)."
    }
   ],
   "anders": "Je koopt alleen in.",
   "gibit": null,
   "passages": [
    {
     "id": "GEZ-01",
     "titel": "Gegevens per deelnemer gescheiden en apart over te dragen",
     "source": "handreiking-cloud",
     "locator": "bijlage 10, S01 en G07 (toegepast per deelnemer)",
     "nagelezen": true
    }
   ]
  },
  "B-APPARATEN": {
   "titel": "Gegevens van apparaten toegankelijk voor de gemeente",
   "v": [
    "V4"
   ],
   "varianten": {
    "eis": {
     "vorm": "eis",
     "tekst": "De gegevens die de apparaten genereren zijn voor opdrachtgever direct, kosteloos en in een gangbaar machineleesbaar formaat toegankelijk. Opdrachtnemer geeft vóór contractering aan welke gegevens de apparaten maken (Data Act art. 3)."
    }
   },
   "regels": [
    {
     "als": {
      "apparaten": true
     },
     "dan": "eis",
     "waarom": "Wettelijk recht van de gebruiker (Data Act art. 3 lid 1 en 2)."
    }
   ],
   "anders": "Geen apparaten in de scope.",
   "gibit": null,
   "passages": [
    {
     "id": "APP-01",
     "titel": "Gegevens van verbonden apparaten toegankelijk voor de gemeente",
     "source": "data-act",
     "locator": "art. 3 lid 1 en lid 2",
     "nagelezen": true
    }
   ]
  },
  "B-LOCKIN-GUNNING": {
   "titel": "Gunningscriterium: portabiliteit en lock-in",
   "v": [
    "V4"
   ],
   "varianten": {
    "gunning": {
     "vorm": "gunningscriterium",
     "tekst": "Gunningscriterium: hoe eenvoudig kan opdrachtgever overstappen? Beoordeeld op exportmogelijkheden, open standaarden, overstapkosten en afhankelijkheden van eigen (propriëtaire) diensten (VNG bijlage 11, EMVI2)."
    }
   },
   "regels": [
    {
     "als": {
      "gegevens_bij_leverancier": true,
      "vervangbaarheid": false
     },
     "dan": "gunning",
     "waarom": "Weinig alternatieven: onderscheid de inschrijvers op hoe makkelijk je later weg kunt."
    },
    {
     "als": {
      "gegevens_bij_leverancier": true,
      "hoog_risico": true
     },
     "dan": "gunning",
     "waarom": "Bij een hoog risico weeg je lock-in mee."
    }
   ],
   "anders": "Bij genoeg alternatieven en zonder hoog risico volstaan de eisen.",
   "gibit": null,
   "passages": [
    {
     "id": "EMVI-2",
     "titel": "Gunningscriterium: portabiliteit en lock-in",
     "source": "handreiking-cloud",
     "locator": "bijlage 11, EMVI2",
     "nagelezen": true
    }
   ]
  },
  "B-SPREIDING": {
   "titel": "Vóór publicatie: spreiding over leveranciers of percelen overwegen",
   "v": [
    "V4"
   ],
   "varianten": {
    "afweging": {
     "vorm": "voorbereiding",
     "tekst": "Overweeg vóór publicatie of je de opdracht in percelen verdeelt of een tweede leverancier achter de hand houdt, en leg de keuze vast (Aanbestedingswet art. 1.5: motiveer als je niet in percelen verdeelt)."
    }
   },
   "regels": [
    {
     "als": {
      "kritiek_proces": true,
      "vervangbaarheid": false
     },
     "dan": "afweging",
     "waarom": "Kritiek proces en weinig alternatieven: een concentratierisico dat je vooraf moet afwegen (IT-sourcing C-2.7)."
    }
   ],
   "anders": "Geen kritiek proces met weinig alternatieven.",
   "gibit": null,
   "passages": [
    {
     "id": "SVB-B-OS-14",
     "titel": "Leveranciersconcentratie en financiële gezondheid bewaakt",
     "source": "svb-maatregelenbibliotheek",
     "locator": "maatregel B-OS-14 (profiel B); onderliggend: Rijksbrede Handreiking IT-sourcing | 3.3 / 5.3 | versterkt",
     "nagelezen": false
    },
    {
     "id": "SVB-B-TS-08",
     "titel": "Modulaire sourcing en multi-leverancier-aanpak",
     "source": "svb-maatregelenbibliotheek",
     "locator": "maatregel B-TS-08 (profiel B); onderliggend: Rijksbrede Handreiking IT-sourcing | 2.9 / 2.13 | versterkt",
     "nagelezen": false
    },
    {
     "id": "SVB-C-OS-17",
     "titel": "Kritieke afhankelijkheden niet volledig bij één onbeheersbare partij",
     "source": "svb-maatregelenbibliotheek",
     "locator": "maatregel C-OS-17 (profiel C); onderliggend: Wwke/CER | ketenafhankelijkheid",
     "nagelezen": false
    },
    {
     "id": "VNG-G01",
     "titel": "Contract laat andere leveranciers toe, geen afhankelijkheid van één partij",
     "source": "handreiking-cloud",
     "locator": "bijlage 10, G01 (risico R1); selectie per BBN §4.3",
     "nagelezen": false
    },
    {
     "id": "VNG-G02",
     "titel": "Meerdere leveranciers gelijktijdig in te zetten",
     "source": "handreiking-cloud",
     "locator": "bijlage 10, G02 (risico R1); selectie per BBN §4.3",
     "nagelezen": false
    },
    {
     "id": "VNG-G04",
     "titel": "Kritieke workloads technisch te spreiden over omgevingen",
     "source": "handreiking-cloud",
     "locator": "bijlage 10, G04 (risico R1); selectie per BBN §4.3",
     "nagelezen": false
    },
    {
     "id": "VNG-G05",
     "titel": "Verkaveling over logisch gescheiden omgevingen (tegen cascade failures)",
     "source": "handreiking-cloud",
     "locator": "bijlage 10, G05 (risico R1); selectie per BBN §4.3",
     "nagelezen": false
    },
    {
     "id": "VNG-P08",
     "titel": "Inzicht in de onderliggende infrastructuur",
     "source": "handreiking-cloud",
     "locator": "bijlage 10, P08 (risico R1); selectie per BBN §4.3",
     "nagelezen": false
    }
   ]
  },
  "B-BACKUP": {
   "titel": "Back-up en herstel, ook zonder de leverancier",
   "v": [
    "V5"
   ],
   "varianten": {
    "onafhankelijk": {
     "label": "onafhankelijk van de leverancier",
     "vorm": "eis",
     "tekst": "Opdrachtgever ontvangt periodiek een volledige back-up in een bruikbaar formaat, of de back-up staat bij een partij die onafhankelijk is van opdrachtnemer. Herstel wordt jaarlijks aantoonbaar getest."
    },
    "inzicht": {
     "label": "inzicht in back-up en herstel",
     "vorm": "eis",
     "tekst": "Opdrachtnemer geeft inzicht in back-up en herstel (frequentie, locatie, hersteltijd) en toont herstel periodiek aan."
    }
   },
   "regels": [
    {
     "als": {
      "gegevens_bij_leverancier": true,
      "continuiteit": "hoog"
     },
     "dan": "onafhankelijk",
     "waarom": "Ernstige gevolgen bij uitval: je moet kunnen herstellen ook als de leverancier (of zijn jurisdictie) wegvalt (rijksbeleid §3.2; VNG G35)."
    },
    {
     "als": {
      "gegevens_bij_leverancier": true,
      "kritiek_proces": true
     },
     "dan": "onafhankelijk",
     "waarom": "Kritiek proces: herstel mag niet afhangen van één leverancier."
    },
    {
     "als": {
      "gegevens_bij_leverancier": true,
      "continuiteit": "midden"
     },
     "dan": "inzicht",
     "waarom": "Merkbare gevolgen: je wilt weten dat herstel werkt (VNG G32)."
    }
   ],
   "anders": "Bij lage gevolgen van uitval, of zonder gegevens bij de leverancier, volstaan de gewone afspraken.",
   "gibit": null,
   "passages": [
    {
     "id": "VNG-G32",
     "titel": "Inzicht in back-up en herstel",
     "source": "handreiking-cloud",
     "locator": "bijlage 10, G32",
     "nagelezen": true
    },
    {
     "id": "VNG-G35",
     "titel": "Herstel aantoonbaar getest",
     "source": "handreiking-cloud",
     "locator": "bijlage 10, G35",
     "nagelezen": true
    },
    {
     "id": "IBD-B11",
     "titel": "Back-up met bescherming tegen ransomware, jaarlijks hersteltest",
     "source": "ibd-plc",
     "locator": "Contracteisen PLC v1.0 (28-09-2026), §4.1, domein Back-up en herstel (BIO2 8.13.01-8.13.04)",
     "nagelezen": false
    },
    {
     "id": "SVB-A-TS-02",
     "titel": "Back-up en herstelbeleid ingericht",
     "source": "svb-maatregelenbibliotheek",
     "locator": "maatregel A-TS-02 (profiel A); onderliggend: BIO2 | 8.13.01 t/m 8.13.04 | basis",
     "nagelezen": false
    },
    {
     "id": "SVB-C-TS-13",
     "titel": "Hersteldata kroonjuwelen niet volledig afhankelijk van één leverancier",
     "source": "svb-maatregelenbibliotheek",
     "locator": "maatregel C-TS-13 (profiel C); onderliggend: Wwke/CER | herstel/uitwijk/doorstart",
     "nagelezen": false
    },
    {
     "id": "VNG-G33",
     "titel": "Back-up en herstel niet afhankelijk van één leverancier",
     "source": "handreiking-cloud",
     "locator": "bijlage 10, G33 (risico R7); selectie per BBN §4.3",
     "nagelezen": false
    },
    {
     "id": "VNG-G34",
     "titel": "Back-up gescheiden van productie",
     "source": "handreiking-cloud",
     "locator": "bijlage 10, G34 (risico R7); selectie per BBN §4.3",
     "nagelezen": false
    },
    {
     "id": "VNG-G36",
     "titel": "Data shattering (gescheiden opslag)",
     "source": "handreiking-cloud",
     "locator": "bijlage 10, G36 (risico R7); selectie per BBN §4.3",
     "nagelezen": false
    },
    {
     "id": "VNG-G37",
     "titel": "Herstel zonder de oorspronkelijke leverancier",
     "source": "handreiking-cloud",
     "locator": "bijlage 10, G37 (risico R7); selectie per BBN §4.3",
     "nagelezen": false
    },
    {
     "id": "VNG-G38",
     "titel": "Herstel getest buiten de leveranciersomgeving",
     "source": "handreiking-cloud",
     "locator": "bijlage 10, G38 (risico R7); selectie per BBN §4.3",
     "nagelezen": false
    },
    {
     "id": "VNG-P06",
     "titel": "Hersteltests",
     "source": "handreiking-cloud",
     "locator": "bijlage 10, P06 (risico R6); selectie per BBN §4.3",
     "nagelezen": false
    },
    {
     "id": "VNG-P10",
     "titel": "Herstel zonder leverancier",
     "source": "handreiking-cloud",
     "locator": "bijlage 10, P10 (risico R6); selectie per BBN §4.3",
     "nagelezen": false
    }
   ]
  },
  "B-UITWIJK": {
   "titel": "Uitwijk naar een tweede locatie",
   "v": [
    "V5"
   ],
   "varianten": {
    "eis": {
     "vorm": "eis",
     "tekst": "De dienst draait op ten minste twee fysiek gescheiden locaties binnen de EER, met een vooraf afgesproken hersteltijd bij uitval van één locatie."
    }
   },
   "regels": [
    {
     "als": {
      "gegevens_bij_leverancier": true,
      "continuiteit": "hoog"
     },
     "dan": "eis",
     "waarom": "Ernstige gevolgen bij uitval (VNG G29)."
    },
    {
     "als": {
      "gegevens_bij_leverancier": true,
      "kritiek_proces": true
     },
     "dan": "eis",
     "waarom": "Kritiek proces."
    }
   ],
   "anders": "Uitwijk alleen bij hoge gevolgen of een kritiek proces (proportionaliteit).",
   "gibit": null,
   "passages": [
    {
     "id": "VNG-G29",
     "titel": "Geo-redundantie",
     "source": "handreiking-cloud",
     "locator": "bijlage 10, G29",
     "nagelezen": true
    },
    {
     "id": "IBD-B08",
     "titel": "Incidenten binnen 24 uur melden",
     "source": "ibd-plc",
     "locator": "Contracteisen PLC v1.0 (28-09-2026), §4.1, domein Incidentmeldplicht",
     "nagelezen": false
    },
    {
     "id": "IBD-N2-04",
     "titel": "Getest BCP en DRP, RTO maximaal 24 uur, 99,5% beschikbaar",
     "source": "ibd-plc",
     "locator": "Contracteisen PLC v1.0 (28-09-2026), §6.2, tabel 7",
     "nagelezen": false
    },
    {
     "id": "IBD-N3-08",
     "titel": "RTO maximaal 4 uur, geo-redundant, 99,9% beschikbaar",
     "source": "ibd-plc",
     "locator": "Contracteisen PLC v1.0 (28-09-2026), §6.3, tabel 8",
     "nagelezen": false
    },
    {
     "id": "SVB-A-OS-02",
     "titel": "Incidentafhandelingsproces ingericht",
     "source": "svb-maatregelenbibliotheek",
     "locator": "maatregel A-OS-02 (profiel A); onderliggend: BIO2 | 5.24.01 t/m 5.24.05 | basis",
     "nagelezen": false
    },
    {
     "id": "SVB-A-OS-04",
     "titel": "Incidentafhandeling, logging en monitoring basisniveau",
     "source": "svb-maatregelenbibliotheek",
     "locator": "maatregel A-OS-04 (profiel A); onderliggend: EU | SOV-4 / SOV-7 | SEAL-2 basis",
     "nagelezen": false
    },
    {
     "id": "SVB-B-OS-20",
     "titel": "Ernstige verstoringen geïdentificeerd voor continuïteitskritieke voorzieningen",
     "source": "svb-maatregelenbibliotheek",
     "locator": "maatregel B-OS-20 (profiel B); onderliggend: Wwke/CER | risicobeoordeling",
     "nagelezen": false
    },
    {
     "id": "SVB-B-OS-21",
     "titel": "Verstoringsscenario's vertaald naar herstel- en escalatieprocedures",
     "source": "svb-maatregelenbibliotheek",
     "locator": "maatregel B-OS-21 (profiel B); onderliggend: Wwke/CER | crisisbestendigheid",
     "nagelezen": false
    },
    {
     "id": "SVB-B-OS-22",
     "titel": "Ketenafspraken over escalatie en herstelondersteuning",
     "source": "svb-maatregelenbibliotheek",
     "locator": "maatregel B-OS-22 (profiel B); onderliggend: Wwke/CER | ketenafhankelijkheid",
     "nagelezen": false
    },
    {
     "id": "SVB-B-TS-06",
     "titel": "Concreet alternatief landingpad voor kritieke onderdelen",
     "source": "svb-maatregelenbibliotheek",
     "locator": "maatregel B-TS-06 (profiel B); onderliggend: EU | SOV-6 | SEAL-3 versterkt",
     "nagelezen": false
    },
    {
     "id": "SVB-B-TS-12",
     "titel": "Herstel- en doorstartcomponenten benoemd voor continuïteitskritieke voorzieningen",
     "source": "svb-maatregelenbibliotheek",
     "locator": "maatregel B-TS-12 (profiel B); onderliggend: Wwke/CER | herstel/uitwijk/doorstart",
     "nagelezen": false
    },
    {
     "id": "SVB-C-OS-16",
     "titel": "Langdurige uitvalscenario's uitgewerkt voor kroonjuwelen",
     "source": "svb-maatregelenbibliotheek",
     "locator": "maatregel C-OS-16 (profiel C); onderliggend: Wwke/CER | crisisbestendigheid",
     "nagelezen": false
    },
    {
     "id": "SVB-C-OS-18",
     "titel": "Crisisbestendige regie- en escalatieafspraken voor geselecteerde voorzieningen",
     "source": "svb-maatregelenbibliotheek",
     "locator": "maatregel C-OS-18 (profiel C); onderliggend: Wwke/CER | escalatie en melding",
     "nagelezen": false
    },
    {
     "id": "SVB-C-TS-04",
     "titel": "Aantoonbaar alternatief landingpad, second source of gescheiden voorziening",
     "source": "svb-maatregelenbibliotheek",
     "locator": "maatregel C-TS-04 (profiel C); onderliggend: EU | SOV-6 | SEAL-4 maximaal",
     "nagelezen": false
    },
    {
     "id": "SVB-C-TS-12",
     "titel": "Aantoonbaar uitvoerbaar uitwijk- en doorstartpad voor kritieke componenten",
     "source": "svb-maatregelenbibliotheek",
     "locator": "maatregel C-TS-12 (profiel C); onderliggend: Wwke/CER | herstel/uitwijk/doorstart",
     "nagelezen": false
    },
    {
     "id": "VNG-G27",
     "titel": "Herstel en uitwijk periodiek getest",
     "source": "handreiking-cloud",
     "locator": "bijlage 10, G27 (risico R6); selectie per BBN §4.3",
     "nagelezen": false
    },
    {
     "id": "VNG-G28",
     "titel": "Tijdige informatie bij verstoringen",
     "source": "handreiking-cloud",
     "locator": "bijlage 10, G28 (risico R6); selectie per BBN §4.3",
     "nagelezen": false
    },
    {
     "id": "VNG-G30",
     "titel": "Spreiding over gescheiden regio's (binnen de EU, volgens H6)",
     "source": "handreiking-cloud",
     "locator": "bijlage 10, G30 (risico R6); selectie per BBN §4.3",
     "nagelezen": false
    },
    {
     "id": "VNG-G31",
     "titel": "Crisis- en escalatieprocedures",
     "source": "handreiking-cloud",
     "locator": "bijlage 10, G31 (risico R6); selectie per BBN §4.3",
     "nagelezen": false
    },
    {
     "id": "VNG-P05",
     "titel": "Geo-redundantie",
     "source": "handreiking-cloud",
     "locator": "bijlage 10, P05 (risico R6); selectie per BBN §4.3",
     "nagelezen": false
    },
    {
     "id": "VNG-P11",
     "titel": "Parallelle multi-stack voor directe failover",
     "source": "handreiking-cloud",
     "locator": "bijlage 10, P11 (risico R6); selectie per BBN §4.3",
     "nagelezen": false
    }
   ]
  },
  "B-NOODSCENARIO": {
   "titel": "Noodscenario: de dienst valt plotseling weg (sanctie, stopzetting)",
   "v": [
    "V5"
   ],
   "varianten": {
    "contract": {
     "vorm": "contract",
     "tekst": "Het exitplan bevat naast een geplande overstap een scenario voor plotselinge onderbreking (bijvoorbeeld door sancties of een besluit van een overheid buiten de EU), met een back-up buiten de dienst en een aanpak om binnen een afgesproken termijn door te draaien."
    }
   },
   "regels": [
    {
     "als": {
      "gegevens_bij_leverancier": true,
      "niet_eu_markt": true,
      "continuiteit": "hoog"
     },
     "dan": "contract",
     "waarom": "Aanbieders onder niet-EU-recht en ernstige gevolgen bij uitval: het rijksbeleid vraagt twee exitscenario's (§3.2)."
    },
    {
     "als": {
      "gegevens_bij_leverancier": true,
      "niet_eu_markt": true,
      "kritiek_proces": true
     },
     "dan": "contract",
     "waarom": "Kritiek proces met mogelijke aanbieders onder niet-EU-recht."
    }
   ],
   "anders": "Alleen nodig als een buitenlandse overheid de dienst kan stoppen en uitval ernstig is.",
   "gibit": null,
   "passages": [
    {
     "id": "SVB-C-OS-19",
     "titel": "Periodieke rapportage crisisbestendigheid Profiel C",
     "source": "svb-maatregelenbibliotheek",
     "locator": "maatregel C-OS-19 (profiel C); onderliggend: Wwke/CER | aantoonbaarheid",
     "nagelezen": false
    },
    {
     "id": "",
     "titel": "",
     "nagelezen": true,
     "source": "rijks-cloudbeleid",
     "locator": "§3.2 Exitplan: geplande exit en disruptieve onderbreking"
    }
   ]
  },
  "B-FAILLISSEMENT": {
   "titel": "Continuïteit bij faillissement of stoppen van de leverancier",
   "v": [
    "V5"
   ],
   "varianten": {
    "contract": {
     "vorm": "contract",
     "tekst": "Bij faillissement, surseance of het stoppen van de dienst heeft opdrachtgever recht op zijn gegevens en op voortzetting gedurende een overgangsperiode; GIBIT art. 39 is van toepassing."
    }
   },
   "regels": [
    {
     "als": {
      "gegevens_bij_leverancier": true
     },
     "dan": "contract",
     "waarom": "Als de leverancier wegvalt, moet je bij je gegevens kunnen (GIBIT art. 39)."
    }
   ],
   "anders": "De leverancier heeft geen gegevens in handen.",
   "gibit": "art. 39 (Waarborgen continuïteit)",
   "passages": [
    {
     "id": "GIBIT-39",
     "titel": "Continuïteit bij faillissement van de leverancier",
     "source": "gibit",
     "locator": "GIBIT 2025, art. 39 (Waarborgen continuïteit); vgl. VNG bijlage 10, S10 (escrow)",
     "nagelezen": true
    },
    {
     "id": "SVB-A-OS-08",
     "titel": "Financiële status leveranciers periodiek gecontroleerd",
     "source": "svb-maatregelenbibliotheek",
     "locator": "maatregel A-OS-08 (profiel A); onderliggend: Rijksbrede Handreiking IT-sourcing | 5.1 | basis",
     "nagelezen": false
    }
   ]
  },
  "B-CONTINUITEIT-GUNNING": {
   "titel": "Gunningscriterium: continuïteit en herstel",
   "v": [
    "V5"
   ],
   "varianten": {
    "gunning": {
     "vorm": "gunningscriterium",
     "tekst": "Gunningscriterium: hoe borgt de inschrijver dat opdrachtgever doordraait als de dienst, de leverancier of zijn jurisdictie wegvalt? (VNG bijlage 11, EMVI6)."
    }
   },
   "regels": [
    {
     "als": {
      "gegevens_bij_leverancier": true,
      "continuiteit": "hoog"
     },
     "dan": "gunning",
     "waarom": "Ernstige gevolgen bij uitval: onderscheid inschrijvers op continuïteit."
    }
   ],
   "anders": "Alleen bij hoge gevolgen van uitval.",
   "gibit": null,
   "passages": [
    {
     "id": "EMVI-6",
     "titel": "Gunningscriterium: continuïteit en herstel",
     "source": "handreiking-cloud",
     "locator": "bijlage 11, EMVI6",
     "nagelezen": true
    }
   ]
  },
  "B-BASISREGISTRATIE": {
   "titel": "Vóór publicatie: basisregistratie en publieke cloud afwegen",
   "v": [
    "V3",
    "V5"
   ],
   "varianten": {
    "afweging": {
     "vorm": "voorbereiding",
     "tekst": "Het rijksbrede cloudbeleid stelt dat brongegevens van basisregistraties niet (alleen) in een publieke cloud horen. Voor gemeenten is dat referentie: leg vast hoe je dit weegt, en of de brongegevens ook buiten de dienst beschikbaar blijven."
    }
   },
   "regels": [
    {
     "als": {
      "basisregistratie": true,
      "gegevens_bij_leverancier": true
     },
     "dan": "afweging",
     "waarom": "Basisregistratie bij een leverancier (rijksbeleid §5.4)."
    }
   ],
   "anders": "Geen basisregistratie, of de gegevens blijven bij jou.",
   "gibit": null,
   "passages": [
    {
     "id": "",
     "titel": "",
     "nagelezen": true,
     "source": "rijks-cloudbeleid",
     "locator": "§5.4 Basisregistraties"
    }
   ]
  }
 },
 "soevereiniteit": {
  "V1": {
   "titel": "Wie kan erbij?",
   "uitleg": "Toegang tot gegevens en systemen door de leverancier, zijn keten of buitenlandse autoriteiten."
  },
  "V2": {
   "titel": "Onder welk recht, en bij wie ligt de zeggenschap?",
   "uitleg": "Jurisdictie, vestiging, eigendom en overname van de leverancier en de keten."
  },
  "V3": {
   "titel": "Waar staan en lopen de gegevens en de controle?",
   "uitleg": "Datalocatie (ook back-ups en metadata), control plane en support."
  },
  "V4": {
   "titel": "Kun je weg?",
   "uitleg": "Exit, export, open standaarden, vervangbaarheid en lock-in."
  },
  "V5": {
   "titel": "Kun je doordraaien?",
   "uitleg": "Continuïteit als de leverancier of zijn jurisdictie wegvalt: uitwijk, herstel, faillissement."
  }
 },
 "vormen": [
  {
   "id": "voorbereiding",
   "titel": "Vóór publicatie",
   "uitleg": "Wat je zelf vastlegt voordat de aanbesteding de markt op gaat."
  },
  {
   "id": "eis",
   "titel": "Programma van Eisen",
   "uitleg": "Eisen waaraan de oplossing moet voldoen (knock-out)."
  },
  {
   "id": "gunningscriterium",
   "titel": "Gunningscriteria",
   "uitleg": "Waarop je inschrijvingen onderscheidt; geen knock-out."
  },
  {
   "id": "contract",
   "titel": "Overeenkomst",
   "uitleg": "Bepalingen in de (concept)overeenkomst."
  }
 ],
 "seal": {
  "bron": {
   "source": "ecsf",
   "locator": "SEAL-niveaus (Sovereignty Effective Assurance Levels)"
  },
  "niveaus": {
   "SEAL-1": {
    "titel": "Juridische soevereiniteit",
    "uitleg": "EU-recht is formeel van toepassing, maar beperkt afdwingbaar."
   },
   "SEAL-2": {
    "titel": "Datasoevereiniteit",
    "uitleg": "EU-recht geldt en is afdwingbaar; er blijven wezenlijke afhankelijkheden buiten de EU."
   },
   "SEAL-3": {
    "titel": "Digitale weerbaarheid",
    "uitleg": "Wezenlijke invloed vanuit de EU; zeggenschap van buiten de EU is marginaal."
   },
   "SEAL-4": {
    "titel": "Volledige digitale soevereiniteit",
    "uitleg": "Technologie en beheer volledig onder EU-zeggenschap, alleen onder EU-recht."
   }
  }
 },
 "casussen": [
  {
   "id": "bag-purmerend",
   "naam": "SaaS BAG-applicatie, Purmerend (met Oostzaan, Waterland en Wormerland)",
   "seal": "SEAL-2",
   "antwoorden": {
    "dienstmodel": "saas",
    "via_reseller": false,
    "gezamenlijk": true,
    "basisregistratie": true,
    "apparaten": false
   },
   "herkomst": {
    "dienstmodel": "\"A multi-tenant SaaS application for the BAG\"",
    "via_reseller": "\"a replacement by one supplier\"",
    "gezamenlijk": "\"Gemeente Purmerend procures on behalf of all four\"",
    "basisregistratie": "\"The BAG is a statutory base register\"",
    "apparaten": "scope: software, koppelingen, implementatie en hosting; geen apparaten"
   },
   "bestand": "casussen/bag-purmerend.yaml"
  },
  {
   "id": "ggd-forensisch",
   "naam": "Forensische applicatie, GGD (vervanging eigenbouw)",
   "seal": "SEAL-3",
   "antwoorden": {
    "persoonsgegevens": true,
    "bijzondere_persoonsgegevens": true,
    "apparaten": false
   },
   "herkomst": {
    "persoonsgegevens": "\"medical data ... data on people in custody\"",
    "bijzondere_persoonsgegevens": "\"Special categories of personal data are involved\"",
    "apparaten": "een applicatie, geen apparaten"
   },
   "bestand": "casussen/ggd-forensisch.yaml"
  },
  {
   "id": "hent-amsterdam",
   "naam": "HenT: hosting en technisch applicatiebeheer, Amsterdam",
   "seal": "SEAL-3",
   "antwoorden": {
    "dienstmodel": "beheer",
    "via_reseller": false,
    "keten_derde": true,
    "persoonsgegevens": true,
    "bijzondere_persoonsgegevens": true,
    "kritiek_proces": true,
    "continuiteit": "hoog",
    "vervangbaarheid": false,
    "inrichting": true,
    "gezamenlijk": false,
    "apparaten": false
   },
   "herkomst": {
    "dienstmodel": "\"Outsourced hosting and technical application management\"",
    "via_reseller": "de opdrachtnemer levert zelf hosting en beheer",
    "keten_derde": "\"cloud integration\"; applicaties bij een hyperscaler moeten terug kunnen",
    "persoonsgegevens": "\"it will include applications with personal data\"",
    "bijzondere_persoonsgegevens": "\"likely, special categories of personal data\" (waarschijnlijk: bevestigen)",
    "kritiek_proces": "\"some of which will be on the IBD list of critical processes\"",
    "continuiteit": "\"an outage affects many processes at once\"",
    "vervangbaarheid": "126 applicaties, contract tot 13 jaar: een overstap kost jaren",
    "inrichting": "migratie, build en beheer van 126 applicaties",
    "gezamenlijk": "alleen de gemeente Amsterdam",
    "apparaten": "hosting en beheer, geen apparaten"
   },
   "bestand": "casussen/hent-amsterdam.yaml"
  },
  {
   "id": "reseller-standaardprogrammatuur",
   "naam": "Standaardprogrammatuur via een reseller, GGD Hollands Noorden",
   "seal": "SEAL-2",
   "antwoorden": {
    "dienstmodel": "licentie",
    "via_reseller": true,
    "gezamenlijk": false
   },
   "herkomst": {
    "dienstmodel": "\"a procurement of licences, not of a service\"",
    "via_reseller": "\"standard software through a reseller\"",
    "gezamenlijk": "één raamovereenkomst van GGD Hollands Noorden"
   },
   "bestand": "casussen/reseller-standaardprogrammatuur.yaml"
  }
 ],
 "bronnen": {
  "abro": {
   "name": "Algemene Beveiligingseisen voor Rijksoverheidsopdrachten (ABRO 2026)",
   "url": "https://open.overheid.nl/details/a13699d9-fcf4-43ef-b282-ece9519e9b81"
  },
  "avg": {
   "name": "Algemene verordening gegevensbescherming (AVG / GDPR)",
   "url": "https://eur-lex.europa.eu/eli/reg/2016/679/oj"
  },
  "data-act": {
   "name": "Data Act (EU)",
   "url": "https://eur-lex.europa.eu/eli/reg/2023/2854/oj"
  },
  "dictu-toetsingsinstrument": {
   "name": "Toetsingsinstrument Soevereiniteit Clouddiensten (DICTU)",
   "url": "https://www.dictu.nl/sites/default/files/bestanden/website/DICTU%20Toetsingsinstrument%20Soevereiniteit%20Clouddiensten%20v1.0.1.pdf"
  },
  "ecsf": {
   "name": "European Cloud Sovereignty Framework (SEAL levels)",
   "url": "https://commission.europa.eu/document/download/09579818-64a6-4dd5-9577-446ab6219113_en?filename=Cloud-Sovereignty-Framework.pdf"
  },
  "gibit": {
   "name": "GIBIT (Gemeentelijke Inkoopvoorwaarden bij IT)",
   "url": "https://vng.nl/artikelen/gebruik-vng-model-algemene-inkoopvoorwaarden-of-gibit"
  },
  "handreiking-cloud": {
   "name": "Handreiking Cloud",
   "url": "https://vng.nl/sites/default/files/2026-07/handreiking-cloud-voor-gemeenten.pdf"
  },
  "ibd-plc": {
   "name": "Proportioneel Leveranciers- en Contractmanagement (PLC), IBD",
   "url": "https://www.informatiebeveiligingsdienst.nl/plc-proportioneel-leveranciers-en-contractmanagement/"
  },
  "rijks-cloudbeleid": {
   "name": "Rijksbreed cloudbeleid (revision of 3 July 2026)",
   "url": "https://www.tweedekamer.nl/downloads/document?id=2026D35295"
  },
  "svb-checklists": {
   "name": "Checklists soevereiniteit Profiel A, B en C (SVB, concept)",
   "url": "https://github.com/govtechnl/onegov3-inkooptafel/tree/main/resources/svb"
  },
  "svb-maatregelenbibliotheek": {
   "name": "Handreiking Maatregelen- en bewijsvoering Digitale Soevereiniteit (SVB, hackathonversie)",
   "url": "https://github.com/govtechnl/onegov3-inkooptafel/blob/main/resources/svb/Handreiking_Maatregelen_en_bewijsvoering.pdf"
  }
 }
};
