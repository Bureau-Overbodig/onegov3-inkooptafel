# DICTU: Soevereiniteit clouddiensten, Toetsingsinstrument

| | |
|---|---|
| **Titel** | Soevereiniteit clouddiensten: Toetsingsinstrument |
| **Uitgever** | DICTU (Dienst ICT Uitvoering, de ICT-dienstverlener van onder meer EZ en LVVN) |
| **Versie / datum** | v1.0.1 (volgens de bestandsnaam), januari 2026 |
| **Omvang** | 32 pagina's |
| **Status** | Een eigen instrument van DICTU voor het Rijk, geen vastgesteld rijksbeleid. Het document zegt zelf dat het juridisch "nadrukkelijk niet volledig" is (H4). |
| **Bron** | https://www.dictu.nl/sites/default/files/bestanden/website/DICTU%20Toetsingsinstrument%20Soevereiniteit%20Clouddiensten%20v1.0.1.pdf |
| **Lokaal** | `cache/dictu-toetsingsinstrument-1.0.1.pdf`, `cache/txt/dictu-toetsingsinstrument-1.0.1.txt` |
| **Gelezen** | Volledig (9 dec 2026) |

## Wat het is

Een **beoordelingsinstrument voor clouddienst(verlen)ers**. Het gaat over hoe soeverein een aanbieder is, en niet over welke eisen je in een bestek zet. Het doel is volgens §1.1 objectieve, transparante en herhaalbare criteria "die inzetbaar zijn bij aanbestedings- of selectieprocedures".

- **Gebaseerd op:** EuroStack (de vijf dimensies en scherp geformuleerde criteria) en het EC Cloud Sovereignty Framework (§4.3). De dimensie "Economisch" uit EuroStack is vervangen door "Mens".
- **De beoordelingen van hyperscalers** die §1.1 aankondigt, staan **niet** in deze publieke versie.
- **Er is geen expliciete koppeling met SEAL.** DICTU zegt dat het eigen niveaus ontwikkelde vóór de SEAL's, en ziet de gelijkenis als bevestiging.

## Structuur

1. Inleiding (doel, strategische aanleiding)
2. Begrip: definities van het Rijk voor digitale soevereiniteit en soevereine cloud; vijf dimensies
3. Risico's per dimensie (juridisch, data en AI, operationeel, technologisch, mens)
4. Juridische context: overzicht van regelgeving (CLOUD Act, AVG, NIS2/DORA, Data Act, AI Act, EUCS), rijksbeleid, EuroStack en ECSF
5. **Het toetsingsinstrument: 5 dimensies, 15 criteria, elk met een leidende vraag, toelichting en 5 niveaus**
6. Bijlagen: dezelfde criteria in tabelvorm

## De criteria (H5)

Elk criterium scoort op een schaal van **1 (laagst) tot 5 (hoogst)**. Volgens het document vormen de hoogste niveaus samen "de definitie van een soevereine clouddienst(verlener) voor Europa".

