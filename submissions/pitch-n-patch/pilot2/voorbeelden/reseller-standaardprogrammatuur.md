# Soevereiniteit in de aanbesteding: Standaardprogrammatuur via een reseller, GGD Hollands Noorden (met de aannames uit gouden/)

**SEAL-2** · 5 bouwstenen opnemen, 0 nog uit te zoeken, 30 niet nodig. Alleen soevereiniteit: gewone beveiliging en privacy staan hier bewust niet in.

## Programma van Eisen

_Eisen waaraan de oplossing moet voldoen (knock-out)._

### Volledige export in een open formaat, op elk moment  `B-EXPORT` · V4 Kun je weg?

> Opdrachtgever kan op elk moment, zonder extra kosten, al zijn gegevens inclusief metadata exporteren in een gedocumenteerd, open en machineleesbaar formaat.

**Waarom:** Zonder export kun je niet weg, ook niet bij software die bij jou draait (VNG G07; DICTU 5.3.1). De gegevens zijn van de gemeente.

**Bronnen:** Handreiking Cloud, bijlage 10, G07; Toetsingsinstrument Soevereiniteit Clouddiensten (DICTU): 1 passage(s), nog niet nagelezen; Handreiking Cloud: 5 passage(s), nog niet nagelezen; Handreiking Maatregelen- en bewijsvoering Digitale Soevereiniteit (SVB, hackathonversie): 2 passage(s), nog niet nagelezen

### Open standaarden en interoperabiliteit  `B-STANDAARDEN` · V4 Kun je weg?

> De oplossing ondersteunt de open standaarden die voor dit domein gelden (pas-toe-of-leg-uit-lijst van het Forum Standaardisatie) en biedt gedocumenteerde koppelvlakken zonder extra licentie.

**Waarom:** Open standaarden maken overstappen en koppelen mogelijk; ze verminderen lock-in.

**Bronnen:** Handreiking Cloud: 2 passage(s), nog niet nagelezen; Handreiking Maatregelen- en bewijsvoering Digitale Soevereiniteit (SVB, hackathonversie): 2 passage(s), nog niet nagelezen

## Overeenkomst

_Bepalingen in de (concept)overeenkomst._

### Bij een reseller: eisen bij de maker of aanbieder  `B-RESELLER` · V1 Wie kan erbij?

> De reseller toont aan dat de maker of aanbieder van de software of dienst zich verbindt aan de soevereiniteitseisen uit deze overeenkomst, en legt de relevante voorwaarden van de maker over.

**Waarom:** Een reseller draait niets en kan zelf niet aan de eisen voldoen; ze moeten bij de maker terechtkomen (IBD PLC §2.2).

**Bronnen:** Proportioneel Leveranciers- en Contractmanagement (PLC), IBD, Classificatieproces PLC, §2.2 Ketenpositie

### Overname of wijziging van zeggenschap melden, met recht op beëindiging  `B-OVERNAME` · V2 Onder welk recht, en bij wie ligt de zeggenschap?

> Opdrachtnemer meldt een voorgenomen overname of wijziging in zeggenschap (ook van zijn moeder of een kritieke onderaannemer) vooraf. Als daardoor de soevereiniteitseisen niet meer worden nageleefd of het risico op toegang onder niet-EU-recht toeneemt, mag opdrachtgever de overeenkomst beëindigen en de exitregeling inroepen.

**Waarom:** Een overname kan de jurisdictie van de leverancier van de ene op de andere dag veranderen (GIBIT art. 26; VNG G12). Geldt voor elk dienstmodel: ook support op licenties kan wegvallen.

**GIBIT:** art. 26 (Overname van onderneming) regelt dit deels: verklaar het van toepassing en vul aan.

**Bronnen:** GIBIT (Gemeentelijke Inkoopvoorwaarden bij IT), GIBIT 2025, art. 26.1; Toetsingsinstrument Soevereiniteit Clouddiensten (DICTU): 2 passage(s), nog niet nagelezen; Handreiking Cloud: 1 passage(s), nog niet nagelezen; Proportioneel Leveranciers- en Contractmanagement (PLC), IBD: 2 passage(s), nog niet nagelezen; Handreiking Maatregelen- en bewijsvoering Digitale Soevereiniteit (SVB, hackathonversie): 6 passage(s), nog niet nagelezen

### Nederlands recht en Nederlandse rechter  `B-RECHT` · V2 Onder welk recht, en bij wie ligt de zeggenschap?

> Op de overeenkomst is Nederlands recht van toepassing; geschillen worden voorgelegd aan de bevoegde Nederlandse rechter.

**Waarom:** Het recht van het contract bepaalt waar je je recht haalt (DICTU 5.1.3). Standaard bij iedere aanbesteding, maar bij leveranciersvoorwaarden van buiten de EU geen vanzelfsprekendheid.

**Bronnen:** Toetsingsinstrument Soevereiniteit Clouddiensten (DICTU): 1 passage(s), nog niet nagelezen

## Overwogen en niet nodig

