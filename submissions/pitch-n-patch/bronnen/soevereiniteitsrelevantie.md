# Wat in elke bron telt voor soevereiniteit

**Wat dit is:** per bron een snij tussen wat voor soevereiniteit in een aanbesteding relevant is en wat je kunt overslaan. Het is een eigen analyse (10 dec 2026) bovenop de samenvattingen in deze map. De bronnen leggen deze selectie niet zelf; elke keuze hieronder is een inschatting van het team, met de vindplaats erbij zodat je haar kunt nalopen.

**Waarom:** de meeste bronnen zijn breder dan soevereiniteit (informatiebeveiliging, privacy, rijksorganisatie, nationale veiligheid). Wie zonder filter uit ze put, krijgt eisen die niets met zeggenschap, afhankelijkheid of jurisdictie te maken hebben, en een inkoper die dat ziet, vertrouwt het hele advies niet meer. De regels om van relevante informatie tot een eis te komen staan in [`regels-informatie-naar-eis.md`](regels-informatie-naar-eis.md).

> **Status.** Geen juridisch advies. Wetsartikelen zijn tegen de tekst in `cache/txt/` gelegd waar dat hieronder staat (kolom *Leesdiepte*); de rest moet nog worden nagekeken.

## Wat we met "soevereiniteit" bedoelen

Een passage telt als soevereiniteitsrelevant als ze iets zegt over **een van deze vijf vragen**:

| # | Vraag | Voorbeeld van een passage die erbij hoort |
|---|---|---|
| V1 | **Wie kan erbij?** Toegang tot gegevens of systemen door de leverancier, zijn keten of buitenlandse autoriteiten | Beheertoegang, sleutelbeheer, vorderingen van derde landen, subverwerkers |
| V2 | **Onder welk recht en bij wie ligt de zeggenschap?** | Vestiging, eigendom, change of control, toepasselijk recht |
| V3 | **Waar staan en lopen de gegevens en de controle?** | Datalocatie incl. metadata, control plane, supportlocatie |
| V4 | **Kun je weg?** Lock-in, exit, portabiliteit, open standaarden, vervangbaarheid | Exitplan, dataexport, overstapkosten, escrow |
| V5 | **Kun je doordraaien?** Continuïteit als de leverancier of zijn jurisdictie wegvalt | Uitwijk, back-up buiten de leverancier, stopzetting door een derde land |

Alles wat geen van de vijf raakt (algemene informatiebeveiliging, fysieke beveiliging, HR-maatregelen, betalingsvoorwaarden) is **geen soevereiniteitsinformatie**, ook niet als het in hetzelfde document staat. Het kan wel een eis zijn om andere redenen (BIO2, AVG). Die hoort dan bij een andere afweging.

## Legenda

**Soort informatie** (wat voor tekst is het?):

| Code | Betekenis | Wat je ermee doet |
|---|---|---|
| NORM | Verplichting of ondergrens met bindende kracht (wet, bindend beleid) | Wordt een eis met `basis: wet` of `baseline`; valt niet weg door het SEAL-niveau |
| EIS | Kant-en-klare eistekst met bewijs | Kandidaat-eis in de bibliotheek |
| BEOORD | Beoordelingsfactor of schaal (niveau 1–5, SEAL) | Gunningscriterium, of een minimumniveau als knock-out |
| WANNEER | Zegt wanneer iets geldt ("bij vitale diensten…", "bij BBN2…") | Wordt een selectieregel (`als:`), geen eis |
| EIGEN | Voor de inkoper zelf (BIA, DPIA, risicoanalyse, exitplan opstellen, melden bij een instantie) | Niet in het bestek; wel in "vóór publicatie zelf regelen" |
| CONTEXT | Motivering, definitie, dreigingsbeeld, beleidsdoel | Alleen bron voor de `uitleg` bij een eis |
| GRENS | Zegt wat je níet mag of hoeft te eisen | Wordt een proportionaliteitsregel of waarschuwing |

**Bindende kracht voor een gemeente:** *wet* · *verplicht richtsnoer* (pas toe of motiveer) · *gemeentelijk kader* · *rijkskader* (geldt niet voor gemeenten, wel als referentie) · *voorstel* (nog geen recht) · *belangenorganisatie* · *concept*.

**Leesdiepte:** *volledig* · *gericht* (relevante hoofdstukken of artikelen) · *gescand* (structuur en kernpassages; de rest is niet beoordeeld).

---

## Overzicht