| # | Dimensie | Criterium | Leidende vraag (kort) | Wat niveau 4–5 vraagt (kort) |
|---|---|---|---|---|
| 5.1.1 | Juridisch | Vestiging | Zit de uiteindelijke moedermaatschappij juridisch in de EU/EER/EFTA, met het hoofdkantoor daar? | 4: moeder en hoofdkantoor in de EU; 5: idem plus een vestiging in NL |
| 5.1.2 | Juridisch | Zeggen- en eigenaarschap | Is de aanbieder de jure én de facto vrij van niet-EU-controle? | 4: meerderheid EU; 5: volledig EU |
| 5.1.3 | Juridisch | Toepasselijk recht | Beschermd tegen extraterritoriale wetgeving (CLOUD Act, FISA 702)? | **Binair: 1 of 5.** Een "harde randvoorwaarde" |
| 5.2.1 | Data en AI | Data residency | Alle klantdata, inclusief back-ups, metadata en logs, alleen in de EU? | 4: alles in de EU, ook geen transfer voor analytics of training; 5: idem plus de keuze voor lokale opslag |
| 5.2.2 | Data en AI | Technische toegangsbeveiliging | Is onversleutelde data technisch voor niemand toegankelijk, ook niet voor de aanbieder? | 3: BYOK/CMK; 4: externe HSM onder klantcontrole; 5: HYOK plus confidential computing |
| 5.2.3 | Data en AI | Juridische toegangsbeveiliging | Is de aanbieder verplicht niet-EU-verzoeken aan te vechten en te melden? | 3: verplicht melden; 4: melden en weigeren; 5: idem plus doorverwijzen naar MLAT |
| 5.3.1 | Technologie | Interoperabiliteit en portabiliteit | Gebouwd op open standaarden, zodat je kunt wisselen of meerdere aanbieders gebruiken? | 4: alles open standaarden; 5: de meest gangbare |
| 5.3.2 | Technologie | Open source | Zijn de kerncomponenten open source? | 4: volledig open source met actieve communities; 5: idem plus grote bijdrager |
| 5.3.3 | Technologie | Softwaretransparantie | Broncode van de kerntechnologie in te zien (publiek of via escrow)? Uitlegbaarheid van AI | 3: broncode in te zien; 4: plus de supply chain traceerbaar; 5: plus reproduceerbaar en periodiek geaudit |
| 5.3.4 | Technologie | Operationele omkeerbaarheid | Kan een derde de dienst overnemen op basis van documentatie en ontwerp? | 4: volledig overdraagbaar; 5: idem en getest |
| 5.4.1 | Operationeel | EU-infrastructuur en control plane | Datacenters, netwerk én control plane fysiek in de EU? | 4: gegarandeerd volledig in de EU; 5: idem plus periodieke audit |
| 5.4.2 | Operationeel | Exclusief Europees personeel | Al het beheer met privileged access door EU-burgers en -ingezetenen, in dienst van een EU-entiteit, werkend vanuit Europa? | 3–4: 100% (uitzondering bij kritieke storingen); 5: idem plus audit |
| 5.4.3 | Operationeel | Supply chain resilience | Aantoonbare strategie tegen afhankelijkheid van niet-EU-hardware en -software? | 4: gedocumenteerd en geaudit; 5: plus continuïteit voor een afgesproken termijn |
| 5.5.1 | Mens | Training, certificering en screening | Is personeel met toegang tot kritieke systemen gescreend, gecertificeerd en getraind? | 4: auditeerbaar; 5: periodiek geaudit |
| 5.5.2 | Mens | Capaciteit en vaardigheden | Genoeg EU-capaciteit om zelf te bouwen, beheren en door te ontwikkelen? | 4: een volwaardig EU-team; 5: plus lokale (NL) capaciteit |

## Wat dit betekent voor onze tool

- **Bruikbaar als gunningscriterium met een kant-en-klare schaal.** Elk criterium heeft vijf beschreven niveaus. Een mogelijke koppeling: minimum-niveau ≈ eis (knock-out), en een hoger niveau levert punten op.
- **Concrete formuleringen** die vager zijn in het ECSF of de VNG-handreiking:
  - sleutelbeheer (BYOK → HSM → HYOK);
  - data residency inclusief metadata en logs;
  - personeel met privileged access.
- **Gemaakt voor de beoordeling van hyperscalers (IaaS/PaaS), en dus vooral relevant als de scope "cloud/hosting" is.** Bij licenties, maatwerk of on-premise vallen de meeste criteria weg.
- **Proportionaliteit: de vragen naar herkomst zijn risicovol als knock-out-eis.** Het gaat om vestiging, zeggenschap, personeel dat burger van de EU is, en "lokaal NL". Dat zijn eisen aan de onderneming of het personeel, en geen functionele eisen aan de dienst. Zie `gids-proportionaliteit.md`. Gebruik ze bij voorkeur als gunningscriterium, of formuleer ze functioneel, bijvoorbeeld "toegang door niet-EU-autoriteiten is technisch onmogelijk" in plaats van "moederbedrijf in de EU". Dat is geen juridisch oordeel; laat het nakijken.
- **Koppeling met ECSF:**

  | DICTU | ECSF |
  |---|---|
  | 5.1.x | SOV-1 / SOV-2 |
  | 5.2.x | SOV-3 |
  | 5.3.x | SOV-6 / SOV-4 |
  | 5.4.1–5.4.2 | SOV-4 / SOV-7 |
  | 5.4.3 | SOV-5 |
  | 5.5.x | SOV-4 (EU-talentpool) |

  Deze koppeling is onze eigen inschatting; DICTU legt hem niet zelf.

## Wat het niet doet

- Het geeft geen eisteksten voor een bestek en geen bewijsvormen.
- Het onderscheidt niet naar dienstvorm, risico of data. Alle criteria gelden voor elke clouddienst.
- Het bevat geen drempel per risicoprofiel: welk niveau voldoende is, moet de gebruiker zelf bepalen.
- Geen wegingen.
