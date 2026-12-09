// Gegenereerd door ui/build.py uit vragen.yaml, bouwstenen.yaml, soevereiniteit.yaml, seal.yaml,
// bronnen.yaml, praktijk.yaml (+ data/voorwaarden.yaml), casussen/, aanvullingen/ en de bibliotheek van
// pilot 1. Niet met de hand wijzigen.
window.DATA = {
 "vragen": {
  "organisatie": {
   "kort": "Soort organisatie",
   "wie": "inkoop",
   "vraag": "Voor wat voor organisatie koop je in?",
   "type": "keuze",
   "opties": {
    "rijk": "Rijksdienst: een ministerie, agentschap of andere organisatie die onder het rijksbrede cloudbeleid valt",
    "decentraal": "Gemeente, provincie, waterschap of andere decentrale overheid (ook een samenwerkingsverband zoals een GGD)"
   },
   "kort_opties": {
    "rijk": "rijksdienst",
    "decentraal": "decentrale overheid"
   },
   "toelichting": "Twijfel je? Het rijksbrede cloudbeleid geldt alleen voor organisaties die tot de rijksdienst behoren.",
   "waarom": "Voor de rijksdienst zijn het rijksbrede cloudbeleid en de ABRO verplicht; voor decentrale overheden zijn ze referentie. Bij basisregistraties, e-mail en documenten en kritieke processen geeft dat een ander advies."
  },
  "dienstmodel": {
   "kort": "Wat je inkoopt",
   "wie": "inkoop",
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
   "wie": "architect",
   "vraag": "Kan de leverancier toch bij je gegevens, bijvoorbeeld via support op afstand, telemetrie of een cloudfunctie in de software?",
   "type": "ja_nee",
   "toelichting": "Ook bij software die bij jou draait, kan de leverancier toegang hebben. Kijk naar supportafspraken en of de software gegevens naar de leverancier stuurt.",
   "waarom": "Dan gelden de eisen over toegang, locatie en vorderingen ook bij een licentie."
  },
  "via_reseller": {
   "kort": "Via een reseller",
   "wie": "inkoop",
   "vraag": "Koop je via een tussenpartij (reseller) in plaats van rechtstreeks bij de maker of aanbieder?",
   "type": "ja_nee",
   "waarom": "Een reseller draait niets. De eisen moeten dan bij de maker of aanbieder terechtkomen, en de reseller moet dat aantonen."
  },
  "keten_derde": {
   "kort": "Draait (deels) bij een derde",
   "wie": "architect",
   "vraag": "Draait de dienst (deels) bij een andere partij dan de leverancier, bijvoorbeeld een groot cloudplatform?",
   "type": "ja_nee",
   "toelichting": "Vóór de aanbesteding weet je dit vaak uit de marktverkenning: draaien de aanbieders op een eigen datacenter of op een publieke cloud?",
   "waarom": "Dan moeten de eisen door de hele keten gelden, niet alleen bij je contractpartij."
  },
  "processen_verschillend": {
   "kort": "Processen van verschillende zwaarte",
   "wie": "inkoop",
   "vraag": "Gebruiken processen van duidelijk verschillende zwaarte deze dienst? Bijvoorbeeld vergunningen en jeugdzorgdossiers in hetzelfde zaaksysteem.",
   "type": "ja_nee",
   "toelichting": "Zo ja: beantwoord de vragen over gegevens en proces hierna voor het zwaarste proces. In het advies staat dan de keuze hoe je de zware eisen toepast.",
   "waarom": "De SVB beoordeelt niet de inkoop als geheel, maar de workloads en onderdelen afzonderlijk: één dienst kan onderdelen hebben die een ander profiel vragen. Zo worden zware onderdelen niet weggemiddeld, en wordt niet alles zwaar door één onderdeel (Handreiking Soevereiniteitsprofielen §2.3)."
  },
  "persoonsgegevens": {
   "kort": "Persoonsgegevens",
   "wie": "privacy",
   "niveau": "proces",
   "vraag": "Worden er persoonsgegevens verwerkt, ook in accounts, logbestanden of dossiers?",
   "type": "ja_nee",
   "waarom": "Dan is de leverancier verwerker (AVG art. 28), en is doorgifte buiten de EER aan regels gebonden."
  },
  "bijzondere_persoonsgegevens": {
   "kort": "Bijzondere persoonsgegevens",
   "wie": "privacy",
   "niveau": "proces",
   "vraag": "Gaat het ook om bijzondere persoonsgegevens (gezondheid, strafrechtelijke gegevens) of BSN op grote schaal?",
   "type": "ja_nee",
   "waarom": "Dan weegt wie erbij kan zwaarder: beheer vanuit de EER en sleutelbeheer worden eis of gunningscriterium."
  },
  "gerubriceerd": {
   "kort": "Gerubriceerde informatie",
   "wie": "ciso",
   "niveau": "proces",
   "vraag": "Gaat het om gerubriceerde informatie (Departementaal Vertrouwelijk of hoger) of om gegevens die de nationale veiligheid raken?",
   "type": "ja_nee",
   "toelichting": "Voor de meeste gegevens van gemeenten, provincies en waterschappen is het antwoord nee.",
   "waarom": "Dan gelden de ABRO-eisen (voor de rijksdienst verplicht, voor anderen referentie): gegevens in Nederland of de EER en sleutels bij opdrachtgever."
  },
  "kritiek_proces": {
   "kort": "Kritiek proces",
   "wie": "ciso",
   "niveau": "proces",
   "vraag": "Is dit proces kritiek: een vitaal proces, het primaire proces van een essentiële entiteit, of (voor gemeenten) een proces op de IBD-lijst kritieke processen?",
   "type": "ja_nee",
   "toelichting": "Het gaat om dit proces, niet om de organisatie als geheel (elke gemeente valt onder de Cyberbeveiligingswet).",
   "waarom": "Bij kritieke processen raadt het rijksbrede cloudbeleid af om af te nemen onder niet-EU-recht. Dat vraagt een vooraf onderbouwde afweging en zwaardere exit- en continuïteitseisen."
  },
  "niet_eu_markt": {
   "kort": "Aanbieders onder niet-EU-recht in de markt",
   "wie": "jurist",
   "vraag": "Komen er volgens de marktverkenning aanbieders in aanmerking die (via moeder, platform of support) onder recht van buiten de EER vallen?",
   "type": "ja_nee",
   "toelichting": "Je kent de winnaar nog niet. Het gaat erom of de markt zulke aanbieders bevat: dan moet je vooraf bepalen hoe je dat risico weegt.",
   "waarom": "Herkomst mag geen knock-out zijn. Je legt dan vóór publicatie vast welk restrisico je accepteert, en vraagt functionele maatregelen."
  },
  "continuiteit": {
   "kort": "Gevolgen van een dag uitval",
   "wie": "ciso",
   "niveau": "proces",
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
  "burgerimpact": {
   "kort": "Gevolgen voor inwoners",
   "wie": "proceseigenaar",
   "niveau": "proces",
   "vraag": "Hoe direct raakt deze dienst inwoners?",
   "type": "keuze",
   "opties": {
    "laag": "Nauwelijks: het is een interne voorziening",
    "midden": "Inwoners merken het, of hun gegevens zitten erin",
    "hoog": "Direct: het gaat over hun rechten, geld of veiligheid, en de keuze moet je publiek kunnen uitleggen"
   },
   "kort_opties": {
    "laag": "nauwelijks",
    "midden": "merkbaar",
    "hoog": "direct"
   },
   "toelichting": "Denk aan een uitkering, vergunning, zorg of handhaving (direct) tegenover een roosterplanning (nauwelijks).",
   "waarom": "Eén van de zes stelknoppen waarmee we een SEAL-niveau voorstellen (SVB, Handreiking Soevereiniteitsprofielen §2.3). Alleen gevraagd als je het niveau niet vooraf hebt ingevuld."
  },
  "inrichting": {
   "kort": "Veel inrichting of maatwerk",
   "wie": "proceseigenaar",
   "vraag": "Wordt er veel ingericht, geconfigureerd of maatwerk gebouwd dat je bij een overstap zou kwijtraken?",
   "type": "ja_nee",
   "waarom": "Dan moet ook de inrichting (configuratie, maatwerk, scripts) mee kunnen, niet alleen de gegevens."
  },
  "vervangbaarheid": {
   "kort": "Genoeg alternatieven",
   "wie": "inkoop",
   "vraag": "Zijn er volgens de marktverkenning genoeg alternatieven om later over te stappen?",
   "type": "ja_nee",
   "toelichting": "Nee als er maar één of twee aanbieders zijn, of als een overstap jaren kost.",
   "waarom": "Bij weinig alternatieven moet je de overstap vooraf zwaarder borgen: getest exitplan, escrow."
  },
  "gezamenlijk": {
   "kort": "Samen inkopen",
   "wie": "inkoop",
   "vraag": "Koop je samen met andere organisaties in?",
   "type": "ja_nee",
   "waarom": "Dan moet elke deelnemer zijn eigen gegevens apart kunnen meenemen."
  },
  "ai": {
   "kort": "AI die met je gegevens werkt",
   "wie": "architect",
   "vraag": "Zit er AI in de dienst die met je gegevens werkt (bijvoorbeeld een taalmodel of automatische beoordeling)?",
   "type": "ja_nee",
   "waarom": "Dan wil je vastleggen dat je gegevens niet worden gebruikt om modellen te trainen, en waar de AI draait."
  },
  "apparaten": {
   "kort": "Apparaten of sensoren",
   "wie": "proceseigenaar",
   "vraag": "Koop je apparaten of sensoren die gegevens maken (camera's, sensoren, meters)?",
   "type": "ja_nee",
   "waarom": "Dan geeft de Data Act je organisatie recht op die gegevens; dat neem je op."
  },
  "werkplek": {
   "kort": "E-mail of documenten",
   "wie": "architect",
   "vraag": "Gaat het om e-mail of de opslag van documenten (bijvoorbeeld een kantoorsuite of samenwerkingsomgeving)?",
   "type": "ja_nee",
   "toelichting": "Een tijdelijke voorziening voor een project of een noodvoorziening telt niet mee.",
   "waarom": "Voor de rijksdienst mogen e-mail en documenten alleen onder drie voorwaarden in de publieke cloud (rijksbrede cloudbeleid §4.5)."
  },
  "basisregistratie": {
   "kort": "Basisregistratie",
   "wie": "proceseigenaar",
   "niveau": "proces",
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
 "seal_afleiding": {
  "bron": {
   "source": "svb-handreiking-profielen",
   "locator": "§2.3, §2.4 en §2.4.1"
  },
  "samenloop": 3,
  "profielen": {
   "A": {
    "seal": "SEAL-2",
    "titel": "Basis",
    "uitleg": "Reguliere borging is toereikend."
   },
   "B": {
    "seal": "SEAL-3",
    "titel": "Versterkt",
    "uitleg": "Aanvullende borging vanwege hogere gevoeligheid, impact of afhankelijkheid."
   },
   "C": {
    "seal": "SEAL-4",
    "titel": "Maximaal of selectief gescheiden",
    "uitleg": "Maximale of selectief gescheiden borging voor een zeer kritieke functie of zeer gevoelige gegevens."
   }
  },
  "stelknoppen": {
   "gegevens": {
    "titel": "Gegevensgevoeligheid en toegangsrisico",
    "standen": [
     {
      "stand": 4,
      "als": {
       "gerubriceerd": true
      },
      "waarom": "gerubriceerde informatie"
     },
     {
      "stand": 3,
      "als": {
       "bijzondere_persoonsgegevens": true
      },
      "waarom": "bijzondere persoonsgegevens of BSN op grote schaal"
     },
     {
      "stand": 2,
      "als": {
       "persoonsgegevens": true
      },
      "waarom": "persoonsgegevens"
     }
    ]
   },
   "continuiteit": {
    "titel": "Maatschappelijke en continuïteitsimpact bij verstoring",
    "standen": [
     {
      "stand": 4,
      "als": {
       "kritiek_proces": true,
       "continuiteit": "hoog"
      },
      "waarom": "kritiek proces én ernstige gevolgen van een dag uitval"
     },
     {
      "stand": 3,
      "als": {
       "continuiteit": "hoog"
      },
      "waarom": "ernstige gevolgen van een dag uitval"
     },
     {
      "stand": 2,
      "als": {
       "continuiteit": "midden"
      },
      "waarom": "burgers of wettelijke termijnen merken een dag uitval"
     }
    ]
   },
   "burgers": {
    "titel": "Directe burgerimpact en publieke uitlegbaarheid",
    "standen": [
     {
      "stand": 3,
      "als": {
       "burgerimpact": "hoog"
      },
      "waarom": "raakt rechten, geld of veiligheid van inwoners direct"
     },
     {
      "stand": 2,
      "als": {
       "burgerimpact": "midden"
      },
      "waarom": "inwoners merken het of hun gegevens zitten erin"
     }
    ]
   },
   "kritikaliteit": {
    "titel": "Bedrijfskritikaliteit van de voorziening",
    "standen": [
     {
      "stand": 3,
      "als": {
       "kritiek_proces": true
      },
      "waarom": "kritiek proces"
     },
     {
      "stand": 2,
      "als": {
       "basisregistratie": true
      },
      "waarom": "basisregistratie: de hele overheid gebruikt de gegevens (de eisen daarvoor regelt het advies apart)"
     }
    ]
   },
   "afhankelijkheid": {
    "titel": "Leveranciers- en platformafhankelijkheid",
    "standen": [
     {
      "stand": 3,
      "als": {
       "gegevens_bij_leverancier": true,
       "inrichting": true,
       "vervangbaarheid": false
      },
      "waarom": "gegevens en veel inrichting bij de leverancier, en weinig alternatieven"
     },
     {
      "stand": 2,
      "als": {
       "gegevens_bij_leverancier": true,
       "keten_derde": true
      },
      "waarom": "gegevens bij de leverancier, en de dienst draait (deels) bij een derde"
     },
     {
      "stand": 2,
      "als": {
       "gegevens_bij_leverancier": true,
       "inrichting": true
      },
      "waarom": "gegevens en veel inrichting bij de leverancier"
     }
    ]
   },
   "exit": {
    "titel": "Exit-, uitwijk- en doorstartvermogen",
    "standen": [
     {
      "stand": 3,
      "als": {
       "vervangbaarheid": false,
       "kritiek_proces": true
      },
      "waarom": "weinig alternatieven voor een kritiek proces"
     },
     {
      "stand": 2,
      "als": {
       "vervangbaarheid": false
      },
      "waarom": "weinig alternatieven om over te stappen"
     }
    ]
   }
  }
 },
 "toets": {
  "bron": {
   "bestand": "data/toets.yaml",
   "naam": "Classificatietoets proces- en dataclassificatie (beta)"
  },
  "velden": {
   "naam": {
    "soort": "tekst",
    "label": "Proces"
   },
   "proceskritikaliteit": {
    "soort": "keuze",
    "label": "Proceskritikaliteit",
    "toets": "proceskritikaliteit.values",
    "opties": [
     "kritiek",
     "kern",
     "ondersteunend",
     "onbekend"
    ]
   },
   "b": {
    "soort": "score",
    "label": "B (beschikbaarheid, hoogste score)",
    "toets": "biv.beschikbaarheid"
   },
   "i": {
    "soort": "score",
    "label": "I (integriteit, hoogste score)",
    "toets": "biv.integriteit"
   },
   "b3": {
    "soort": "score",
    "label": "B3 dienstverlening aan inwoners",
    "toets": "biv.beschikbaarheid.questions B3"
   },
   "v": {
    "soort": "keuze",
    "label": "V (vertrouwelijkheid)",
    "toets": "biv.vertrouwelijkheid.levels",
    "opties": [
     "openbaar",
     "vertrouwelijk",
     "geheim",
     "onbekend"
    ]
   },
   "V3": {
    "soort": "jnw",
    "label": "V3 levensgevaar of onomkeerbare schade",
    "toets": "biv.vertrouwelijkheid.questions V3"
   },
   "V5": {
    "soort": "jnw",
    "label": "V5 niet-openbare persoonsgegevens",
    "toets": "biv.vertrouwelijkheid.questions V5"
   },
   "basisregistratie": {
    "soort": "jnw",
    "label": "Gebruikt data uit basisregistraties",
    "toets": "steps 2"
   }
  },
  "regels": {
   "kritiek_proces": [
    {
     "als": {
      "proceskritikaliteit": "kritiek"
     },
     "dan": true,
     "waarom": "proceskritikaliteit Kritiek"
    },
    {
     "als": {
      "proceskritikaliteit": [
       "kern",
       "ondersteunend"
      ]
     },
     "dan": false,
     "waarom": "proceskritikaliteit Kern of Ondersteunend"
    }
   ],
   "continuiteit": [
    {
     "als": {
      "b": [
       4,
       5
      ]
     },
     "dan": "hoog",
     "waarom": "B-score 4 of 5: uitval is kritiek"
    },
    {
     "als": {
      "b": [
       3
      ]
     },
     "dan": "midden",
     "waarom": "B-score 3: uitval is merkbaar"
    },
    {
     "als": {
      "b": [
       1,
       2
      ]
     },
     "dan": "laag",
     "waarom": "B-score 1 of 2: uitval is beperkt"
    }
   ],
   "burgerimpact": [
    {
     "als": {
      "b3": [
       4,
       5
      ]
     },
     "dan": "hoog",
     "waarom": "B3 4 of 5: dienstverlening aan inwoners hapert binnen een werkdag"
    },
    {
     "als": {
      "b3": [
       3
      ]
     },
     "dan": "midden",
     "waarom": "B3 3: dienstverlening hapert binnen twee werkdagen"
    },
    {
     "als": {
      "b3": [
       1,
       2
      ]
     },
     "dan": "laag",
     "waarom": "B3 1 of 2: dienstverlening hapert pas na een week"
    }
   ],
   "persoonsgegevens": [
    {
     "als": {
      "V5": "ja"
     },
     "dan": true,
     "waarom": "V5: niet-openbare persoonsgegevens"
    }
   ],
   "bijzondere_persoonsgegevens": [
    {
     "als": {
      "V3": "ja"
     },
     "dan": true,
     "waarom": "V3: openbaarmaking kan levensgevaar of onomkeerbare schade geven"
    }
   ],
   "gerubriceerd": [
    {
     "als": {
      "v": "openbaar"
     },
     "dan": false,
     "waarom": "V Openbaar"
    }
   ],
   "basisregistratie": [
    {
     "als": {
      "basisregistratie": "ja"
     },
     "dan": true,
     "waarom": "stap 2: het proces gebruikt data uit basisregistraties"
    },
    {
     "als": {
      "basisregistratie": "nee"
     },
     "dan": false,
     "waarom": "stap 2: geen data uit basisregistraties"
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
     "tekst": "Opdrachtnemer slaat de gegevens van opdrachtgever op en verwerkt ze uitsluitend binnen de EER. Dit geldt ook voor back-ups, metadata, logbestanden en telemetrie. Opdrachtnemer geeft per locatie aan welke gegevens daar staan en meldt een voorgenomen wijziging van locatie vooraf."
    },
    "nl_eer_abro": {
     "label": "in Nederland of de EER (ABRO)",
     "vorm": "eis",
     "tekst": "Opdrachtnemer slaat de gegevens op en verwerkt ze uitsluitend in Nederland of, waar de ABRO dat toestaat, binnen de EER, inclusief back-ups, metadata, logbestanden en telemetrie. Toegang van buiten deze locaties is uitgesloten. Een voorgenomen wijziging van locatie meldt hij vooraf."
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
    },
    {
     "id": "CADA-L1-LOCATIE",
     "titel": "Infrastructuur en klantgegevens, inclusief metadata en telemetrie, in de EU",
     "source": "cada",
     "locator": "bijlage II, 1.1 (b) en (c)",
     "nagelezen": false
    },
    {
     "id": "ECSF-SOV3-LOCATIE",
     "titel": "Opslag en verwerking strikt in Europese jurisdicties, zonder terugval naar derde landen",
     "source": "ecsf",
     "locator": "§2, SOV-3",
     "nagelezen": false
    },
    {
     "id": "GEMMA-S2-LOCATIE",
     "titel": "S2: verwerking volledig binnen de EU/EER",
     "source": "gemma",
     "locator": "S2 Soevereine overheidscloud (VNG Handreiking cloud, bijlage 8)",
     "nagelezen": false
    },
    {
     "id": "GEMMA-S3-LOCATIE",
     "titel": "S3: datalocatie binnen de EU",
     "source": "gemma",
     "locator": "S3 EU/NL cloud met eisen (VNG Handreiking cloud, bijlage 8)",
     "nagelezen": false
    },
    {
     "id": "DORA-30-2B",
     "titel": "Locaties van levering en gegevensverwerking, en melding van wijzigingen",
     "source": "dora",
     "locator": "art. 30 lid 2 onder b",
     "nagelezen": false
    },
    {
     "id": "RCB-5.2-GERUBRICEERD",
     "titel": "Geen publieke cloud voor staatsgeheimen en TBB 1-3",
     "source": "rijks-cloudbeleid",
     "locator": "§5.2 Gerubriceerde data",
     "nagelezen": false
    },
    {
     "id": "ES-IV-DATA",
     "titel": "Gegevens (ook metadata en back-ups) in de EU; aanbieder kan cryptografisch niet bij de gegevens",
     "source": "eurostack-buy-european",
     "locator": "Framework, §2 dimensie IV",
     "nagelezen": false
    },
    {
     "id": "TZ-AANBESTEDING",
     "titel": "Concrete eisen in aanbesteding: datalocatie, open standaarden, interoperabiliteit, exit, lock-in",
     "source": "toezichthouders-digitale-autonomie",
     "locator": "Aanbevelingen; 'Neem digitale autonomie mee in aanbesteding en inkoop'",
     "nagelezen": false
    }
   ],
   "praktijk": [
    {
     "id": "VW-TN-440652-E58",
     "soort": "eis",
     "titel": "Datasoevereiniteit: opslag en verwerking binnen de EER",
     "tekst": "De Opdrachtnemer waarborgt datasoevereiniteit. Alle gegevens binnen het datafundament, inclusief ruwe, gevalideerde en gebruiksklare data, back-ups, logbestanden en tijdelijke verwerkingsdata, worden fysiek opgeslagen binnen de Europese Economische Ruimte (EER). Verwerking van gegevens vindt eveneens plaats binnen de EER, tenzij de Opdrachtgever hiervoor vooraf schriftelijk toestemming heeft gegeven. De Opdrachtnemer maakt aantoonbaar (bijvoorbeeld via een verwerkersregister of leverancierenoverzicht) dat onderaannemers en subverwerkers aan dezelfde eis voldoen, en toont aan dat geen data buiten de EER kan worden gerepliceerd, gecached of gebackupt via diensten van cloudleveranciers die buiten deze eis vallen.",
     "opdrachtgever": "Gemeente Den Helder",
     "aanbesteding": "Datafundament gemeente Den Helder",
     "document": "Bijlage 6 Programma van Eisen Datafundament.pdf",
     "artikel": "E58",
     "url": "https://www.tenderned.nl/aankondigingen/overzicht/440652",
     "datum": "2026-09-20",
     "model": false,
     "let_op": "Nauwkeurig over wat onder de locatie valt: ook ruwe en gevalideerde data, back-ups en logs. Dat is wat de bouwsteen ook vraagt."
    },
    {
     "id": "VW-TN-415883-01",
     "soort": "eis",
     "titel": "Datacenter, opslag en subverwerkers binnen de EU",
     "tekst": "Het RIS/BIS dient te worden geleverd vanuit een datacenter dat is ondergebracht binnen de (West)- Europese Unie. Ook de opslag en het (data) transport van gegevens vindt plaats binnen de(West)-Europese Unie.Tevens alle subverwerkers, subleveranciers of ketenpartners die toegang hebben tot persoonsgegevens of bedrijfsdata in het kader van deze opdracht, eveneens binnen de Europese Unie zijn gevestigd én de gegevens uitsluitend binnen de EU verwerken.",
     "opdrachtgever": "Gemeente Noordwijk",
     "aanbesteding": "Raads en Bestuursinformatiesysteem (RIS/BIS)",
     "document": "Bijlage_A_Programma_van_Eisen_en_Wensen.xlsx",
     "artikel": "",
     "url": "https://www.tenderned.nl/aankondigingen/overzicht/415883",
     "datum": "2026-03-15",
     "model": false,
     "let_op": null
    },
    {
     "id": "VW-TN-415883-02",
     "soort": "eis",
     "titel": "Melding van andere opslaglocatie",
     "tekst": "Als data, bijvoorbeeld om back-up-redenen, op een andere geografische locatie (maar wel altijd binnen de Europese Unie) wordt opgeslagen dan de locatie van waaruit het RIS/BIS wordt aangeboden, dan dient dit expliciet te worden gemeld.",
     "opdrachtgever": "Gemeente Noordwijk",
     "aanbesteding": "Raads en Bestuursinformatiesysteem (RIS/BIS)",
     "document": "Bijlage_A_Programma_van_Eisen_en_Wensen.xlsx",
     "artikel": "",
     "url": "https://www.tenderned.nl/aankondigingen/overzicht/415883",
     "datum": "2026-03-15",
     "model": false,
     "let_op": null
    },
    {
     "id": "VW-TN-343710-04",
     "soort": "eis",
     "titel": "Datacenters en opslag binnen de EER",
     "tekst": "De Dienstverlener dient gebruik te maken van binnen de EER (Europese Econonische Ruimte) gesitueerde datacenters, waarbij de data van Opdrachtgever binnen de EER is opgeslagen.",
     "opdrachtgever": "Belastingsamenwerking voor Gemeenten en Waterschappen (BsGW)",
     "aanbesteding": "Hosting, storage en kantoorinfrastructuur voor Belastingsamenwerking Gemeenten en Waterschappen (BsGW)",
     "document": "Bijlage D1 - Programma van Eisen en Wensen - Onderdeel 1 Hosting en Storage.xlsx",
     "artikel": "",
     "url": "https://www.tenderned.nl/aankondigingen/overzicht/343710",
     "datum": "2024-07-18",
     "model": false,
     "let_op": null
    },
    {
     "id": "VW-TN-372209-02",
     "soort": "eis",
     "titel": "Opslag binnen de EER",
     "tekst": "De data moet worden opgeslagen in een land binnen de EER (Europese Economische Regio).",
     "opdrachtgever": "Omgevingsdienst Noord-Holland Noord",
     "aanbesteding": "Zaak- en VTH applicatie op basis van open source software",
     "document": "Bijlage 06 - UPDATE nav 1e NvI - Zaak- en VTH applicatie - Programma van Eisen.xlsx",
     "artikel": "",
     "url": "https://www.tenderned.nl/aankondigingen/overzicht/372209",
     "datum": "2025-03-27",
     "model": false,
     "let_op": null
    },
    {
     "id": "VW-TN-451800-01",
     "soort": "eis",
     "titel": "Opslag binnen de EER zonder vestiging in de VS",
     "tekst": "De opslag van data vindt plaats binnen de Europese Economische Ruimte en bij een hostingpartij/datacenter die geen vestiging heeft in de Verenigde Staten, dit in verband met de USA Freedom Act.",
     "opdrachtgever": "Gemeente Montfoort",
     "aanbesteding": "Gemeente Montfoort - Financieel Systeem",
     "document": "Bijlage A - Programma van Eisen.docx",
     "artikel": "",
     "url": "https://www.tenderned.nl/aankondigingen/overzicht/451800",
     "datum": "2026-12-02",
     "model": false,
     "let_op": "De eis 'geen vestiging in de Verenigde Staten' is een herkomsteis. Dit advies neemt dat niet op: de datalocatie in de EER blijft een eis, en de afscherming tegen toegang onder niet-EU-recht vraagt het functioneel (beheer vanuit de EER, sleutels, meld- en betwistplicht)."
    },
    {
     "id": "VW-TN-427069-02",
     "soort": "eis",
     "titel": "Subverwerkers, hostinglocaties en EU/EER-jurisdictie",
     "tekst": "Opdrachtnemer verstrekt en actualiseert een overzicht van alle subverwerkers, hun rol en de gebruikte hostinglocaties. Data wordt uitsluitend opgeslagen en verwerkt binnen de EU/EER en valt niet onder jurisdictie buiten de EU/EER, tenzij Opdrachtgever vooraf schriftelijk anders instemt.",
     "opdrachtgever": "Gemeenschappelijke Regeling Belastingsamenwerking SaBeWa Zeeland",
     "aanbesteding": "Beeldmateriaal  Sabewa Zeeland en deelnemende gemeenten",
     "document": "Bijlage 06 Programma van Eisen.xlsx",
     "artikel": "",
     "url": "https://www.tenderned.nl/aankondigingen/overzicht/427069",
     "datum": "2026-05-31",
     "model": false,
     "let_op": "Combineert subverwerkers, locatie en jurisdictie in één eis. Dit advies scheidt ze, zodat elk onderdeel een eigen toets en beslissing heeft."
    },
    {
     "id": "VW-TN-339749-02",
     "soort": "contractclausule",
     "titel": "Doorgifte buiten de EER alleen met toestemming",
     "tekst": "Verwerker is uitsluitend gerechtigd tot doorgifte van Persoonsgegevens aan een derde land buiten de Europese Economische Ruimte (EER) of aan een internationale organisatie indien Onderwijsinstelling daarvoor specifieke schriftelijke toestemming heeft gegeven, tenzij een op Verwerker van toepassing zijnde Unierechtelijke of lidstaatrechtelijke bepaling Verwerker tot doorgifte verplicht. In dat geval stelt Verwerker Onderwijsinstelling voorafgaand aan de doorgifte schriftelijk op de hoogte van deze bepaling, tenzij de betreffende wetgeving deze kennisgeving om gewichtige redenen van algemeen belang verbiedt.",
     "opdrachtgever": "Koning Willem I College",
     "aanbesteding": "Datacenter",
     "document": "Bijlage 5 Standaard verwerkersovereenkomst-4.0 met KW1C info.docx",
     "artikel": "",
     "url": "https://www.tenderned.nl/aankondigingen/overzicht/339749",
     "datum": "2024-06-19",
     "model": false,
     "let_op": null
    },
    {
     "id": "VW-TN-339749-03",
     "soort": "contractclausule",
     "titel": "Doorgifte conform AVG met opgave van derde landen",
     "tekst": "Indien na toestemming van Onderwijsinstelling Persoonsgegevens worden doorgegeven aan derde landen buiten de EER of aan een internationale organisatie zoals bedoeld in artikel 4 sub 26 AVG, dan zien Partijen erop toe dat dit alleen plaatsvindt conform wettelijke voorschriften en eventuele verplichtingen die in dit verband op Onderwijsinstelling rusten. Indien van toepassing staat in Bijlage 1 bij deze Verwerkersovereenkomst een opgave van de derde landen waar, of internationale organisaties door wie, de Persoonsgegevens worden Verwerkt. Daarbij wordt tevens aangegeven op welke wijze is voldaan aan de voorwaarden op basis van de AVG voor doorgifte van Persoonsgegevens aan derde landen of internationale organisaties.",
     "opdrachtgever": "Koning Willem I College",
     "aanbesteding": "Datacenter",
     "document": "Bijlage 5 Standaard verwerkersovereenkomst-4.0 met KW1C info.docx",
     "artikel": "",
     "url": "https://www.tenderned.nl/aankondigingen/overzicht/339749",
     "datum": "2024-06-19",
     "model": false,
     "let_op": null
    },
    {
     "id": "VW-TN-339749-04",
     "soort": "contractclausule",
     "titel": "Aanvullende maatregelen bij modelcontract",
     "tekst": "Als voor de doorgifte naar een derde land buiten de EER gebruik wordt gemaakt van een door de Europese Commissie goedgekeurd modelcontract (standard contractual clauses), dan moeten er indien nodig voldoende aanvullende maatregelen worden genomen om te waarborgen dat het niveau van bescherming van de Persoonsgegevens tijdens en na de doorgifte gelijkwaardig is aan het beschermingsniveau binnen de EER. Deze maatregelen moeten worden beschreven in Bijlage 1.",
     "opdrachtgever": "Koning Willem I College",
     "aanbesteding": "Datacenter",
     "document": "Bijlage 5 Standaard verwerkersovereenkomst-4.0 met KW1C info.docx",
     "artikel": "",
     "url": "https://www.tenderned.nl/aankondigingen/overzicht/339749",
     "datum": "2024-06-19",
     "model": false,
     "let_op": null
    },
    {
     "id": "VW-TN-343710-4-3",
     "soort": "contractclausule",
     "titel": "Verwerking buiten de EER",
     "tekst": "Verwerker of diens subverwerkers verwerken Persoonsgegevens alleen buiten de Europese Economische Ruimte als Verwerker daarvoor uitdrukkelijk schriftelijk toestemming heeft gekregen van Verwerkingsverantwoordelijke. Voorafgaand aan een toestemmingsverzoek voert de Verwerker een gegevensbeschermingseffectbeoordeling uit teneinde in toereikende waarborgen te voorzien ter bescherming van de rechten en vrijheden van betrokkenen tijdens de verwerking buiten de Europese Economische Ruimte. Uit de gegevensbeschermingseffectbeoordeling voortkomende aanvullende waarborgen maken integraal onderdeel uit van de normen in Bijlage 2 van deze Verwerkersovereenkomst waaraan Verwerker zich committeert.",
     "opdrachtgever": "Belastingsamenwerking voor Gemeenten en Waterschappen (BsGW)",
     "aanbesteding": "Hosting, storage en kantoorinfrastructuur voor Belastingsamenwerking Gemeenten en Waterschappen (BsGW)",
     "document": "Bijlage H - Standaard verwerkersovereenkomst.pdf",
     "artikel": "4.3",
     "url": "https://www.tenderned.nl/aankondigingen/overzicht/343710",
     "datum": "2024-07-18",
     "model": false,
     "let_op": null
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
    },
    {
     "id": "CADA-SUPPORT",
     "titel": "Support buiten de EU traceerbaar; vanaf niveau 2 alleen binnen de EU",
     "source": "cada",
     "locator": "bijlage II, 1.1 (d); 2.1 (h)",
     "nagelezen": false
    },
    {
     "id": "ECSF-SOV4-BEHEER",
     "titel": "Beheer en support vanuit de EU, onder EU-recht",
     "source": "ecsf",
     "locator": "§2, SOV-4",
     "nagelezen": false
    },
    {
     "id": "GEMMA-S1-CONTROLE",
     "titel": "S1: volledige operationele controle, geen externe control planes",
     "source": "gemma",
     "locator": "S1 Hoog geclassificeerd (VNG Handreiking cloud, bijlage 8)",
     "nagelezen": false
    },
    {
     "id": "ES-III-OPERATIONEEL",
     "titel": "Datacenters, control plane en bevoorrecht personeel in Europa",
     "source": "eurostack-buy-european",
     "locator": "Framework, §2 dimensie III",
     "nagelezen": false
    }
   ],
   "praktijk": []
  },
  "B-VERWERKER": {
   "titel": "Verwerkersovereenkomst",
   "v": [
    "V1"
   ],
   "varianten": {
    "contract": {
     "vorm": "contract",
     "label": "rechtstreeks bij de leverancier",
     "tekst": "Opdrachtnemer sluit een verwerkersovereenkomst volgens AVG art. 28 lid 3, inclusief subverwerkers alleen met voorafgaande schriftelijke toestemming (lid 2)."
    },
    "reseller": {
     "vorm": "contract",
     "label": "via een reseller",
     "tekst": "De maker of aanbieder die persoonsgegevens van opdrachtgever verwerkt, sluit met opdrachtgever een verwerkersovereenkomst volgens AVG art. 28 lid 3, met subverwerkers alleen na voorafgaande schriftelijke toestemming (lid 2). Opdrachtnemer (de reseller) zorgt dat die overeenkomst er is voordat de dienst in gebruik gaat. Opdrachtnemer sluit zelf alleen een verwerkersovereenkomst voor zover hij zelf persoonsgegevens van opdrachtgever verwerkt."
    }
   },
   "regels": [
    {
     "als": {
      "via_reseller": true,
      "gegevens_bij_leverancier": true,
      "persoonsgegevens": true
     },
     "dan": "reseller",
     "waarom": "Je koopt via een reseller: de maker of aanbieder verwerkt de persoonsgegevens, niet de reseller. Een verwerkersovereenkomst eisen van een reseller die niet bij de gegevens kan, vond de rechter disproportioneel (ECLI:NL:RBDHA:2025:241). De reseller zorgt dat de overeenkomst met de maker of aanbieder er is."
    },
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
   ],
   "praktijk": []
  },
  "B-DPIA": {
   "titel": "Vóór publicatie: stem af of een DPIA nodig is",
   "v": [
    "V1"
   ],
   "varianten": {
    "afstemmen": {
     "vorm": "voorbereiding",
     "tekst": "Stem met de privacy officer af of een DPIA nodig is (verplicht bij hoog risico, AVG art. 35); de uitkomst kan extra eisen geven.",
     "wie": "Privacy officer, met de proceseigenaar",
     "wanneer": "Vóór publicatie, zodat extra eisen nog in de stukken kunnen"
    }
   },
   "regels": [
    {
     "als": {
      "persoonsgegevens": true
     },
     "dan": "afstemmen",
     "waarom": "Er worden persoonsgegevens verwerkt. Dit advies gaat alleen over soevereiniteit; of een DPIA nodig is en wat eruit volgt, bepaalt de privacy officer."
    }
   ],
   "anders": "Geen persoonsgegevens: een DPIA is niet aan de orde.",
   "gibit": null,
   "passages": [
    {
     "id": "",
     "titel": "",
     "nagelezen": true,
     "source": "avg",
     "locator": "art. 35 (gegevensbeschermingseffectbeoordeling)"
    }
   ],
   "praktijk": []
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
    },
    {
     "id": "CADA-ONDERAANNEMERS",
     "titel": "Volledige transparantie over onderaannemers, met due diligence en toezicht",
     "source": "cada",
     "locator": "bijlage II, 1.1 (f)",
     "nagelezen": false
    },
    {
     "id": "ECSF-SOV4-ONDERAANNEMERS",
     "titel": "Locatie en zeggenschap van kritieke onderaannemers",
     "source": "ecsf",
     "locator": "§2, SOV-4",
     "nagelezen": false
    },
    {
     "id": "ECSF-SOV5-KETEN",
     "titel": "Zicht op de hele keten van (sub)leveranciers, met auditrecht",
     "source": "ecsf",
     "locator": "§2, SOV-5",
     "nagelezen": false
    },
    {
     "id": "ECSF-SOV6-ONTWERP",
     "titel": "Zicht op ontwerp, datastromen en afhankelijkheden",
     "source": "ecsf",
     "locator": "§2, SOV-6",
     "nagelezen": false
    },
    {
     "id": "GEMMA-S2-KETEN",
     "titel": "S2: transparantie in de keten",
     "source": "gemma",
     "locator": "S2 Soevereine overheidscloud (VNG Handreiking cloud, bijlage 8)",
     "nagelezen": false
    },
    {
     "id": "GEMMA-S4-TRANSPARANTIE",
     "titel": "S4: transparantie van de leverancier",
     "source": "gemma",
     "locator": "S4 Marktcloud (VNG Handreiking cloud, bijlage 8)",
     "nagelezen": false
    },
    {
     "id": "BIO-5.21.02",
     "titel": "Inzicht in de keten van toeleveranciers vóór het contract",
     "source": "bio2",
     "locator": "overheidsmaatregel 5.21.02",
     "nagelezen": false
    },
    {
     "id": "BIO-5.21.04",
     "titel": "Wijzigingen in de keten doorgeven",
     "source": "bio2",
     "locator": "overheidsmaatregel 5.21.04",
     "nagelezen": false
    }
   ],
   "praktijk": [
    {
     "id": "VW-TN-339749-05",
     "soort": "contractclausule",
     "titel": "Melding van en bezwaar tegen nieuwe subverwerkers",
     "tekst": "Tijdens de duur van de Verwerkersovereenkomst licht Verwerker Onderwijsinstelling in over een voorgenomen toevoeging van een nieuwe Subverwerker of wijziging in de samenstelling van de bestaande Subverwerkers, waarbij Onderwijsinstelling de mogelijkheid wordt geboden tegen deze veranderingen bezwaar te maken. De bezwaartermijn bedraagt 6 weken volgend op schriftelijke inlichting aan Onderwijsinstelling over de voorgenomen toevoeging of wijziging.",
     "opdrachtgever": "Koning Willem I College",
     "aanbesteding": "Datacenter",
     "document": "Bijlage 5 Standaard verwerkersovereenkomst-4.0 met KW1C info.docx",
     "artikel": "",
     "url": "https://www.tenderned.nl/aankondigingen/overzicht/339749",
     "datum": "2024-06-19",
     "model": false,
     "let_op": null
    },
    {
     "id": "VW-TN-343710-4-5",
     "soort": "contractclausule",
     "titel": "Subverwerkers",
     "tekst": "De ten tijde van het afsluiten van deze Verwerkersovereenkomst bekende subverwerkers vermeldt Verwerker in tabel 3 van Bijlage 1. Verwerkingsverantwoordelijke verleent hierbij algemene toestemming voor de inschakeling van subverwerkers. Verwerker houdt na de start van de werkzaamheden Verwerkingsverantwoordelijke op de hoogte van de beoogde inschakeling van nieuwe subverwerkers. Bij de inschakeling van subverwerkers blijven artikel 28.2 en 28.4 AVG onverkort van kracht.",
     "opdrachtgever": "Belastingsamenwerking voor Gemeenten en Waterschappen (BsGW)",
     "aanbesteding": "Hosting, storage en kantoorinfrastructuur voor Belastingsamenwerking Gemeenten en Waterschappen (BsGW)",
     "document": "Bijlage H - Standaard verwerkersovereenkomst.pdf",
     "artikel": "4.5",
     "url": "https://www.tenderned.nl/aankondigingen/overzicht/343710",
     "datum": "2024-07-18",
     "model": false,
     "let_op": null
    },
    {
     "id": "VW-TN-427069-02",
     "soort": "eis",
     "titel": "Subverwerkers, hostinglocaties en EU/EER-jurisdictie",
     "tekst": "Opdrachtnemer verstrekt en actualiseert een overzicht van alle subverwerkers, hun rol en de gebruikte hostinglocaties. Data wordt uitsluitend opgeslagen en verwerkt binnen de EU/EER en valt niet onder jurisdictie buiten de EU/EER, tenzij Opdrachtgever vooraf schriftelijk anders instemt.",
     "opdrachtgever": "Gemeenschappelijke Regeling Belastingsamenwerking SaBeWa Zeeland",
     "aanbesteding": "Beeldmateriaal  Sabewa Zeeland en deelnemende gemeenten",
     "document": "Bijlage 06 Programma van Eisen.xlsx",
     "artikel": "",
     "url": "https://www.tenderned.nl/aankondigingen/overzicht/427069",
     "datum": "2026-05-31",
     "model": false,
     "let_op": "Combineert subverwerkers, locatie en jurisdictie in één eis. Dit advies scheidt ze, zodat elk onderdeel een eigen toets en beslissing heeft."
    },
    {
     "id": "VW-TN-339749-06",
     "soort": "contractclausule",
     "titel": "Zelfde verplichtingen voor subverwerkers",
     "tekst": "Verwerker is verplicht iedere Subverwerker via een overeenkomst of andere rechtshandeling minimaal dezelfde verplichtingen inzake gegevensbescherming op te leggen als in deze Verwerkersovereenkomst aan Verwerker zijn opgelegd. Verwerker zal op verzoek van Onderwijsinstelling afschriften verstrekken van deze Subverwerkersovereenkomsten, of van de relevante passages uit de Subverwerkersovereenkomst of een andere overeenkomst of een andere bindende rechtshandeling tussen Verwerker en de door deze overeenkomstig artikel 11 lid 1 van deze Verwerkersovereenkomst ingeschakelde Subverwerker.",
     "opdrachtgever": "Koning Willem I College",
     "aanbesteding": "Datacenter",
     "document": "Bijlage 5 Standaard verwerkersovereenkomst-4.0 met KW1C info.docx",
     "artikel": "",
     "url": "https://www.tenderned.nl/aankondigingen/overzicht/339749",
     "datum": "2024-06-19",
     "model": false,
     "let_op": null
    },
    {
     "id": "VW-TN-339749-07",
     "soort": "contractclausule",
     "titel": "Teruglevering en vernietiging door subverwerkers",
     "tekst": "Verwerker ziet erop toe en waarborgt dat ook alle Subverwerkers die betrokken zijn bij de Verwerking van de Persoonsgegevens, de Persoonsgegevens (laten) terugleveren en/of vernietigen na het verstrijken van bewaartermijnen dan wel de termijn voor het terugleveren en/of vernietigen zoals bedoeld in lid 2.",
     "opdrachtgever": "Koning Willem I College",
     "aanbesteding": "Datacenter",
     "document": "Bijlage 5 Standaard verwerkersovereenkomst-4.0 met KW1C info.docx",
     "artikel": "",
     "url": "https://www.tenderned.nl/aankondigingen/overzicht/339749",
     "datum": "2024-06-19",
     "model": false,
     "let_op": null
    },
    {
     "id": "VW-TN-342423-10-4",
     "soort": "contractclausule",
     "titel": "Subverwerkers bij beëindiging",
     "tekst": "De Leverancier zal alle subverwerkers die betrokken zijn bij de verwerking van de persoonsgegevens op de hoogte stellen van de beëindiging van de overeenkomst en zal waarborgen dat alle subverwerkers de persoonsgegevens retourneren, verwijderen danwel (laten) vernietigen, zoals in het vorige lid bepaald.",
     "opdrachtgever": "Gemeente Hoeksche Waard",
     "aanbesteding": "Control- en Procesmodelleringsapplicatie",
     "document": "Bijlage 4- Conceptovereenkomst Control- en Procesmodelleringsapplicatie d.d. 7-11-23 versie definitief.pdf",
     "artikel": "10.4",
     "url": "https://www.tenderned.nl/aankondigingen/overzicht/342423",
     "datum": "2024-07-09",
     "model": false,
     "let_op": null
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
     "label": "rechtstreeks bij de leverancier",
     "tekst": "Opdrachtnemer legt de soevereiniteitseisen uit deze overeenkomst aantoonbaar op aan iedere partij in de keten die toegang heeft tot gegevens of systemen (hosting, platform, support) en staat in voor de naleving."
    },
    "reseller": {
     "vorm": "contract",
     "label": "via een reseller",
     "tekst": "De soevereiniteitseisen uit deze overeenkomst gelden voor de maker of aanbieder van de dienst en voor iedere partij in diens keten die toegang heeft tot gegevens of systemen (hosting, platform, support). Opdrachtnemer (de reseller) zorgt dat de maker of aanbieder zich daaraan jegens opdrachtgever verbindt en toont dat bij inschrijving aan met diens voorwaarden of verklaring. Opdrachtnemer staat in voor wat hij zelf levert."
    }
   },
   "regels": [
    {
     "als": {
      "via_reseller": true,
      "gegevens_bij_leverancier": true,
      "keten_derde": true
     },
     "dan": "reseller",
     "waarom": "Je koopt via een reseller: die draait de dienst niet en kan de keten niet zelf binden. De verplichting ligt bij de maker of aanbieder; de reseller zorgt dat die er is (vergelijk ECLI:NL:RBDHA:2025:241: leg eisen bij de partij die er echt bij kan)."
    },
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
    },
    {
     "id": "CADA-ONDERAANNEMERS",
     "titel": "Volledige transparantie over onderaannemers, met due diligence en toezicht",
     "source": "cada",
     "locator": "bijlage II, 1.1 (f)",
     "nagelezen": false
    },
    {
     "id": "ECSF-SOV5-KETEN",
     "titel": "Zicht op de hele keten van (sub)leveranciers, met auditrecht",
     "source": "ecsf",
     "locator": "§2, SOV-5",
     "nagelezen": false
    },
    {
     "id": "BIO-5.21.03",
     "titel": "Eisen gelden onverminderd in de keten",
     "source": "bio2",
     "locator": "overheidsmaatregel 5.21.03",
     "nagelezen": false
    }
   ],
   "praktijk": [
    {
     "id": "VW-ARBIT-23-1",
     "soort": "contractclausule",
     "titel": "Onderaanneming",
     "tekst": "Bij het uitvoeren van de Overeenkomst mag Wederpartij alleen met voorafgaande toestemming van Opdrachtgever gebruik maken van de diensten van derden. Deze toestemming, waaraan door Opdrachtgever nadere voorwaarden kunnen worden verbonden, wordt niet zonder redelijke grond geweigerd.",
     "opdrachtgever": "ARBIT-2022",
     "aanbesteding": "",
     "document": "ARBIT-2022",
     "artikel": "23.1",
     "url": "https://wetten.overheid.nl/BWBR0047124/2022-09-10",
     "datum": "2022-09-10",
     "model": true,
     "let_op": null
    },
    {
     "id": "VW-ARBIT-23-2",
     "soort": "contractclausule",
     "titel": "Onderaanneming",
     "tekst": "Toestemming van Opdrachtgever laat de eigen verantwoordelijkheid en aansprakelijkheid van Wederpartij voor de nakoming van de krachtens de Overeenkomst op hem rustende verplichtingen en de krachtens de belasting-, zorgverzekerings- en sociale verzekeringswetgeving op hem als werkgever rustende verplichtingen, onverlet.",
     "opdrachtgever": "ARBIT-2022",
     "aanbesteding": "",
     "document": "ARBIT-2022",
     "artikel": "23.2",
     "url": "https://wetten.overheid.nl/BWBR0047124/2022-09-10",
     "datum": "2022-09-10",
     "model": true,
     "let_op": null
    },
    {
     "id": "VW-ARVODI-6-1",
     "soort": "contractclausule",
     "titel": "Onderaanneming",
     "tekst": "Opdrachtnemer kan voor het uitvoeren van de Diensten alleen na toestemming van Opdrachtgever onderaannemers inschakelen of vervangen. Opdrachtgever weigert deze toestemming niet op onredelijke gronden. Opdrachtgever kan hieraan voorwaarden verbinden.",
     "opdrachtgever": "ARVODI-2025",
     "aanbesteding": "",
     "document": "ARVODI-2025",
     "artikel": "6.1",
     "url": "https://wetten.overheid.nl/BWBR0050901/2025-03-29",
     "datum": "2025-03-29",
     "model": true,
     "let_op": null
    },
    {
     "id": "VW-ARVODI-6-2",
     "soort": "contractclausule",
     "titel": "Onderaanneming",
     "tekst": "Als Opdrachtgever toestemming geeft voor het inschakelen of vervangen van onderaannemers is en blijft Opdrachtnemer verantwoordelijk en aansprakelijk voor het nakomen van verplichtingen uit de Overeenkomst en verplichtingen uit belasting- en socialeverzekeringswetgeving.",
     "opdrachtgever": "ARVODI-2025",
     "aanbesteding": "",
     "document": "ARVODI-2025",
     "artikel": "6.2",
     "url": "https://wetten.overheid.nl/BWBR0050901/2025-03-29",
     "datum": "2025-03-29",
     "model": true,
     "let_op": null
    },
    {
     "id": "VW-TN-339749-06",
     "soort": "contractclausule",
     "titel": "Zelfde verplichtingen voor subverwerkers",
     "tekst": "Verwerker is verplicht iedere Subverwerker via een overeenkomst of andere rechtshandeling minimaal dezelfde verplichtingen inzake gegevensbescherming op te leggen als in deze Verwerkersovereenkomst aan Verwerker zijn opgelegd. Verwerker zal op verzoek van Onderwijsinstelling afschriften verstrekken van deze Subverwerkersovereenkomsten, of van de relevante passages uit de Subverwerkersovereenkomst of een andere overeenkomst of een andere bindende rechtshandeling tussen Verwerker en de door deze overeenkomstig artikel 11 lid 1 van deze Verwerkersovereenkomst ingeschakelde Subverwerker.",
     "opdrachtgever": "Koning Willem I College",
     "aanbesteding": "Datacenter",
     "document": "Bijlage 5 Standaard verwerkersovereenkomst-4.0 met KW1C info.docx",
     "artikel": "",
     "url": "https://www.tenderned.nl/aankondigingen/overzicht/339749",
     "datum": "2024-06-19",
     "model": false,
     "let_op": null
    }
   ]
  },
  "B-SBOM": {
   "titel": "Softwarestuklijst (SBOM) en afhankelijkheden",
   "v": [
    "V1",
    "V4"
   ],
   "varianten": {
    "eis": {
     "vorm": "eis",
     "tekst": "Opdrachtnemer stelt een actuele softwarestuklijst (SBOM, in SPDX- of CycloneDX-formaat) beschikbaar van de software die hij levert of voor de dienst gebruikt, met de belangrijkste afhankelijkheden en hun leveranciers, en werkt die bij elke ingrijpende wijziging bij."
    }
   },
   "regels": [
    {
     "als": {
      "dienstmodel": "licentie"
     },
     "dan": "eis",
     "waarom": "De software draait bij jou: je moet zelf kunnen zien uit welke componenten hij bestaat en van wie die komen. De CRA verplicht de fabrikant een SBOM op te stellen, maar niet om hem aan jou te geven (bijlage II): vraag hem dus."
    },
    {
     "als": {
      "hoog_risico": true
     },
     "dan": "eis",
     "waarom": "Hoog risico: zicht op de herkomst van software en updates (ECSF SOV-5); het CADA-voorstel vraagt een SBOM vanaf assurance level 2."
    }
   ],
   "anders": "Bij een dienst zonder hoog risico draagt de leverancier de zorg voor zijn componenten; de keten zie je via de subverwerkers.",
   "gibit": null,
   "passages": [
    {
     "id": "GIBIT-25",
     "titel": "Software Bill of Materials (SBOM)",
     "source": "gibit",
     "locator": "GIBIT 2025, art. 25",
     "nagelezen": true
    },
    {
     "id": "CADA-SBOM",
     "titel": "Volledige en actuele SBOM en lijst van afhankelijkheden",
     "source": "cada",
     "locator": "bijlage II, 2.1 (i) i",
     "nagelezen": false
    },
    {
     "id": "ECSF-SOV5-SOFTWARE",
     "titel": "Herkomst van software, packaging en updates",
     "source": "ecsf",
     "locator": "§2, SOV-5",
     "nagelezen": false
    },
    {
     "id": "ECSF-SOV6-ONTWERP",
     "titel": "Zicht op ontwerp, datastromen en afhankelijkheden",
     "source": "ecsf",
     "locator": "§2, SOV-6",
     "nagelezen": false
    },
    {
     "id": "WET-CRA-SBOM",
     "titel": "Softwarestuklijst (SBOM)",
     "source": "cra",
     "locator": "bijlage I, deel II, punt 1; bijlage II, punt 9",
     "nagelezen": false
    }
   ],
   "praktijk": []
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
   ],
   "praktijk": []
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
     "tekst": "Opdrachtnemer meldt ieder verzoek of bevel van een autoriteit buiten de EER om gegevens van opdrachtgever te verstrekken direct aan opdrachtgever (tenzij dat wettelijk verboden is), toetst het aan het EU-recht, vecht het aan waar mogelijk en verstrekt niet meer dan strikt nodig. Hij neemt redelijke technische, juridische en organisatorische maatregelen om onrechtmatige toegang te voorkomen (Data Act art. 32)."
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
    },
    {
     "id": "CADA-DERDELANDCONTROLE",
     "titel": "Maatregelen tegen zeggenschap van een derde land: toegang, continuïteit, sancties",
     "source": "cada",
     "locator": "bijlage II, 2.1 (g) i-iv",
     "nagelezen": false
    },
    {
     "id": "ECSF-SOV2-EXTRATERRITORIAAL",
     "titel": "Blootstelling aan niet-EU-wetten met extraterritoriale werking",
     "source": "ecsf",
     "locator": "§2, SOV-2",
     "nagelezen": false
    },
    {
     "id": "GEMMA-S2-AFSCHERMING",
     "titel": "S2: juridische afscherming tegen extraterritoriale claims",
     "source": "gemma",
     "locator": "S2 Soevereine overheidscloud (VNG Handreiking cloud, bijlage 8)",
     "nagelezen": false
    }
   ],
   "praktijk": []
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
    },
    {
     "id": "ECSF-SOV3-ZICHT",
     "titel": "Zicht op wie wanneer en waar gegevens benadert, ook bij AI-gebruik",
     "source": "ecsf",
     "locator": "§2, SOV-3",
     "nagelezen": false
    },
    {
     "id": "ECSF-SOV7-LOGS",
     "titel": "Klant of EU-autoriteit kan logs en monitoring zelf inzien",
     "source": "ecsf",
     "locator": "§2, SOV-7",
     "nagelezen": false
    },
    {
     "id": "EMVI-5",
     "titel": "EMVI5: governance en transparantie",
     "source": "handreiking-cloud",
     "locator": "bijlage 11, EMVI5 Governance en transparantie",
     "nagelezen": false
    }
   ],
   "praktijk": []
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
     "tekst": "Beheer en support met toegang tot gegevens van opdrachtgever worden uitgevoerd vanuit de EER, en zijn zo ingericht dat partijen van buiten de EER zonder medewerking van opdrachtgever geen toegang tot die gegevens kunnen afdwingen. Opdrachtnemer beschrijft de maatregelen waarmee hij dit borgt."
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
    },
    {
     "id": "CADA-SUPPORT",
     "titel": "Support buiten de EU traceerbaar; vanaf niveau 2 alleen binnen de EU",
     "source": "cada",
     "locator": "bijlage II, 1.1 (d); 2.1 (h)",
     "nagelezen": false
    },
    {
     "id": "CADA-PERSONEEL",
     "titel": "Personeel in de EU; screening als de overheid dat nodig vindt",
     "source": "cada",
     "locator": "bijlage II, 2.1 (b) en (d)",
     "nagelezen": false
    },
    {
     "id": "ECSF-SOV4-BEHEER",
     "titel": "Beheer en support vanuit de EU, onder EU-recht",
     "source": "ecsf",
     "locator": "§2, SOV-4",
     "nagelezen": false
    },
    {
     "id": "ECSF-SOV7-SOC",
     "titel": "SOC en responsteams alleen onder EU-jurisdictie",
     "source": "ecsf",
     "locator": "§2, SOV-7",
     "nagelezen": false
    },
    {
     "id": "GEMMA-S1-EU",
     "titel": "S1: hardware, software en beheer binnen EU- of nationale controle",
     "source": "gemma",
     "locator": "S1 Hoog geclassificeerd (VNG Handreiking cloud, bijlage 8)",
     "nagelezen": false
    },
    {
     "id": "ES-III-OPERATIONEEL",
     "titel": "Datacenters, control plane en bevoorrecht personeel in Europa",
     "source": "eurostack-buy-european",
     "locator": "Framework, §2 dimensie III",
     "nagelezen": false
    }
   ],
   "praktijk": [
    {
     "id": "VW-TN-440652-8-3",
     "soort": "contractclausule",
     "titel": "Opslag, verwerking en beheer onder EU-jurisdictie",
     "tekst": "Alle gegevens (inclusief back-ups en logs) worden uitsluitend binnen de EER opgeslagen en verwerkt. Beheer vindt uitsluitend plaats onder EU-jurisdictie; toegang of doorgifte van buiten de EER is niet toegestaan.",
     "opdrachtgever": "Gemeente Den Helder",
     "aanbesteding": "Datafundament gemeente Den Helder",
     "document": "Bijlage 8 Concept Overeenkomst.docx",
     "artikel": "8.3",
     "url": "https://www.tenderned.nl/aankondigingen/overzicht/440652",
     "datum": "2026-09-20",
     "model": false,
     "let_op": null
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
      "seal": "SEAL-4"
     },
     "dan": "eis",
     "waarom": "SEAL-4 (SVB-profiel C): de regie op sleutelbeheer ligt bij de organisatie (SVB C-DS-02)."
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
   "anders": "Zonder hoog risico, gerubriceerde gegevens of SEAL-4 is sleutelbeheer bij de leverancier aanvaardbaar.",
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
    },
    {
     "id": "ECSF-SOV3-SLEUTELS",
     "titel": "Alleen de klant heeft effectieve controle over de cryptografische sleutels",
     "source": "ecsf",
     "locator": "§2, SOV-3",
     "nagelezen": false
    },
    {
     "id": "GEMMA-S2-SLEUTELS",
     "titel": "S2: encryptiesleutels onder gemeentelijke controle",
     "source": "gemma",
     "locator": "S2 Soevereine overheidscloud (VNG Handreiking cloud, bijlage 8)",
     "nagelezen": false
    },
    {
     "id": "RCB-4.6-SLEUTELS",
     "titel": "Versleuteling; bij vertrouwelijke gegevens sleutelbeheer bij voorkeur niet bij de leverancier",
     "source": "rijks-cloudbeleid",
     "locator": "§4.6 Opslag en verwerking van belangrijke gegevens",
     "nagelezen": false
    },
    {
     "id": "ES-IV-DATA",
     "titel": "Gegevens (ook metadata en back-ups) in de EU; aanbieder kan cryptografisch niet bij de gegevens",
     "source": "eurostack-buy-european",
     "locator": "Framework, §2 dimensie IV",
     "nagelezen": false
    }
   ],
   "praktijk": []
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
     "id": "AUDIT-01",
     "titel": "Periodiek auditrecht, ook zonder aanleiding",
     "source": "bio2",
     "locator": "BIO2 v1.3, overheidsmaatregel 5.20.04; vgl. GIBIT 2025 art. 28.3 en IBD GIBIT-activeringstemplates PLC v1.0, brief D",
     "nagelezen": true
    },
    {
     "id": "AUDIT-02",
     "titel": "Auditrecht per kwartaal bij toegang tot een bronsysteem of het BSN",
     "source": "ibd-plc",
     "locator": "Register leveranciersclassificatie PLC v1.0, legenda (ketenpositie, borgingsniveau 3); GIBIT-activeringstemplates PLC v1.0, brief D",
     "nagelezen": true
    },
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
    },
    {
     "id": "ECSF-SOV5-KETEN",
     "titel": "Zicht op de hele keten van (sub)leveranciers, met auditrecht",
     "source": "ecsf",
     "locator": "§2, SOV-5",
     "nagelezen": false
    },
    {
     "id": "ECSF-SOV7-AUDIT",
     "titel": "Onafhankelijke audits met volledige toegang",
     "source": "ecsf",
     "locator": "§2, SOV-7",
     "nagelezen": false
    },
    {
     "id": "EMVI-5",
     "titel": "EMVI5: governance en transparantie",
     "source": "handreiking-cloud",
     "locator": "bijlage 11, EMVI5 Governance en transparantie",
     "nagelezen": false
    },
    {
     "id": "BIO-5.20.04",
     "titel": "Mogelijkheid voor een externe audit",
     "source": "bio2",
     "locator": "overheidsmaatregel 5.20.04",
     "nagelezen": false
    },
    {
     "id": "DORA-30-3E",
     "titel": "Onbeperkte rechten van toegang, inspectie en audit, ook door een derde",
     "source": "dora",
     "locator": "art. 30 lid 3 onder e",
     "nagelezen": false
    }
   ],
   "praktijk": [
    {
     "id": "VW-ARBIT-5-2",
     "soort": "contractclausule",
     "titel": "Kwaliteitsborging, informatieverstrekking en audits",
     "tekst": "Wederpartij stelt op verzoek van Opdrachtgever alle informatie ter beschikking die nodig is om aan te tonen dat de verplichtingen uit de Overeenkomst zijn en worden nagekomen.",
     "opdrachtgever": "ARBIT-2022",
     "aanbesteding": "",
     "document": "ARBIT-2022",
     "artikel": "5.2",
     "url": "https://wetten.overheid.nl/BWBR0047124/2022-09-10",
     "datum": "2022-09-10",
     "model": true,
     "let_op": null
    },
    {
     "id": "VW-ARBIT-5-3",
     "soort": "contractclausule",
     "titel": "Kwaliteitsborging, informatieverstrekking en audits",
     "tekst": "Opdrachtgever kan een audit (laten) uitvoeren als concrete omstandigheden daartoe aanleiding geven. Wederpartij verleent alle medewerking aan audits, waaronder begrepen audits bij personeel van Wederpartij, tenzij dit redelijkerwijs niet van haar kan worden verwacht.",
     "opdrachtgever": "ARBIT-2022",
     "aanbesteding": "",
     "document": "ARBIT-2022",
     "artikel": "5.3",
     "url": "https://wetten.overheid.nl/BWBR0047124/2022-09-10",
     "datum": "2022-09-10",
     "model": true,
     "let_op": null
    },
    {
     "id": "VW-ARBIT-5-5",
     "soort": "contractclausule",
     "titel": "Kwaliteitsborging, informatieverstrekking en audits",
     "tekst": "Opdrachtgever is steeds bevoegd om naar aanleiding van op grond van dit artikel verkregen informatie maatregelen voor te stellen. Wederpartij is gehouden aan die maatregelen in redelijkheid uitvoering te geven.",
     "opdrachtgever": "ARBIT-2022",
     "aanbesteding": "",
     "document": "ARBIT-2022",
     "artikel": "5.5",
     "url": "https://wetten.overheid.nl/BWBR0047124/2022-09-10",
     "datum": "2022-09-10",
     "model": true,
     "let_op": null
    },
    {
     "id": "VW-TN-410389-08",
     "soort": "eis",
     "titel": "",
     "tekst": "Na afsluiting van de overdracht zal door de opdrachtnemer worden aangetoond dat de databases geheel zijn geschoond (inclusief documentatie en dergelijke). De opdrachtnemer zal op geen enkele wijze gegevens of informatie achterhouden. Tot minimaal 12 (twaalf) maanden na afronding van de overdracht zal de opdrachtnemer de mogelijkheid geven aan de opdrachtgever, óf aan een door de opdrachtgever aangestelde externe auditor, een audit uit te voeren gericht op het volledig en juist overdragen en schonen van voornoemde informatie en documentatie. LET OP: deze audit betreft betreft uitsluitend een controle op het schonen/verwijderen van data en is een uitzondering op de reguliere auditbehoefte, die alleen tijdens de looptijd mag worden uitgevoerd.",
     "opdrachtgever": "Gemeente Purmerend",
     "aanbesteding": "SaaS BAG applicatie gemeente Purmerend",
     "document": "Bijlage 1B BAG voorziening - ICT inkoopvereisten 921380.xlsx",
     "artikel": "",
     "url": "https://www.tenderned.nl/aankondigingen/overzicht/410389",
     "datum": "2026-02-01",
     "model": false,
     "let_op": null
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
     "id": "FUNC-01",
     "titel": "Nieuwe functies met gegevensdeling staan standaard uit",
     "source": "vng-position-paper-digitale-autonomie",
     "locator": "Position paper digitale autonomie (okt 2025), §5 'Strategische keuzes'",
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
    },
    {
     "id": "CADA-AI",
     "titel": "Gegevens niet gebruikt om AI van een derde land te trainen",
     "source": "cada",
     "locator": "bijlage II, 2.1 (f)",
     "nagelezen": false
    },
    {
     "id": "ECSF-SOV3-AI",
     "titel": "AI-modellen en pipelines onder EU-controle",
     "source": "ecsf",
     "locator": "§2, SOV-3",
     "nagelezen": false
    }
   ],
   "praktijk": []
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
    },
    {
     "id": "ECSF-SOV1-ZEGGENSCHAP",
     "titel": "Zeggenschap binnen de EU en waarborgen tegen wijziging van zeggenschap",
     "source": "ecsf",
     "locator": "§2, SOV-1",
     "nagelezen": false
    },
    {
     "id": "BIO-5.23.01",
     "titel": "Clouddiensten: ontbindingsgronden en belangrijke wijzigingen bij de leverancier",
     "source": "bio2",
     "locator": "overheidsmaatregel 5.23.01",
     "nagelezen": false
    },
    {
     "id": "DORA-30-3B",
     "titel": "Melding van ontwikkelingen met materiële gevolgen",
     "source": "dora",
     "locator": "art. 30 lid 3 onder b",
     "nagelezen": false
    }
   ],
   "praktijk": [
    {
     "id": "VW-ARBIT-30-3",
     "soort": "contractclausule",
     "titel": "Ontbinding en opzegging",
     "tekst": "Opdrachtgever kan zonder voorafgaande aanmaning of ingebrekestelling met onmiddellijke ingang buiten rechte de Overeenkomst schriftelijk ontbinden, indien Wederpartij (voorlopige) surseance van betaling aanvraagt, Wederpartij zijn faillissement aanvraagt of in staat van faillissement wordt verklaard, de onderneming van Wederpartij wordt ontbonden, Wederpartij zijn onderneming staakt, sprake is van een ingrijpende wijziging in de zeggenschap over de activiteiten van de onderneming van Wederpartij, op een aanmerkelijk deel van het vermogen van Wederpartij beslag wordt gelegd of Wederpartij anderszins niet langer in staat moet worden geacht de verplichtingen uit de Overeenkomst na te komen. Deze bevoegdheid geldt ook indien zich gedurende de looptijd van de Overeenkomst ten aanzien van Wederpartij uitsluitingsgronden voordoen als bedoeld in artikel 2.86 van de Aanbestedingswet 2012.",
     "opdrachtgever": "ARBIT-2022",
     "aanbesteding": "",
     "document": "ARBIT-2022",
     "artikel": "30.3",
     "url": "https://wetten.overheid.nl/BWBR0047124/2022-09-10",
     "datum": "2022-09-10",
     "model": true,
     "let_op": null
    },
    {
     "id": "VW-ARVODI-21-3",
     "soort": "contractclausule",
     "titel": "Ontbinding en opzegging",
     "tekst": "Opdrachtgever kan zonder voorafgaande aanmaning of ingebrekestelling met onmiddellijke ingang buiten rechte de Overeenkomst schriftelijk of per e-mail ontbinden, als: a. Opdrachtnemer (voorlopige) surseance van betaling aanvraagt of Opdrachtnemer (voorlopige) surseance van betaling wordt verleend, b. Opdrachtnemer faillissement aanvraagt of in staat van faillissement wordt verklaard, c. de onderneming van Opdrachtnemer wordt ontbonden, Opdrachtnemer diens onderneming staakt, of sprake is van een ingrijpende wijziging in de zeggenschap over de activiteiten van de onderneming van Opdrachtnemer, waaronder een fusie of splitsing, d. op een aanmerkelijk deel van het vermogen van Opdrachtnemer beslag wordt gelegd, of e. Opdrachtnemer door andere omstandigheden niet langer in staat wordt geacht de verplichtingen uit de Overeenkomst na te kunnen komen. Opdrachtgever hoeft in al die gevallen geen schadevergoeding te betalen. Deze bevoegdheid geldt ook als zich gedurende de looptijd van de Overeenkomst verplichte uitsluitingsgronden voordoen als bedoeld in de aanbestedingswet- en regelgeving. Dit geldt ook als er facultatieve uitsluitingsgronden in de aanbestedingsstukken van toepassing zijn verklaard.",
     "opdrachtgever": "ARVODI-2025",
     "aanbesteding": "",
     "document": "ARVODI-2025",
     "artikel": "21.3",
     "url": "https://wetten.overheid.nl/BWBR0050901/2025-03-29",
     "datum": "2025-03-29",
     "model": true,
     "let_op": null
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
     "tekst": "De inschrijver geeft per schakel in de keten (eigen organisatie, moeder, hosting, platform, support) aan onder welk recht die valt, welke wetgeving van buiten de EER toegang tot gegevens kan afdwingen, en of die wetgeving verplicht kwetsbaarheden te melden aan autoriteiten van buiten de EER voordat ze bekend zijn."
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
    },
    {
     "id": "CADA-KWETSBAARHEDEN",
     "titel": "Geen plicht om kwetsbaarheden eerst aan autoriteiten van een derde land te melden",
     "source": "cada",
     "locator": "bijlage II, 1.1 (g); 2.1 (i) iii",
     "nagelezen": false
    },
    {
     "id": "ECSF-SOV2-EXTRATERRITORIAAL",
     "titel": "Blootstelling aan niet-EU-wetten met extraterritoriale werking",
     "source": "ecsf",
     "locator": "§2, SOV-2",
     "nagelezen": false
    },
    {
     "id": "ECSF-SOV4-ONDERAANNEMERS",
     "titel": "Locatie en zeggenschap van kritieke onderaannemers",
     "source": "ecsf",
     "locator": "§2, SOV-4",
     "nagelezen": false
    },
    {
     "id": "ECSF-SOV5-HARDWARE",
     "titel": "Herkomst van hardware en jurisdictie van firmware",
     "source": "ecsf",
     "locator": "§2, SOV-5",
     "nagelezen": false
    },
    {
     "id": "ECSF-SOV7-MELDINGEN",
     "titel": "Meldingen van lekken en kwetsbaarheden volgens EU-regels",
     "source": "ecsf",
     "locator": "§2, SOV-7",
     "nagelezen": false
    },
    {
     "id": "GEMMA-S1-EU",
     "titel": "S1: hardware, software en beheer binnen EU- of nationale controle",
     "source": "gemma",
     "locator": "S1 Hoog geclassificeerd (VNG Handreiking cloud, bijlage 8)",
     "nagelezen": false
    }
   ],
   "praktijk": [
    {
     "id": "VW-TN-343710-03",
     "soort": "eis",
     "titel": "Risicoanalyse bij wetgeving van buiten de EER",
     "tekst": "Wanneer bedrijfsonderdelen onderhevig zijn aan wet- en regelgeving uit landen buiten de EER c.q. landen waarover de Europese Commissie geen positief adequaatheidsbesluit heeft genomen, heeft Dienstverlener daarvoor een risicoanalyse uitgevoerd t.a.v. de risico's voor de rechten en vrijheden van betrokkenen waarvan gegevens worden verwerkt in de voorziening en neemt Dienstverlener in overleg met de opdrachtgever passende maatregelen getroffen om deze risico's te mitigeren.",
     "opdrachtgever": "Belastingsamenwerking voor Gemeenten en Waterschappen (BsGW)",
     "aanbesteding": "Hosting, storage en kantoorinfrastructuur voor Belastingsamenwerking Gemeenten en Waterschappen (BsGW)",
     "document": "Bijlage D1 - Programma van Eisen en Wensen - Onderdeel 1 Hosting en Storage.xlsx",
     "artikel": "",
     "url": "https://www.tenderned.nl/aankondigingen/overzicht/343710",
     "datum": "2024-07-18",
     "model": false,
     "let_op": null
    },
    {
     "id": "VW-TN-427069-02",
     "soort": "eis",
     "titel": "Subverwerkers, hostinglocaties en EU/EER-jurisdictie",
     "tekst": "Opdrachtnemer verstrekt en actualiseert een overzicht van alle subverwerkers, hun rol en de gebruikte hostinglocaties. Data wordt uitsluitend opgeslagen en verwerkt binnen de EU/EER en valt niet onder jurisdictie buiten de EU/EER, tenzij Opdrachtgever vooraf schriftelijk anders instemt.",
     "opdrachtgever": "Gemeenschappelijke Regeling Belastingsamenwerking SaBeWa Zeeland",
     "aanbesteding": "Beeldmateriaal  Sabewa Zeeland en deelnemende gemeenten",
     "document": "Bijlage 06 Programma van Eisen.xlsx",
     "artikel": "",
     "url": "https://www.tenderned.nl/aankondigingen/overzicht/427069",
     "datum": "2026-05-31",
     "model": false,
     "let_op": "Combineert subverwerkers, locatie en jurisdictie in één eis. Dit advies scheidt ze, zodat elk onderdeel een eigen toets en beslissing heeft."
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
     "tekst": "Gunningscriterium: hoe goed is de dienst afgeschermd tegen toegang onder recht van buiten de EER? Beoordeeld op functionele maatregelen (zeggenschap, beheer, sleutels, juridische structuur), niet op de nationaliteit van de inschrijver."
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
    },
    {
     "id": "CADA-L1-VESTIGING",
     "titel": "Aanbieder (en vanaf niveau 2 de onderaannemers) gevestigd in de EU",
     "source": "cada",
     "locator": "bijlage II, 1.1 (a); 2.1 (a)",
     "nagelezen": false
    },
    {
     "id": "CADA-DERDELANDCONTROLE",
     "titel": "Maatregelen tegen zeggenschap van een derde land: toegang, continuïteit, sancties",
     "source": "cada",
     "locator": "bijlage II, 2.1 (g) i-iv",
     "nagelezen": false
    },
    {
     "id": "CADA-SCHEIDING",
     "titel": "Scheiding tussen de EU-moeder en dochters buiten de EU",
     "source": "cada",
     "locator": "bijlage II, 2.1 (k)",
     "nagelezen": false
    },
    {
     "id": "ECSF-SOV2-EXTRATERRITORIAAL",
     "titel": "Blootstelling aan niet-EU-wetten met extraterritoriale werking",
     "source": "ecsf",
     "locator": "§2, SOV-2",
     "nagelezen": false
    },
    {
     "id": "GEMMA-S2-AFSCHERMING",
     "titel": "S2: juridische afscherming tegen extraterritoriale claims",
     "source": "gemma",
     "locator": "S2 Soevereine overheidscloud (VNG Handreiking cloud, bijlage 8)",
     "nagelezen": false
    },
    {
     "id": "EMVI-3",
     "titel": "EMVI3: juridische soevereiniteit",
     "source": "handreiking-cloud",
     "locator": "bijlage 11, EMVI3 Juridische soevereiniteit",
     "nagelezen": false
    },
    {
     "id": "ES-I-JURISDICTIE",
     "titel": "Moederbedrijf in de EU als selectiecriterium (pass/fail)",
     "source": "eurostack-buy-european",
     "locator": "Framework, §2 dimensie I en §5 stap 1",
     "nagelezen": false
    }
   ],
   "praktijk": [
    {
     "id": "VW-TN-440652-02",
     "soort": "gunningscriterium",
     "titel": "Groeipad naar een autonome oplossing",
     "tekst": "A. Beschrijf uw mogelijkheden en groeipad om een geheel autonome oplossing te creëren (hieronder verstaan wij bijvoorbeeld een oplossing die diensten van die volledig onder Europese jurisdictie opereren, ook al zijn die aangeboden in de vorm van een 'soevereine' cloud). B. Beschrijf op welke wijze beheerrechten binnen uw organisatie zijn ingericht voor de aangeboden ICT-prestatie. C. Beschrijf op welke wijze uw organisatie Opdrachtgever vooraf informeert over wijzigingen in de keten van subverwerkers en ketenpartijen.",
     "opdrachtgever": "Gemeente Den Helder",
     "aanbesteding": "Datafundament gemeente Den Helder",
     "document": "Offerteaanvraag Datafundament Den Helder.pdf",
     "artikel": "",
     "url": "https://www.tenderned.nl/aankondigingen/overzicht/440652",
     "datum": "2026-09-20",
     "model": false,
     "let_op": "Als gunningscriterium: sluit aan bij dit advies. Let op dat de beoordeling over functionele maatregelen gaat en niet over de herkomst van de inschrijver."
    },
    {
     "id": "VW-TN-451800-02",
     "soort": "eis",
     "titel": "Volledig soeverein functioneren",
     "tekst": "De applicatie en de bijbehorende data moeten volledig soeverein kunnen functioneren. Dit houdt in dat de opdrachtgever te allen tijde de volledige juridische, organisatorische en technische controle behoudt over alle data, metadata en de software. De oplossing dient vrij te zijn van extraterritoriale claims en mag geen technische of operationele barrières bevatten (vendor lock-in) die een migratie naar een andere infrastructuur of leverancier belemmeren.",
     "opdrachtgever": "Gemeente Montfoort",
     "aanbesteding": "Gemeente Montfoort - Financieel Systeem",
     "document": "Bijlage A - Programma van Eisen.docx",
     "artikel": "",
     "url": "https://www.tenderned.nl/aankondigingen/overzicht/451800",
     "datum": "2026-12-02",
     "model": false,
     "let_op": "Hier als eis geformuleerd en niet toetsbaar zonder naar herkomst te kijken ('vrij van extraterritoriale claims'). Dit advies maakt er een gunningscriterium van op functionele maatregelen, en bij een hoog risico een eis voor beheer vanuit de EER."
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
     "tekst": "Op de overeenkomst is Nederlands recht van toepassing; geschillen worden voorgelegd aan de bevoegde Nederlandse rechter. Algemene voorwaarden van opdrachtnemer zijn niet van toepassing."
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
     "waarom": "Het recht van het contract bepaalt waar je je recht haalt (DICTU 5.1.3). Standaard bij iedere aanbesteding, maar bij leveranciersvoorwaarden van buiten de EER geen vanzelfsprekendheid."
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
    },
    {
     "id": "ECSF-SOV2-RECHT",
     "titel": "Recht dat geldt voor de aanbieder en het contract",
     "source": "ecsf",
     "locator": "§2, SOV-2",
     "nagelezen": false
    },
    {
     "id": "BIO-5.20.02",
     "titel": "Algemene voorwaarden van de leverancier uitsluiten",
     "source": "bio2",
     "locator": "overheidsmaatregel 5.20.02",
     "nagelezen": false
    }
   ],
   "praktijk": [
    {
     "id": "VW-ARVODI-32-2",
     "soort": "contractclausule",
     "titel": "Geschillen en toepasselijk recht",
     "tekst": "Op de Overeenkomst is uitsluitend Nederlands recht van toepassing.",
     "opdrachtgever": "ARVODI-2025",
     "aanbesteding": "",
     "document": "ARVODI-2025",
     "artikel": "32.2",
     "url": "https://wetten.overheid.nl/BWBR0050901/2025-03-29",
     "datum": "2025-03-29",
     "model": true,
     "let_op": null
    },
    {
     "id": "VW-ARBIT-37-2",
     "soort": "contractclausule",
     "titel": "Geschillen en toepasselijk recht",
     "tekst": "Op de Overeenkomst is Nederlands recht van toepassing met uitdrukkelijke uitsluiting van regels van internationaal privaatrecht waaronder het Weens Koopverdrag.",
     "opdrachtgever": "ARBIT-2022",
     "aanbesteding": "",
     "document": "ARBIT-2022",
     "artikel": "37.2",
     "url": "https://wetten.overheid.nl/BWBR0047124/2022-09-10",
     "datum": "2022-09-10",
     "model": true,
     "let_op": null
    }
   ]
  },
  "B-RESTRISICO": {
   "titel": "Vóór publicatie: afweging van het jurisdictierisico vastleggen",
   "v": [
    "V2"
   ],
   "varianten": {
    "melding": {
     "label": "motivering en melding aan CIO Rijk",
     "vorm": "voorbereiding",
     "tekst": "Het rijksbrede cloudbeleid raadt af om voor het primaire proces van een vitale aanbieder of essentiële entiteit een aanbieder te kiezen die (deels) onder recht van buiten de EU of de EER valt (§4.3). Leg vóór publicatie vast of je zo'n aanbieder toelaat. Doe je dat, dan wijk je af van het beleid: meld dat vooraf, in overleg met het kerndepartement, aan CIO Rijk (§2.1), met een risicoanalyse waarin het restrisico formeel is geaccepteerd (§3.1).",
     "wie": "Proceseigenaar en CISO; de melding gaat naar de CIO Rijk",
     "wanneer": "Vóór publicatie, bij het vaststellen van de inkoopstrategie"
    },
    "motivering": {
     "label": "met motivering (kritiek proces)",
     "vorm": "voorbereiding",
     "tekst": "Leg vóór publicatie vast welk restrisico van toegang onder niet-EU-recht je accepteert, waarom, en welke maatregelen je vraagt. Bij een kritiek proces of BBN3: motiveer waarom een aanbieder onder niet-EU-recht aanvaardbaar is, en of er een Europees alternatief is (rijksbeleid §4.3; VNG G16).",
     "wie": "Proceseigenaar, met CISO en privacy officer",
     "wanneer": "Vóór publicatie, bij het vaststellen van de inkoopstrategie"
    },
    "afweging": {
     "label": "afweging restrisico",
     "vorm": "voorbereiding",
     "tekst": "Leg vóór publicatie vast welk restrisico van toegang onder niet-EU-recht je accepteert en welke functionele maatregelen je daarom vraagt (rijksbeleid §3.1).",
     "wie": "Proceseigenaar, met CISO en privacy officer",
     "wanneer": "Vóór publicatie, bij het vaststellen van de inkoopstrategie"
    }
   },
   "regels": [
    {
     "als": {
      "organisatie": "rijk",
      "niet_eu_markt": true,
      "kritiek_proces": true
     },
     "dan": "melding",
     "waarom": "Rijksdienst, kritiek proces en aanbieders onder niet-EU-recht in de markt: het cloudbeleid is voor jou verplicht, dus een niet-EU-aanbieder toelaten is een afwijking die je vooraf meldt."
    },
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
    },
    {
     "id": "CADA-29",
     "titel": "Risicobeoordeling: welk assurance level is per activiteit nodig?",
     "source": "cada",
     "locator": "art. 29",
     "nagelezen": false
    },
    {
     "id": "CADA-30",
     "titel": "Minimaal assurance level 1; bij relevantie voor de openbare orde niveau 2 tot 4",
     "source": "cada",
     "locator": "art. 30",
     "nagelezen": false
    },
    {
     "id": "GEMMA-S4-RISICO",
     "titel": "S4: jurisdictierisico (R3) expliciet accepteren",
     "source": "gemma",
     "locator": "S4 Marktcloud (VNG Handreiking cloud, bijlage 8)",
     "nagelezen": false
    },
    {
     "id": "RCB-3.1",
     "titel": "Risicoanalyse vooraf; restrisico formeel accepteren",
     "source": "rijks-cloudbeleid",
     "locator": "§3.1 Risicoafweging",
     "nagelezen": false
    },
    {
     "id": "RCB-DTIA",
     "titel": "DTIA bij doorgifte naar een land zonder adequaatheidsbesluit",
     "source": "rijks-cloudbeleid",
     "locator": "§3.1 Risicoafweging (DPIA en DTIA)",
     "nagelezen": false
    },
    {
     "id": "RCB-2.1-AFWIJKEN",
     "titel": "Afwijken van het cloudbeleid vooraf melden aan CIO Rijk (rijksdienst)",
     "source": "rijks-cloudbeleid",
     "locator": "§2.1 Eigen beleid",
     "nagelezen": false
    },
    {
     "id": "RCB-4.3-ESSENTIEEL",
     "titel": "Publieke cloud van niet-EU-aanbieders afgeraden voor onder meer essentiële entiteiten (Cbw)",
     "source": "rijks-cloudbeleid",
     "locator": "§4.3 Kritieke of essentiële entiteiten",
     "nagelezen": false
    },
    {
     "id": "RCB-4.6-BIJZONDER",
     "titel": "Bijzondere persoonsgegevens bij voorkeur niet in de publieke cloud",
     "source": "rijks-cloudbeleid",
     "locator": "§4.6 Opslag en verwerking van belangrijke gegevens",
     "nagelezen": false
    },
    {
     "id": "RCB-5.2-GERUBRICEERD",
     "titel": "Geen publieke cloud voor staatsgeheimen en TBB 1-3",
     "source": "rijks-cloudbeleid",
     "locator": "§5.2 Gerubriceerde data",
     "nagelezen": false
    },
    {
     "id": "DPIA-DOORGIFTE",
     "titel": "DPIA beschrijft doorgifte buiten de EER en de risico's",
     "source": "dpia-framework",
     "locator": "3.8 Verwerkingslocaties",
     "nagelezen": false
    }
   ],
   "praktijk": []
  },
  "B-DIFFERENTIATIE": {
   "titel": "Vóór publicatie: kiezen hoe je zware eisen toepast bij processen van verschillende zwaarte",
   "v": [
    "V1",
    "V2",
    "V3",
    "V4",
    "V5"
   ],
   "varianten": {
    "zwaar": {
     "label": "zware eisen: voor alles, per onderdeel of per perceel",
     "vorm": "voorbereiding",
     "tekst": "Je hebt de vragen beantwoord voor het zwaarste proces, en dat leidt tot zware eisen. Beslis vóór publicatie hoe je die toepast: (1) voor de hele dienst: het eenvoudigst, maar mogelijk disproportioneel voor de lichtere processen; (2) alleen voor de gegevens en functies van het zware proces, in één contract: dan moet de leverancier dat aantoonbaar kunnen scheiden; of (3) in een apart perceel. Gedeelde functies, zoals identiteit en toegang, sleutelbeheer, logging, back-up en e-mail, krijgen de zwaarte van het zwaarste proces dat ze gebruikt (SVB, Handreiking Soevereiniteitsprofielen §2.3 en §2.4).",
     "wie": "Eigenaren van de betrokken processen, met inkoop en CISO",
     "wanneer": "Vóór publicatie, bij het vaststellen van de inkoopstrategie en de percelen"
    },
    "vastleggen": {
     "label": "vastleggen voor welk proces het advies geldt",
     "vorm": "voorbereiding",
     "tekst": "Leg vast voor welk proces je de vragen hebt beantwoord, en waarom de andere processen niet zwaarder wegen. Komt er later een zwaarder proces bij op deze dienst, bekijk het advies dan opnieuw (SVB, Handreiking Soevereiniteitsprofielen §2.3).",
     "wie": "Eigenaren van de betrokken processen",
     "wanneer": "Vóór publicatie, in de inkoopstrategie"
    }
   },
   "regels": [
    {
     "als": {
      "processen_verschillend": true,
      "hoog_risico": true
     },
     "dan": "zwaar",
     "waarom": "Processen van verschillende zwaarte en zware eisen: de SVB beoordeelt onderdelen afzonderlijk, zodat niet alles zwaar wordt door één proces, en zware onderdelen niet worden weggemiddeld."
    },
    {
     "als": {
      "processen_verschillend": true
     },
     "dan": "vastleggen",
     "waarom": "Processen van verschillende zwaarte, maar geen zware eisen: leg vast voor welk proces het advies geldt."
    }
   ],
   "anders": "Eén soort proces, of processen van gelijke zwaarte: het advies geldt voor de hele dienst.",
   "gibit": null,
   "passages": [
    {
     "id": "",
     "titel": "",
     "nagelezen": true,
     "source": "svb-handreiking-profielen",
     "locator": "§2.3 (workloads en componenten afzonderlijk duiden) en §2.4"
    }
   ],
   "praktijk": []
  },
  "B-AFBAKENING": {
   "titel": "Afbakening: voor welke processen de dienst is, en welke eisen per proces gelden",
   "v": [
    "V1",
    "V2",
    "V3",
    "V4",
    "V5"
   ],
   "varianten": {
    "afbakening": {
     "label": "processen en hun classificatie",
     "vorm": "eis",
     "tekst": "Opdrachtgever gebruikt de dienst voor deze processen: [processen]. In bijlage [nummer] staat per proces de classificatie (proceskritikaliteit, BIV en SEAL-niveau). Een eis in dit programma die een proces noemt, geldt alleen voor de gegevens en functies van dat proces; de andere eisen gelden voor de hele dienst."
    }
   },
   "regels": [
    {
     "als": {
      "processen_verschillend": true
     },
     "dan": "afbakening",
     "waarom": "Processen van verschillende zwaarte: de inschrijver moet weten welke eisen voor welk deel gelden, anders kan hij er niet op inschrijven en kun je ze niet afdwingen."
    }
   ],
   "anders": "Eén soort proces: alle eisen gelden voor de hele dienst.",
   "gibit": null,
   "passages": [
    {
     "id": "",
     "titel": "",
     "nagelezen": true,
     "source": "svb-handreiking-profielen",
     "locator": "§2.3 (workloads en componenten afzonderlijk duiden) en §2.4"
    }
   ],
   "praktijk": []
  },
  "B-SCHEIDING": {
   "titel": "Zwaardere maatregelen alleen waar nodig: het zware proces gescheiden houden",
   "v": [
    "V1",
    "V3",
    "V5"
   ],
   "varianten": {
    "eis": {
     "label": "scheiding als eis",
     "vorm": "eis",
     "tekst": "Opdrachtnemer houdt de gegevens en functies van [het zwaarste proces] aantoonbaar gescheiden van de rest van de dienst: een eigen omgeving of tenant, eigen sleutels, en eigen logging en back-up. De eisen voor dat proces gelden voor dat gescheiden deel. Opdrachtnemer beschrijft in de inschrijving hoe de scheiding werkt en hoe hij die aantoont."
    },
    "gunning": {
     "label": "scheiding als gunningscriterium",
     "vorm": "gunningscriterium",
     "tekst": "Gunningscriterium: hoe goed kan de inschrijver de zwaardere maatregelen alleen toepassen op de gegevens en functies van [het zwaarste proces]? Beoordeeld op: scheiding van omgeving, sleutels, logging en back-up, en hoe gedeelde functies (identiteit en toegang, sleutelbeheer, logging, back-up) het zwaarste niveau volgen."
    }
   },
   "regels": [
    {
     "als": {
      "dienstmodel": [
       "saas",
       "platform",
       "beheer"
      ],
      "processen_verschillend": true,
      "seal": "SEAL-4"
     },
     "dan": "eis",
     "waarom": "SEAL-4 (SVB-profiel C) is selectief: het geldt voor de onderdelen die het nodig hebben, en dan moet de scheiding aantoonbaar zijn (SVB C-OS-01)."
    },
    {
     "als": {
      "dienstmodel": [
       "saas",
       "platform",
       "beheer"
      ],
      "processen_verschillend": true,
      "hoog_risico": true
     },
     "dan": "gunning",
     "waarom": "Zware eisen voor een deel van de processen: beloon de inschrijver die ze gericht kan toepassen, zodat de lichtere processen niet onnodig zwaar worden."
    }
   ],
   "anders": "Eén soort proces, geen zware eisen, of licenties: de leverancier draait dan geen omgeving die hij kan scheiden.",
   "gibit": null,
   "passages": [
    {
     "id": "",
     "titel": "",
     "nagelezen": true,
     "source": "svb-handreiking-profielen",
     "locator": "§2.3 (workloads en componenten afzonderlijk duiden) en §2.4"
    },
    {
     "id": "",
     "titel": "",
     "nagelezen": true,
     "source": "svb-maatregelenbibliotheek",
     "locator": "C-OS-01 (vereiste mate van scheiding bij profiel C) en B-DS-06 (scheiding van datasets waar gevoeligheid dat vereist)"
    }
   ],
   "praktijk": []
  },
  "B-HERCLASSIFICATIE": {
   "titel": "Als het gebruik zwaarder wordt: de eisen van het zwaardere niveau gaan gelden",
   "v": [
    "V1",
    "V3",
    "V5"
   ],
   "varianten": {
    "contract": {
     "label": "herclassificatie in de overeenkomst",
     "vorm": "contract",
     "tekst": "Gaat opdrachtgever de dienst gebruiken voor een proces met een zwaardere classificatie, of wordt een proces zwaarder geclassificeerd, dan gelden voor de gegevens en functies van dat proces de eisen van dat niveau. Opdrachtnemer werkt mee aan de herbeoordeling en past de maatregelen toe tegen de voorwaarden en tarieven in bijlage [nummer]. Gedeelde functies (identiteit en toegang, sleutelbeheer, logging, back-up) volgen steeds het zwaarste proces dat ze gebruikt."
    }
   },
   "regels": [
    {
     "als": {
      "processen_verschillend": true
     },
     "dan": "contract",
     "waarom": "Processen van verschillende zwaarte: het advies is afgestemd op het huidige gebruik. Komt er een zwaarder proces bij, dan moeten de eisen meegroeien zonder nieuwe aanbesteding."
    }
   ],
   "anders": "Eén soort proces: valt onder de gewone wijzigingsafspraken.",
   "gibit": null,
   "passages": [
    {
     "id": "",
     "titel": "",
     "nagelezen": true,
     "source": "svb-handreiking-profielen",
     "locator": "§2.3 (workloads en componenten afzonderlijk duiden) en §2.4"
    },
    {
     "id": "",
     "titel": "",
     "nagelezen": true,
     "source": "svb-maatregelenbibliotheek",
     "locator": "B-DS-10 (classificatie gekoppeld aan de workload-risicoanalyse; wijzigingen beheerst en herleidbaar). Het mechanisme in de overeenkomst is een keuze van het team."
    }
   ],
   "praktijk": []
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
     "id": "LOOP-01",
     "titel": "Korte looptijd bij weinig alternatieven",
     "source": "quickscan-soevereiniteit",
     "locator": "VNG, 'Digitale autonomie: wat kunnen gemeenten nu al doen?' (8 juli 2026), onder 'Gebruik inkoop als strategisch instrument'",
     "nagelezen": true
    },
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
    },
    {
     "id": "TZ-LOCKIN",
     "titel": "Bij elke aanvullende clouddienst het lock-inrisico expliciet meewegen",
     "source": "toezichthouders-digitale-autonomie",
     "locator": "Aanbevelingen",
     "nagelezen": false
    }
   ],
   "praktijk": []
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
    },
    {
     "id": "WET-ARCH-01",
     "titel": "Gegevens blijven toegankelijk en duurzaam te bewaren",
     "source": "archiefwet",
     "locator": "art. 3",
     "nagelezen": false
    },
    {
     "id": "DORA-30-2D",
     "titel": "Toegang, herstel en teruggave van gegevens, ook bij insolventie of beëindiging",
     "source": "dora",
     "locator": "art. 30 lid 2 onder d",
     "nagelezen": false
    },
    {
     "id": "WET-WOO-6.1",
     "titel": "Digitale documenten duurzaam toegankelijk",
     "source": "woo",
     "locator": "art. 6.1",
     "nagelezen": false
    }
   ],
   "praktijk": [
    {
     "id": "VW-TN-451800-04",
     "soort": "eis",
     "titel": "Geautomatiseerde data-export via open standaarden",
     "tekst": "Opdrachtnemer moet de opdrachtgever de mogelijkheid bieden alle gegevens die worden bewaard in de SaaS-applicatie geautomatiseerd, middels standaard functionaliteit (dus geen aanvullend maatwerk) en zonder tussenkomst van de aanbieder te kunnen ophalen gebruikmakend van open standaarden. (zie https://www.forumstandaardisatie.nl/open-standaarden) De actualiteit van deze beschikbaar gestelde gegevens komt overeen met de actualiteit van de gegevens in de brondatabase van de leverancier.",
     "opdrachtgever": "Gemeente Montfoort",
     "aanbesteding": "Gemeente Montfoort - Financieel Systeem",
     "document": "Bijlage A - Programma van Eisen.docx",
     "artikel": "",
     "url": "https://www.tenderned.nl/aankondigingen/overzicht/451800",
     "datum": "2026-12-02",
     "model": false,
     "let_op": null
    },
    {
     "id": "VW-ARBIT-32-3",
     "soort": "contractclausule",
     "titel": "Exitclausule",
     "tekst": "Na afloop van de Overeenkomst retourneert of vernietigt Wederpartij, dit naar keuze van Opdrachtgever, onverwijld alle haar door Opdrachtgever ter hand gestelde documenten, boeken, bescheiden en andere zaken (waaronder begrepen gegevensdragers). Wederpartij informeert Opdrachtgever indien wettelijke voorschriften het onverwijld vernietigen naar haar mening verhinderen.",
     "opdrachtgever": "ARBIT-2022",
     "aanbesteding": "",
     "document": "ARBIT-2022",
     "artikel": "32.3",
     "url": "https://wetten.overheid.nl/BWBR0047124/2022-09-10",
     "datum": "2022-09-10",
     "model": true,
     "let_op": null
    },
    {
     "id": "VW-ARBIT-32-4",
     "soort": "contractclausule",
     "titel": "Exitclausule",
     "tekst": "Na afloop van de Overeenkomst retourneert of wist Wederpartij, dit naar keuze van Opdrachtgever, onverwijld alle haar door Opdrachtgever verstrekte, en op basis daarvan in opdracht van Opdrachtgever, gegenereerde gegevens, inclusief persoonsgegevens. Wederpartij zorgt ervoor dat, vanaf het door Opdrachtgever bepaalde moment en, indien toepasselijk, niet eerder dan na retournering, deze gegevens van haar systemen en systemen van haar onderaannemers worden gewist (inclusief verwijderen van kopieën). Wederpartij informeert Opdrachtgever indien wettelijke voorschriften het onverwijld wissen naar haar mening verhinderen.",
     "opdrachtgever": "ARBIT-2022",
     "aanbesteding": "",
     "document": "ARBIT-2022",
     "artikel": "32.4",
     "url": "https://wetten.overheid.nl/BWBR0047124/2022-09-10",
     "datum": "2022-09-10",
     "model": true,
     "let_op": null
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
    },
    {
     "id": "ECSF-SOV6-STANDAARDEN",
     "titel": "Gedocumenteerde, niet-propriëtaire API's en protocollen, open standaarden",
     "source": "ecsf",
     "locator": "§2, SOV-6",
     "nagelezen": false
    },
    {
     "id": "GEMMA-S3-STANDAARDEN",
     "titel": "S3: open standaarden aanbevolen",
     "source": "gemma",
     "locator": "S3 EU/NL cloud met eisen (VNG Handreiking cloud, bijlage 8)",
     "nagelezen": false
    },
    {
     "id": "NORA-NAP07",
     "titel": "Modulair, met minimale externe koppelingen",
     "source": "nora",
     "locator": "NAP07 Bouw diensten modulair op",
     "nagelezen": false
    },
    {
     "id": "NORA-NAP08",
     "titel": "Standaardiseer waar mogelijk",
     "source": "nora",
     "locator": "NAP08 Standaardiseer waar mogelijk",
     "nagelezen": false
    },
    {
     "id": "ES-II-TECHNISCH",
     "titel": "Open standaarden en overwegend open source",
     "source": "eurostack-buy-european",
     "locator": "Framework, §2 dimensie II",
     "nagelezen": false
    },
    {
     "id": "TZ-AANBESTEDING",
     "titel": "Concrete eisen in aanbesteding: datalocatie, open standaarden, interoperabiliteit, exit, lock-in",
     "source": "toezichthouders-digitale-autonomie",
     "locator": "Aanbevelingen; 'Neem digitale autonomie mee in aanbesteding en inkoop'",
     "nagelezen": false
    },
    {
     "id": "VNG-PP-OPEN",
     "titel": "Gezamenlijk inkopen van open source, met open standaarden",
     "source": "vng-position-paper-digitale-autonomie",
     "locator": "Kernboodschappen",
     "nagelezen": false
    }
   ],
   "praktijk": [
    {
     "id": "VW-TN-440652-E44",
     "soort": "eis",
     "titel": "Open standaarden van Forum Standaardisatie",
     "tekst": "De Opdrachtnemer past de relevante open standaarden van Forum Standaardisatie toe volgens het geldende ‘’pas toe of leg uit’’-regime.",
     "opdrachtgever": "Gemeente Den Helder",
     "aanbesteding": "Datafundament gemeente Den Helder",
     "document": "Bijlage 6 Programma van Eisen Datafundament.pdf",
     "artikel": "E44",
     "url": "https://www.tenderned.nl/aankondigingen/overzicht/440652",
     "datum": "2026-09-20",
     "model": false,
     "let_op": null
    },
    {
     "id": "VW-TN-451800-05",
     "soort": "eis",
     "titel": "'Pas toe of leg uit'-lijst",
     "tekst": "Binnen de architectuur van opdrachtgever wordt gebruik gemaakt van de 'Pas toe of leg uit'-lijst van het forum standaardisatie (zie https://www.forumstandaardisatie.nl/open-standaarden/verplicht). Voor zover voor de SaaS-applicatie van toepassing is, dient te worden voldaan aan deze standaarden.",
     "opdrachtgever": "Gemeente Montfoort",
     "aanbesteding": "Gemeente Montfoort - Financieel Systeem",
     "document": "Bijlage A - Programma van Eisen.docx",
     "artikel": "",
     "url": "https://www.tenderned.nl/aankondigingen/overzicht/451800",
     "datum": "2026-12-02",
     "model": false,
     "let_op": null
    },
    {
     "id": "VW-TN-412980-01",
     "soort": "eis",
     "titel": "Open standaarden van de 'pas toe of leg uit'-lijst",
     "tekst": "De applicatie moet voldoen aan de relevante open standaarden zoals opgenomen op de 'pas toe of leg uit'-lijst van het Forum Standaardisatie (https://www.forumstandaardisatie.nl/).",
     "opdrachtgever": "Gemeente Zevenaar",
     "aanbesteding": "Applicatie Schuldhulpverlening  ",
     "document": "Bijlage A - Programma van eisen en wensen schuldhulpverleningsapplicatie_definitief.xlsx",
     "artikel": "",
     "url": "https://www.tenderned.nl/aankondigingen/overzicht/412980",
     "datum": "2026-02-21",
     "model": false,
     "let_op": null
    },
    {
     "id": "VW-TN-410389-01",
     "soort": "eis",
     "titel": "",
     "tekst": "Oplossing voldoet aan de vereisten van forum standaardisatie gedurende de looptijd van het contract. Daarbij geldt dat opdrachtgever behoort tot een overheidsorganisatie en daardoor alle normen gezien moeten worden als 'pas toe'",
     "opdrachtgever": "Gemeente Purmerend",
     "aanbesteding": "SaaS BAG applicatie gemeente Purmerend",
     "document": "Bijlage 1B BAG voorziening - ICT inkoopvereisten 921380.xlsx",
     "artikel": "",
     "url": "https://www.tenderned.nl/aankondigingen/overzicht/410389",
     "datum": "2026-02-01",
     "model": false,
     "let_op": null
    },
    {
     "id": "VW-TN-440652-01",
     "soort": "eis",
     "titel": "Ontsluiting via standaard API's",
     "tekst": "Gegevens worden ontsloten via standaard API’s of andere gangbare uitwisselstandaarden zoals benoemd op Forum Standaardisatie.",
     "opdrachtgever": "Gemeente Den Helder",
     "aanbesteding": "Datafundament gemeente Den Helder",
     "document": "Bijlage 6 Programma van Eisen Datafundament.pdf",
     "artikel": "",
     "url": "https://www.tenderned.nl/aankondigingen/overzicht/440652",
     "datum": "2026-09-20",
     "model": false,
     "let_op": null
    },
    {
     "id": "VW-TN-343710-02",
     "soort": "eis",
     "titel": "Interoperabiliteit en portabiliteit",
     "tekst": "De diensten van Dienstverlener zijn bruikbaar (interoperabiliteit) op verschillende IT platforms en kunnen met standaarden verschillende IT-platforms met elkaar verbinden en data overdragen (portabiliteit) naar andere Dienstverleners/cloud service providers.",
     "opdrachtgever": "Belastingsamenwerking voor Gemeenten en Waterschappen (BsGW)",
     "aanbesteding": "Hosting, storage en kantoorinfrastructuur voor Belastingsamenwerking Gemeenten en Waterschappen (BsGW)",
     "document": "Bijlage D1 - Programma van Eisen en Wensen - Onderdeel 1 Hosting en Storage.xlsx",
     "artikel": "",
     "url": "https://www.tenderned.nl/aankondigingen/overzicht/343710",
     "datum": "2024-07-18",
     "model": false,
     "let_op": null
    },
    {
     "id": "VW-TN-412980-05",
     "soort": "eis",
     "titel": "Interoperabiliteit en portabiliteit van clouddiensten",
     "tekst": "Cloud-services zijn bruikbaar (interoperabiliteit) op verschillende ITplatforms en kunnen met standaarden verschillende IT-platforms met elkaar verbinden en data overdragen (portabiliteit) naar andere CSP’s.",
     "opdrachtgever": "Gemeente Zevenaar",
     "aanbesteding": "Applicatie Schuldhulpverlening  ",
     "document": "Bijlage A - Programma van eisen en wensen schuldhulpverleningsapplicatie_definitief.xlsx",
     "artikel": "",
     "url": "https://www.tenderned.nl/aankondigingen/overzicht/412980",
     "datum": "2026-02-21",
     "model": false,
     "let_op": null
    },
    {
     "id": "VW-TN-342423-T-E11",
     "soort": "eis",
     "titel": "Gegevensuitwisseling via open standaarden",
     "tekst": "Data uitwisseling voor onder andere koppelingen, integraties, import/export vindt plaats via bestanden en protocollen die voorkomen op de lijst van open standaarden (zoals onder andere StUF, API's; zie https://www.forumstandaardisatie.nl).",
     "opdrachtgever": "Gemeente Hoeksche Waard",
     "aanbesteding": "Control- en Procesmodelleringsapplicatie",
     "document": "Bijlage 3- Programma van eisen en wensen Control- en Procesmodelleringsapplicatie d.d. 7-11-23 versie definitief.pdf",
     "artikel": "T-E11",
     "url": "https://www.tenderned.nl/aankondigingen/overzicht/342423",
     "datum": "2024-07-09",
     "model": false,
     "let_op": null
    },
    {
     "id": "VW-TN-451800-06",
     "soort": "eis",
     "titel": "Koppelingen blijven voldoen aan nieuwe versies",
     "tekst": "Opdrachtnemer garandeert dat de geïmplementeerde koppelingen ook in de toekomst blijven voldoen aan nieuwe versies van de “pas toe of leg uit”-lijst van forum standaardisatie.",
     "opdrachtgever": "Gemeente Montfoort",
     "aanbesteding": "Gemeente Montfoort - Financieel Systeem",
     "document": "Bijlage A - Programma van Eisen.docx",
     "artikel": "",
     "url": "https://www.tenderned.nl/aankondigingen/overzicht/451800",
     "datum": "2026-12-02",
     "model": false,
     "let_op": null
    },
    {
     "id": "VW-TN-426720-6-1",
     "soort": "contractclausule",
     "titel": "Blijvende interoperabiliteit",
     "tekst": "Leverancier draagt gedurende de looptijd van deze Tripartite-overeenkomst zorg dat: 1. de Standaardprogrammatuur steeds tijdig geschikt zal blijven voor gegevensuitwisseling met de overige relevante onderdelen van het Applicatielandschap (voor zover bekend bij Leverancier) en in dat kader aan de overeengekomen Interoperabiliteitseisen zal blijven voldoen; 2. bij het uitbrengen van Updates en/of Upgrades de performance van de Standaardprogrammatuur ten minste gelijk blijft en dat de Standaardprogrammatuur blijft voldoen aan het Overeengekomen gebruik.",
     "opdrachtgever": "Gemeenschappelijke Gezondheidsdienst Hollands Noorden",
     "aanbesteding": "Levering Standaardprogrammatuur t.b.v. GGD HN",
     "document": "Bijlage 7.5.3 Concept Tripartite-overeenkomst 20260422-1.pdf",
     "artikel": "6.1",
     "url": "https://www.tenderned.nl/aankondigingen/overzicht/426720",
     "datum": "2026-05-29",
     "model": false,
     "let_op": null
    },
    {
     "id": "VW-TN-451800-03",
     "soort": "eis",
     "titel": "Ondersteuning van open source kantoorsoftware",
     "tekst": "De SaaS-applicatie moet de meest recente versie inclusief de 3 daaraan voorafgaande versies van Microsoft Office én vergelijkbare Opensource alternatieven als LibreOffice of MijnBureau_Nextcloud, ondersteunen.",
     "opdrachtgever": "Gemeente Montfoort",
     "aanbesteding": "Gemeente Montfoort - Financieel Systeem",
     "document": "Bijlage A - Programma van Eisen.docx",
     "artikel": "",
     "url": "https://www.tenderned.nl/aankondigingen/overzicht/451800",
     "datum": "2026-12-02",
     "model": false,
     "let_op": "Dit gaat over ondersteuning van open kantoorformaten, een functionele eis rond interoperabiliteit. Bij soevereiniteit hoort het alleen voor zover het overstappen makkelijker maakt."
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
     "id": "BIO-EXIT",
     "titel": "Exitstrategie in elk contract",
     "source": "bio2",
     "locator": "BIO2 v1.3, overheidsmaatregel 5.20.06",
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
    },
    {
     "id": "ECSF-SOV3-VERWIJDEREN",
     "titel": "Aantoonbaar onomkeerbaar verwijderen",
     "source": "ecsf",
     "locator": "§2, SOV-3",
     "nagelezen": false
    },
    {
     "id": "ECSF-SOV4-MIGRATIE",
     "titel": "Migreren of integreren met EU-alternatieven zonder lock-in",
     "source": "ecsf",
     "locator": "§2, SOV-4",
     "nagelezen": false
    },
    {
     "id": "GEMMA-S2-MIGRATIE",
     "titel": "S2: migratie moet mogelijk blijven",
     "source": "gemma",
     "locator": "S2 Soevereine overheidscloud (VNG Handreiking cloud, bijlage 8)",
     "nagelezen": false
    },
    {
     "id": "GEMMA-S3-EXIT",
     "titel": "S3: exitstrategie verplicht",
     "source": "gemma",
     "locator": "S3 EU/NL cloud met eisen (VNG Handreiking cloud, bijlage 8)",
     "nagelezen": false
    },
    {
     "id": "GEMMA-S4-EXIT",
     "titel": "S4: exitmogelijkheid (basis)",
     "source": "gemma",
     "locator": "S4 Marktcloud (VNG Handreiking cloud, bijlage 8)",
     "nagelezen": false
    },
    {
     "id": "BIO-5.20.06",
     "titel": "Afhankelijkheid vooraf beoordelen; exitstrategie in het contract",
     "source": "bio2",
     "locator": "overheidsmaatregel 5.20.06",
     "nagelezen": false
    },
    {
     "id": "DORA-30-3F",
     "titel": "Exitstrategie met een verplichte overgangsperiode",
     "source": "dora",
     "locator": "art. 30 lid 3 onder f",
     "nagelezen": false
    },
    {
     "id": "RCB-3.2",
     "titel": "Getoetst exitplan met twee scenario's",
     "source": "rijks-cloudbeleid",
     "locator": "§3.2 Exit-plan",
     "nagelezen": false
    },
    {
     "id": "TZ-AANBESTEDING",
     "titel": "Concrete eisen in aanbesteding: datalocatie, open standaarden, interoperabiliteit, exit, lock-in",
     "source": "toezichthouders-digitale-autonomie",
     "locator": "Aanbevelingen; 'Neem digitale autonomie mee in aanbesteding en inkoop'",
     "nagelezen": false
    },
    {
     "id": "TZ-OVERSTAP",
     "titel": "Exit- en overgangsplannen ontwikkelen en testen; multivendor",
     "source": "toezichthouders-digitale-autonomie",
     "locator": "Aanbevelingen; 'Borg overstapmogelijkheden'",
     "nagelezen": false
    },
    {
     "id": "VNG-PP-EXIT",
     "titel": "Ontbreken van goede exitprocedures als bron van afhankelijkheid",
     "source": "vng-position-paper-digitale-autonomie",
     "locator": "Analyse van afhankelijkheden",
     "nagelezen": false
    }
   ],
   "praktijk": [
    {
     "id": "VW-TN-451800-4-1",
     "soort": "contractclausule",
     "titel": "Definitief exitplan binnen drie maanden",
     "tekst": "Opdrachtnemer stelt uiterlijk binnen drie (3) maanden na inwerkingtreding van de Overeenkomst, in overleg met Opdrachtgever, een definitief exitplan op. Het exitplan wordt opgesteld met inachtneming van Bijlage L – Exitplan en artikel 29 van de GIBIT 2025.",
     "opdrachtgever": "Gemeente Montfoort",
     "aanbesteding": "Gemeente Montfoort - Financieel Systeem",
     "document": "Aanbestedingsdocument Finanieel systeem.docx",
     "artikel": "4.1",
     "url": "https://www.tenderned.nl/aankondigingen/overzicht/451800",
     "datum": "2026-12-02",
     "model": false,
     "let_op": null
    },
    {
     "id": "VW-TN-440652-14-1",
     "soort": "contractclausule",
     "titel": "Exit-plan binnen acht weken",
     "tekst": "Uiterlijk 8 weken na inwerkingtreding van de Overeenkomst stelt Opdrachtnemer een eerste versie van het Exit-plan op conform artikel 29 GIBIT 2025.",
     "opdrachtgever": "Gemeente Den Helder",
     "aanbesteding": "Datafundament gemeente Den Helder",
     "document": "Bijlage 8 Concept Overeenkomst.docx",
     "artikel": "14.1",
     "url": "https://www.tenderned.nl/aankondigingen/overzicht/440652",
     "datum": "2026-09-20",
     "model": false,
     "let_op": null
    },
    {
     "id": "VW-TN-372209-01",
     "soort": "contractclausule",
     "titel": "Exit-plan binnen acht weken",
     "tekst": "Opdrachtnemer verplicht zich om binnen 8 weken na ondertekening een exit-plan als bedoeld in artikel 26 GIBIT op te stellen. De overstap van Opdrachtgever naar een ander systeem, afschaling en/of overdracht wordt nader uitgewerkt in dat Exit-plan.",
     "opdrachtgever": "Omgevingsdienst Noord-Holland Noord",
     "aanbesteding": "Zaak- en VTH applicatie op basis van open source software",
     "document": "Bijlage 03 - UPDATE nav 1e NvI - Zaak- en VTH applicatie - Conceptovereenkomst.pdf",
     "artikel": "",
     "url": "https://www.tenderned.nl/aankondigingen/overzicht/372209",
     "datum": "2025-03-27",
     "model": false,
     "let_op": null
    },
    {
     "id": "VW-TN-451800-07",
     "soort": "eis",
     "titel": "Opzet van het exitplan",
     "tekst": "Het exitplan voorziet in doelstelling, scope, reikwijdte, risicomanagement, governance en leiding, projectaanpak tot exit.",
     "opdrachtgever": "Gemeente Montfoort",
     "aanbesteding": "Gemeente Montfoort - Financieel Systeem",
     "document": "Bijlage L- Exitplan.docx",
     "artikel": "",
     "url": "https://www.tenderned.nl/aankondigingen/overzicht/451800",
     "datum": "2026-12-02",
     "model": false,
     "let_op": null
    },
    {
     "id": "VW-TN-451800-08",
     "soort": "eis",
     "titel": "Beëindigingsscenario's in het exitplan",
     "tekst": "Het exitplan voorziet in verschillende beëindigingsscenario’s, waaronder reguliere afloop, voortijdige beëindiging en ontbinding bij wanprestatie. Per scenario worden passende exitverplichtingen en termijnen vastgesteld.",
     "opdrachtgever": "Gemeente Montfoort",
     "aanbesteding": "Gemeente Montfoort - Financieel Systeem",
     "document": "Bijlage L- Exitplan.docx",
     "artikel": "",
     "url": "https://www.tenderned.nl/aankondigingen/overzicht/451800",
     "datum": "2026-12-02",
     "model": false,
     "let_op": null
    },
    {
     "id": "VW-TN-451800-09",
     "soort": "eis",
     "titel": "Terugvalscenario bij mislukte migratie",
     "tekst": "Het exitplan bevat een terugvalscenario voor het geval de migratie mislukt of onvolledig is. Hierbij worden tijdelijke voortzetting of hergebruik van de bestaande dienst geborgd.",
     "opdrachtgever": "Gemeente Montfoort",
     "aanbesteding": "Gemeente Montfoort - Financieel Systeem",
     "document": "Bijlage L- Exitplan.docx",
     "artikel": "",
     "url": "https://www.tenderned.nl/aankondigingen/overzicht/451800",
     "datum": "2026-12-02",
     "model": false,
     "let_op": null
    },
    {
     "id": "VW-TN-451800-4-2",
     "soort": "contractclausule",
     "titel": "Exitplan actueel houden",
     "tekst": "Opdrachtnemer draagt er zorg voor dat het exitplan gedurende de volledige looptijd van de Overeenkomst actueel blijft. Op eerste verzoek van Opdrachtgever wordt het exitplan geëvalueerd en, indien noodzakelijk, geactualiseerd.",
     "opdrachtgever": "Gemeente Montfoort",
     "aanbesteding": "Gemeente Montfoort - Financieel Systeem",
     "document": "Aanbestedingsdocument Finanieel systeem.docx",
     "artikel": "4.2",
     "url": "https://www.tenderned.nl/aankondigingen/overzicht/451800",
     "datum": "2026-12-02",
     "model": false,
     "let_op": null
    },
    {
     "id": "VW-TN-451800-4-3",
     "soort": "contractclausule",
     "titel": "Inhoud van het exitplan",
     "tekst": "Het exitplan voorziet in ieder geval in een beheerste beëindiging en overdracht van de dienstverlening, waaronder de overdracht van data, documentatie, systeemspecificaties en overige voor continuering van de dienstverlening noodzakelijke informatie aan Opdrachtgever en/of een door Opdrachtgever aangewezen opvolgende leverancier.",
     "opdrachtgever": "Gemeente Montfoort",
     "aanbesteding": "Gemeente Montfoort - Financieel Systeem",
     "document": "Aanbestedingsdocument Finanieel systeem.docx",
     "artikel": "4.3",
     "url": "https://www.tenderned.nl/aankondigingen/overzicht/451800",
     "datum": "2026-12-02",
     "model": false,
     "let_op": null
    },
    {
     "id": "VW-TN-451800-4-4",
     "soort": "contractclausule",
     "titel": "Medewerking bij beëindiging",
     "tekst": "Bij beëindiging van de Overeenkomst verleent Opdrachtnemer alle redelijkerwijs noodzakelijke medewerking aan de uitvoering van het exitplan en aan een ordelijke overgang naar Opdrachtgever en/of een opvolgende leverancier.",
     "opdrachtgever": "Gemeente Montfoort",
     "aanbesteding": "Gemeente Montfoort - Financieel Systeem",
     "document": "Aanbestedingsdocument Finanieel systeem.docx",
     "artikel": "4.4",
     "url": "https://www.tenderned.nl/aankondigingen/overzicht/451800",
     "datum": "2026-12-02",
     "model": false,
     "let_op": null
    },
    {
     "id": "VW-TN-427069-10-1",
     "soort": "contractclausule",
     "titel": "Exit-plan onderdeel van de overeenkomst",
     "tekst": "Het door Leverancier bij inschrijving ingediende exit-plan vormt een integraal onderdeel van de Overeenkomst. Leverancier houdt het exit-plan gedurende de looptijd van de Overeenkomst actueel en actualiseert het op verzoek van Opdrachtgever indien wijzigingen in de ICT Prestatie, dienstverlening of organisatie daartoe aanleiding geven.",
     "opdrachtgever": "Gemeenschappelijke Regeling Belastingsamenwerking SaBeWa Zeeland",
     "aanbesteding": "Beeldmateriaal  Sabewa Zeeland en deelnemende gemeenten",
     "document": "Bijlage 07 Conceptovereenkomst.pdf",
     "artikel": "10.1",
     "url": "https://www.tenderned.nl/aankondigingen/overzicht/427069",
     "datum": "2026-05-31",
     "model": false,
     "let_op": null
    },
    {
     "id": "VW-TN-427069-10-2",
     "soort": "contractclausule",
     "titel": "Inhoud van het exit-plan",
     "tekst": "Leverancier werkt het bij inschrijving ingediende exit-plan gedurende de looptijd van de Overeenkomst nader uit en actualiseert dit waar nodig. Het exit-plan bevat in ieder geval de condities voor beperkte voortzetting van de ICT Prestatie als bedoeld in artikel 29 lid 8 GIBIT, waaronder de raadpleegbaarheid van historische data, de overdracht van data en metadata, de benodigde documentatie en de ondersteuning bij migratie naar een opvolgende leverancier.",
     "opdrachtgever": "Gemeenschappelijke Regeling Belastingsamenwerking SaBeWa Zeeland",
     "aanbesteding": "Beeldmateriaal  Sabewa Zeeland en deelnemende gemeenten",
     "document": "Bijlage 07 Conceptovereenkomst.pdf",
     "artikel": "10.2",
     "url": "https://www.tenderned.nl/aankondigingen/overzicht/427069",
     "datum": "2026-05-31",
     "model": false,
     "let_op": null
    },
    {
     "id": "VW-TN-427069-03",
     "soort": "gunningscriterium",
     "titel": "Exitstrategie en beëindiging dienstverlening",
     "tekst": "Kwaliteit en uitvoerbaarheid van de organisatorische en technische aanpak bij beëindiging van de overeenkomst en overgang naar een opvolgende leverancier. Hogere scores worden toegekend naarmate: • De exitstrategie concreter en uitvoerbaarder is uitgewerkt; • Kennisoverdracht, documentatie en ondersteuning beter zijn geborgd; • En de afhankelijkheid van medewerking van de zittende leverancier beperkter is.",
     "opdrachtgever": "Gemeenschappelijke Regeling Belastingsamenwerking SaBeWa Zeeland",
     "aanbesteding": "Beeldmateriaal  Sabewa Zeeland en deelnemende gemeenten",
     "document": "Beschrijvend document aanbesteding beeldmateriaal def.pdf",
     "artikel": "",
     "url": "https://www.tenderned.nl/aankondigingen/overzicht/427069",
     "datum": "2026-05-31",
     "model": false,
     "let_op": null
    },
    {
     "id": "VW-TN-339749-01",
     "soort": "gunningscriterium",
     "titel": "Exitstrategie als gunningscriterium",
     "tekst": "Beschrijf op maximaal 1 pagina A4 uw Exit strategie in geval beide partijen in de toekomst besluiten uit elkaar te gaan. (5%)",
     "opdrachtgever": "Koning Willem I College",
     "aanbesteding": "Datacenter",
     "document": "Aanbestedingsleidraad Datacenter.docx",
     "artikel": "",
     "url": "https://www.tenderned.nl/aankondigingen/overzicht/339749",
     "datum": "2024-06-19",
     "model": false,
     "let_op": null
    },
    {
     "id": "VW-TN-410389-02",
     "soort": "eis",
     "titel": "",
     "tekst": "Het exitplan is een projectplan voor het overdragen van de relevante diensten en data. De opdrachtnemer is verantwoordelijk voor het opstellen van het exitplan en dient door opdrachtgever geaccodeerd te worden.",
     "opdrachtgever": "Gemeente Purmerend",
     "aanbesteding": "SaaS BAG applicatie gemeente Purmerend",
     "document": "Bijlage 1B BAG voorziening - ICT inkoopvereisten 921380.xlsx",
     "artikel": "",
     "url": "https://www.tenderned.nl/aankondigingen/overzicht/410389",
     "datum": "2026-02-01",
     "model": false,
     "let_op": null
    },
    {
     "id": "VW-TN-410389-03",
     "soort": "eis",
     "titel": "",
     "tekst": "Het exitplan bevat onder andere complete en actuele overzichten van alle componenten (o.a. data, scripts, documentatie en kennis) die benodigd zijn voor het leveren van de betreffende diensten en overgedragen moeten zijn voor de (EO*).",
     "opdrachtgever": "Gemeente Purmerend",
     "aanbesteding": "SaaS BAG applicatie gemeente Purmerend",
     "document": "Bijlage 1B BAG voorziening - ICT inkoopvereisten 921380.xlsx",
     "artikel": "",
     "url": "https://www.tenderned.nl/aankondigingen/overzicht/410389",
     "datum": "2026-02-01",
     "model": false,
     "let_op": null
    },
    {
     "id": "VW-TN-410389-04",
     "soort": "eis",
     "titel": "",
     "tekst": "Het exitplan omvat een lijst van alle specifiek ontwikkelde scripts en koppelingen die in gebruik zijn ten behoeve van de levering van de betreffende diensten. Aangegeven zijn het eigenaarschap en de licentiesituatie waarbij de opdrachtgever, indien mogelijk, het recht krijgt licenties te vervreemden (verwerven en aan een opvolgend opdrachtnemer ter beschikking te stellen).",
     "opdrachtgever": "Gemeente Purmerend",
     "aanbesteding": "SaaS BAG applicatie gemeente Purmerend",
     "document": "Bijlage 1B BAG voorziening - ICT inkoopvereisten 921380.xlsx",
     "artikel": "",
     "url": "https://www.tenderned.nl/aankondigingen/overzicht/410389",
     "datum": "2026-02-01",
     "model": false,
     "let_op": null
    },
    {
     "id": "VW-TN-410389-05",
     "soort": "eis",
     "titel": "",
     "tekst": "De exitstrategie en het exitplan maken onderdeel uit van de dienstverlening en daarom is er geen aanvullende vergoeding verschuldigd en opdrachtnemer mag geen extra kosten in rekening brengen voor alle werkzaamheden die hierop betrekking hebben.",
     "opdrachtgever": "Gemeente Purmerend",
     "aanbesteding": "SaaS BAG applicatie gemeente Purmerend",
     "document": "Bijlage 1B BAG voorziening - ICT inkoopvereisten 921380.xlsx",
     "artikel": "",
     "url": "https://www.tenderned.nl/aankondigingen/overzicht/410389",
     "datum": "2026-02-01",
     "model": false,
     "let_op": null
    },
    {
     "id": "VW-TN-410389-07",
     "soort": "eis",
     "titel": "",
     "tekst": "Gedurende de looptijd van de overeenkomst heeft de opdrachtgever de bevoegdheid om de nakoming van de in dit document genoemde vereisten en het gestelde in het door partijen geaccordeerde exitplan te toetsen op basis van een audit.",
     "opdrachtgever": "Gemeente Purmerend",
     "aanbesteding": "SaaS BAG applicatie gemeente Purmerend",
     "document": "Bijlage 1B BAG voorziening - ICT inkoopvereisten 921380.xlsx",
     "artikel": "",
     "url": "https://www.tenderned.nl/aankondigingen/overzicht/410389",
     "datum": "2026-02-01",
     "model": false,
     "let_op": null
    },
    {
     "id": "VW-TN-412980-02",
     "soort": "eis",
     "titel": "Exit-plan volgens GIBIT",
     "tekst": "De leverancier conformeert zich met het aangaan van de opdracht met de GIBIT voorwaarden. Een exit-plan is hiervan onderdeel en wordt op verzoek van de opdrachtgever opgesteld. Deze voorziet in de afspraken rondom het beëindigen van de overeenkomst. De GIBIT Inkoopvoorwaarden 2023 artikel 26 is hierbij van toepassing.",
     "opdrachtgever": "Gemeente Zevenaar",
     "aanbesteding": "Applicatie Schuldhulpverlening  ",
     "document": "Bijlage A - Programma van eisen en wensen schuldhulpverleningsapplicatie_definitief.xlsx",
     "artikel": "",
     "url": "https://www.tenderned.nl/aankondigingen/overzicht/412980",
     "datum": "2026-02-21",
     "model": false,
     "let_op": null
    },
    {
     "id": "VW-TN-412980-03",
     "soort": "eis",
     "titel": "Kosten van de exit in de prijs",
     "tekst": "Uitvoering van het Exitplan: De kosten van de uitvoering van het Exitplan (de eigenlijke Exit) zijn onderdeel van de prijsopgave van de inschrijver in de aanbieding, of zij daar nu wel of niet expliciet als separate kostenpost zijn opgevoerd.",
     "opdrachtgever": "Gemeente Zevenaar",
     "aanbesteding": "Applicatie Schuldhulpverlening  ",
     "document": "Bijlage A - Programma van eisen en wensen schuldhulpverleningsapplicatie_definitief.xlsx",
     "artikel": "",
     "url": "https://www.tenderned.nl/aankondigingen/overzicht/412980",
     "datum": "2026-02-21",
     "model": false,
     "let_op": null
    },
    {
     "id": "VW-TN-412980-04",
     "soort": "eis",
     "titel": "Exitstrategie in de clouddienstenovereenkomst",
     "tekst": "In de clouddienstenovereenkomst tussen de CSP en Cloud Service Consument (CSC, ook wel 'afnemer') behoort een exitstrategie te zijn opgenomen waarbij zowel een aantal bepalingen6 over exit zijn opgenomen, als een aantal condities6 die aanleiding kunnen geven tot een exit.",
     "opdrachtgever": "Gemeente Zevenaar",
     "aanbesteding": "Applicatie Schuldhulpverlening  ",
     "document": "Bijlage A - Programma van eisen en wensen schuldhulpverleningsapplicatie_definitief.xlsx",
     "artikel": "",
     "url": "https://www.tenderned.nl/aankondigingen/overzicht/412980",
     "datum": "2026-02-21",
     "model": false,
     "let_op": null
    },
    {
     "id": "VW-TN-412980-10-1",
     "soort": "contractclausule",
     "titel": "Exit-plan",
     "tekst": "Leverancier verplicht zich reeds nu uiterlijk vóór 1 maart 2027 een exit-plan als bedoeld in artikel 26 GIBIT 2023 op te stellen. Het exit-plan wordt nader uitgewerkt in een service level agreement.",
     "opdrachtgever": "Gemeente Zevenaar",
     "aanbesteding": "Applicatie Schuldhulpverlening  ",
     "document": "Bijlage E - Concept Overeenkomst.pdf",
     "artikel": "10.1",
     "url": "https://www.tenderned.nl/aankondigingen/overzicht/412980",
     "datum": "2026-02-21",
     "model": false,
     "let_op": null
    },
    {
     "id": "VW-TN-343710-01",
     "soort": "eis",
     "titel": "Exitstrategie in de overeenkomst",
     "tekst": "In de overeenkomst tussen Dienstverlener en Opdrachtgever behoort een exit strategie te zijn opgenomen waarbij zowel een aantal bepalingen over exit zijn opgenomen, als een aantal condities die aanleiding kunnen geven tot een exit.",
     "opdrachtgever": "Belastingsamenwerking voor Gemeenten en Waterschappen (BsGW)",
     "aanbesteding": "Hosting, storage en kantoorinfrastructuur voor Belastingsamenwerking Gemeenten en Waterschappen (BsGW)",
     "document": "Bijlage D1 - Programma van Eisen en Wensen - Onderdeel 1 Hosting en Storage.xlsx",
     "artikel": "",
     "url": "https://www.tenderned.nl/aankondigingen/overzicht/343710",
     "datum": "2024-07-18",
     "model": false,
     "let_op": null
    },
    {
     "id": "VW-TN-343710-06",
     "soort": "eis",
     "titel": "Medewerking aan de exitstrategie",
     "tekst": "De leverancier verklaart algehele medewerking te verlenen aan de uitvoering van noodzakelijke en door de opdrachtgever gewenste werkzaamheden en maatregelen in het kader van de exitstrategie.",
     "opdrachtgever": "Belastingsamenwerking voor Gemeenten en Waterschappen (BsGW)",
     "aanbesteding": "Hosting, storage en kantoorinfrastructuur voor Belastingsamenwerking Gemeenten en Waterschappen (BsGW)",
     "document": "Bijlage D3 -Programma van Eisen en Wensen - Onderdeel 3 Servicemanagement.xlsx",
     "artikel": "",
     "url": "https://www.tenderned.nl/aankondigingen/overzicht/343710",
     "datum": "2024-07-18",
     "model": false,
     "let_op": null
    },
    {
     "id": "VW-TN-372209-15-4",
     "soort": "eis",
     "titel": "Exitstrategie in de overeenkomst",
     "tekst": "In de overeenkomst met de Leverancier moet een exit-strategie te zijn opgenomen waarbij zowel een aantal bepalingen over exit zijn opgenomen, als condities die aanleiding kunnen geven tot een exit.",
     "opdrachtgever": "Omgevingsdienst Noord-Holland Noord",
     "aanbesteding": "Zaak- en VTH applicatie op basis van open source software",
     "document": "Bijlage 16 - Zaak- en VTH applicatie - Security vereisten.pdf",
     "artikel": "15.4",
     "url": "https://www.tenderned.nl/aankondigingen/overzicht/372209",
     "datum": "2025-03-27",
     "model": false,
     "let_op": null
    },
    {
     "id": "VW-TN-426720-01",
     "soort": "eis",
     "titel": "Exitstrategie in het contract",
     "tekst": "Voor het systeem is een exit-strategie uitgewerkt in het contract met de leverancier",
     "opdrachtgever": "Gemeenschappelijke Gezondheidsdienst Hollands Noorden",
     "aanbesteding": "Levering Standaardprogrammatuur t.b.v. GGD HN",
     "document": "Bijlage 7.3 Requirements informatiesystemen GGD HN 20260519-1.xlsx",
     "artikel": "",
     "url": "https://www.tenderned.nl/aankondigingen/overzicht/426720",
     "datum": "2026-05-29",
     "model": false,
     "let_op": null
    },
    {
     "id": "VW-TN-342423-T-E40",
     "soort": "eis",
     "titel": "Exitplan als voorwaarde voor acceptatie",
     "tekst": "Als onderdeel van de Implementatie stelt Leverancier een exitplan op. Het aanleveren van dit exitplan is een voorwaarde voor Acceptatie. In dit plan wordt ten minste beschreven: • Op welke wijze, bij (reguliere of onverwachte) beëindiging van het contract, de (meta)data wordt overdragen aan een andere partij (bijvoorbeeld de eerstvolgende partij bij de aanbesteding); • Op welke wijze de betreffende (meta)data vervolgens wordt verwijderd en vernietigd.",
     "opdrachtgever": "Gemeente Hoeksche Waard",
     "aanbesteding": "Control- en Procesmodelleringsapplicatie",
     "document": "Bijlage 3- Programma van eisen en wensen Control- en Procesmodelleringsapplicatie d.d. 7-11-23 versie definitief.pdf",
     "artikel": "T-E40",
     "url": "https://www.tenderned.nl/aankondigingen/overzicht/342423",
     "datum": "2024-07-09",
     "model": false,
     "let_op": null
    },
    {
     "id": "VW-TN-342423-9-1",
     "soort": "contractclausule",
     "titel": "Exit-plan",
     "tekst": "Leverancier verplicht zich een exit-plan als bedoeld in bijlage 3- Programma van eisen en wensen en artikel 22 GIBIT 2020 op te stellen. Het exit-plan is nader uitgewerkt in het implementatieplan van Leverancier.",
     "opdrachtgever": "Gemeente Hoeksche Waard",
     "aanbesteding": "Control- en Procesmodelleringsapplicatie",
     "document": "Bijlage 4- Conceptovereenkomst Control- en Procesmodelleringsapplicatie d.d. 7-11-23 versie definitief.pdf",
     "artikel": "9.1",
     "url": "https://www.tenderned.nl/aankondigingen/overzicht/342423",
     "datum": "2024-07-09",
     "model": false,
     "let_op": null
    },
    {
     "id": "VW-TN-342423-11-5",
     "soort": "contractclausule",
     "titel": "Exit-plan zonder aanvullende vergoeding",
     "tekst": "Het exit-plan maakt onderdeel uit van het implementatieplan en daardoor van de dienstverlening, daarom is er geen aanvullende vergoeding verschuldigd.",
     "opdrachtgever": "Gemeente Hoeksche Waard",
     "aanbesteding": "Control- en Procesmodelleringsapplicatie",
     "document": "Bijlage 4- Conceptovereenkomst Control- en Procesmodelleringsapplicatie d.d. 7-11-23 versie definitief.pdf",
     "artikel": "11.5",
     "url": "https://www.tenderned.nl/aankondigingen/overzicht/342423",
     "datum": "2024-07-09",
     "model": false,
     "let_op": null
    },
    {
     "id": "VW-ARBIT-32-1",
     "soort": "contractclausule",
     "titel": "Exitclausule",
     "tekst": "Indien de Overeenkomst om welke reden ook (tussentijds) eindigt, doet Wederpartij op eerste verzoek van Opdrachtgever datgene wat redelijkerwijs nodig is om er voor te zorgen dat een nieuwe wederpartij (transitie), of Opdrachtgever zelf (re-transitie), zonder belemmeringen het uitvoeren van de Overeenkomst kan overnemen en/of een soortgelijke Prestatie ten behoeve van Opdrachtgever kan verrichten. Zo nodig neemt Wederpartij op verzoek van Opdrachtgever deel aan overleg met een opvolgende wederpartij.",
     "opdrachtgever": "ARBIT-2022",
     "aanbesteding": "",
     "document": "ARBIT-2022",
     "artikel": "32.1",
     "url": "https://wetten.overheid.nl/BWBR0047124/2022-09-10",
     "datum": "2022-09-10",
     "model": true,
     "let_op": null
    },
    {
     "id": "VW-ARBIT-32-2",
     "soort": "contractclausule",
     "titel": "Exitclausule",
     "tekst": "Anders dan in geval van ontbinding van de Overeenkomst krachtens het bepaalde in artikel 30 leden 1 of 3, verricht Wederpartij de in artikel 32.1 bedoelde diensten tegen de in de Overeenkomst bepaalde tarieven en condities of, bij gebreke daarvan, tegen de in het algemeen door Wederpartij gehanteerde tarieven en nader overeen te komen condities. De kosten van de in artikel 32.1 bedoelde diensten zijn voor rekening van Wederpartij indien sprake is van een toerekenbaar tekortschieten door Wederpartij, waaronder begrepen de situatie bedoeld in de laatste volzin van artikel 30.4.",
     "opdrachtgever": "ARBIT-2022",
     "aanbesteding": "",
     "document": "ARBIT-2022",
     "artikel": "32.2",
     "url": "https://wetten.overheid.nl/BWBR0047124/2022-09-10",
     "datum": "2022-09-10",
     "model": true,
     "let_op": null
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
     "tekst": "De overeenkomst bevat de overstapvoorwaarden van Data Act art. 25: een opzegtermijn van ten hoogste twee maanden; een overgangsperiode van ten hoogste 30 kalenderdagen (verlengbaar in de gevallen van art. 25 lid 4); daarna een ophaalperiode van ten minste 30 dagen; volledige overdracht van exporteerbare gegevens en digitale activa; en vanaf 12 januari 2027 geen overstapkosten (tot dan ten hoogste de kosten die de aanbieder ervoor maakt, art. 29)."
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
   ],
   "praktijk": []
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
    },
    {
     "id": "DORA-30-3F",
     "titel": "Exitstrategie met een verplichte overgangsperiode",
     "source": "dora",
     "locator": "art. 30 lid 3 onder f",
     "nagelezen": false
    }
   ],
   "praktijk": [
    {
     "id": "VW-TN-410389-06",
     "soort": "eis",
     "titel": "",
     "tekst": "De opdrachtnemer is verantwoordelijk voor een ongestoorde dienstverlening. Deze eindigt op het moment dat de opdrachtgever expliciet aangeeft dat de dienstverlening overgenomen en geaccepteerd is volgens de opgestelde acceptatiecriteria in het exitplan.",
     "opdrachtgever": "Gemeente Purmerend",
     "aanbesteding": "SaaS BAG applicatie gemeente Purmerend",
     "document": "Bijlage 1B BAG voorziening - ICT inkoopvereisten 921380.xlsx",
     "artikel": "",
     "url": "https://www.tenderned.nl/aankondigingen/overzicht/410389",
     "datum": "2026-02-01",
     "model": false,
     "let_op": null
    },
    {
     "id": "VW-ARBIT-32-5",
     "soort": "contractclausule",
     "titel": "Exitclausule",
     "tekst": "Gedurende de transitie of re-transitie garandeert Wederpartij de in lid 4 bedoelde gegevens beschikbaar te houden voor een onbelemmerde inzage door Opdrachtgever tot het moment dat deze gegevens zijn geretourneerd aan Opdrachtgever, dan wel na afstemming met Opdrachtgever zijn gewist.",
     "opdrachtgever": "ARBIT-2022",
     "aanbesteding": "",
     "document": "ARBIT-2022",
     "artikel": "32.5",
     "url": "https://wetten.overheid.nl/BWBR0047124/2022-09-10",
     "datum": "2022-09-10",
     "model": true,
     "let_op": null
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
    },
    {
     "id": "ECSF-SOV4-DOCUMENTATIE",
     "titel": "Volledige documentatie, broncode en know-how",
     "source": "ecsf",
     "locator": "§2, SOV-4",
     "nagelezen": false
    }
   ],
   "praktijk": []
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
     "waarom": "Maatwerk en weinig alternatieven: zonder escrow sta je met lege handen als de leverancier wegvalt (IBD PLC §9.4.2). De GIBIT regelt dit niet: art. 39 noemt alleen data-escrow en art. 29.5 sluit afgifte van broncode uit."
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
     "waarom": "Weinig alternatieven en ernstige gevolgen bij uitval: het faillissement van de leverancier is dan het grootste risico, ook bij een standaardproduct. GIBIT art. 39 dekt alleen de gegevens (data-escrow); voor software en configuratie is een eigen bepaling nodig. Toegevoegd na vergelijking met het gouden advies voor de GGD-casus."
    }
   ],
   "anders": "Geen maatwerk dat verloren gaat, genoeg alternatieven, of geen ernstige gevolgen bij uitval.",
   "gibit": "art. 39 (alleen data-escrow; art. 29.5 sluit afgifte van broncode uit, dus deze bepaling vult aan)",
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
    },
    {
     "id": "CADA-OP-AFSTAND",
     "titel": "Functies op afstand blokkeren; broncode-audit en migratieplan bij software van buiten de EU",
     "source": "cada",
     "locator": "bijlage II, 2.1 (i) ii en (j)",
     "nagelezen": false
    },
    {
     "id": "ECSF-SOV4-DOCUMENTATIE",
     "titel": "Volledige documentatie, broncode en know-how",
     "source": "ecsf",
     "locator": "§2, SOV-4",
     "nagelezen": false
    },
    {
     "id": "ECSF-SOV6-LICENTIES",
     "titel": "Open licenties met recht op auditen, aanpassen en herdistribueren",
     "source": "ecsf",
     "locator": "§2, SOV-6",
     "nagelezen": false
    },
    {
     "id": "ECSF-SOV7-PATCHEN",
     "titel": "Zelf kunnen patchen zonder leverancier van buiten de EU",
     "source": "ecsf",
     "locator": "§2, SOV-7",
     "nagelezen": false
    }
   ],
   "praktijk": [
    {
     "id": "VW-TN-440652-E77",
     "soort": "eis",
     "titel": "SaaS-escrow",
     "tekst": "Opdrachtnemer beschikt, uiterlijk bij Acceptatie, over een voorziening voor SaaS‐ escrow ten behoeve van de componenten die gehost worden aangeboden en sluit hiertoe een driepartijenovereenkomst met de hostingpartij en een onafhankelijke escrow-agent die zorgdraagt voor continuïteit van de beschikbaarheid van en toegang tot de Oplossing in geval van faillissement van de softwareleverancier.",
     "opdrachtgever": "Gemeente Den Helder",
     "aanbesteding": "Datafundament gemeente Den Helder",
     "document": "Bijlage 6 Programma van Eisen Datafundament.pdf",
     "artikel": "E77",
     "url": "https://www.tenderned.nl/aankondigingen/overzicht/440652",
     "datum": "2026-09-20",
     "model": false,
     "let_op": null
    },
    {
     "id": "VW-TN-440652-6-3",
     "soort": "contractclausule",
     "titel": "SaaS-escrow",
     "tekst": "Opdrachtnemer beschikt uiterlijk bij Acceptatie over een werkende SaaS-escrow (driepartijenovereenkomst) voor minimaal de IaC, de opgeslagen data en de ETL-pipelines, ter borging van de continuïteit bij faillissement.",
     "opdrachtgever": "Gemeente Den Helder",
     "aanbesteding": "Datafundament gemeente Den Helder",
     "document": "Bijlage 8 Concept Overeenkomst.docx",
     "artikel": "6.3",
     "url": "https://www.tenderned.nl/aankondigingen/overzicht/440652",
     "datum": "2026-09-20",
     "model": false,
     "let_op": null
    },
    {
     "id": "VW-ARBIT-47-1",
     "soort": "contractclausule",
     "titel": "Escrow",
     "tekst": "Opdrachtgever heeft er te allen tijde aanspraak op dat Leverancier in Escrow voorziet, ook indien dat aanvankelijk niet is overeengekomen.",
     "opdrachtgever": "ARBIT-2022",
     "aanbesteding": "",
     "document": "ARBIT-2022",
     "artikel": "47.1",
     "url": "https://wetten.overheid.nl/BWBR0047124/2022-09-10",
     "datum": "2022-09-10",
     "model": true,
     "let_op": null
    },
    {
     "id": "VW-ARBIT-47-2",
     "soort": "contractclausule",
     "titel": "Escrow",
     "tekst": "Escrow omvat alle niet openbaargemaakte informatie die Opdrachtgever redelijkerwijs nodig heeft voor foutherstel, onderhoud en beheer van de Standaardprogrammatuur zodat hij daarvan het Overeengekomen gebruik kan blijven maken. Escrow voldoet aan hetgeen dienaangaande ten tijde van het afsluiten daarvan op de Nederlandse markt gebruikelijk is.",
     "opdrachtgever": "ARBIT-2022",
     "aanbesteding": "",
     "document": "ARBIT-2022",
     "artikel": "47.2",
     "url": "https://wetten.overheid.nl/BWBR0047124/2022-09-10",
     "datum": "2022-09-10",
     "model": true,
     "let_op": null
    },
    {
     "id": "VW-ARBIT-47-3",
     "soort": "contractclausule",
     "titel": "Escrow",
     "tekst": "Indien Escrow onderdeel van de Overeenkomst uitmaakt legt Leverancier aan Opdrachtgever bewijs over waaruit blijkt dat de Escrow voldoet aan hetgeen dienaangaande in de Overeenkomst is bepaald of zorgt Leverancier met bekwame spoed voor het treffen van een dergelijke voorziening.",
     "opdrachtgever": "ARBIT-2022",
     "aanbesteding": "",
     "document": "ARBIT-2022",
     "artikel": "47.3",
     "url": "https://wetten.overheid.nl/BWBR0047124/2022-09-10",
     "datum": "2022-09-10",
     "model": true,
     "let_op": null
    },
    {
     "id": "VW-ARBIT-47-4",
     "soort": "contractclausule",
     "titel": "Escrow",
     "tekst": "Indien Escrow geen onderdeel uitmaakt van de Overeenkomst heeft Opdrachtgever ook nadien het recht te verlangen dat een dergelijke regeling alsnog wordt aangegaan c.q. mag hij te allen tijde aansluiten bij een overeenkomst van Escrow als bedoeld in artikel 47.2. Daaraan verbonden redelijke kosten, zijn voor rekening van Opdrachtgever.",
     "opdrachtgever": "ARBIT-2022",
     "aanbesteding": "",
     "document": "ARBIT-2022",
     "artikel": "47.4",
     "url": "https://wetten.overheid.nl/BWBR0047124/2022-09-10",
     "datum": "2022-09-10",
     "model": true,
     "let_op": null
    },
    {
     "id": "VW-TN-427069-01",
     "soort": "eis",
     "titel": "Continuïteitsregeling of escrow",
     "tekst": "Opdrachtnemer beschikt over een continuïteitsregeling, waaronder escrow of een gelijkwaardige voorziening, zodat Opdrachtgever bij uitval of beëindiging toegang behoudt tot data, documentatie en noodzakelijke overdrachtsmiddelen.",
     "opdrachtgever": "Gemeenschappelijke Regeling Belastingsamenwerking SaBeWa Zeeland",
     "aanbesteding": "Beeldmateriaal  Sabewa Zeeland en deelnemende gemeenten",
     "document": "Bijlage 06 Programma van Eisen.xlsx",
     "artikel": "",
     "url": "https://www.tenderned.nl/aankondigingen/overzicht/427069",
     "datum": "2026-05-31",
     "model": false,
     "let_op": null
    },
    {
     "id": "VW-TN-343710-05",
     "soort": "eis",
     "titel": "Escrow van data en systemen",
     "tekst": "Dienstverlener stelt data en systemen op een gestructureerde wijze veilig zodat in geval van onvermogen van de Dienstverlener (zoals faillissement) Opdrachtgever deze zonder tussenkomst van derden ter beschikking heeft (Escrow)",
     "opdrachtgever": "Belastingsamenwerking voor Gemeenten en Waterschappen (BsGW)",
     "aanbesteding": "Hosting, storage en kantoorinfrastructuur voor Belastingsamenwerking Gemeenten en Waterschappen (BsGW)",
     "document": "Bijlage D3 -Programma van Eisen en Wensen - Onderdeel 3 Servicemanagement.xlsx",
     "artikel": "",
     "url": "https://www.tenderned.nl/aankondigingen/overzicht/343710",
     "datum": "2024-07-18",
     "model": false,
     "let_op": null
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
   ],
   "praktijk": []
  },
  "B-APPARATEN": {
   "titel": "Gegevens van apparaten toegankelijk voor opdrachtgever",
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
   ],
   "praktijk": []
  },
  "B-LOCKIN-GUNNING": {
   "titel": "Gunningscriterium: portabiliteit en lock-in",
   "v": [
    "V4"
   ],
   "varianten": {
    "gunning": {
     "vorm": "gunningscriterium",
     "tekst": "Gunningscriterium: hoe eenvoudig kan opdrachtgever overstappen? Beoordeeld op exportmogelijkheden, open standaarden en open licenties, overstapkosten, een uitvoerbaar migratiepad, contractuele flexibiliteit en afhankelijkheden van eigen (propriëtaire) diensten (VNG bijlage 11, EMVI2 en EMVI4)."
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
    },
    {
     "id": "ECSF-SOV4-MIGRATIE",
     "titel": "Migreren of integreren met EU-alternatieven zonder lock-in",
     "source": "ecsf",
     "locator": "§2, SOV-4",
     "nagelezen": false
    },
    {
     "id": "ECSF-SOV6-LICENTIES",
     "titel": "Open licenties met recht op auditen, aanpassen en herdistribueren",
     "source": "ecsf",
     "locator": "§2, SOV-6",
     "nagelezen": false
    },
    {
     "id": "EMVI-4",
     "titel": "EMVI4: toekomstvastheid en flexibiliteit",
     "source": "handreiking-cloud",
     "locator": "bijlage 11, EMVI4 Toekomstvastheid en flexibiliteit",
     "nagelezen": false
    },
    {
     "id": "ES-II-TECHNISCH",
     "titel": "Open standaarden en overwegend open source",
     "source": "eurostack-buy-european",
     "locator": "Framework, §2 dimensie II",
     "nagelezen": false
    }
   ],
   "praktijk": []
  },
  "B-SPREIDING": {
   "titel": "Vóór publicatie: spreiding over leveranciers of percelen overwegen",
   "v": [
    "V4"
   ],
   "varianten": {
    "afweging": {
     "vorm": "voorbereiding",
     "tekst": "Overweeg vóór publicatie of je de opdracht in percelen verdeelt, een tweede leverancier achter de hand houdt of samen met andere overheden inkoopt, en leg de keuze vast (Aanbestedingswet art. 1.5: motiveer als je niet in percelen verdeelt).",
     "wie": "Inkoper, met de budgethouder",
     "wanneer": "Vóór publicatie: de keuze voor percelen en de motivering staan in de aanbestedingsstukken"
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
    },
    {
     "als": {
      "gegevens_bij_leverancier": true,
      "seal": "SEAL-4"
     },
     "dan": "afweging",
     "waarom": "SEAL-4 (SVB-profiel C): kritieke afhankelijkheden liggen niet volledig bij één partij (SVB C-OS-17)."
    }
   ],
   "anders": "Geen kritiek proces met weinig alternatieven, en geen SEAL-4.",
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
    },
    {
     "id": "GEMMA-S3-SPREIDING",
     "titel": "S3: spreiding verplicht (R1)",
     "source": "gemma",
     "locator": "S3 EU/NL cloud met eisen (VNG Handreiking cloud, bijlage 8)",
     "nagelezen": false
    },
    {
     "id": "TZ-OVERSTAP",
     "titel": "Exit- en overgangsplannen ontwikkelen en testen; multivendor",
     "source": "toezichthouders-digitale-autonomie",
     "locator": "Aanbevelingen; 'Borg overstapmogelijkheden'",
     "nagelezen": false
    },
    {
     "id": "TZ-GEZAMENLIJK",
     "titel": "Gezamenlijk inkopen via inkoopcollectieven en raamovereenkomsten",
     "source": "toezichthouders-digitale-autonomie",
     "locator": "Aanbevelingen",
     "nagelezen": false
    },
    {
     "id": "VNG-PP-OPEN",
     "titel": "Gezamenlijk inkopen van open source, met open standaarden",
     "source": "vng-position-paper-digitale-autonomie",
     "locator": "Kernboodschappen",
     "nagelezen": false
    }
   ],
   "praktijk": []
  },
  "B-UPDATES": {
   "titel": "Beveiligingsupdates gedurende een vaste ondersteuningstermijn",
   "v": [
    "V4",
    "V5"
   ],
   "varianten": {
    "eis": {
     "vorm": "eis",
     "tekst": "Opdrachtnemer vermeldt de ondersteuningstermijn waarin hij kosteloos beveiligingsupdates levert (ten minste vijf jaar, CRA art. 13 lid 8), meldt het einde van de ondersteuning ten minste twaalf maanden vooraf en geeft inzicht in de roadmap en levenscyclus van het product."
    }
   },
   "regels": [
    {
     "als": {
      "dienstmodel": "licentie"
     },
     "dan": "eis",
     "waarom": "Software die bij jou draait, is zo lang bruikbaar als de leverancier hem bijwerkt. De CRA legt de termijn op aan de fabrikant; in het contract maak je hem afdwingbaar en voorkom je dat je vastzit aan onveilige software (VNG EMVI4: roadmap en levenscyclus)."
    },
    {
     "als": {
      "apparaten": true
     },
     "dan": "eis",
     "waarom": "Apparaten zijn producten met digitale elementen: zonder updates moet je ze vervangen of onveilig laten draaien (CRA art. 13 lid 8)."
    }
   ],
   "anders": "Bij een dienst (SaaS, platform, beheer) houdt de leverancier de software zelf bij; dat valt onder de dienstafspraken.",
   "gibit": null,
   "passages": [
    {
     "id": "EMVI-4",
     "titel": "EMVI4: toekomstvastheid en flexibiliteit",
     "source": "handreiking-cloud",
     "locator": "bijlage 11, EMVI4 Toekomstvastheid en flexibiliteit",
     "nagelezen": false
    },
    {
     "id": "WET-CRA-ONDERSTEUNING",
     "titel": "Ondersteuningsperiode van ten minste vijf jaar",
     "source": "cra",
     "locator": "art. 13 lid 8",
     "nagelezen": false
    },
    {
     "id": "WET-CRA-UPDATES",
     "titel": "Beveiligingsupdates onverwijld en kosteloos",
     "source": "cra",
     "locator": "bijlage I, deel II, punt 8",
     "nagelezen": false
    }
   ],
   "praktijk": []
  },
  "B-OP-AFSTAND": {
   "titel": "Geen uitschakeling op afstand",
   "v": [
    "V5"
   ],
   "varianten": {
    "eis": {
     "vorm": "eis",
     "label": "verbod",
     "tekst": "De software en apparaten bevatten geen functies waarmee opdrachtnemer, zijn toeleveranciers of een derde de werking op afstand kunnen uitschakelen, beperken of wijzigen (bijvoorbeeld via licentiecontrole of updates) zonder toestemming van opdrachtgever. Opdrachtnemer beschrijft welke functies op afstand bestaan en hoe opdrachtgever die kan blokkeren."
    },
    "informatie": {
     "vorm": "eis",
     "label": "beschrijven en blokkeerbaar maken",
     "tekst": "Opdrachtnemer beschrijft welke functies de werking op afstand kunnen uitschakelen of beperken, inclusief licentiecontrole en updates, en hoe opdrachtgever die kan blokkeren of uitstellen. Licentievalidatie werkt ten minste [30] dagen zonder verbinding door."
    }
   },
   "regels": [
    {
     "als": {
      "dienstmodel": [
       "platform"
      ],
      "hoog_risico": true
     },
     "dan": "eis",
     "waarom": "Hoog risico: een buitenlandse overheid of de leverancier mag het platform dat jij beheert niet op afstand kunnen stilleggen (ECSF SOV-1: doordraaien bij een verzoek tot staken; CADA bijlage II 2.1 (i) en (j))."
    },
    {
     "als": {
      "dienstmodel": [
       "platform"
      ],
      "kritiek_proces": true
     },
     "dan": "eis",
     "waarom": "Kritiek proces: uitschakeling op afstand is een direct continuïteitsrisico."
    },
    {
     "als": {
      "apparaten": true,
      "hoog_risico": true
     },
     "dan": "eis",
     "waarom": "Apparaten bij een hoog risico: ook die mogen niet op afstand uit te schakelen zijn."
    },
    {
     "als": {
      "dienstmodel": [
       "licentie"
      ],
      "hoog_risico": true
     },
     "dan": "informatie",
     "waarom": "Hoog risico bij licenties: vrijwel alle standaardsoftware controleert de licentie en haalt updates op, dus een verbod sluit de markt uit. Wel wil je weten wat er op afstand kan en het kunnen blokkeren of uitstellen (ECSF SOV-1: doordraaien bij een verzoek tot staken; CADA bijlage II 2.1 (i) en (j))."
    },
    {
     "als": {
      "dienstmodel": [
       "licentie"
      ],
      "kritiek_proces": true
     },
     "dan": "informatie",
     "waarom": "Kritiek proces bij licenties: uitschakeling op afstand is een continuïteitsrisico, dus je wilt weten wat er kan en het kunnen blokkeren of uitstellen."
    }
   ],
   "anders": "Bij SaaS en beheer draait de dienst bij de leverancier: daar dekken het noodscenario en de exit dit risico. Zonder hoog risico of kritiek proces is de eis niet proportioneel.",
   "gibit": null,
   "passages": [
    {
     "id": "CADA-OP-AFSTAND",
     "titel": "Functies op afstand blokkeren; broncode-audit en migratieplan bij software van buiten de EU",
     "source": "cada",
     "locator": "bijlage II, 2.1 (i) ii en (j)",
     "nagelezen": false
    },
    {
     "id": "ECSF-SOV1-DOORDRAAIEN",
     "titel": "Doordraaien bij een verzoek tot staken of opschorten, of als de leverancier de support intrekt",
     "source": "ecsf",
     "locator": "§2, SOV-1",
     "nagelezen": false
    }
   ],
   "praktijk": []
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
      "seal": "SEAL-4"
     },
     "dan": "onafhankelijk",
     "waarom": "SEAL-4 (SVB-profiel C): hersteldata niet volledig afhankelijk van één leverancier (SVB C-TS-13)."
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
   "anders": "Bij lage gevolgen van uitval onder SEAL-4, of zonder gegevens bij de leverancier, volstaan de gewone afspraken.",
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
    },
    {
     "id": "GEMMA-S1-HERSTEL",
     "titel": "S1: maximale isolatie en volledig autonoom herstel",
     "source": "gemma",
     "locator": "S1 Hoog geclassificeerd (VNG Handreiking cloud, bijlage 8)",
     "nagelezen": false
    },
    {
     "id": "DORA-30-3C",
     "titel": "Bedrijfsnoodplannen invoeren en testen",
     "source": "dora",
     "locator": "art. 30 lid 3 onder c",
     "nagelezen": false
    },
    {
     "id": "TZ-BACKUP",
     "titel": "Back-ups bij voorkeur on-premise of buiten de primaire cloud",
     "source": "toezichthouders-digitale-autonomie",
     "locator": "Hoofdstuk over continuïteit",
     "nagelezen": false
    }
   ],
   "praktijk": []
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
    },
    {
     "als": {
      "gegevens_bij_leverancier": true,
      "seal": "SEAL-4"
     },
     "dan": "eis",
     "waarom": "SEAL-4 (SVB-profiel C): een aantoonbaar alternatief landingspad en een uitvoerbaar uitwijkpad (SVB C-TS-04, C-TS-12)."
    }
   ],
   "anders": "Uitwijk alleen bij hoge gevolgen, een kritiek proces of SEAL-4 (proportionaliteit).",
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
    },
    {
     "id": "DORA-30-3C",
     "titel": "Bedrijfsnoodplannen invoeren en testen",
     "source": "dora",
     "locator": "art. 30 lid 3 onder c",
     "nagelezen": false
    }
   ],
   "praktijk": []
  },
  "B-NOODSCENARIO": {
   "titel": "Noodscenario: de dienst valt plotseling weg (sanctie, stopzetting)",
   "v": [
    "V5"
   ],
   "varianten": {
    "contract": {
     "vorm": "contract",
     "tekst": "Het exitplan bevat naast een geplande overstap een scenario voor plotselinge onderbreking (bijvoorbeeld door sancties of een besluit van een overheid buiten de EER), met een back-up buiten de dienst en een aanpak om binnen een afgesproken termijn door te draaien."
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
     "id": "CADA-DERDELANDCONTROLE",
     "titel": "Maatregelen tegen zeggenschap van een derde land: toegang, continuïteit, sancties",
     "source": "cada",
     "locator": "bijlage II, 2.1 (g) i-iv",
     "nagelezen": false
    },
    {
     "id": "ECSF-SOV1-DOORDRAAIEN",
     "titel": "Doordraaien bij een verzoek tot staken of opschorten, of als de leverancier de support intrekt",
     "source": "ecsf",
     "locator": "§2, SOV-1",
     "nagelezen": false
    },
    {
     "id": "ECSF-SOV2-EXPORTCONTROLE",
     "titel": "Internationale regimes zoals exportcontrole",
     "source": "ecsf",
     "locator": "§2, SOV-2",
     "nagelezen": false
    },
    {
     "id": "RCB-3.2",
     "titel": "Getoetst exitplan met twee scenario's",
     "source": "rijks-cloudbeleid",
     "locator": "§3.2 Exit-plan",
     "nagelezen": false
    },
    {
     "id": "",
     "titel": "",
     "nagelezen": true,
     "source": "rijks-cloudbeleid",
     "locator": "§3.2 Exitplan: geplande exit en disruptieve onderbreking"
    }
   ],
   "praktijk": []
  },
  "B-FAILLISSEMENT": {
   "titel": "Continuïteit bij faillissement of stoppen van de leverancier",
   "v": [
    "V5"
   ],
   "varianten": {
    "contract": {
     "vorm": "contract",
     "tekst": "Bij faillissement, surseance of het stoppen van de dienst heeft opdrachtgever recht op zijn gegevens en op voortzetting gedurende een overgangsperiode."
    }
   },
   "regels": [
    {
     "als": {
      "gegevens_bij_leverancier": true
     },
     "dan": "contract",
     "waarom": "Als de leverancier wegvalt, moet je bij je gegevens kunnen."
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
    },
    {
     "id": "DORA-30-2D",
     "titel": "Toegang, herstel en teruggave van gegevens, ook bij insolventie of beëindiging",
     "source": "dora",
     "locator": "art. 30 lid 2 onder d",
     "nagelezen": false
    }
   ],
   "praktijk": [
    {
     "id": "VW-TN-343710-05",
     "soort": "eis",
     "titel": "Escrow van data en systemen",
     "tekst": "Dienstverlener stelt data en systemen op een gestructureerde wijze veilig zodat in geval van onvermogen van de Dienstverlener (zoals faillissement) Opdrachtgever deze zonder tussenkomst van derden ter beschikking heeft (Escrow)",
     "opdrachtgever": "Belastingsamenwerking voor Gemeenten en Waterschappen (BsGW)",
     "aanbesteding": "Hosting, storage en kantoorinfrastructuur voor Belastingsamenwerking Gemeenten en Waterschappen (BsGW)",
     "document": "Bijlage D3 -Programma van Eisen en Wensen - Onderdeel 3 Servicemanagement.xlsx",
     "artikel": "",
     "url": "https://www.tenderned.nl/aankondigingen/overzicht/343710",
     "datum": "2024-07-18",
     "model": false,
     "let_op": null
    },
    {
     "id": "VW-TN-427069-01",
     "soort": "eis",
     "titel": "Continuïteitsregeling of escrow",
     "tekst": "Opdrachtnemer beschikt over een continuïteitsregeling, waaronder escrow of een gelijkwaardige voorziening, zodat Opdrachtgever bij uitval of beëindiging toegang behoudt tot data, documentatie en noodzakelijke overdrachtsmiddelen.",
     "opdrachtgever": "Gemeenschappelijke Regeling Belastingsamenwerking SaBeWa Zeeland",
     "aanbesteding": "Beeldmateriaal  Sabewa Zeeland en deelnemende gemeenten",
     "document": "Bijlage 06 Programma van Eisen.xlsx",
     "artikel": "",
     "url": "https://www.tenderned.nl/aankondigingen/overzicht/427069",
     "datum": "2026-05-31",
     "model": false,
     "let_op": null
    },
    {
     "id": "VW-ARBIT-30-3",
     "soort": "contractclausule",
     "titel": "Ontbinding en opzegging",
     "tekst": "Opdrachtgever kan zonder voorafgaande aanmaning of ingebrekestelling met onmiddellijke ingang buiten rechte de Overeenkomst schriftelijk ontbinden, indien Wederpartij (voorlopige) surseance van betaling aanvraagt, Wederpartij zijn faillissement aanvraagt of in staat van faillissement wordt verklaard, de onderneming van Wederpartij wordt ontbonden, Wederpartij zijn onderneming staakt, sprake is van een ingrijpende wijziging in de zeggenschap over de activiteiten van de onderneming van Wederpartij, op een aanmerkelijk deel van het vermogen van Wederpartij beslag wordt gelegd of Wederpartij anderszins niet langer in staat moet worden geacht de verplichtingen uit de Overeenkomst na te komen. Deze bevoegdheid geldt ook indien zich gedurende de looptijd van de Overeenkomst ten aanzien van Wederpartij uitsluitingsgronden voordoen als bedoeld in artikel 2.86 van de Aanbestedingswet 2012.",
     "opdrachtgever": "ARBIT-2022",
     "aanbesteding": "",
     "document": "ARBIT-2022",
     "artikel": "30.3",
     "url": "https://wetten.overheid.nl/BWBR0047124/2022-09-10",
     "datum": "2022-09-10",
     "model": true,
     "let_op": null
    },
    {
     "id": "VW-ARVODI-21-3",
     "soort": "contractclausule",
     "titel": "Ontbinding en opzegging",
     "tekst": "Opdrachtgever kan zonder voorafgaande aanmaning of ingebrekestelling met onmiddellijke ingang buiten rechte de Overeenkomst schriftelijk of per e-mail ontbinden, als: a. Opdrachtnemer (voorlopige) surseance van betaling aanvraagt of Opdrachtnemer (voorlopige) surseance van betaling wordt verleend, b. Opdrachtnemer faillissement aanvraagt of in staat van faillissement wordt verklaard, c. de onderneming van Opdrachtnemer wordt ontbonden, Opdrachtnemer diens onderneming staakt, of sprake is van een ingrijpende wijziging in de zeggenschap over de activiteiten van de onderneming van Opdrachtnemer, waaronder een fusie of splitsing, d. op een aanmerkelijk deel van het vermogen van Opdrachtnemer beslag wordt gelegd, of e. Opdrachtnemer door andere omstandigheden niet langer in staat wordt geacht de verplichtingen uit de Overeenkomst na te kunnen komen. Opdrachtgever hoeft in al die gevallen geen schadevergoeding te betalen. Deze bevoegdheid geldt ook als zich gedurende de looptijd van de Overeenkomst verplichte uitsluitingsgronden voordoen als bedoeld in de aanbestedingswet- en regelgeving. Dit geldt ook als er facultatieve uitsluitingsgronden in de aanbestedingsstukken van toepassing zijn verklaard.",
     "opdrachtgever": "ARVODI-2025",
     "aanbesteding": "",
     "document": "ARVODI-2025",
     "artikel": "21.3",
     "url": "https://wetten.overheid.nl/BWBR0050901/2025-03-29",
     "datum": "2025-03-29",
     "model": true,
     "let_op": null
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
     "tekst": "Gunningscriterium: hoe borgt de inschrijver dat opdrachtgever doordraait als de dienst, de leverancier of zijn jurisdictie wegvalt? Beoordeeld op onafhankelijk herstel, geo-redundantie, spreiding over leveranciers en failover (VNG bijlage 11, EMVI1 en EMVI6)."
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
    },
    {
     "id": "EMVI-1",
     "titel": "EMVI1: marktspreiding en afhankelijkheden",
     "source": "handreiking-cloud",
     "locator": "bijlage 11, EMVI1 Marktspreiding en afhankelijkheden",
     "nagelezen": false
    }
   ],
   "praktijk": []
  },
  "B-BASISREGISTRATIE": {
   "titel": "Vóór publicatie: basisregistratie en publieke cloud afwegen",
   "v": [
    "V3",
    "V5"
   ],
   "varianten": {
    "eis": {
     "label": "brongegevens niet in de publieke cloud",
     "vorm": "eis",
     "tekst": "De brongegevens van de basisregistratie worden niet in een publieke cloud beheerd, ook niet gedeeltelijk. Opdrachtnemer mag een publieke cloud alleen inzetten voor extra capaciteit of prestaties, en geeft in zijn inschrijving aan waar de brongegevens staan en wie ze beheert."
    },
    "afweging": {
     "vorm": "voorbereiding",
     "tekst": "Het rijksbrede cloudbeleid stelt dat brongegevens van basisregistraties niet (alleen) in een publieke cloud horen. Voor decentrale overheden is dat referentie: leg vast hoe je dit weegt, en of de brongegevens ook buiten de dienst beschikbaar blijven.",
     "wie": "Proceseigenaar van de registratie, met CISO",
     "wanneer": "Vóór publicatie, voordat het Programma van Eisen vastligt"
    }
   },
   "regels": [
    {
     "als": {
      "organisatie": "rijk",
      "basisregistratie": true,
      "gegevens_bij_leverancier": true
     },
     "dan": "eis",
     "waarom": "Rijksdienst: brondata van basisregistraties worden niet in een publieke cloud beheerd (rijksbrede cloudbeleid §5.4, verplicht voor de rijksdienst)."
    },
    {
     "als": {
      "basisregistratie": true,
      "gegevens_bij_leverancier": true
     },
     "dan": "afweging",
     "waarom": "Basisregistratie bij een leverancier; het rijksbeleid (§5.4) is voor jou referentie."
    }
   ],
   "anders": "Geen basisregistratie, of de gegevens blijven bij jou.",
   "gibit": null,
   "passages": [
    {
     "id": "RCB-5.4-BASISREGISTRATIES",
     "titel": "Brondata van basisregistraties niet in een publieke cloud",
     "source": "rijks-cloudbeleid",
     "locator": "§5.4 Basisregistraties",
     "nagelezen": false
    }
   ],
   "praktijk": []
  },
  "B-WERKPLEK": {
   "titel": "Vóór publicatie: e-mail en documenten in de publieke cloud (rijksdienst)",
   "v": [
    "V1",
    "V3"
   ],
   "varianten": {
    "voorwaarden": {
     "vorm": "voorbereiding",
     "tekst": "E-mail en documenten van de rijksdienst mogen alleen in de publieke cloud als aan alle drie voorwaarden is voldaan: (a) onafhankelijk is vastgesteld dat de continuïteit van de dienstverlening anders in gevaar komt; (b) de risicoanalyse en het exitplan volgens het rijksbrede cloudbeleid zijn gemaakt en getoetst; (c) het besluit is geaccordeerd door de betrokken minister in overeenstemming met de bewindspersoon voor digitalisering. Leg dat vast vóór publicatie, of vraag een dienst die niet in een publieke cloud draait.",
     "wie": "CIO van de organisatie, met CISO",
     "wanneer": "Vóór publicatie: alle drie voorwaarden moeten dan vastgesteld zijn"
    }
   },
   "regels": [
    {
     "als": {
      "organisatie": "rijk",
      "werkplek": true,
      "clouddienst": true
     },
     "dan": "voorwaarden",
     "waarom": "Rijksdienst, e-mail of documenten als clouddienst: dat mag alleen onder de drie voorwaarden van het rijksbrede cloudbeleid (§4.5)."
    }
   ],
   "anders": "Alleen voor de rijksdienst, bij e-mail of documentopslag als clouddienst.",
   "gibit": null,
   "passages": [
    {
     "id": "RCB-4.5-WERKPLEK",
     "titel": "E-mail en documenten alleen onder drie voorwaarden in de publieke cloud (rijksdienst)",
     "source": "rijks-cloudbeleid",
     "locator": "§4.5 Email en bestandsopslag",
     "nagelezen": false
    }
   ],
   "praktijk": []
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
 "afbakening": "Dit advies gaat alleen over soevereiniteit. Gewone informatiebeveiliging (BIO2, MFA, patchen, ISO 27001) en privacy zonder doorgifte vallen erbuiten.",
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
  "vergelijking": [
   {
    "source": "svb-handreiking-profielen",
    "locator": "§2.4.1 Relatie met SEAL (indicatief)"
   },
   {
    "source": "gemma",
    "locator": "S1-S4 (VNG Handreiking cloud, bijlage 8); koppeling aan SEAL door het team"
   }
  ],
  "niveaus": {
   "SEAL-1": {
    "titel": "Juridische soevereiniteit",
    "uitleg": "EU-recht is formeel van toepassing, maar beperkt afdwingbaar.",
    "ook": "GEMMA S4 (marktcloud)"
   },
   "SEAL-2": {
    "titel": "Datasoevereiniteit",
    "uitleg": "EU-recht geldt en is afdwingbaar; er blijven wezenlijke afhankelijkheden buiten de EU.",
    "ook": "SVB-profiel A; GEMMA S3 (EU/NL-cloud met eisen)"
   },
   "SEAL-3": {
    "titel": "Digitale weerbaarheid",
    "uitleg": "Wezenlijke invloed vanuit de EU; zeggenschap van buiten de EU is marginaal.",
    "ook": "SVB-profiel B; GEMMA S2 (soevereine overheidscloud)"
   },
   "SEAL-4": {
    "titel": "Volledige digitale soevereiniteit",
    "uitleg": "Technologie en beheer volledig onder EU-zeggenschap, alleen onder EU-recht.",
    "ook": "SVB-profiel C (selectief); GEMMA S1 (hoog geclassificeerd)"
   }
  }
 },
 "casussen": [
  {
   "id": "bag-purmerend",
   "naam": "SaaS BAG-applicatie, Purmerend (met Oostzaan, Waterland en Wormerland)",
   "seal": "SEAL-2",
   "antwoorden": {
    "organisatie": "decentraal",
    "dienstmodel": "saas",
    "via_reseller": false,
    "gezamenlijk": true,
    "basisregistratie": true,
    "apparaten": false
   },
   "herkomst": {
    "organisatie": "\"for four municipalities: Purmerend, Oostzaan, Waterland and Wormerland\"",
    "dienstmodel": "\"A multi-tenant SaaS application for the BAG\"",
    "via_reseller": "\"a replacement by one supplier\"",
    "gezamenlijk": "\"Gemeente Purmerend procures on behalf of all four\"",
    "basisregistratie": "\"The BAG is a statutory base register\"",
    "apparaten": "scope: software, koppelingen, implementatie en hosting; geen apparaten"
   },
   "bestand": "casussen/bag-purmerend.yaml"
  },
  {
   "id": "bsgw-hosting",
   "naam": "Hosting, storage en kantoorinfrastructuur, BsGW (belastingsamenwerking gemeenten en waterschappen)",
   "seal": "SEAL-2",
   "antwoorden": {
    "organisatie": "decentraal",
    "dienstmodel": "beheer",
    "persoonsgegevens": true,
    "gezamenlijk": true
   },
   "herkomst": {
    "organisatie": "opdrachtgever is de Belastingsamenwerking voor Gemeenten en Waterschappen (BsGW)",
    "dienstmodel": "aanbesteding \"Hosting, storage en kantoorinfrastructuur\" (VW-TN-343710-04: \"datacenters, waarbij de data van Opdrachtgever binnen de EER is opgeslagen\")",
    "persoonsgegevens": "\"risico's voor de rechten en vrijheden van betrokkenen waarvan gegevens worden verwerkt in de voorziening\" (VW-TN-343710-03); verwerkersovereenkomst (VW-TN-343710-4-5)",
    "gezamenlijk": "meerdere gemeenten en waterschappen: de opdrachtgever is een samenwerking van gemeenten en waterschappen"
   },
   "bestand": "casussen/bsgw-hosting.yaml"
  },
  {
   "id": "den-helder-datafundament",
   "naam": "Datafundament, gemeente Den Helder",
   "seal": "SEAL-2",
   "antwoorden": {
    "organisatie": "decentraal",
    "dienstmodel": "saas",
    "keten_derde": true,
    "inrichting": true
   },
   "herkomst": {
    "organisatie": "opdrachtgever is Gemeente Den Helder (Datafundament gemeente Den Helder)",
    "dienstmodel": "\"voorziening voor SaaS-escrow ten behoeve van de componenten die gehost worden aangeboden\" (VW-TN-440652-E77)",
    "keten_derde": "\"driepartijenovereenkomst met de hostingpartij en een onafhankelijke escrow-agent\" (VW-TN-440652-E77)",
    "inrichting": "\"SaaS-escrow ... voor minimaal de IaC, de opgeslagen data en de ETL-pipelines\" (VW-TN-440652-6-3)"
   },
   "bestand": "casussen/den-helder-datafundament.yaml"
  },
  {
   "id": "ggd-forensisch",
   "naam": "Forensische applicatie, GGD (vervanging eigenbouw)",
   "seal": "SEAL-3",
   "antwoorden": {
    "organisatie": "decentraal",
    "persoonsgegevens": true,
    "bijzondere_persoonsgegevens": true,
    "apparaten": false
   },
   "herkomst": {
    "organisatie": "\"a Dutch GGD (municipal public health service)\"",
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
    "organisatie": "decentraal",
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
    "organisatie": "\"for the City of Amsterdam\"",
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
   "id": "montfoort-financieel",
   "naam": "Financieel systeem als SaaS, gemeente Montfoort",
   "seal": "SEAL-2",
   "antwoorden": {
    "organisatie": "decentraal",
    "dienstmodel": "saas"
   },
   "herkomst": {
    "organisatie": "opdrachtgever is Gemeente Montfoort (Gemeente Montfoort - Financieel Systeem)",
    "dienstmodel": "\"De SaaS-applicatie moet ... ondersteunen\" (eis VW-TN-451800-03)"
   },
   "bestand": "casussen/montfoort-financieel.yaml"
  },
  {
   "id": "reseller-standaardprogrammatuur",
   "naam": "Standaardprogrammatuur via een reseller, GGD Hollands Noorden",
   "seal": "SEAL-2",
   "antwoorden": {
    "organisatie": "decentraal",
    "dienstmodel": "licentie",
    "via_reseller": true,
    "gezamenlijk": false
   },
   "herkomst": {
    "organisatie": "\"GGD Hollands Noorden (a public-law body in the health sector, based in Alkmaar)\"",
    "dienstmodel": "\"a procurement of licences, not of a service\"",
    "via_reseller": "\"standard software through a reseller\"",
    "gezamenlijk": "één raamovereenkomst van GGD Hollands Noorden"
   },
   "bestand": "casussen/reseller-standaardprogrammatuur.yaml"
  }
 ],
 "begrippen": {
  "persoonsgegevens": {
   "term": "Persoonsgegevens",
   "ook": [
    "persoonsgegeven"
   ],
   "uitleg": "Alle informatie over een persoon die je kunt herkennen of terugvinden: een naam, e-mailadres, IP-adres, BSN of een dossier over iemand. Ook gebruikersaccounts en logbestanden met namen tellen mee.",
   "bron": {
    "source": "avg",
    "locator": "art. 4 lid 1",
    "naam": "Algemene verordening gegevensbescherming (AVG / GDPR)"
   }
  },
  "bijzondere_persoonsgegevens": {
   "term": "Bijzondere persoonsgegevens",
   "ook": [],
   "uitleg": "Extra gevoelige persoonsgegevens, zoals over gezondheid, ras of etniciteit, godsdienst, politieke opvattingen, seksuele leven, of biometrische en genetische gegevens. Strafrechtelijke gegevens en het BSN hebben een vergelijkbare extra bescherming.",
   "bron": {
    "source": "avg",
    "locator": "art. 9 en 10; UAVG art. 46",
    "naam": "Algemene verordening gegevensbescherming (AVG / GDPR)"
   }
  },
  "bsn": {
   "term": "BSN",
   "ook": [
    "burgerservicenummer"
   ],
   "uitleg": "Burgerservicenummer: het unieke persoonsnummer van iedere ingeschreven inwoner. Je mag het alleen gebruiken als een wet dat toestaat.",
   "bron": {
    "source": "uavg",
    "locator": "art. 46",
    "naam": "Uitvoeringswet Algemene verordening gegevensbescherming (UAVG)"
   }
  },
  "verwerker": {
   "term": "Verwerker",
   "ook": [
    "verwerkersovereenkomst"
   ],
   "uitleg": "Een partij die persoonsgegevens verwerkt in opdracht van jouw organisatie, zoals een SaaS-leverancier. Met een verwerker sluit je een verwerkersovereenkomst.",
   "bron": {
    "source": "avg",
    "locator": "art. 4 lid 8 en art. 28",
    "naam": "Algemene verordening gegevensbescherming (AVG / GDPR)"
   }
  },
  "subverwerker": {
   "term": "Subverwerker",
   "ook": [
    "subverwerkers"
   ],
   "uitleg": "Een partij die de verwerker zelf inschakelt, bijvoorbeeld het datacenter of cloudplatform waarop de dienst draait. Ook voor hen gelden de afspraken over je gegevens.",
   "bron": {
    "source": "avg",
    "locator": "art. 28 lid 2 en 4",
    "naam": "Algemene verordening gegevensbescherming (AVG / GDPR)"
   }
  },
  "gerubriceerd": {
   "term": "Gerubriceerde informatie",
   "ook": [
    "gerubriceerd",
    "gerubriceerde",
    "Departementaal Vertrouwelijk"
   ],
   "uitleg": "Informatie die de overheid formeel als geheim heeft aangemerkt, van Departementaal Vertrouwelijk tot Staatsgeheim. Voor de meeste gegevens van gemeenten, provincies en waterschappen geldt dit niet.",
   "bron": {
    "source": "abro",
    "locator": "begrippen; VIR-BI",
    "naam": "Algemene Beveiligingseisen voor Rijksoverheidsopdrachten (ABRO 2026)"
   }
  },
  "saas": {
   "term": "SaaS",
   "ook": [
    "software als dienst"
   ],
   "uitleg": "Software als dienst: de leverancier draait de applicatie in zijn eigen omgeving en jij gebruikt hem via internet. Je gegevens staan dan bij de leverancier.",
   "bron": null
  },
  "paas_iaas": {
   "term": "PaaS en IaaS",
   "ook": [
    "PaaS",
    "IaaS"
   ],
   "uitleg": "Platform of infrastructuur als dienst: de leverancier levert rekenkracht, opslag of een platform, en jij (of een ander) draait daar je eigen applicaties op.",
   "bron": null
  },
  "licentie": {
   "term": "Licentie",
   "ook": [
    "licenties"
   ],
   "uitleg": "Het recht om software te gebruiken die je zelf installeert en beheert. De software draait bij jou, tenzij de leverancier op afstand meekijkt of gegevens ophaalt.",
   "bron": null
  },
  "reseller": {
   "term": "Reseller",
   "ook": [
    "tussenpartij"
   ],
   "uitleg": "Een tussenpartij die software of diensten van een ander doorverkoopt. De reseller draait zelf niets: de eisen moeten bij de maker of aanbieder terechtkomen.",
   "bron": null
  },
  "telemetrie": {
   "term": "Telemetrie",
   "ook": [],
   "uitleg": "Gegevens die software automatisch naar de maker stuurt, bijvoorbeeld over gebruik, fouten of prestaties. Daarin kunnen ook gegevens van jouw organisatie zitten.",
   "bron": null
  },
  "support_op_afstand": {
   "term": "Support op afstand",
   "ook": [],
   "uitleg": "Hulp van de leverancier waarbij die via internet inlogt op jouw systemen. Daarmee kan hij ook bij je gegevens.",
   "bron": null
  },
  "marktverkenning": {
   "term": "Marktverkenning",
   "ook": [],
   "uitleg": "Het onderzoek vóór de aanbesteding naar welke aanbieders en oplossingen er zijn. Daaruit weet je bijvoorbeeld of er genoeg alternatieven zijn en waar de aanbieders hun dienst draaien.",
   "bron": {
    "source": "aanbestedingswet",
    "locator": "art. 2.51 (voorafgaande marktconsultatie)",
    "naam": "Aanbestedingswet 2012 and Aanbestedingsbesluit"
   }
  },
  "niet_eu_recht": {
   "term": "Recht van buiten de EER",
   "ook": [
    "niet-EU-recht",
    "buiten de EER",
    "buiten de EU"
   ],
   "uitleg": "Wetten van een land buiten de Europese Economische Ruimte (de EU plus Noorwegen, IJsland en Liechtenstein) die een leverancier kunnen verplichten gegevens af te geven, ook als die in Europa staan. Dat kan gelden via de moedermaatschappij, het cloudplatform of het supportteam.",
   "bron": {
    "source": "ecsf",
    "locator": "SOV-2 en SOV-4",
    "naam": "European Cloud Sovereignty Framework (SEAL levels)"
   }
  },
  "eer": {
   "term": "EER",
   "ook": [],
   "uitleg": "Europese Economische Ruimte: de EU-landen plus IJsland, Liechtenstein en Noorwegen. Binnen de EER gelden de Europese privacyregels.",
   "bron": {
    "source": "avg",
    "locator": "hoofdstuk V (doorgifte buiten de EER)",
    "naam": "Algemene verordening gegevensbescherming (AVG / GDPR)"
   }
  },
  "kritiek_proces": {
   "term": "Kritiek proces",
   "ook": [
    "kritieke processen"
   ],
   "uitleg": "Een proces waarvan uitval ernstige gevolgen heeft voor inwoners, de veiligheid of de overheid zelf. Voor gemeenten is er de IBD-lijst kritieke processen.",
   "bron": null
  },
  "vitaal": {
   "term": "Vitaal proces",
   "ook": [
    "vitale aanbieder",
    "vitaal"
   ],
   "uitleg": "Een proces dat zo belangrijk is voor de samenleving dat de overheid het als vitaal heeft aangewezen, zoals drinkwater of energie. Na de invoering van de Wwke heten dit kritieke entiteiten.",
   "bron": {
    "source": "wwke",
    "locator": "Wet weerbaarheid kritieke entiteiten",
    "naam": "Wet weerbaarheid kritieke entiteiten (Wwke, Dutch implementation of the EU CER directive)"
   }
  },
  "essentiele_entiteit": {
   "term": "Essentiële entiteit",
   "ook": [
    "essentiële entiteiten"
   ],
   "uitleg": "Een organisatie die onder de zwaarste plichten van de Cyberbeveiligingswet valt, waaronder overheidsorganisaties. Die moet onder meer zorgen voor de beveiliging van haar netwerken en systemen.",
   "bron": {
    "source": "cbw",
    "locator": "Cyberbeveiligingswet",
    "naam": "Cyberbeveiligingswet (Cbw, Dutch implementation of NIS2)"
   }
  },
  "cbw": {
   "term": "Cyberbeveiligingswet",
   "ook": [
    "Cbw"
   ],
   "uitleg": "De Nederlandse wet die de Europese NIS2-richtlijn invoert. Organisaties die eronder vallen, moeten hun digitale risico's beheersen en incidenten melden.",
   "bron": {
    "source": "cbw",
    "locator": "Cyberbeveiligingswet",
    "naam": "Cyberbeveiligingswet (Cbw, Dutch implementation of NIS2)"
   }
  },
  "ibd": {
   "term": "IBD",
   "ook": [],
   "uitleg": "Informatiebeveiligingsdienst voor gemeenten (onderdeel van de VNG). Maakt onder meer de lijst kritieke processen en de inkoopteksten voor gemeenten.",
   "bron": null
  },
  "basisregistratie": {
   "term": "Basisregistratie",
   "ook": [
    "basisregistraties"
   ],
   "uitleg": "Een wettelijk aangewezen registratie met gegevens die de hele overheid moet gebruiken, zoals de BAG (adressen en gebouwen), BRP (personen) en BGT (topografie).",
   "bron": {
    "source": "wet-bag",
    "locator": "Wet basisregistratie adressen en gebouwen",
    "naam": "Wet basisregistratie adressen en gebouwen (Wet BAG)"
   }
  },
  "rijksdienst": {
   "term": "Rijksdienst",
   "ook": [],
   "uitleg": "De ministeries en de organisaties die eronder vallen, zoals agentschappen. Voor hen zijn het rijksbrede cloudbeleid en de ABRO verplicht; voor andere overheden zijn het voorbeelden.",
   "bron": {
    "source": "rijks-cloudbeleid",
    "locator": "§2 en voetnoot 14",
    "naam": "Rijksbreed cloudbeleid (revision of 3 July 2026)"
   }
  },
  "decentrale_overheid": {
   "term": "Decentrale overheid",
   "ook": [],
   "uitleg": "Gemeenten, provincies, waterschappen en hun samenwerkingsverbanden (gemeenschappelijke regelingen, zoals een GGD).",
   "bron": null
  },
  "seal": {
   "term": "SEAL-niveau",
   "ook": [
    "SEAL"
   ],
   "uitleg": "Sovereignty Effective Assurance Level: een schaal van 1 tot 4 uit het Europese Cloud Sovereignty Framework die aangeeft hoeveel soevereiniteit een dienst moet bieden. Het niveau ligt vooraf vast.",
   "bron": {
    "source": "ecsf",
    "locator": "SEAL-niveaus",
    "naam": "European Cloud Sovereignty Framework (SEAL levels)"
   }
  },
  "inrichting": {
   "term": "Inrichting",
   "ook": [
    "configuratie",
    "maatwerk"
   ],
   "uitleg": "Alles wat je bovenop de standaardsoftware instelt of laat bouwen: configuratie, koppelingen, scripts en maatwerk. Bij een overstap wil je dat ook kunnen meenemen.",
   "bron": null
  },
  "exitplan": {
   "term": "Exitplan",
   "ook": [],
   "uitleg": "Afspraken over hoe je overstapt naar een andere leverancier of zelf verdergaat: welke gegevens je krijgt, in welk formaat, hoe snel, en hoe de oude leverancier je gegevens wist.",
   "bron": {
    "source": "data-act",
    "locator": "art. 23 tot en met 31 (overstappen)",
    "naam": "Data Act (EU)"
   }
  },
  "escrow": {
   "term": "Escrow",
   "ook": [
    "data-escrow"
   ],
   "uitleg": "Een regeling waarbij een onafhankelijke derde de broncode, gegevens of configuratie bewaart, zodat jij erbij kunt als de leverancier failliet gaat of stopt.",
   "bron": {
    "source": "gibit",
    "locator": "art. 39.2 (data-escrow)",
    "naam": "GIBIT (Gemeentelijke Inkoopvoorwaarden bij IT)"
   }
  },
  "sbom": {
   "term": "Softwarestuklijst (SBOM)",
   "ook": [
    "SBOM",
    "softwarestuklijst"
   ],
   "uitleg": "Een lijst van alle onderdelen in een softwareproduct, ook van derden en open source. Daarmee zie je snel of een bekend lek jou raakt.",
   "bron": {
    "source": "cra",
    "locator": "bijlage I, deel II",
    "naam": "Cyber Resilience Act (EU)"
   }
  },
  "sleutelbeheer": {
   "term": "Sleutelbeheer",
   "ook": [
    "sleutels"
   ],
   "uitleg": "Wie de sleutels beheert waarmee je gegevens versleuteld zijn. Houd je die zelf, dan kan de leverancier je gegevens niet lezen, ook niet als hij daartoe gedwongen wordt.",
   "bron": null
  },
  "data_act": {
   "term": "Data Act",
   "ook": [],
   "uitleg": "Europese verordening met onder meer het recht om over te stappen naar een andere clouddienst, en het recht op de gegevens die je apparaten maken.",
   "bron": {
    "source": "data-act",
    "locator": "Verordening (EU) 2023/2854",
    "naam": "Data Act (EU)"
   }
  },
  "avg": {
   "term": "AVG",
   "ook": [],
   "uitleg": "Algemene verordening gegevensbescherming: de Europese privacywet.",
   "bron": {
    "source": "avg",
    "locator": "Verordening (EU) 2016/679",
    "naam": "Algemene verordening gegevensbescherming (AVG / GDPR)"
   }
  },
  "gibit": {
   "term": "GIBIT",
   "ook": [],
   "uitleg": "Gemeentelijke Inkoopvoorwaarden bij IT van de VNG: standaardvoorwaarden voor IT-contracten van gemeenten. Je verklaart ze van toepassing en vult aan.",
   "bron": {
    "source": "gibit",
    "locator": "GIBIT 2025",
    "naam": "GIBIT (Gemeentelijke Inkoopvoorwaarden bij IT)"
   }
  },
  "arbit": {
   "term": "ARBIT",
   "ook": [
    "ARVODI"
   ],
   "uitleg": "Algemene Rijksvoorwaarden bij IT-overeenkomsten (ARBIT) en voor diensten (ARVODI): de standaardvoorwaarden van de rijksdienst, vergelijkbaar met de GIBIT.",
   "bron": {
    "source": "arbit",
    "locator": "ARBIT-2022",
    "naam": "ARBIT-2022 (Algemene Rijksvoorwaarden bij IT-overeenkomsten)"
   }
  },
  "abro": {
   "term": "ABRO",
   "ook": [],
   "uitleg": "Algemene Beveiligingseisen voor Rijksoverheidsopdrachten: eisen voor leveranciers die met gerubriceerde informatie werken. Verplicht voor de rijksdienst.",
   "bron": {
    "source": "abro",
    "locator": "ABRO 2026",
    "naam": "Algemene Beveiligingseisen voor Rijksoverheidsopdrachten (ABRO 2026)"
   }
  },
  "rijksbrede_cloudbeleid": {
   "term": "Rijksbrede cloudbeleid",
   "ook": [
    "rijksbeleid",
    "cloudbeleid"
   ],
   "uitleg": "Het beleid van het Rijk over het gebruik van cloud, onder meer over kritieke processen, basisregistraties en e-mail. Verplicht voor de rijksdienst, een voorbeeld voor andere overheden.",
   "bron": {
    "source": "rijks-cloudbeleid",
    "locator": "Herziening rijksbreed cloudbeleid, juli 2026",
    "naam": "Rijksbreed cloudbeleid (revision of 3 July 2026)"
   }
  },
  "gunningscriterium": {
   "term": "Gunningscriterium",
   "ook": [
    "gunningscriteria"
   ],
   "uitleg": "Een punt waarop je inschrijvingen vergelijkt en scoort. Wie beter scoort, maakt meer kans; het is geen harde eis.",
   "bron": {
    "source": "aanbestedingswet",
    "locator": "art. 2.114 en 2.115",
    "naam": "Aanbestedingswet 2012 and Aanbestedingsbesluit"
   }
  },
  "programma_van_eisen": {
   "term": "Programma van Eisen",
   "ook": [
    "knock-out"
   ],
   "uitleg": "De eisen waaraan elke inschrijving moet voldoen. Voldoet een inschrijving niet, dan valt die af (knock-out).",
   "bron": null
  },
  "open_punt": {
   "term": "Open punt",
   "ook": [],
   "uitleg": "Een onderdeel van het advies dat nog niet besloten is, omdat een antwoord ontbreekt of 'weet ik niet' is. Los het op vóór publicatie.",
   "bron": null
  },
  "uitwijk": {
   "term": "Uitwijk",
   "ook": [],
   "uitleg": "Een tweede locatie of omgeving waar de dienst verder kan draaien als de eerste uitvalt.",
   "bron": null
  }
 },
 "rechtspraak": {
  "uitspraken": {
   "kolin": {
    "instantie": "Hof van Justitie van de EU",
    "datum": "2024-10-22",
    "kenmerk": "C-652/22 (Kolin), ECLI:EU:C:2024:910",
    "url": "https://curia.europa.eu/juris/document/document.jsf?docid=291384",
    "kern": "Een onderneming uit een land dat met de EU geen verdrag heeft over gelijke toegang tot overheidsopdrachten, kan zich niet op de Europese aanbestedingsrichtlijnen beroepen. De aanbestedende dienst beslist per aanbesteding of hij zo'n onderneming toelaat, en mag haar dan ook anders behandelen, mits dat transparant in de stukken staat.",
    "betekenis": "Dit geldt niet voor landen met zo'n verdrag, zoals de partijen bij de WTO-overeenkomst inzake overheidsopdrachten (GPA): die behandel je gelijk aan Europese ondernemingen. Een harde eis 'Europese leverancier' blijft daarom riskant. Het advies vraagt functionele maatregelen (wie kan bij je gegevens, onder welk recht), die voor iedere inschrijver gelijk gelden.",
    "bouwstenen": [
     "herkomst",
     "B-JURISDICTIE-INFO",
     "B-JURISDICTIE-GUNNING",
     "B-RESTRISICO"
    ],
    "gelezen_via": [
     "https://pelsrijcken.nl/kennis/aanbestedende-dienst-beslist-zelf-over-toelating-en-behandeling-derdelanders",
     "https://www.vandoorne.com/artikelen/jurisprudentie-alarm-mag-een-partij-uit-een-niet-lidstaat-worden-uitgesloten-van-een-aanbesteding-op-grond-van-nationaal-recht/"
    ],
    "nagelezen": false
   },
   "crrc": {
    "instantie": "Hof van Justitie van de EU",
    "datum": "",
    "kenmerk": "C-266/22 (CRRC Qingdao Sifang)",
    "url": "https://eur-lex.europa.eu/legal-content/NL/TXT/?uri=CELEX:62022CJ0266",
    "kern": "Een lidstaat mag ondernemingen uit derde landen niet met een eigen, algemene nationale regeling van aanbestedingen uitsluiten; daarvoor is toestemming van de EU nodig. De keuze per aanbesteding (zie Kolin) blijft bij de aanbestedende dienst.",
    "betekenis": "Uitsluiten op herkomst kan niet via een algemene regel. Wat wel kan: per opdracht, transparant en gemotiveerd, en alleen voor landen zonder verdrag. Ook dit wijst naar functionele eisen in plaats van herkomsteisen.",
    "bouwstenen": [
     "herkomst",
     "B-RESTRISICO"
    ],
    "gelezen_via": [
     "https://www.vandoorne.com/artikelen/jurisprudentie-alarm-mag-een-partij-uit-een-niet-lidstaat-worden-uitgesloten-van-een-aanbesteding-op-grond-van-nationaal-recht/"
    ],
    "nagelezen": false
   },
   "softwareone": {
    "instantie": "Voorzieningenrechter Rechtbank Den Haag",
    "datum": "2025-01-10",
    "kenmerk": "ECLI:NL:RBDHA:2025:241",
    "url": "https://uitspraken.rechtspraak.nl/details?id=ECLI:NL:RBDHA:2025:241",
    "kern": "De Staat vroeg bij een aanbesteding van softwarelicenties via resellers dat de reseller een verwerkersovereenkomst sloot en onbeperkt aansprakelijk was voor schendingen van de AVG. De rechter vond beide eisen disproportioneel, omdat de reseller geen toegang heeft tot de persoonsgegevens en ze niet verwerkt; de Staat had niet aangetoond waarom het nodig was, en er waren minder bezwarende alternatieven. Hij volgde daarmee de Commissie van Aanbestedingsexperts.",
    "betekenis": "Leg eisen over gegevens bij de partij die er echt bij kan. Daarom zet het advies bij een reseller de eisen bij de maker of aanbieder, en vraagt het een verwerkersovereenkomst alleen als de leverancier persoonsgegevens verwerkt.",
    "bouwstenen": [
     "B-RESELLER",
     "B-VERWERKER",
     "B-KETEN"
    ],
    "gelezen_via": [
     "https://www.dutchitchannel.nl/news/594296/rechtbank-den-haag-oordeelt-over-proportionaliteit-voorwaarden-aanbesteding-softwarelicenties"
    ],
    "nagelezen": false
   },
   "cvae-492": {
    "instantie": "Commissie van Aanbestedingsexperts (advies, geen rechtspraak)",
    "datum": "2019-01-25",
    "kenmerk": "Advies 492",
    "url": "https://www.commissievanaanbestedingsexperts.nl/documenten/2019/01/25/advies-492",
    "kern": "Een eis dat de opdrachtnemer een locatie heeft met directe toegang tot de airside van Schiphol, was niet disproportioneel: de aanbesteder legde uit waarom het nodig was (beveiligd vervoer, te weinig eigen capaciteit) en er was geen minder ingrijpend alternatief.",
    "betekenis": "Een locatie-eis kan, als je motiveert waarom hij nodig is en waarom iets lichters niet volstaat. Leg die motivering vast, zoals het advies bij datalocatie en beheer vanuit de EER doet met het waarom en de bronnen.",
    "bouwstenen": [
     "B-LOCATIE",
     "B-BEHEER-EER",
     "B-CONTROLPLANE"
    ],
    "gelezen_via": [
     "https://www.commissievanaanbestedingsexperts.nl/documenten/2019/01/25/advies-492"
    ],
    "nagelezen": false
   }
  },
  "zoeken": {
   "B-LOCATIE": "aanbesteding datalocatie EER",
   "B-CONTROLPLANE": "aanbesteding beheer EER cloud",
   "B-BEHEER-EER": "aanbesteding beheer EER cloud",
   "B-VERWERKER": "aanbesteding verwerkersovereenkomst proportionaliteit",
   "B-SUBVERWERKERS": "aanbesteding subverwerkers",
   "B-RESELLER": "aanbesteding reseller verwerkersovereenkomst",
   "B-JURISDICTIE-INFO": "aanbesteding jurisdictie cloud",
   "B-JURISDICTIE-GUNNING": "aanbesteding gunningscriterium soevereiniteit",
   "B-RESTRISICO": "aanbesteding derde landen inschrijver",
   "B-EXIT": "aanbesteding exitstrategie cloud",
   "B-LOCKIN-GUNNING": "aanbesteding vendor lock-in",
   "B-SPREIDING": "aanbesteding percelen motivering",
   "B-ESCROW": "aanbesteding escrow",
   "B-FAILLISSEMENT": "aanbesteding faillissement leverancier continuïteit",
   "B-AUDIT": "aanbesteding auditrecht ISO 27001",
   "B-STANDAARDEN": "aanbesteding open standaarden"
  }
 },
 "bronnen": {
  "aanbestedingsrichtlijn-2014-24": {
   "name": "Directive 2014/24/EU on public procurement",
   "url": "https://eur-lex.europa.eu/eli/dir/2014/24/oj"
  },
  "aanbestedingswet": {
   "name": "Aanbestedingswet 2012 and Aanbestedingsbesluit",
   "url": "https://wetten.overheid.nl/BWBR0032203"
  },
  "abro": {
   "name": "Algemene Beveiligingseisen voor Rijksoverheidsopdrachten (ABRO 2026)",
   "url": "https://open.overheid.nl/details/a13699d9-fcf4-43ef-b282-ece9519e9b81"
  },
  "ai-act": {
   "name": "AI Act (EU)",
   "url": "https://eur-lex.europa.eu/eli/reg/2024/1689/oj"
  },
  "ams-inkooptool-lijst": {
   "name": "Requirement library of the DACC procurement-requirements tool",
   "url": null
  },
  "arbit": {
   "name": "ARBIT-2022 (Algemene Rijksvoorwaarden bij IT-overeenkomsten)",
   "url": "https://wetten.overheid.nl/BWBR0047124/2022-09-10"
  },
  "archiefwet": {
   "name": "Archiefwet",
   "url": "https://zoek.officielebekendmakingen.nl/stb-2026-149.html"
  },
  "arvodi": {
   "name": "ARVODI-2025 (Algemene Rijksvoorwaarden voor het verstrekken van opdrachten tot het verrichten van diensten)",
   "url": "https://wetten.overheid.nl/BWBR0050901/2025-03-29"
  },
  "atlas-svb": {
   "name": "ATLAS (Assessment Tool voor Leveranciers, Autonomie en Soevereiniteit), SVB",
   "url": "https://github.com/govtechnl/onegov3-inkooptafel/blob/main/resources/svb/ATLAS_v0.7.html"
  },
  "avg": {
   "name": "Algemene verordening gegevensbescherming (AVG / GDPR)",
   "url": "https://eur-lex.europa.eu/eli/reg/2016/679/oj"
  },
  "bio2": {
   "name": "Baseline Informatiebeveiliging Overheid 2 (BIO2)",
   "url": "https://www.bio-overheid.nl"
  },
  "boamp": {
   "name": "BOAMP (Bulletin officiel des annonces des marchés publics), France",
   "url": "https://boamp-datadila.opendatasoft.com/api/explore/v2.1/catalog/datasets/boamp/records"
  },
  "bzk-referentiekader": {
   "name": "Referentiekader digitale autonomie (BZK)",
   "url": null
  },
  "cada": {
   "name": "Cloud and AI Development Act (CADA, EU proposal)",
   "url": "https://digital-strategy.ec.europa.eu/en/library/proposal-cloud-and-ai-development-act-cada"
  },
  "cbw": {
   "name": "Cyberbeveiligingswet (Cbw, Dutch implementation of NIS2)",
   "url": "https://www.eerstekamer.nl/wetsvoorstel/36764_cyberbeveiligingswet"
  },
  "cer-richtlijn": {
   "name": "Critical Entities Resilience directive (EU) 2022/2557",
   "url": "https://eur-lex.europa.eu/eli/dir/2022/2557/oj"
  },
  "cra": {
   "name": "Cyber Resilience Act (EU)",
   "url": "https://eur-lex.europa.eu/eli/reg/2024/2847/oj"
  },
  "dacc-volwassenheidsmodel": {
   "name": "Volwassenheidsmodel Digitale Autonomie (DACC)",
   "url": "https://vng.nl/nieuws/nieuw-model-geeft-gemeenten-meer-grip-op-digitale-autonomie"
  },
  "data-act": {
   "name": "Data Act (EU)",
   "url": "https://eur-lex.europa.eu/eli/reg/2023/2854/oj"
  },
  "dictu-toetsingsinstrument": {
   "name": "Toetsingsinstrument Soevereiniteit Clouddiensten (DICTU)",
   "url": "https://www.dictu.nl/sites/default/files/bestanden/website/DICTU%20Toetsingsinstrument%20Soevereiniteit%20Clouddiensten%20v1.0.1.pdf"
  },
  "dora": {
   "name": "Digital Operational Resilience Act (DORA)",
   "url": "https://eur-lex.europa.eu/eli/reg/2022/2554/oj"
  },
  "dpia-framework": {
   "name": "DPIA framework",
   "url": "https://www.kcbr.nl/sites/default/files/2026-08/088_T1_20260818%20Model%20DPIA%20Rijksdienst.pdf"
  },
  "ecsf": {
   "name": "European Cloud Sovereignty Framework (SEAL levels)",
   "url": "https://commission.europa.eu/document/download/09579818-64a6-4dd5-9577-446ab6219113_en?filename=Cloud-Sovereignty-Framework.pdf"
  },
  "eurostack-buy-european": {
   "name": "EuroStack: A Proposed Framework for a 'Buy European' Regulation of Strategic Digital Procurement",
   "url": "https://eurostack.eu/wp-content/uploads/2025/09/a-proposed-framework-for-a-buy-european-regulation-of-strategic-digital-procurement-29-09-25.pdf"
  },
  "gemma": {
   "name": "GEMMA (Gemeentelijke Model Architectuur)",
   "url": "https://www.gemmaonline.nl"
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
  "handreiking-exit": {
   "name": "Handreiking exitstrategie en tijdlijnen / technologierisico's",
   "url": null
  },
  "handreikingen-ict-sourcing": {
   "name": "Rijksbrede handreiking IT-sourcing (BZK)",
   "url": "https://www.digitaleoverheid.nl/wp-content/uploads/sites/8/2026/02/85096-BZK-Rijksbrede-Handreiking-IT-sourcing-TG.pdf"
  },
  "hent-amsterdam": {
   "name": "HenT tender (Hosting en Technisch applicatiebeheer), gemeente Amsterdam",
   "url": "https://www.tenderned.nl/aankondigingen/overzicht/391737"
  },
  "ibd-bio2-kritieke-processen": {
   "name": "BIO2 kritieke processen gemeenten (IBD)",
   "url": "https://www.informatiebeveiligingsdienst.nl/product/bio2-kritieke-processen-gemeenten/"
  },
  "ibd-plc": {
   "name": "Proportioneel Leveranciers- en Contractmanagement (PLC), IBD",
   "url": "https://www.informatiebeveiligingsdienst.nl/plc-proportioneel-leveranciers-en-contractmanagement/"
  },
  "nis2": {
   "name": "NIS2 directive (EU) 2022/2555",
   "url": "https://eur-lex.europa.eu/eli/dir/2022/2555/oj"
  },
  "nora": {
   "name": "NORA (Nederlandse Overheid Referentie Architectuur)",
   "url": "https://www.noraonline.nl"
  },
  "oeffentlichevergabe": {
   "name": "Bekanntmachungsservice (oeffentlichevergabe.de), Germany",
   "url": "https://oeffentlichevergabe.de/api/notice-exports"
  },
  "pianoo": {
   "name": "PIANOo Expertisecentrum Aanbesteden",
   "url": "https://www.pianoo.nl/"
  },
  "pianoo-derde-landen": {
   "name": "PIANOo: Aanbesteden en derde landen",
   "url": "https://www.pianoo.nl/nl/inkoopproces/fase-1-voorbereiden/inkoopstrategie/aanbesteden-en-derde-landen"
  },
  "quickscan-soevereiniteit": {
   "name": "Quick scan soevereiniteit (Gemeente Venlo / VNG)",
   "url": "https://vng.nl/artikelen/digitale-autonomie-wat-kunnen-gemeenten-nu-al-doen"
  },
  "rijks-cloudbeleid": {
   "name": "Rijksbreed cloudbeleid (revision of 3 July 2026)",
   "url": "https://www.tweedekamer.nl/downloads/document?id=2026D35295"
  },
  "service-bund": {
   "name": "service.bund.de, tenders of German federal bodies",
   "url": "https://service.bund.de/ausschreibungen"
  },
  "svb-checklists": {
   "name": "Checklists soevereiniteit Profiel A, B en C (SVB, concept)",
   "url": "https://github.com/govtechnl/onegov3-inkooptafel/tree/main/resources/svb"
  },
  "svb-handreiking-profielen": {
   "name": "Handreiking Soevereiniteitsprofielen (SVB, hackathonversie)",
   "url": "https://github.com/govtechnl/onegov3-inkooptafel/blob/main/resources/svb/Handreiking_Soevereiniteitsprofielen.pdf"
  },
  "svb-kadernota": {
   "name": "Kadernota bestuurlijke bandbreedtes digitale voorzieningenplaatsing (SVB, concept)",
   "url": null
  },
  "svb-maatregelenbibliotheek": {
   "name": "Handreiking Maatregelen- en bewijsvoering Digitale Soevereiniteit (SVB, hackathonversie)",
   "url": "https://github.com/govtechnl/onegov3-inkooptafel/blob/main/resources/svb/Handreiking_Maatregelen_en_bewijsvoering.pdf"
  },
  "ted": {
   "name": "TED (Tenders Electronic Daily), EU procurement notices",
   "url": "https://api.ted.europa.eu/v3/notices/search"
  },
  "tenderned": {
   "name": "TenderNed (announcements and tender documents)",
   "url": "https://www.tenderned.nl/papi/tenderned-rs-tns/v2/publicaties"
  },
  "tn-339749": {
   "name": "Datacenter, Koning Willem I College (TenderNed)",
   "url": "https://www.tenderned.nl/aankondigingen/overzicht/339749"
  },
  "tn-342423": {
   "name": "Control- en Procesmodelleringsapplicatie, Gemeente Hoeksche Waard (TenderNed)",
   "url": "https://www.tenderned.nl/aankondigingen/overzicht/342423"
  },
  "tn-343710": {
   "name": "Hosting, storage en kantoorinfrastructuur voor Belastingsamenwerking Gemeenten en Waterschappen (BsGW), Belastingsamenwerking voor Gemeenten en Waterschappen (BsGW) (TenderNed)",
   "url": "https://www.tenderned.nl/aankondigingen/overzicht/343710"
  },
  "tn-372209": {
   "name": "Zaak- en VTH applicatie op basis van open source software, Omgevingsdienst Noord-Holland Noord (TenderNed)",
   "url": "https://www.tenderned.nl/aankondigingen/overzicht/372209"
  },
  "tn-410389": {
   "name": "SaaS BAG applicatie gemeente Purmerend, Gemeente Purmerend (TenderNed)",
   "url": "https://www.tenderned.nl/aankondigingen/overzicht/410389"
  },
  "tn-412980": {
   "name": "Applicatie Schuldhulpverlening  , Gemeente Zevenaar (TenderNed)",
   "url": "https://www.tenderned.nl/aankondigingen/overzicht/412980"
  },
  "tn-415883": {
   "name": "Raads en Bestuursinformatiesysteem (RIS/BIS), Gemeente Noordwijk (TenderNed)",
   "url": "https://www.tenderned.nl/aankondigingen/overzicht/415883"
  },
  "tn-426720": {
   "name": "Levering Standaardprogrammatuur t.b.v. GGD HN, Gemeenschappelijke Gezondheidsdienst Hollands Noorden (TenderNed)",
   "url": "https://www.tenderned.nl/aankondigingen/overzicht/426720"
  },
  "tn-427069": {
   "name": "Beeldmateriaal  Sabewa Zeeland en deelnemende gemeenten, Gemeenschappelijke Regeling Belastingsamenwerking SaBeWa Zeeland (TenderNed)",
   "url": "https://www.tenderned.nl/aankondigingen/overzicht/427069"
  },
  "tn-440652": {
   "name": "Datafundament gemeente Den Helder, Gemeente Den Helder (TenderNed)",
   "url": "https://www.tenderned.nl/aankondigingen/overzicht/440652"
  },
  "tn-451800": {
   "name": "Gemeente Montfoort - Financieel Systeem, Gemeente Montfoort (TenderNed)",
   "url": "https://www.tenderned.nl/aankondigingen/overzicht/451800"
  },
  "toezichthouders-digitale-autonomie": {
   "name": "De route naar digitale autonomie (position paper ACM, AFM, AP, DNB and RDI)",
   "url": "https://www.acm.nl/system/files/documents/de-route-naar-digitale-autonomie.pdf"
  },
  "uavg": {
   "name": "Uitvoeringswet Algemene verordening gegevensbescherming (UAVG)",
   "url": "https://wetten.overheid.nl/BWBR0040940"
  },
  "vergabeblog": {
   "name": "Vergabeblog (German procurement law blog)",
   "url": "https://www.vergabeblog.de/"
  },
  "vng-bestek-cloud": {
   "name": "VNG handreiking Eisen aan gemeentelijke cloudvoorzieningen (with PvE and award criteria, incl. PaaS / IaaS)",
   "url": "https://vng.nl/sites/default/files/2026-07/handreiking-cloud-voor-gemeenten.pdf"
  },
  "vng-position-paper-digitale-autonomie": {
   "name": "VNG position paper Digitale autonomie",
   "url": "https://vng.nl/sites/default/files/2025-10/position-paper-digitale-autonomie.pdf"
  },
  "wet-bag": {
   "name": "Wet basisregistratie adressen en gebouwen (Wet BAG)",
   "url": "https://wetten.overheid.nl/BWBR0023466"
  },
  "woo": {
   "name": "Wet open overheid (Woo)",
   "url": "https://wetten.overheid.nl/BWBR0045754"
  },
  "wwke": {
   "name": "Wet weerbaarheid kritieke entiteiten (Wwke, Dutch implementation of the EU CER directive)",
   "url": "https://zoek.officielebekendmakingen.nl/kst-36765-3.html"
  }
 },
 "register": {
  "avg": {
   "rol": [
    "passages"
   ],
   "hoe": "Art. 28 (verwerker, subverwerkers) en art. 44 (doorgifte) als passages; art. 35 (DPIA) valt buiten soevereiniteit.",
   "afwijking": null,
   "via": [],
   "passages": 4,
   "soevereiniteit": 3,
   "bouwstenen": [
    "B-LOCATIE",
    "B-VERWERKER"
   ],
   "categorie": "nl-law"
  },
  "uavg": {
   "rol": [
    "via"
   ],
   "hoe": "Gelezen; geen aanvulling op de AVG die de inkoop van soevereiniteit raakt.",
   "afwijking": null,
   "via": [
    "avg"
   ],
   "passages": 0,
   "soevereiniteit": 0,
   "bouwstenen": [],
   "categorie": "nl-law"
  },
  "woo": {
   "rol": [
    "passages"
   ],
   "hoe": "Art. 6.1: digitale documenten duurzaam toegankelijk, ook bij een leverancier; gedekt door de export-eis.",
   "afwijking": null,
   "via": [],
   "passages": 1,
   "soevereiniteit": 1,
   "bouwstenen": [
    "B-EXPORT"
   ],
   "categorie": "nl-law"
  },
  "archiefwet": {
   "rol": [
    "passages"
   ],
   "hoe": "Art. 3: archiefbescheiden in goede staat en toegankelijk; gedekt door de export-eis.",
   "afwijking": null,
   "via": [],
   "passages": 1,
   "soevereiniteit": 1,
   "bouwstenen": [
    "B-EXPORT"
   ],
   "categorie": "nl-law"
  },
  "wwke": {
   "rol": [
    "via"
   ],
   "hoe": "Geldt alleen voor aangewezen kritieke entiteiten; komt binnen via de SVB-maatregelen die ernaar verwijzen.",
   "afwijking": null,
   "via": [
    "svb-maatregelenbibliotheek"
   ],
   "passages": 0,
   "soevereiniteit": 0,
   "bouwstenen": [],
   "categorie": "nl-law"
  },
  "cer-richtlijn": {
   "rol": [
    "via"
   ],
   "hoe": "Omgezet in de Wwke.",
   "afwijking": null,
   "via": [
    "wwke"
   ],
   "passages": 0,
   "soevereiniteit": 0,
   "bouwstenen": [],
   "categorie": "eu-law"
  },
  "cbw": {
   "rol": [
    "passages",
    "regels"
   ],
   "hoe": "Zorgplicht van de gemeente als essentiële entiteit (eigen organisatie, buiten het advies); kritieke processen zijn een vraag.",
   "afwijking": null,
   "via": [],
   "passages": 1,
   "soevereiniteit": 0,
   "bouwstenen": [],
   "categorie": "nl-law"
  },
  "nis2": {
   "rol": [
    "via"
   ],
   "hoe": "Omgezet in de Cbw.",
   "afwijking": null,
   "via": [
    "cbw"
   ],
   "passages": 0,
   "soevereiniteit": 0,
   "bouwstenen": [],
   "categorie": "eu-law"
  },
  "data-act": {
   "rol": [
    "passages",
    "regels"
   ],
   "hoe": "Art. 25 (overstap), art. 32 (toegang door overheden van derde landen) en de rechten op gegevens van apparaten.",
   "afwijking": null,
   "via": [],
   "passages": 3,
   "soevereiniteit": 3,
   "bouwstenen": [
    "B-APPARATEN",
    "B-OVERSTAP-DATAACT",
    "B-VORDERINGEN"
   ],
   "categorie": "eu-law"
  },
  "ai-act": {
   "rol": [
    "passages"
   ],
   "hoe": "Art. 13 en 26 gelezen: plichten rond AI met een hoog risico zijn compliance, geen soevereiniteit. Het soevereiniteitsdeel van AI (training, plaats van verwerking) komt uit SVB, ECSF en CADA.",
   "afwijking": null,
   "via": [],
   "passages": 2,
   "soevereiniteit": 0,
   "bouwstenen": [],
   "categorie": "eu-law"
  },
  "cra": {
   "rol": [
    "passages"
   ],
   "hoe": "SBOM (bijlage I deel II punt 1), ondersteuningsperiode (art. 13 lid 8) en kosteloze updates: de bouwstenen SBOM en ondersteuningstermijn. CE-markering valt buiten soevereiniteit.",
   "afwijking": null,
   "via": [],
   "passages": 4,
   "soevereiniteit": 3,
   "bouwstenen": [
    "B-SBOM",
    "B-UPDATES"
   ],
   "categorie": "eu-law"
  },
  "dora": {
   "rol": [
    "passages"
   ],
   "hoe": "Geldt niet voor gemeenten. Art. 30 (contractbepalingen) gebruikt als referentie: het advies dekt locatie, teruggave, melding, noodplannen, audit en exit met overgangsperiode.",
   "afwijking": null,
   "via": [],
   "passages": 7,
   "soevereiniteit": 6,
   "bouwstenen": [
    "B-AUDIT",
    "B-BACKUP",
    "B-EXIT",
    "B-EXIT-CONTINUITEIT",
    "B-EXPORT",
    "B-FAILLISSEMENT",
    "B-LOCATIE",
    "B-OVERNAME",
    "B-UITWIJK"
   ],
   "categorie": "eu-law"
  },
  "cada": {
   "rol": [
    "passages"
   ],
   "hoe": "Voorstel, nog geen recht. Art. 29, 30 en de criteria voor assurance level 1 en 2 (bijlage II) als passages: signaal van wat eraan komt. Nieuw door CADA: SBOM en geen uitschakeling op afstand.",
   "afwijking": "Vestiging in de EU (bijlage II 1.1 (a)) nemen we niet over als eis maar als gunningscriterium: herkomst is nooit een eis zolang de wet het niet voorschrijft (PIANOo derde landen).",
   "via": [],
   "passages": 15,
   "soevereiniteit": 13,
   "bouwstenen": [
    "B-AI",
    "B-BEHEER-EER",
    "B-CONTROLPLANE",
    "B-ESCROW",
    "B-JURISDICTIE-GUNNING",
    "B-JURISDICTIE-INFO",
    "B-KETEN",
    "B-LOCATIE",
    "B-NOODSCENARIO",
    "B-OP-AFSTAND",
    "B-RESTRISICO",
    "B-SBOM",
    "B-SUBVERWERKERS",
    "B-VORDERINGEN"
   ],
   "categorie": "eu-law"
  },
  "aanbestedingswet": {
   "rol": [
    "regels"
   ],
   "hoe": "Proportionaliteit (art. 1.10): de zwaardere variant alleen als een antwoord daar aanleiding toe geeft; percelen (art. 1.5) in de spreidingsafweging.",
   "afwijking": null,
   "via": [],
   "passages": 0,
   "soevereiniteit": 0,
   "bouwstenen": [],
   "categorie": "nl-law"
  },
  "aanbestedingsrichtlijn-2014-24": {
   "rol": [
    "via"
   ],
   "hoe": "Omgezet in de Aanbestedingswet 2012.",
   "afwijking": null,
   "via": [
    "aanbestedingswet"
   ],
   "passages": 0,
   "soevereiniteit": 0,
   "bouwstenen": [],
   "categorie": "eu-law"
  },
  "wet-bag": {
   "rol": [
    "passages",
    "regels"
   ],
   "hoe": "Aansluiting op de landelijke voorziening en doorlooptijd (functioneel, buiten soevereiniteit); basisregistraties zijn een vraag.",
   "afwijking": null,
   "via": [],
   "passages": 2,
   "soevereiniteit": 0,
   "bouwstenen": [],
   "categorie": "nl-law"
  },
  "ecsf": {
   "rol": [
    "passages",
    "regels"
   ],
   "hoe": "SEAL-0 t/m 4 bepalen het niveau vooraf. Alle factoren van SOV-1 t/m SOV-8 zijn passages: elk gedekt door een bouwsteen, of met reden buiten (economisch, herkomst, duurzaamheid, certificering).",
   "afwijking": null,
   "via": [],
   "passages": 31,
   "soevereiniteit": 25,
   "bouwstenen": [
    "B-AI",
    "B-AUDIT",
    "B-BEHEER-EER",
    "B-BEHEERTOEGANG",
    "B-CONTROLPLANE",
    "B-ESCROW",
    "B-EXIT",
    "B-INRICHTING",
    "B-JURISDICTIE-GUNNING",
    "B-JURISDICTIE-INFO",
    "B-KETEN",
    "B-LOCATIE",
    "B-LOCKIN-GUNNING",
    "B-NOODSCENARIO",
    "B-OP-AFSTAND",
    "B-OVERNAME",
    "B-RECHT",
    "B-SBOM",
    "B-SLEUTELS",
    "B-STANDAARDEN",
    "B-SUBVERWERKERS",
    "B-VORDERINGEN"
   ],
   "categorie": "eu-framework"
  },
  "gemma": {
   "rol": [
    "passages",
    "regels"
   ],
   "hoe": "De soevereiniteitsniveaus S1-S4 (via de VNG Handreiking cloud, bijlage 8): hun eisen zijn passages; de indicatieve koppeling aan SEAL staat in seal.yaml.",
   "afwijking": "S3 noemt spreiding 'verplicht'. Wij vragen de spreidingsafweging alleen bij een kritiek proces met weinig alternatieven: voor één opdracht in de bedrijfsvoering is meer niet proportioneel.",
   "via": [],
   "passages": 17,
   "soevereiniteit": 15,
   "bouwstenen": [
    "B-BACKUP",
    "B-BEHEER-EER",
    "B-CONTROLPLANE",
    "B-EXIT",
    "B-JURISDICTIE-GUNNING",
    "B-JURISDICTIE-INFO",
    "B-LOCATIE",
    "B-RESTRISICO",
    "B-SLEUTELS",
    "B-SPREIDING",
    "B-STANDAARDEN",
    "B-SUBVERWERKERS",
    "B-VORDERINGEN"
   ],
   "categorie": "framework"
  },
  "nora": {
   "rol": [
    "passages"
   ],
   "hoe": "De 17 architectuurprincipes gelezen: NAP07 (modulair) en NAP08 (standaardiseer) raken V4; de rest gaat over dienstverlening.",
   "afwijking": null,
   "via": [],
   "passages": 3,
   "soevereiniteit": 2,
   "bouwstenen": [
    "B-STANDAARDEN"
   ],
   "categorie": "framework"
  },
  "bio2": {
   "rol": [
    "passages"
   ],
   "hoe": "Overheidsmaatregelen bij leveranciersrelaties (5.19-5.23), continuïteit (5.30) en back-up (8.13) als passages; het meeste is beveiliging, de keten- en exitmaatregelen zijn gedekt.",
   "afwijking": null,
   "via": [],
   "passages": 12,
   "soevereiniteit": 9,
   "bouwstenen": [
    "B-AUDIT",
    "B-EXIT",
    "B-KETEN",
    "B-OVERNAME",
    "B-RECHT",
    "B-SUBVERWERKERS"
   ],
   "categorie": "framework"
  },
  "dpia-framework": {
   "rol": [
    "passages"
   ],
   "hoe": "Model DPIA Rijksdienst (aug 2026): onderdeel 3.8 Verwerkingslocaties (doorgifte buiten de EER, DTIA) hoort bij de afweging van het jurisdictierisico.",
   "afwijking": null,
   "via": [],
   "passages": 2,
   "soevereiniteit": 1,
   "bouwstenen": [
    "B-RESTRISICO"
   ],
   "categorie": "framework"
  },
  "ibd-plc": {
   "rol": [
    "passages"
   ],
   "hoe": "Contracteisen PLC: normatieve basisset en borgingsniveaus.",
   "afwijking": null,
   "via": [],
   "passages": 35,
   "soevereiniteit": 23,
   "bouwstenen": [
    "B-AUDIT",
    "B-BACKUP",
    "B-BEHEERTOEGANG",
    "B-ESCROW",
    "B-EXIT",
    "B-KETEN",
    "B-LOCATIE",
    "B-OVERNAME",
    "B-RESELLER",
    "B-SUBVERWERKERS",
    "B-UITWIJK"
   ],
   "categorie": "framework"
  },
  "ibd-bio2-kritieke-processen": {
   "rol": [
    "regels"
   ],
   "hoe": "De lijst kritieke processen gemeenten is de toets bij de vraag of het proces kritiek is.",
   "afwijking": null,
   "via": [],
   "passages": 0,
   "soevereiniteit": 0,
   "bouwstenen": [],
   "categorie": "dataset"
  },
  "dacc-volwassenheidsmodel": {
   "rol": [
    "niet"
   ],
   "hoe": "Online vragenlijst achter een login (volwassenheidsmodel.digitaal-autonoom.nl); beoordeelt primaire processen, niet een aanbesteding. Beschrijving gelezen (VNG-nieuwsbericht).",
   "afwijking": null,
   "via": [],
   "passages": 0,
   "soevereiniteit": 0,
   "bouwstenen": [],
   "categorie": "framework"
  },
  "bzk-referentiekader": {
   "rol": [
    "niet"
   ],
   "hoe": "Nog niet gepubliceerd (aangekondigd voor Q2/Q3 2026, op 9 dec 2026 niet gevonden).",
   "afwijking": null,
   "via": [],
   "passages": 0,
   "soevereiniteit": 0,
   "bouwstenen": [],
   "categorie": "framework"
  },
  "atlas-svb": {
   "rol": [
    "via"
   ],
   "hoe": "Mock-up van de SVB; de maatregelen en profielen zelf zijn verwerkt.",
   "afwijking": null,
   "via": [
    "svb-maatregelenbibliotheek",
    "svb-handreiking-profielen"
   ],
   "passages": 0,
   "soevereiniteit": 0,
   "bouwstenen": [],
   "categorie": "practice"
  },
  "handreiking-cloud": {
   "rol": [
    "passages"
   ],
   "hoe": "Bijlage 10 (PvE, met BBN-selectie) en bijlage 11 (alle zes EMVI-criteria).",
   "afwijking": null,
   "via": [],
   "passages": 67,
   "soevereiniteit": 65,
   "bouwstenen": [
    "B-AUDIT",
    "B-BACKUP",
    "B-BEHEERTOEGANG",
    "B-CONTINUITEIT-GUNNING",
    "B-CONTROLPLANE",
    "B-ESCROW",
    "B-EXIT",
    "B-EXIT-CONTINUITEIT",
    "B-EXPORT",
    "B-GEZAMENLIJK",
    "B-HEROVERWEGING",
    "B-INRICHTING",
    "B-JURISDICTIE-GUNNING",
    "B-LOCKIN-GUNNING",
    "B-OVERNAME",
    "B-RESTRISICO",
    "B-SPREIDING",
    "B-STANDAARDEN",
    "B-SUBVERWERKERS",
    "B-UITWIJK",
    "B-UPDATES",
    "B-VORDERINGEN"
   ],
   "categorie": "guidance"
  },
  "vng-bestek-cloud": {
   "rol": [
    "via"
   ],
   "hoe": "Hetzelfde document als de VNG Handreiking cloud ('basis-bestek'): PvE en EMVI zijn daar verwerkt.",
   "afwijking": null,
   "via": [
    "handreiking-cloud"
   ],
   "passages": 0,
   "soevereiniteit": 0,
   "bouwstenen": [],
   "categorie": "procurement"
  },
  "handreikingen-ict-sourcing": {
   "rol": [
    "via",
    "regels"
   ],
   "hoe": "Onderliggend bij 15 SVB-maatregelen; de leveringsvormen bepalen de vraag naar het dienstmodel, C-2.7 de spreidingsafweging.",
   "afwijking": null,
   "via": [
    "svb-maatregelenbibliotheek"
   ],
   "passages": 0,
   "soevereiniteit": 0,
   "bouwstenen": [],
   "categorie": "guidance"
  },
  "handreiking-exit": {
   "rol": [
    "niet"
   ],
   "hoe": "Niet openbaar gevonden (9 dec 2026). Exit komt via VNG, IBD, GIBIT, BIO2, DORA (referentie) en de Data Act.",
   "afwijking": null,
   "via": [],
   "passages": 0,
   "soevereiniteit": 0,
   "bouwstenen": [],
   "categorie": "guidance"
  },
  "gibit": {
   "rol": [
    "passages",
    "regels"
   ],
   "hoe": "Bij elke bouwsteen staat welk GIBIT-artikel hem al (deels) regelt.",
   "afwijking": null,
   "via": [],
   "passages": 5,
   "soevereiniteit": 3,
   "bouwstenen": [
    "B-FAILLISSEMENT",
    "B-OVERNAME",
    "B-SBOM"
   ],
   "categorie": "procurement"
  },
  "dictu-toetsingsinstrument": {
   "rol": [
    "passages"
   ],
   "hoe": "15 criteria: functionele criteria als eis (SEAL-4) of wens; schaalcriteria als gunningscriterium.",
   "afwijking": null,
   "via": [],
   "passages": 19,
   "soevereiniteit": 19,
   "bouwstenen": [
    "B-BEHEER-EER",
    "B-BEHEERTOEGANG",
    "B-CONTROLPLANE",
    "B-ESCROW",
    "B-EXIT",
    "B-EXPORT",
    "B-LOCATIE",
    "B-OVERNAME",
    "B-RECHT",
    "B-SLEUTELS",
    "B-SUBVERWERKERS",
    "B-VORDERINGEN"
   ],
   "categorie": "guidance"
  },
  "gids-proportionaliteit": {
   "rol": [
    "regels"
   ],
   "hoe": "Voorschrift 3.5 G, certificaten 'of gelijkwaardig', en het mildere middel (escrow in plaats van een omzeteis).",
   "afwijking": null,
   "via": [],
   "passages": 0,
   "soevereiniteit": 0,
   "bouwstenen": [],
   "categorie": "guidance"
  },
  "pianoo-derde-landen": {
   "rol": [
    "regels"
   ],
   "hoe": "Herkomst van de leverancier nooit als knock-out; de test bewaakt dat.",
   "afwijking": null,
   "via": [],
   "passages": 0,
   "soevereiniteit": 0,
   "bouwstenen": [],
   "categorie": "guidance"
  },
  "pianoo": {
   "rol": [
    "niet"
   ],
   "hoe": "Algemene inkoopkennis (sector ICT gelezen); geen eisen of regels over soevereiniteit.",
   "afwijking": null,
   "via": [],
   "passages": 0,
   "soevereiniteit": 0,
   "bouwstenen": [],
   "categorie": "guidance"
  },
  "quickscan-soevereiniteit": {
   "rol": [
    "passages"
   ],
   "hoe": "De quickscan zelf alleen na aanmelding (soevereiniteit@venlo.nl). De VNG-pagina die hem beschrijft, is gelezen: de tip voor een korte looptijd als passage (LOOP-01).",
   "afwijking": null,
   "via": [],
   "passages": 1,
   "soevereiniteit": 1,
   "bouwstenen": [
    "B-HEROVERWEGING"
   ],
   "categorie": "procurement"
  },
  "ams-inkooptool-lijst": {
   "rol": [
    "niet"
   ],
   "hoe": "Niet met teams gedeeld (strategisch gevoelig; de jury gebruikt hem als checklist).",
   "afwijking": null,
   "via": [],
   "passages": 0,
   "soevereiniteit": 0,
   "bouwstenen": [],
   "categorie": "dataset"
  },
  "abro": {
   "rol": [
    "passages"
   ],
   "hoe": "Datalocatie (H5) en sleutelbeheer (5.4.1) als referentie bij gerubriceerde gegevens.",
   "afwijking": null,
   "via": [],
   "passages": 2,
   "soevereiniteit": 2,
   "bouwstenen": [
    "B-LOCATIE",
    "B-SLEUTELS"
   ],
   "categorie": "framework"
  },
  "svb-maatregelenbibliotheek": {
   "rol": [
    "passages"
   ],
   "hoe": "Alle 113 maatregelen behalve 4 organisatiespecifieke, per profiel A/B/C.",
   "afwijking": null,
   "via": [],
   "passages": 110,
   "soevereiniteit": 79,
   "bouwstenen": [
    "B-AI",
    "B-AUDIT",
    "B-BACKUP",
    "B-BEHEER-EER",
    "B-BEHEERTOEGANG",
    "B-CONTROLPLANE",
    "B-EXIT",
    "B-EXIT-CONTINUITEIT",
    "B-EXPORT",
    "B-FAILLISSEMENT",
    "B-INRICHTING",
    "B-JURISDICTIE-GUNNING",
    "B-JURISDICTIE-INFO",
    "B-LOCATIE",
    "B-NOODSCENARIO",
    "B-OVERNAME",
    "B-RESTRISICO",
    "B-SLEUTELS",
    "B-SPREIDING",
    "B-STANDAARDEN",
    "B-SUBVERWERKERS",
    "B-UITWIJK",
    "B-VORDERINGEN"
   ],
   "categorie": "dataset"
  },
  "svb-handreiking-profielen": {
   "rol": [
    "regels"
   ],
   "hoe": "De koppeling van profiel A/B/C aan SEAL-2/3/4 (§2.4.1, indicatief) staat in seal.yaml.",
   "afwijking": null,
   "via": [],
   "passages": 0,
   "soevereiniteit": 0,
   "bouwstenen": [],
   "categorie": "guidance"
  },
  "svb-checklists": {
   "rol": [
    "passages",
    "via"
   ],
   "hoe": "De criteria overlappen met de maatregelen; de kern/verdieping/signaal-structuur is gebruikt.",
   "afwijking": null,
   "via": [
    "svb-maatregelenbibliotheek"
   ],
   "passages": 2,
   "soevereiniteit": 2,
   "bouwstenen": [
    "B-BEHEERTOEGANG",
    "B-JURISDICTIE-INFO"
   ],
   "categorie": "guidance"
  },
  "svb-kadernota": {
   "rol": [
    "niet"
   ],
   "hoe": "Alleen gedeeld via Alkemio: mag niet in de repository of de tool.",
   "afwijking": null,
   "via": [],
   "passages": 0,
   "soevereiniteit": 0,
   "bouwstenen": [],
   "categorie": "policy"
  },
  "rijks-cloudbeleid": {
   "rol": [
    "passages"
   ],
   "hoe": "Referentie voor gemeenten: risicoanalyse en restrisico, getoetst exitplan met twee scenario's, sleutels, bijzondere en gerubriceerde gegevens, essentiële entiteiten, DTIA.",
   "afwijking": null,
   "via": [],
   "passages": 11,
   "soevereiniteit": 11,
   "bouwstenen": [
    "B-BASISREGISTRATIE",
    "B-EXIT",
    "B-LOCATIE",
    "B-NOODSCENARIO",
    "B-RESTRISICO",
    "B-SLEUTELS",
    "B-WERKPLEK"
   ],
   "categorie": "policy"
  },
  "toezichthouders-digitale-autonomie": {
   "rol": [
    "passages"
   ],
   "hoe": "De aanbevelingen (concrete eisen, geteste exit, lock-in meewegen, gezamenlijk inkopen, back-ups buiten de cloud) als passages.",
   "afwijking": null,
   "via": [],
   "passages": 5,
   "soevereiniteit": 5,
   "bouwstenen": [
    "B-BACKUP",
    "B-EXIT",
    "B-HEROVERWEGING",
    "B-LOCATIE",
    "B-SPREIDING",
    "B-STANDAARDEN"
   ],
   "categorie": "policy"
  },
  "vng-position-paper-digitale-autonomie": {
   "rol": [
    "passages"
   ],
   "hoe": "Open source en open standaarden gezamenlijk inkopen; exitprocedures; nieuwe functies voor gegevensdeling of AI standaard uit (FUNC-01).",
   "afwijking": null,
   "via": [],
   "passages": 3,
   "soevereiniteit": 3,
   "bouwstenen": [
    "B-AI",
    "B-EXIT",
    "B-SPREIDING",
    "B-STANDAARDEN"
   ],
   "categorie": "policy"
  },
  "eurostack-buy-european": {
   "rol": [
    "passages"
   ],
   "hoe": "Industrie-initiatief, geen overheidsbeleid. De vijf dimensies als passages.",
   "afwijking": "EuroStack wil vestiging van de moeder in Europa als knock-out. Wij wegen dat mee als gunningscriterium op functionele afscherming; een knock-out op herkomst mag niet zonder wettelijke grondslag (PIANOo derde landen).",
   "via": [],
   "passages": 5,
   "soevereiniteit": 4,
   "bouwstenen": [
    "B-BEHEER-EER",
    "B-CONTROLPLANE",
    "B-JURISDICTIE-GUNNING",
    "B-LOCATIE",
    "B-LOCKIN-GUNNING",
    "B-SLEUTELS",
    "B-STANDAARDEN"
   ],
   "categorie": "framework"
  },
  "hent-amsterdam": {
   "rol": [
    "casus"
   ],
   "hoe": "Aankondiging op TenderNed (391737): testcasus, alleen als voorgestelde antwoorden.",
   "afwijking": null,
   "via": [],
   "passages": 0,
   "soevereiniteit": 0,
   "bouwstenen": [],
   "categorie": "practice"
  },
  "arbit": {
   "rol": [
    "regels"
   ],
   "hoe": "Rijksvoorwaarden bij IT. Bij de rijksdienst noemt het advies de ARBIT of ARVODI in plaats van de GIBIT; de artikelen zijn nog niet per bouwsteen gekoppeld.",
   "afwijking": null,
   "via": [],
   "passages": 0,
   "soevereiniteit": 0,
   "bouwstenen": [],
   "categorie": "procurement"
  },
  "arvodi": {
   "rol": [
    "regels"
   ],
   "hoe": "Rijksvoorwaarden voor diensten; zie arbit.",
   "afwijking": null,
   "via": [],
   "passages": 0,
   "soevereiniteit": 0,
   "bouwstenen": [],
   "categorie": "procurement"
  },
  "tenderned": {
   "rol": [
    "niet"
   ],
   "hoe": "Zoekdienst voor aankondigingen, zonder eigen eisen of regels. Wat we eruit halen, staat onder de aankondiging zelf (tn-*).",
   "afwijking": null,
   "via": [],
   "passages": 0,
   "soevereiniteit": 0,
   "bouwstenen": [],
   "categorie": "dataset"
  },
  "ted": {
   "rol": [
    "niet"
   ],
   "hoe": "Zoekdienst voor aankondigingen, zonder eigen eisen of regels. Wat we eruit halen, staat onder de aankondiging zelf (tn-*).",
   "afwijking": null,
   "via": [],
   "passages": 0,
   "soevereiniteit": 0,
   "bouwstenen": [],
   "categorie": "dataset"
  },
  "boamp": {
   "rol": [
    "niet"
   ],
   "hoe": "Zoekdienst voor aankondigingen, zonder eigen eisen of regels. Wat we eruit halen, staat onder de aankondiging zelf (tn-*).",
   "afwijking": null,
   "via": [],
   "passages": 0,
   "soevereiniteit": 0,
   "bouwstenen": [],
   "categorie": "dataset"
  },
  "oeffentlichevergabe": {
   "rol": [
    "niet"
   ],
   "hoe": "Zoekdienst voor aankondigingen, zonder eigen eisen of regels. Wat we eruit halen, staat onder de aankondiging zelf (tn-*).",
   "afwijking": null,
   "via": [],
   "passages": 0,
   "soevereiniteit": 0,
   "bouwstenen": [],
   "categorie": "dataset"
  },
  "service-bund": {
   "rol": [
    "niet"
   ],
   "hoe": "Zoekdienst voor aankondigingen, zonder eigen eisen of regels. Wat we eruit halen, staat onder de aankondiging zelf (tn-*).",
   "afwijking": null,
   "via": [],
   "passages": 0,
   "soevereiniteit": 0,
   "bouwstenen": [],
   "categorie": "dataset"
  },
  "vergabeblog": {
   "rol": [
    "niet"
   ],
   "hoe": "Achtergrond over Duits aanbestedingsrecht; niet van toepassing op een Nederlandse aanbesteding.",
   "afwijking": null,
   "via": [],
   "passages": 0,
   "soevereiniteit": 0,
   "bouwstenen": [],
   "categorie": "practice"
  },
  "tn-339749": {
   "rol": [
    "niet"
   ],
   "hoe": "Echte aanbesteding in de voorwaardendatabank (tooling): een voorbeeld van wat inkopers nu vragen, geen norm. Bruikbaar om de gouden adviezen naast de praktijk te leggen; dat is nog niet gedaan.",
   "afwijking": null,
   "via": [],
   "passages": 0,
   "soevereiniteit": 0,
   "bouwstenen": [],
   "categorie": "practice"
  },
  "tn-342423": {
   "rol": [
    "niet"
   ],
   "hoe": "Echte aanbesteding in de voorwaardendatabank (tooling): een voorbeeld van wat inkopers nu vragen, geen norm. Bruikbaar om de gouden adviezen naast de praktijk te leggen; dat is nog niet gedaan.",
   "afwijking": null,
   "via": [],
   "passages": 0,
   "soevereiniteit": 0,
   "bouwstenen": [],
   "categorie": "practice"
  },
  "tn-343710": {
   "rol": [
    "casus"
   ],
   "hoe": "Echte aanbesteding in de voorwaardendatabank (tooling), met voorbeelden bij de bouwstenen. Testcasus: alleen de antwoorden die de voorwaarden dragen, als voorgestelde antwoorden.",
   "afwijking": null,
   "via": [],
   "passages": 0,
   "soevereiniteit": 0,
   "bouwstenen": [],
   "categorie": "practice"
  },
  "tn-372209": {
   "rol": [
    "niet"
   ],
   "hoe": "Echte aanbesteding in de voorwaardendatabank (tooling): een voorbeeld van wat inkopers nu vragen, geen norm. Bruikbaar om de gouden adviezen naast de praktijk te leggen; dat is nog niet gedaan.",
   "afwijking": null,
   "via": [],
   "passages": 0,
   "soevereiniteit": 0,
   "bouwstenen": [],
   "categorie": "practice"
  },
  "tn-410389": {
   "rol": [
    "casus"
   ],
   "hoe": "Aankondiging op TenderNed (410389): testcasus, alleen als voorgestelde antwoorden.",
   "afwijking": null,
   "via": [],
   "passages": 0,
   "soevereiniteit": 0,
   "bouwstenen": [],
   "categorie": "practice"
  },
  "tn-412980": {
   "rol": [
    "niet"
   ],
   "hoe": "Echte aanbesteding in de voorwaardendatabank (tooling): een voorbeeld van wat inkopers nu vragen, geen norm. Bruikbaar om de gouden adviezen naast de praktijk te leggen; dat is nog niet gedaan.",
   "afwijking": null,
   "via": [],
   "passages": 0,
   "soevereiniteit": 0,
   "bouwstenen": [],
   "categorie": "practice"
  },
  "tn-415883": {
   "rol": [
    "niet"
   ],
   "hoe": "Echte aanbesteding in de voorwaardendatabank (tooling): een voorbeeld van wat inkopers nu vragen, geen norm. Bruikbaar om de gouden adviezen naast de praktijk te leggen; dat is nog niet gedaan.",
   "afwijking": null,
   "via": [],
   "passages": 0,
   "soevereiniteit": 0,
   "bouwstenen": [],
   "categorie": "practice"
  },
  "tn-426720": {
   "rol": [
    "casus"
   ],
   "hoe": "Aankondiging op TenderNed (426720): testcasus, alleen als voorgestelde antwoorden.",
   "afwijking": null,
   "via": [],
   "passages": 0,
   "soevereiniteit": 0,
   "bouwstenen": [],
   "categorie": "practice"
  },
  "tn-427069": {
   "rol": [
    "niet"
   ],
   "hoe": "Echte aanbesteding in de voorwaardendatabank (tooling): een voorbeeld van wat inkopers nu vragen, geen norm. Bruikbaar om de gouden adviezen naast de praktijk te leggen; dat is nog niet gedaan.",
   "afwijking": null,
   "via": [],
   "passages": 0,
   "soevereiniteit": 0,
   "bouwstenen": [],
   "categorie": "practice"
  },
  "tn-440652": {
   "rol": [
    "casus"
   ],
   "hoe": "Echte aanbesteding in de voorwaardendatabank (tooling), met voorbeelden bij de bouwstenen. Testcasus: alleen de antwoorden die de voorwaarden dragen, als voorgestelde antwoorden.",
   "afwijking": null,
   "via": [],
   "passages": 0,
   "soevereiniteit": 0,
   "bouwstenen": [],
   "categorie": "practice"
  },
  "tn-451800": {
   "rol": [
    "casus"
   ],
   "hoe": "Echte aanbesteding in de voorwaardendatabank (tooling), met voorbeelden bij de bouwstenen. Testcasus: alleen de antwoorden die de voorwaarden dragen, als voorgestelde antwoorden.",
   "afwijking": null,
   "via": [],
   "passages": 0,
   "soevereiniteit": 0,
   "bouwstenen": [],
   "categorie": "practice"
  }
 }
};