| Bron | Bindend voor gemeente | Voornaamste soort | Relevant voor soevereiniteit | Leesdiepte |
|---|---|---|---|---|
| [AVG](#avg) | wet | NORM | Midden: art. 28, 32, 35, 44–49 | gericht (artikelkoppen) |
| [Data Act](#data-act) | wet | NORM | Hoog: hoofdstuk VI en art. 32 | gericht |
| [Aanbestedingswet en -besluit, richtlijn 2014/24](#aanbestedingsrecht) | wet | GRENS | Hoog als begrenzer, niet als bron van eisen | gericht |
| [Cyberbeveiligingswet](#cyberbeveiligingswet--wet-weerbaarheid-kritieke-entiteiten) | wet | NORM, WANNEER | Midden: art. 21, 25 | gericht |
| [Wwke](#cyberbeveiligingswet--wet-weerbaarheid-kritieke-entiteiten) | wet, alleen bij aanwijzing | WANNEER | Alleen als de vraag "aangewezen kritieke entiteit?" met ja wordt beantwoord | gescand |
| [AI Act, NIS2, CER, DORA, CRA, Woo, Archiefwet, UAVG](#overige-wetgeving) | wet | NORM | Per wet verschillend; meestal alleen bij een specifieke scope | niet doorgelezen |
| [Wet BAG](#wet-bag) | wet | NORM | Casus-specifiek | gericht |
| [Rijksbreed cloudbeleid 2026](#rijksbreed-cloudbeleid-juli-2026) | rijkskader (gemeenten: advies) | WANNEER, CONTEXT | Hoog: veel concrete uitgangspunten | volledig |
| [BIO2 v1.3](#bio2-v13) | verplicht normenkader overheid | NORM | Laag-midden: hoofdstuk 13 en 5.19–5.23 | gescand |
| [ABRO 2026](#abro-2026) | rijkskader, alleen Bijzondere Opdrachten | NORM | Laag, tenzij de scope gerubriceerd of nationale veiligheid is | gescand |
| [Rijksbrede Handreiking IT-sourcing](#rijksbrede-handreiking-it-sourcing) | rijkskader | WANNEER, CONTEXT | Midden | volledig |
| [VNG position paper digitale autonomie](#vng-position-paper-digitale-autonomie) | gemeentelijk standpunt | CONTEXT | Laag voor eisen, hoog voor de definities | gescand |
| [Toezichthouders: route naar digitale autonomie](#toezichthouders-de-route-naar-digitale-autonomie) | geen (geen nieuwe verplichtingen) | CONTEXT, WANNEER | Midden: zegt hoe je autonomie in een aanbesteding vertaalt | gericht |
| [ECSF 1.2.1](#ecsf-121) | procedurebijlage EU | BEOORD | Hoog, maar alleen als beoordelingsmodel | volledig |
| [DICTU Toetsingsinstrument](#dictu-toetsingsinstrument) | rijksinstrument | BEOORD | Hoog, alle 15 criteria | volledig |
| [CADA (COM(2026) 502)](#cada-com2026-502) | **voorstel** | NORM (straks) | Hoog als richting, nu nog geen eis | gescand |
| [Eurostack Buy European](#eurostack-buy-european) | belangenorganisatie | CONTEXT, BEOORD | Laag-midden | gescand |
| [SVB (ATLAS, handreikingen, checklists)](#svb-soevereiniteitsprofielen-en-maatregelen) | concept | WANNEER, EIS | Hoog, maar een deel is voor de eigen organisatie | gericht |
| [VNG Handreiking cloud](#vng-handreiking-cloud) | gemeentelijk kader | EIS, WANNEER | Hoog: de startbibliotheek | volledig |
| [GIBIT 2025](#gibit-2025) | gemeentelijke inkoopvoorwaarden (indien overeengekomen) | EIS | Midden: ongeveer een kwart van de artikelen | gescand (artikelkoppen) |
| [IBD PLC-set](#ibd-plc-proportioneel-leveranciers--en-contractbeheer) | gemeentelijk kader | WANNEER, EIS, EIGEN | Hoog: de enige bron die het niveau uit drie dimensies afleidt | gericht |
| [Gids Proportionaliteit en PIANOo](#gids-proportionaliteit-en-pianoo) | verplicht richtsnoer | GRENS | Begrenst alles hierboven | gericht |

---

## Wetgeving

### AVG
**Relevant** (NORM, V1 en V3)
- **Art. 28** verwerker: verwerkersovereenkomst, subverwerkers (lid 2 en 4), auditrecht (lid 3 onder h). Bron voor V1 en voor ketentransparantie.
- **Art. 44–49** doorgifte aan derde landen, met name **art. 48** (verstrekking op bevel van een derde land is niet toegestaan zonder grondslag in Unierecht of verdrag). Dit is de wettelijke kant van "datavorderingen betwisten en melden".
- **Art. 32** beveiliging van de verwerking, en **art. 35** DPIA (bijzondere gegevens of grootschalig: het raakt de keuze voor sleutelbeheer en locatie).

**Overslaan:** rechten van betrokkenen (H3), toezichthouder en sancties (H6–8), en art. 20 (dataportabiliteit is een recht van de betrokkene, geen basis voor overstappen tussen leveranciers; dat is de Data Act).
**Let op:** de AVG verbiedt opslag buiten de EU niet; ze reguleert doorgifte. Een eis "alleen EU" is dus geen AVG-ondergrens (zie de kruistabel).

### Data Act
**Relevant** (NORM, V4 en V1)
- **Hoofdstuk VI** overstappen tussen dataverwerkingsdiensten: opzegtermijn, dataextractie, afschaffing van overstaptarieven. De wettelijke ondergrens voor exit bij cloud, SaaS en hosting.
- **Art. 32 (hoofdstuk VII)** internationale overheidstoegang: aanbieders nemen alle adequate technische, organisatorische en juridische maatregelen om toegang en overdracht aan derde landen van **niet-persoonsgebonden** gegevens in de Unie te voorkomen als dat in strijd is met Unierecht (lid 1). Een uitspraak of besluit uit een derde land is alleen afdwingbaar op grond van een verdrag, zoals een rechtshulpverdrag (lid 2); anders gelden voorwaarden voor de aanbieder (lid 3). Dit is het niet-persoonsgegevensbroertje van AVG art. 48. **Dit stond nog niet in de [kruistabel](kruistabel.md).**

**Overslaan:** hoofdstuk II–IV (data van verbonden producten delen, B2B-voorwaarden), tenzij de scope verbonden apparaten of sensoren bevat (VNG position paper noemt die als laag van de stack).
**Let op:** GIBIT art. 29 dekt de Data Act-minima niet volledig (zie het CHANGELOG).

### Aanbestedingsrecht
Aanbestedingswet 2012 (met het Aanbestedingsbesluit) en richtlijn 2014/24/EU.

**Relevant als GRENS** (V2: wat je mag vragen)
- **Art. 1.10** evenredigheid en **art. 1.5** samenvoegen en percelen: gezamenlijke inkoop.
- **Art. 2.76–2.78b** technische specificaties en keurmerken ("of gelijkwaardig"): hier botsen eisen aan herkomst en certificering. *Aanwezig in de tekst; inhoud nog niet gericht gelezen.*
- **Art. 2.90** omzeteis (ten hoogste 3×).
- Het Aanbestedingsbesluit wijst de Gids aan als richtsnoer.

**Overslaan:** de procedureregels (termijnen, drempels, uitsluitingsgronden): ze bepalen hoe je aanbesteedt, niet wat je eist. Uitzondering: de drempel bepaalt of de Gids geldt.
**Let op:** er is geen bron in deze map die zegt of "geen derde-landsleveranciers" als eis is toegestaan. PIANOo "Aanbesteden en derde landen" (Kolin en Qingdao, IPI, FSR) is gelezen via een agent, niet zelf nagekeken. **Vraag voor een jurist.**

### Cyberbeveiligingswet / Wet weerbaarheid kritieke entiteiten
**Relevant** (NORM, V5 en V1)
- **Cbw art. 21 lid 3**, de zorgplicht: onder **c** bedrijfscontinuïteit (back-up, herstel), onder **d** beveiliging van de toeleveringsketen, onder **h** cryptografie. Gemeenten vallen eronder als overheidsinstantie; het college van B&W is verantwoordelijk. Bron voor de ondergrens bij continuïteit en keten.
- **Cbw art. 25** meldplicht significante incidenten: een leverancier moet je tijdig kunnen informeren, dus een contracteis.
- **Wwke**: alleen als de organisatie als kritieke entiteit is aangewezen. Rijksbreed cloudbeleid §4.3 koppelt dit aan jurisdictie buiten de EU.

**Overslaan:** toezicht en handhaving, sancties, het nationale plan voor crises.
**Let op, afwijking in een bron:** het IBD-document *Contracteisen PLC* noemt "art. 21 lid 2 sub d" en "art. 23: meldplicht". In de Cbw-tekst in `cache/txt/` (BWB, geldig vanaf 2026-08-15) staat de ketenmaatregel onder **lid 3 onder d** en de meldplicht in **art. 25**; art. 23 gaat over ontheffing van de zorgplicht. Citeer de wet, niet het IBD-document.

### Overige wetgeving
Niet doorgelezen; een inschatting van de relevantie, te controleren.

| Wet | Relevant wanneer | Voor soevereiniteit |
|---|---|---|
| AI Act | alleen als de dienst AI bevat (scope-feit `ai`) | Weinig: AI-specifiek, niet jurisdictie. SVB D1.5 en GIBIT art. 13 en 14 zijn directer |
| NIS2, CER-richtlijn | nooit rechtstreeks; de Cbw en Wwke zijn de uitvoering | Overslaan, lees de NL-wet |
| DORA | alleen financiële sector | Niet voor gemeenten; wel als voorbeeld in het toezichthouders-document |
| Cyber Resilience Act | bij softwaremakers of producten met digitale elementen | SBOM (art. 13 volgens IBD PLC): niet van de leverancier-als-hoster, wel van de fabrikant |
| Woo | nooit voor eisen | Alleen: openbaarheid van de eigen risicoanalyse (rijksbeleid §4.4) |
| Archiefwet 1995 en 2026 | als de gegevens archiefbescheiden zijn | Raakt exit (exportformaat, bewaring), niet jurisdictie. GIBIT art. 33 |
| Uitvoeringswet AVG | marginaal | Niet beoordeeld |

### Wet BAG
Casus-specifiek (art. 31 lid 1 en 2, art. 17 lid 2 onder b): bepaalt het koppelvlak en de termijn van een werkdag. Voor soevereiniteit alleen indirect: de termijn legt een bovengrens op de hersteltijd en dus op continuïteit. **Samen te lezen met het rijksbrede cloudbeleid §5.4** (basisregistraties niet alleen in een publieke cloud).

---

## Overheidsbeleid

### Rijksbreed cloudbeleid (juli 2026)
Geldt voor de Rijksdienst; zbo's worden geacht het te volgen; andere overheden wordt het geadviseerd. **Voor een gemeente is het dus een referentie, geen verplichting.** Maar het is de meest recente en concrete uitwerking van wat een overheid met soevereiniteit moet afwegen.

**Relevant**

| Vindplaats | Wat | Soort | Vraag |
|---|---|---|---|
| §3.1 | Risicoanalyse met vijf aspecten, waaronder inmenging door een buitenlandse overheid (4) en misbruik van afhankelijkheid (5). Slot: *"Mitigerende maatregelen die mede afhangen van activiteiten die de beoogd leverancier moet nemen (of juist niet moet doen), moeten in de overeenkomst worden opgenomen."* | WANNEER | V1, V2, V4 |
| §3.2 | Exitplan, twee scenario's: geplande exit en disruptieve onderbreking (met back-up buiten de cloud), inclusief vernietiging van data bij de leverancier | EIGEN + EIS | V4, V5 |
| §4.2 | C2000-criteria: leveranciers of diensten uit landen met een cyberprogramma tegen Nederlandse belangen worden uitgesloten | NORM voor Rijk | V2 |
| §4.3 | Voor vitale aanbieders, Wwke en essentiële entiteiten onder de Cbw wordt afgeraden om voor het primaire proces diensten af te nemen van een leverancier die (deels) onder jurisdictie buiten de EU/EER valt | WANNEER | V2 |
| §4.6 | Opslag en verwerking binnen de EER en Zwitserland; versleuteling; bij vertrouwelijke gegevens bij voorkeur **sleutelbeheer niet bij de cloudleverancier**; bijzondere persoonsgegevens bij voorkeur niet in de publieke cloud, anders met aanvullende maatregelen (PET) | EIS (bij voorkeur) | V1, V3 |
| §4.5 | E-mail en documenten niet in de publieke cloud, tenzij aan drie voorwaarden is voldaan | WANNEER | V1, V3 |
| §5.4 | Basisregistraties niet (alleen) in een publieke cloud; brondata niet in een publieke cloud beheerd | WANNEER | V3 |

**Overslaan:** §2.1 eigen beleid en CIO/CISO-rollen, §3.3 melding aan CISO Rijk, §3.4 gekend gebruik en jaarlijkse rapportage, §4.4 Woo, §5.1 en 5.3 en 5.5 uitzonderingen voor ministeries en internationale samenwerking, §6 definities. Dit zijn de interne procedures van het Rijk.
**Let op:** "bij voorkeur" in §4.6 is geen eis. Wie het als knock-out overneemt, gaat verder dan de bron.

### BIO2 v1.3
Verplicht normenkader voor overheden; een intern beheersingskader, geen eisenlijst voor leveranciers.

**Relevant** (V1 indirect, vooral keten)
- Hoofdstuk 13 *Leveranciers* en maatregelen **5.19–5.23**: beveiligingseisen in het contract (5.20.03), inzicht in de keten van toeleveranciers vóór het sluiten van de overeenkomst (5.21.02) en wijzigingen daarin tijdens de looptijd (5.21.04), onderzoek naar de jaarlijkse bewijslast (5.20.04), en een beleid voor cloudgebruik (5.23.01). Maatregel 5.20.02 zegt dat algemene voorwaarden van leveranciers waar mogelijk expliciet worden uitgesloten.

**Overslaan:** nagenoeg de rest (organisatorische, personele, fysieke maatregelen en de technische maatregelen in hoofdstuk 8). Die gelden voor de eigen organisatie. Voor technische maatregelen (back-up, logging, cryptografie) lopen de eisen via de BBN-matrix van de VNG-handreiking.
**Let op:** BIO2 zegt niets over jurisdictie of herkomst. Het is een ondergrens voor beveiliging, geen soevereiniteitskader.

### ABRO 2026
Beveiligingseisen voor Rijksoverheidsopdrachten. Alleen van toepassing op **Bijzondere Opdrachten**: een leverancier krijgt toegang tot een Te Beschermen Belang dat raakt aan de nationale veiligheid. De FAQ zegt dat uitbreiding naar gemeenten *"besluitvorming volgt"*.

**Relevant, alleen als de scope gerubriceerd of nationale veiligheid is** (NORM voor Rijk, referentie voor anderen)
- **H5** cloud: 5.1.3 (de CSP is niet gelieerd aan, gevestigd in of voert beheer uit vanuit een land met een offensief cyberprogramma tegen Nederlandse belangen), 5.1.4 (data van de opdrachtgever inclusief metadata en telemetrie blijven at-rest, in-transit en in-use in Nederland of, na goedkeuring, in de EER), 5.1.5 (beheer binnen de EER), 5.4.1 (sleutelbeheer volledig door de opdrachtgever; het manifest noemt dit als bron van de SVB-eisnummers).
- **1.3** zeggenschap en bedrijfsstructuur (meldplicht bij wijziging van eigendom, 1.3.2–1.3.9) en **1.5** onderaannemers (goedkeuring van uitbesteding).
- **2.1** VOG en VGB voor betrokken medewerkers.

**Overslaan:** de beveiligingsorganisatie (1.1–1.2), rubricering, opnamen en publicaties, incidentprocedure en de fysieke beveiliging. Voor een gemeente zonder gerubriceerde opdracht is dit document niet relevant.
**Let op:** neem ABRO-eisen niet over als "gemeentelijke minimumeis". Ze horen bij een scope-feit (`gerubriceerd`) dat de pilot nog niet kent.

### Rijksbrede Handreiking IT-sourcing
Zie [`rijksbrede-handreiking-it-sourcing.md`](rijksbrede-handreiking-it-sourcing.md) (volledig gelezen).

**Relevant:** de randvoorwaarden B-3.4 (exitplan, uitwijk, regiecompetenties), B-3.3, B-5.1, B-6.1–6.3 en de principes C-2.7, C-2.9, C-2.13, C-3.3–3.5, C-4.1–4.3. De vragenlijst §5.3 levert scope-feiten (vitaal proces, gevoelige data, samen afnemen, overdraagbaarheid, vaardigheden). **C-3.5** is een kant-en-klare wanneer-regel: bij vitale diensten of bijzondere gegevens extra contractvoorwaarden over onderaannemers, beveiliging en audit.
**Overslaan:** het sourcingproces zelf (fasen, RACI, doelen van sourcing), de keuze tussen zelf doen en uitbesteden, en bijlage A (wetoverzicht).
**Let op:** de nummering in de SVB-verwijzingen is dubbelzinnig (bijlage B of C); zie de samenvatting.

### VNG position paper digitale autonomie
**Relevant** (CONTEXT)
- De definities: *autonomie* (technologische keuzevrijheid, kennisautonomie, strategische afhankelijkheden) tegenover *soevereiniteit* (juridische controle, datasoevereiniteit, bestuurlijke zeggenschap). Autonomie is ruimer dan soevereiniteit. Dit verklaart waarom de bronnen langs elkaar heen praten.
- De technologiestapel: gemeenten richten zich op AI, data, software, cloud en verbonden apparaten en sensoren. **Dat verbreedt de scope voorbij clouddiensten**: de ECSF en DICTU gaan alleen over cloud.
- De doelen: gezamenlijk inkopen, open source en open standaarden.

**Overslaan:** maatschappelijke afhankelijkheid van platforms, desinformatie, weerbaarheid van burgers.
**Let op:** geen eisen of normen. Leesdiepte: de eerste helft en de samenvatting.

### Toezichthouders: de route naar digitale autonomie
ACM, AFM, AP, DNB en RDI. Het document zegt zelf geen nieuwe regels of verplichtingen te bevatten.

**Relevant** (CONTEXT en WANNEER, en het ondersteunt rechtstreeks de aanpak van dit project)
- Vertaal autonomie naar **toetsbare eisen en gunningscriteria** in aanbestedingsdocumenten: datalocatie, open standaarden, interoperabiliteit, exit, lock-in.
- Baseer inkoop op **functionele behoeften**, niet op productspecifieke eisen (dit is regel P5 van de Gids).
- Stel **per type proces** vast welk niveau van autonomie passend is, en weeg het af tegen kosten en functionaliteit: niet elk proces vraagt hetzelfde. Voor vitale processen: minimaal een **Europese fall-back**.
- Weeg bij elke extra clouddienst het lock-inrisico; test exitplannen; neem encryptiesleutels in eigen beheer; koop gezamenlijk in.

**Overslaan:** aanbevelingen aan de wetgever en aan de markt (investeringsklimaat, vestigingstoetsing, aanbod van datacenters).
**Let op:** een bron voor het *waarom en hoe* van proportionele soevereiniteitsregels, niet voor eisteksten.

---

## Beoordelingskaders

### ECSF 1.2.1
Zie [`ecsf.md`](ecsf.md) (volledig gelezen).

**Relevant:** alles, maar in een andere rol dan eis: de acht SOV-doelen met hun factoren zijn **beoordelingsfactoren** (BEOORD), geen eisen. Het model "minimum-SEAL per doel (knock-out) plus gewogen score" is de structuur voor eis versus gunningscriterium. De SEAL-schaal 0–4 is het niveau dat de challenge als gegeven neemt.
**Overslaan:** SOV-8 (duurzaamheid) voor soevereiniteit; de formule en wegingen (§5) zijn voor de Commissie, niet voor een gemeente. Het ECSF kent geen eisteksten, geen drempels en geen SaaS.
**Let op:** "SOV-0" bestaat niet; het is een bijlage bij één aanbesteding, geen algemene norm.

### DICTU Toetsingsinstrument
Zie [`dictu-toetsingsinstrument.md`](dictu-toetsingsinstrument.md) (volledig gelezen).

**Relevant:** alle 15 criteria (BEOORD) met hun vijf niveaus. Ze zijn het concreetst over **sleutelbeheer** (5.2.2: BYOK, HSM, HYOK), **data residency incl. metadata en logs** (5.2.1) en **personeel met privileged access** (5.4.2).
**Overslaan:** 5.5.1–5.5.2 (training, capaciteit) tenzij de scope beheer door de leverancier is; de hyperscalerbeoordelingen staan niet in de publieke versie.
**Let op:** 5.1.1, 5.1.2, 5.4.2 en 5.5.2 gaan over **herkomst** van de onderneming of het personeel. Als knock-out zijn ze juridisch riskant (Gids, regel P5).

### CADA (COM(2026) 502)
Voorstel van de Commissie (3 juni 2026), **nog geen recht**.

**Relevant als richting** (NORM, mogelijk later)
- **Art. 30**: aanbestedende diensten die cloud inkopen moeten als minimum **Union assurance level 1** inkopen; als een risicobeoordeling (art. 29) een activiteit van publiek belang aanwijst, alleen niveau 2, 3 of 4.
- **Art. 32**: Union added value criteria in aanbestedingen voor cloud en AI.
- **Bijlage II**, niveau 1: gevestigd in de Unie; infrastructuur en klantdata **inclusief metadata en telemetrie** in de Unie; transparantie over onderaannemers; bij zeggenschap vanuit een derde land een garantie dat er geen wet is die kwetsbaarheden vóór uitbuiting moet melden aan die autoriteiten.

**Overslaan:** de bepalingen over de Commissie als inkoper, governance, boetes en financiering.
**Let op:** niveau 1 sluit grotendeels aan op wat de VNG en DICTU nu al vragen. Een eis kan hiernaar verwijzen als `basis: voorstel` (aandachtspunt), niet als wet. Leesdiepte: memorie van toelichting en bijlage II niveau 1.

### Eurostack Buy European
Twee documenten van een industriële belangenorganisatie (29 sep 2025).

**Relevant** (CONTEXT en BEOORD)
- De definitie van een *Sovereign European Provider* langs vijf dimensies, met de waarschuwing voor *sovereignty washing* (het "Ierse dochter-gat"): kijk naar de uiteindelijke moedermaatschappij, meerderheidseigendom en isolatie van niet-EU-recht. DICTU is hierop gebouwd.
- Het onderscheid tussen data-soevereiniteit en technologische autonomie ("soevereine gevangenissen").

**Overslaan:** het pleidooi voor een nieuwe Verordening, de handelsrechtelijke onderbouwing (GPA, essential security interests) en de industriebelangen.
**Let op:** een lobbydocument, geen kader. Gebruik het voor gunningscriteria en de motivering, niet voor knock-outs. Het "hoofdkantoor in Europa als knock-out" is precies wat de Gids als risico noemt.

### SVB: soevereiniteitsprofielen en maatregelen
Concept; ATLAS v0.7, twee handreikingen en drie checklists, in `resources/svb/`.

**Relevant**
- **Zes stelknoppen en vier standen**, vertaald naar profiel A, B of C (≈ SEAL-2, -3, -4): een bron voor *hoe zwaar weegt het*. De zwakste relevante dimensie bepaalt de ondergrens.
- **Voorvraag J, jurisdictie** (checklists): per schakel van de keten vaststellen of die onder recht buiten de EU/EER valt, met vier uitkomsten. Dit is het enige instrument dat jurisdictie als *voorvraag* behandelt, vóór de maatregelen.
- De **maatregelen die aan de leverancier gericht zijn** (data, operationeel, technologisch) zijn EIS-kandidaten.
- Workloadfamilies (§6.3) als indicatief startprofiel, en de AI/algoritmen-paragraaf (§7.8).

**Overslaan:** maatregelen over de **eigen organisatie** (BIA/PIA, monitoring van opslag, financiële status volgen, interne governance; zie de kruistabel, rij "Eigen organisatie"), het Plaatsingskader (niet meegeleverd), en de organisatiespecifieke aanscherpingen binnen profiel C (§5.6).
**Let op:** de verwijzingen naar de bronnen zijn deels niet gecontroleerd en de bron is een concept. `applies_when` is bewust leeg gelaten; dat is onze opgave.

---

## Eisen en contractvoorwaarden

### VNG Handreiking cloud
Zie [`vng-handreiking-cloud.md`](vng-handreiking-cloud.md) (volledig gelezen).

**Relevant:** **bijlage 10** (de 59 eisen G/S/P met bewijs), de BBN-matrix (H4 en bijlage 7: welke eis is vereist of gewenst, en of niet-EU is toegestaan), de GEMMA S1–S4-koppeling (bijlage 8) en de EMVI-criteria (bijlage 11). H3 geeft de koppeling van risico (R1 concentratie, R2 lock-in, R3 niet-EU-jurisdictie) naar maatregel.
**Overslaan:** de eisen die geen van V1–V5 raken, zoals G32–G38 (back-up en herstel) als algemene beveiliging. Ze zijn wel een eis, maar geen soevereiniteitsinformatie: ze horen bij continuïteit (V5) alleen waar de leverancier zelf de enige kopie heeft.
**Let op:** twee S/P-nummeringen door elkaar; "verplicht toe te passen" is een claim van de VNG zelf.

### GIBIT 2025
Alleen bindend als je hem als inkoopvoorwaarden overeenkomt. Niet automatisch: rechten moeten worden geclaimd.

**Relevant** (EIS, de contractkant van V1, V2, V4 en V5)

| Artikel | Onderwerp | Vraag |
|---|---|---|
| 7 | Afhankelijkheid van en afstemming met derde partijen | V1 |
| 8 | Interoperabiliteit, normen en standaarden | V4 |
| 22 | Toegang tot Data en autorisaties | V1, V4 |
| 25 | SBOM | V1 (keten) |
| 26 | Overname van onderneming | V2 (change of control) |
| 27 | Opschorting, opzegging en ontbinding | V5 |
| 28 | Controlerecht en medewerking audits | V1 |
| 29 | Exit-plan, overstap, beperkte voortzetting, overdracht, verlengd gebruik | V4, V5 |
| 30 | Toepasselijk recht en geschillen | V2 |
| 31, 32, 36 | Verwerkersrelatie, informatiebeveiliging, opgeslagen Data | V1, V3 |
| 33 | Archivering | V4 (export) |
| 38 | Periodieke derdenverklaring (SaaS) | V1 |
| 39 | Waarborgen continuïteit | V5 (escrow) |
| 41–43 | Oplevering en rechten, repository, open source licentie | V4 (maatwerk) |

**Overslaan:** begrippen, totstandkoming, uitvoering, transport, implementatie, acceptatie, onderhoud en ondersteuning (art. 10, 37), vergoeding en betaling, garanties, aansprakelijkheid en verzekering, geheimhouding, overmacht, intellectuele eigendom (art. 21, tenzij maatwerk), vervanging personeel, algemene en slotbepalingen.
**Let op:** art. 30 (toepasselijk recht) en 26 staan niet in de kruistabel, art. 30 verdient daar een rij onder jurisdictie. Voor datalocatie en MFA zegt het IBD-document uitdrukkelijk dat **de GIBIT ze niet standaard regelt**. Leesdiepte: artikelkoppen; de inhoud van de rijen hierboven is niet allemaal nagelezen (zie `verified` in de bibliotheek).

### IBD PLC: proportioneel leveranciers- en contractbeheer
Introductie, classificatieproces, contracteisen, GIBIT-activeringstemplates, register en de BIO2-lijst van kritieke processen. Gemeentelijk kader (CC BY-NC-SA).

**Relevant**
- **De drie dimensies**: dienstkritiek, ketenpositie en **digitale autonomie** (intro H6.4 en H9). Digitale autonomie wordt gewogen op **portabiliteit, vervangbaarheid en functionele afhankelijkheid** (tabellen 6–8, elk hoog/midden/laag). Dit zijn kant-en-klare scope-feiten voor V4.
- **Beheertoegang verhoogt de ketenpositie automatisch naar kritiek** (WANNEER, V1).
- **Normatieve basisset** (contracteisen H4): SBOM, ketentransparantie, locatie van gegevensverwerking in de EER ("niet standaard in GIBIT"), MFA voor beheerrechten, VOG, CVD, kwetsbaarhedenbeheer. Altijd, ongeacht niveau.
- **Borgingsniveau 1–3**: wat er bovenop komt (niveau 3: ISO 27001 en TPM, getest exitplan, escrow, datalocatie en ketentransparantie).
- De **GIBIT-activeringstemplates**: rechten claimen die al in de GIBIT staan.

**Overslaan:** de processtappen, RACI en rollen (EIGEN), herclassificatie-triggers en PDCA, het register van bestaande leveranciers, en de aanpak voor bestaande contracten (route 2). Dat is leveranciersbeheer na de gunning.
**Let op:** zie de afwijking bij de Cbw. De bijlagen (xlsx, docx) zijn niet inhoudelijk beoordeeld.

---

## Proportionaliteit

### Gids Proportionaliteit en PIANOo
Zie [`gids-proportionaliteit.md`](gids-proportionaliteit.md).

**Relevant als GRENS, voor elke eis uit elke bron hierboven:** voorschrift 3.5 B (alleen geschiktheidseisen bij een daadwerkelijk risico), 3.5 G (referentie ≤ 60%), 3.9 A (risico bij wie het het best beheerst), 3.9 C (modelvoorwaarden integraal), Aw 2.90 (omzet), Aw 1.5 (percelen), en P4 en P5 (keurmerk en herkomst).
**Overslaan:** voorschriften over procedurekeuze, uitnodigingsaantallen, zekerheidstelling en vergoedingen.
**Let op:** de Gids zegt niets over cloud of soevereiniteit. De toepassing is onze redenering.

---

## Wat het overzicht oplevert

1. **Vier bronnen zijn geen eisbron maar een beoordelingsmodel of context:** ECSF, DICTU, Eurostack en de toezichthouders. Ze leveren geen eisen op, maar gunningscriteria, minimumniveaus en de motivering. Dat verklaart waarom de pilot er weinig eisen uit haalt.
2. **Vier bronnen zijn in de kern niet van toepassing op een gemeente zonder scope-feit:** ABRO (gerubriceerd), Wwke (aangewezen), AI Act (AI) en het rijksbeleid (Rijk, in gemeenten alleen als referentie). Die horen achter een **wanneer-vraag**, niet in de standaardset.
3. **Een groot deel van de eisen in SVB, BIO2 en PLC gaat over de eigen organisatie.** Dat hoort in "vóór publicatie zelf regelen" en niet in het bestek.
4. **Drie dingen ontbraken in de kruistabel:** Data Act art. 32 (overheidstoegang niet-persoonsgegevens), GIBIT art. 30 (toepasselijk recht) en CADA art. 30 (voorstel: minimaal niveau 1).
5. **Twee afwijkingen in bronnen om in de kwaliteitscheck op te nemen:** het IBD-document citeert de Cbw verkeerd (lid 2 in plaats van lid 3 onder d; art. 23 in plaats van art. 25), en het ECSF kent een "SOV-0" die niet bestaat.
6. **Vijf soevereiniteitsvragen (V1–V5) dekken de bronnen**, maar de pilot vraagt alleen naar V1 (beheertoegang, hosting door derde) en V4 en V5 via de continuïteitsvraag. V2 (jurisdictie en zeggenschap) en V3 (locatie van de control plane en support) worden nergens uitgevraagd. Zie het voorstel voor nieuwe scope-feiten in [`regels-informatie-naar-eis.md`](regels-informatie-naar-eis.md#nieuwe-scope-feiten-die-uit-de-analyse-volgen).