- Datalocatie in de EER: De leverancier heeft geen gegevens in handen.
- Beheeromgeving (control plane) en support in de EER: Bij SaaS zonder hoog risico valt dit onder de datalocatie; bij licenties is er geen beheeromgeving bij de leverancier.
- Verwerkersovereenkomst: Geen persoonsgegevens bij de leverancier.
- Subverwerkers en keten inzichtelijk, wijzigingen melden: De leverancier heeft geen gegevens in handen.
- Eisen gelden door de hele keten: Er is geen derde partij met toegang in de keten.
- Verzoeken van buitenlandse autoriteiten melden en aanvechten: De leverancier heeft geen gegevens in handen.
- Toegang van de leverancier beperkt, gelogd en inzichtelijk: De leverancier heeft geen toegang.
- Beheer met toegang tot gegevens vanuit de EER, onder EU-recht: Op SEAL-1 zonder verhoogd risico, of zonder gegevens bij de leverancier, niet nodig.
- Sleutelbeheer: Zonder hoog risico of gerubriceerde gegevens is sleutelbeheer bij de leverancier aanvaardbaar.
- Auditrecht, ook door een onafhankelijke derde: De leverancier heeft geen gegevens in handen.
- AI: geen training op je gegevens, bekende plaats van verwerking: Geen AI in de dienst.
- Inschrijver legt de jurisdictie per schakel in de keten vast: Op SEAL-1 zonder kritiek proces, of zonder gegevens bij de leverancier, niet nodig.
- Gunningscriterium: bescherming tegen toegang onder niet-EU-recht: Zonder hoog risico weegt de meld- en betwistplicht voldoende.
- Vóór publicatie: afweging van het jurisdictierisico vastleggen: Geen aanbieders onder niet-EU-recht in de markt, of geen gegevens bij de leverancier.
- Periodieke heroverweging en informatie over alternatieven: Alleen nodig als je bij een hoog risico mogelijk kiest voor een aanbieder onder niet-EU-recht.
- Exitplan en exitondersteuning: Bij licenties zonder toegang heb je de gegevens zelf; de export volstaat.
- Overstapvoorwaarden volgens de Data Act: Geen clouddienst in de zin van de Data Act.
- Dienst blijft draaien tijdens de exit: De leverancier heeft geen gegevens in handen.
- Inrichting en configuratie overdraagbaar: Weinig inrichting, of licenties zonder toegang.
- Escrow of broncode bij faillissement of stoppen: Geen maatwerk dat verloren gaat, genoeg alternatieven, of geen ernstige gevolgen bij uitval.
- Gegevens per deelnemer gescheiden en apart over te dragen: Je koopt alleen in.
- Gegevens van apparaten toegankelijk voor de gemeente: Geen apparaten in de scope.
- Gunningscriterium: portabiliteit en lock-in: Bij genoeg alternatieven en zonder hoog risico volstaan de eisen.
- Vóór publicatie: spreiding over leveranciers of percelen overwegen: Geen kritiek proces met weinig alternatieven.
- Back-up en herstel, ook zonder de leverancier: Bij lage gevolgen van uitval, of zonder gegevens bij de leverancier, volstaan de gewone afspraken.
- Uitwijk naar een tweede locatie: Uitwijk alleen bij hoge gevolgen of een kritiek proces (proportionaliteit).
- Noodscenario: de dienst valt plotseling weg (sanctie, stopzetting): Alleen nodig als een buitenlandse overheid de dienst kan stoppen en uitval ernstig is.
- Continuïteit bij faillissement of stoppen van de leverancier: De leverancier heeft geen gegevens in handen.
- Gunningscriterium: continuïteit en herstel: Alleen bij hoge gevolgen van uitval.
- Vóór publicatie: basisregistratie en publieke cloud afwegen: Geen basisregistratie, of de gegevens blijven bij jou.

## Antwoorden waarop dit advies rust

- SEAL-niveau (vooraf bepaald): SEAL-2
- Wat koop je in? **Alleen licenties: de software draait bij jou**
- Kan de leverancier toch bij je gegevens, bijvoorbeeld via support op afstand, telemetrie of een cloudfunctie in de software? **nee**
- Koop je via een tussenpartij (reseller) in plaats van rechtstreeks bij de maker of aanbieder? **ja**
- Is dit proces kritiek: staat het op de IBD-lijst kritieke processen gemeenten, of is het een vitaal proces? **nee**
- Wordt er veel ingericht, geconfigureerd of maatwerk gebouwd dat je bij een overstap zou kwijtraken? **nee**
- Koop je samen met andere organisaties in? **nee**
- Zit er AI in de dienst die met je gegevens werkt (bijvoorbeeld een taalmodel of automatische beoordeling)? **nee**
- Koop je apparaten of sensoren die gegevens maken (camera's, sensoren, meters)? **nee**

## Bronnen van dit advies

- Handreiking Maatregelen- en bewijsvoering Digitale Soevereiniteit (SVB, hackathonversie): 10
- Handreiking Cloud: 9
- Toetsingsinstrument Soevereiniteit Clouddiensten (DICTU): 4
- Proportioneel Leveranciers- en Contractmanagement (PLC), IBD: 3
- GIBIT (Gemeentelijke Inkoopvoorwaarden bij IT): 1

