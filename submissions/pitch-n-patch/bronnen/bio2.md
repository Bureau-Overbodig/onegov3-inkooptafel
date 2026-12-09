# BIO2 v1.3: leveranciersmaatregelen

| | |
|---|---|
| **Titel** | Baseline Informatiebeveiliging Overheid 2 (BIO2) |
| **Uitgever** | Ministerie van BZK, beheer door CIP |
| **Versie** | 1.3 definitief, 9 januari 2026 (Stcrt. 5 maart 2026) |
| **Omvang** | 29 p.; deel 1 kader, deel 2 overheidsmaatregelen volgens ISO/IEC 27002:2022 |
| **Status** | Verplicht normenkader voor alle overheidslagen. Bevat ISO-tekst met toestemming van NEN, dus niet in de repo. |
| **Hash** | Gelijk aan `manifest.yaml` |
| **Gelezen** | Gericht: deel 1 §13 Leveranciers, deel 2 maatregelen 5.19 t/m 5.23, 8.13 (back-up) en 8.30 (uitbestede ontwikkeling) |

## Wat de BIO2 van inkoop vraagt

- **§13:** de entiteit blijft zelf verantwoordelijk voor risico's van een uitbestede dienst. BIO-verplichtingen gaan naar rato van het risico mee in de inkoopeisen.
- **5.20.01:** beveiligingseisen uit de offerteaanvraag komen expliciet in het contract.
- **5.20.02:** algemene voorwaarden van de leverancier worden waar mogelijk uitgesloten. Lukt dat niet, dan leg je per voorwaarde vast of je het risico accepteert, mitigeert of nooit accepteert.
- **5.20.03:** de leverancier toont jaarlijks met onderzoek door een onafhankelijke derde aan dat hij voldoet in opzet, bestaan en werking, met een scope die de gecontracteerde dienst dekt en aandacht voor zijn eigen leveranciersbeheer.
- **5.20.04:** de entiteit onderzoekt zelf ook, en neemt daarom een mogelijkheid voor een externe audit op in het contract.
- **5.20.05:** transparantie over kwetsbaarheden en incidenten, inclusief datalekken.
- **5.20.06:** vóór contractsluiting een risicoafweging of de afhankelijkheid beheersbaar is. **Een uitgewerkte exitstrategie is een vast onderdeel van elk contract.**
- **5.21.02 t/m 5.21.05:** vooraf inzicht in de keten van toeleveranciers en de risico's; eisen gelden onverminderd in de keten (uitzondering met onderbouwing); wijzigingen in de keten worden tijdens de looptijd gemeld; de keten zit in de eigen risicoanalyse.
- **5.22.01:** de proceseigenaar beoordeelt jaarlijks of de leverancier voldoet.
- **5.23.01:** beleid voor het selecteren, beoordelen en **beëindigen** van cloudproviders, eens per drie jaar herzien. In het contract staat welke situaties tot ontbinding kunnen leiden; bij belangrijke wijzigingen bij de leverancier beoordeel je de risico's opnieuw.
- **8.13.03:** back-ups op een locatie waar een incident op de ene locatie geen schade op de andere geeft.

## Inzichten voor de tool

1. **Exit is bij de BIO2 geen optie maar een basiseis.** Maatregel 5.20.06 maakt een uitgewerkte exitstrategie een vast onderdeel van elk contract, ongeacht het SEAL-niveau. In de bibliotheek geldt de exit-eis (VNG-G09) nu vanaf SEAL-2 en alleen bij een clouddienst; AUT-01 en VNG-S05 komen er pas bij lage portabiliteit of op SEAL-3/4 bij. Voorstel: een lichte exit-eis op elk niveau en voor elk dienstmodel met de BIO2 als bron, en zwaarder vanaf SEAL-2. **Verwerkt: `BIO-EXIT` (SEAL-1 t/m 4, als de leverancier dienstverlener of softwaremaker is; bij een reseller niet).**
2. **Auditrecht is BIO-verplicht, maar de GIBIT heeft een drempel.** 5.20.04 vraagt een mogelijkheid voor externe audit; GIBIT art. 28.3 staat die alleen toe bij gerede twijfel. Een gemeente die alleen de GIBIT gebruikt, voldoet dus niet volledig aan de BIO2. Dat is precies waarom de IBD brief D en een aanvullende clausule heeft. De tool moet hier een eis maken die verder gaat dan de GIBIT (`gibit_dekking: deels`). **Verwerkt: `AUDIT-01` (jaarlijkse audit zonder aanleiding, SEAL-2 t/m 4).**
3. **De BIO2 zegt niets over jurisdictie of datalocatie in de EU.** Het is een beveiligingsnorm. Wat de BIO2 wel geeft, is de keten: inzicht vooraf (5.21.02) en meldplicht bij wijzigingen (5.21.04). Dat is de juridische ondergrond voor de vraag "Draait de leverancier bij een andere partij?" (`KETEN-01`).
4. **Wijziging bij de leverancier is een expliciet ontbindingsmoment** (5.23.01). Dat sluit aan op GIBIT art. 26 en 27 (overname, wijziging in zeggenschap). Samen vormen ze een sterke basis voor een eis "melden en kunnen ontbinden bij een overname door een partij buiten de EU".
5. **Algemene voorwaarden van de leverancier uitsluiten** (5.20.02) hoort bij elke SaaS-inkoop. Bij hyperscalers lukt dat vaak niet; dan vraagt de BIO2 een vastgelegde risicoafweging. Dat is een kandidaat voor sectie 6 van het advies (*Verantwoording voor het dossier*).
