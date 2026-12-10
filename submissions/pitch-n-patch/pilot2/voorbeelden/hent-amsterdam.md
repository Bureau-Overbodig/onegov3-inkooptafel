# Soevereiniteit in de aanbesteding: HenT: hosting en technisch applicatiebeheer, Amsterdam (met de aannames uit gouden/)

Dit advies gaat alleen over soevereiniteit. Gewone informatiebeveiliging (BIO2, MFA, patchen, ISO 27001) en privacy zonder doorgifte vallen erbuiten.

**SEAL-3** · 33 bouwstenen opnemen, 0 nog uit te zoeken, 11 niet nodig.

## Vóór publicatie

_Wat je zelf vastlegt voordat de aanbesteding de markt op gaat._

### Vóór publicatie: stem af of een DPIA nodig is  `B-DPIA` · V1 Wie kan erbij?

> Stem met de privacy officer af of een DPIA nodig is (verplicht bij hoog risico, AVG art. 35); de uitkomst kan extra eisen geven.

**Waarom:** Er worden persoonsgegevens verwerkt. Dit advies gaat alleen over soevereiniteit; of een DPIA nodig is en wat eruit volgt, bepaalt de privacy officer.

**Bronnen:** Algemene verordening gegevensbescherming (AVG / GDPR), art. 35 (gegevensbeschermingseffectbeoordeling)

### Vóór publicatie: afweging van het jurisdictierisico vastleggen  `B-RESTRISICO` · V2 Onder welk recht, en bij wie ligt de zeggenschap?

> Leg vóór publicatie vast welk restrisico van toegang onder niet-EU-recht je accepteert, waarom, en welke maatregelen je vraagt. Bij een kritiek proces of BBN3: motiveer waarom een aanbieder onder niet-EU-recht aanvaardbaar is, en of er een Europees alternatief is (rijksbeleid §4.3; VNG G16).

**Waarom:** Kritiek proces en aanbieders onder niet-EU-recht in de markt: het rijksbeleid raadt af, dus je moet de keuze onderbouwen.

**Bronnen:** Handreiking Cloud, bijlage 10, G16; Rijksbreed cloudbeleid (revision of 3 July 2026), §4.3 Kritieke of Essentiële Entiteiten; Handreiking Cloud, §4.3 en bijlage 7, BBN2 en BBN3; Cloud and AI Development Act (CADA, EU proposal): 2 passage(s), nog niet nagelezen; DPIA framework: 1 passage(s), nog niet nagelezen; GEMMA (Gemeentelijke Model Architectuur): 1 passage(s), nog niet nagelezen; Handreiking Cloud: 1 passage(s), nog niet nagelezen; Rijksbreed cloudbeleid (revision of 3 July 2026): 6 passage(s), nog niet nagelezen; Handreiking Maatregelen- en bewijsvoering Digitale Soevereiniteit (SVB, hackathonversie): 4 passage(s), nog niet nagelezen

### Vóór publicatie: spreiding over leveranciers of percelen overwegen  `B-SPREIDING` · V4 Kun je weg?

> Overweeg vóór publicatie of je de opdracht in percelen verdeelt, een tweede leverancier achter de hand houdt of samen met andere overheden inkoopt, en leg de keuze vast (Aanbestedingswet art. 1.5: motiveer als je niet in percelen verdeelt).

**Waarom:** Kritiek proces en weinig alternatieven: een concentratierisico dat je vooraf moet afwegen (IT-sourcing C-2.7).

**Bronnen:** GEMMA (Gemeentelijke Model Architectuur), S3 EU/NL cloud met eisen (VNG Handreiking cloud, bijlage 8); Handreiking Cloud: 5 passage(s), nog niet nagelezen; Handreiking Maatregelen- en bewijsvoering Digitale Soevereiniteit (SVB, hackathonversie): 3 passage(s), nog niet nagelezen; De route naar digitale autonomie (position paper ACM, AFM, AP, DNB and RDI): 2 passage(s), nog niet nagelezen; VNG position paper Digitale autonomie: 1 passage(s), nog niet nagelezen

### Vóór publicatie: basisregistratie en publieke cloud afwegen  `B-BASISREGISTRATIE` · V3 Waar staan en lopen de gegevens en de controle? V5 Kun je doordraaien?

> Het rijksbrede cloudbeleid stelt dat brongegevens van basisregistraties niet (alleen) in een publieke cloud horen. Voor decentrale overheden is dat referentie: leg vast hoe je dit weegt, en of de brongegevens ook buiten de dienst beschikbaar blijven.

**Waarom:** Basisregistratie bij een leverancier; het rijksbeleid (§5.4) is voor jou referentie.

**Bronnen:** Rijksbreed cloudbeleid (revision of 3 July 2026), §5.4 Basisregistraties

## Programma van Eisen

_Eisen waaraan de oplossing moet voldoen (knock-out)._

### Datalocatie in de EER  `B-LOCATIE` · V3 Waar staan en lopen de gegevens en de controle?

> Opdrachtnemer slaat de gegevens van opdrachtgever op en verwerkt ze uitsluitend binnen de EER. Dit geldt ook voor back-ups, metadata, logbestanden en telemetrie. Opdrachtnemer geeft per locatie aan welke gegevens daar staan en meldt een voorgenomen wijziging van locatie vooraf.

**Waarom:** De leverancier heeft je gegevens. De IBD-basisset vraagt ketentransparantie over locatie; de EER is de ondergrens die past bij AVG-doorgifte (art. 44) zonder herkomsteis.

**Bronnen:** Proportioneel Leveranciers- en Contractmanagement (PLC), IBD, Contracteisen PLC, H4 normatieve basisset, ketentransparantie (locatie dataverwerking EER); Algemene Beveiligingseisen voor Rijksoverheidsopdrachten (ABRO 2026), H5, 5.1.4 en 5.1.5; Algemene verordening gegevensbescherming (AVG / GDPR): 1 passage(s), nog niet nagelezen; Cloud and AI Development Act (CADA, EU proposal): 1 passage(s), nog niet nagelezen; Toetsingsinstrument Soevereiniteit Clouddiensten (DICTU): 1 passage(s), nog niet nagelezen; Digital Operational Resilience Act (DORA): 1 passage(s), nog niet nagelezen; European Cloud Sovereignty Framework (SEAL levels): 1 passage(s), nog niet nagelezen; EuroStack: A Proposed Framework for a 'Buy European' Regulation of Strategic Digital Procurement: 1 passage(s), nog niet nagelezen; GEMMA (Gemeentelijke Model Architectuur): 2 passage(s), nog niet nagelezen; Proportioneel Leveranciers- en Contractmanagement (PLC), IBD: 1 passage(s), nog niet nagelezen; Rijksbreed cloudbeleid (revision of 3 July 2026): 1 passage(s), nog niet nagelezen; Handreiking Maatregelen- en bewijsvoering Digitale Soevereiniteit (SVB, hackathonversie): 5 passage(s), nog niet nagelezen; De route naar digitale autonomie (position paper ACM, AFM, AP, DNB and RDI): 1 passage(s), nog niet nagelezen

**Zo vragen anderen het** (11 voorbeelden uit echte aanbestedingen en modelvoorwaarden; ter inspiratie, geen norm):

- _Gemeente Den Helder, Datafundament gemeente Den Helder_ (eis): “De Opdrachtnemer waarborgt datasoevereiniteit. Alle gegevens binnen het datafundament, inclusief ruwe, gevalideerde en gebruiksklare data, back-ups, logbestanden en tijdelijke verwerkingsdata, worden fysiek opgeslagen binnen de Europese Economische Ruimte (EER). Verwerking van gegevens vindt eveneens plaats binnen de EER, tenzij de Opdrachtgever hiervoor vooraf schriftelijk toestemming heeft gegeven. De …” [bron](https://www.tenderned.nl/aankondigingen/overzicht/440652)
  - **Let op:** Nauwkeurig over wat onder de locatie valt: ook ruwe en gevalideerde data, back-ups en logs. Dat is wat de bouwsteen ook vraagt.
- _Gemeente Noordwijk, Raads en Bestuursinformatiesysteem (RIS/BIS)_ (eis): “Het RIS/BIS dient te worden geleverd vanuit een datacenter dat is ondergebracht binnen de (West)- Europese Unie. Ook de opslag en het (data) transport van gegevens vindt plaats binnen de(West)-Europese Unie.Tevens alle subverwerkers, subleveranciers of ketenpartners die toegang hebben tot persoonsgegevens of bedrijfsdata in het kader van deze opdracht, eveneens binnen de Europese Unie zijn gevestigd én de gegevens …” [bron](https://www.tenderned.nl/aankondigingen/overzicht/415883)
- _Gemeente Noordwijk, Raads en Bestuursinformatiesysteem (RIS/BIS)_ (eis): “Als data, bijvoorbeeld om back-up-redenen, op een andere geografische locatie (maar wel altijd binnen de Europese Unie) wordt opgeslagen dan de locatie van waaruit het RIS/BIS wordt aangeboden, dan dient dit expliciet te worden gemeld.” [bron](https://www.tenderned.nl/aankondigingen/overzicht/415883)
- _… en 8 meer in de voorwaardendatabank (`data/voorwaarden.yaml`)._

### Beheeromgeving (control plane) en support in de EER  `B-CONTROLPLANE` · V3 Waar staan en lopen de gegevens en de controle?

> De beheeromgeving (control plane) en de support die toegang heeft tot de omgeving van opdrachtgever bevinden zich binnen de EER.

**Waarom:** Bij platform en beheer staat de beheeromgeving los van de gegevens; de locatie van de gegevens zegt dan niets over waar de controle zit (VNG P03, DICTU 5.4.1).

**Bronnen:** Cloud and AI Development Act (CADA, EU proposal), bijlage II, 1.1 (d); 2.1 (h); European Cloud Sovereignty Framework (SEAL levels), §4, SOV-4; GEMMA (Gemeentelijke Model Architectuur), S1 Hoog geclassificeerd (VNG Handreiking cloud, bijlage 8); Toetsingsinstrument Soevereiniteit Clouddiensten (DICTU): 1 passage(s), nog niet nagelezen; EuroStack: A Proposed Framework for a 'Buy European' Regulation of Strategic Digital Procurement: 1 passage(s), nog niet nagelezen; Handreiking Cloud: 2 passage(s), nog niet nagelezen; Handreiking Maatregelen- en bewijsvoering Digitale Soevereiniteit (SVB, hackathonversie): 1 passage(s), nog niet nagelezen

### Subverwerkers en keten inzichtelijk, wijzigingen melden  `B-SUBVERWERKERS` · V1 Wie kan erbij?

> Opdrachtnemer levert een volledig overzicht van subverwerkers en onderaannemers die toegang hebben tot gegevens of systemen, met hun rol, locatie en het recht waaronder zij vallen. Wijzigingen meldt hij vooraf; opdrachtgever kan bezwaar maken.

**Waarom:** Wie erbij kan, gaat verder dan je contractpartij (VNG S03, S09; AVG art. 28 lid 2).

**Bronnen:** Handreiking Cloud, bijlage 10, S03; Handreiking Cloud, bijlage 10, S09; Baseline Informatiebeveiliging Overheid 2 (BIO2): 2 passage(s), nog niet nagelezen; Cloud and AI Development Act (CADA, EU proposal): 1 passage(s), nog niet nagelezen; Toetsingsinstrument Soevereiniteit Clouddiensten (DICTU): 1 passage(s), nog niet nagelezen; European Cloud Sovereignty Framework (SEAL levels): 3 passage(s), nog niet nagelezen; GEMMA (Gemeentelijke Model Architectuur): 2 passage(s), nog niet nagelezen; Handreiking Cloud: 1 passage(s), nog niet nagelezen; Proportioneel Leveranciers- en Contractmanagement (PLC), IBD: 2 passage(s), nog niet nagelezen; Handreiking Maatregelen- en bewijsvoering Digitale Soevereiniteit (SVB, hackathonversie): 5 passage(s), nog niet nagelezen

**Zo vragen anderen het** (6 voorbeelden uit echte aanbestedingen en modelvoorwaarden; ter inspiratie, geen norm):

- _Koning Willem I College, Datacenter_ (contractclausule): “Tijdens de duur van de Verwerkersovereenkomst licht Verwerker Onderwijsinstelling in over een voorgenomen toevoeging van een nieuwe Subverwerker of wijziging in de samenstelling van de bestaande Subverwerkers, waarbij Onderwijsinstelling de mogelijkheid wordt geboden tegen deze veranderingen bezwaar te maken. De bezwaartermijn bedraagt 6 weken volgend op schriftelijke inlichting aan Onderwijsinstelling over de …” [bron](https://www.tenderned.nl/aankondigingen/overzicht/339749)
- _Belastingsamenwerking voor Gemeenten en Waterschappen (BsGW), Hosting, storage en kantoorinfrastructuur voor Belastingsamenwerking Gemeenten en Waterschappen (BsGW)_ (contractclausule): “De ten tijde van het afsluiten van deze Verwerkersovereenkomst bekende subverwerkers vermeldt Verwerker in tabel 3 van Bijlage 1. Verwerkingsverantwoordelijke verleent hierbij algemene toestemming voor de inschakeling van subverwerkers. Verwerker houdt na de start van de werkzaamheden Verwerkingsverantwoordelijke op de hoogte van de beoogde inschakeling van nieuwe subverwerkers. Bij de inschakeling van subverwerkers …” [bron](https://www.tenderned.nl/aankondigingen/overzicht/343710)
- _Gemeenschappelijke Regeling Belastingsamenwerking SaBeWa Zeeland, Beeldmateriaal  Sabewa Zeeland en deelnemende gemeenten_ (eis): “Opdrachtnemer verstrekt en actualiseert een overzicht van alle subverwerkers, hun rol en de gebruikte hostinglocaties. Data wordt uitsluitend opgeslagen en verwerkt binnen de EU/EER en valt niet onder jurisdictie buiten de EU/EER, tenzij Opdrachtgever vooraf schriftelijk anders instemt.” [bron](https://www.tenderned.nl/aankondigingen/overzicht/427069)
  - **Let op:** Combineert subverwerkers, locatie en jurisdictie in één eis. Dit advies scheidt ze, zodat elk onderdeel een eigen toets en beslissing heeft.
- _… en 3 meer in de voorwaardendatabank (`data/voorwaarden.yaml`)._

### Softwarestuklijst (SBOM) en afhankelijkheden  `B-SBOM` · V1 Wie kan erbij? V4 Kun je weg?

> Opdrachtnemer stelt een actuele softwarestuklijst (SBOM, in SPDX- of CycloneDX-formaat) beschikbaar van de software die hij levert of voor de dienst gebruikt, met de belangrijkste afhankelijkheden en hun leveranciers, en werkt die bij elke ingrijpende wijziging bij.

**Waarom:** Hoog risico: zicht op de herkomst van software en updates (ECSF SOV-5); het CADA-voorstel vraagt een SBOM vanaf assurance level 2.

**Bronnen:** GIBIT (Gemeentelijke Inkoopvoorwaarden bij IT), GIBIT 2025, art. 25; Cloud and AI Development Act (CADA, EU proposal): 1 passage(s), nog niet nagelezen; Cyber Resilience Act (EU): 1 passage(s), nog niet nagelezen; European Cloud Sovereignty Framework (SEAL levels): 2 passage(s), nog niet nagelezen

### Toegang van de leverancier beperkt, gelogd en inzichtelijk  `B-BEHEERTOEGANG` · V1 Wie kan erbij?

> Toegang van opdrachtnemer tot gegevens en systemen van opdrachtgever is beperkt tot wat nodig is, persoonsgebonden, met sterke authenticatie, en wordt gelogd. Opdrachtgever kan de toegangslogs inzien.

**Waarom:** Wie erbij kan, moet je kunnen zien (VNG S04, G23; SVB-checklist profiel B, O2).

**Bronnen:** Handreiking Cloud, bijlage 10, S04; Checklists soevereiniteit Profiel A, B en C (SVB, concept), checklist profiel B, O2 Privileged access tot infrastructuurbeheer (PAM/PIM); Toetsingsinstrument Soevereiniteit Clouddiensten (DICTU): 2 passage(s), nog niet nagelezen; European Cloud Sovereignty Framework (SEAL levels): 2 passage(s), nog niet nagelezen; Handreiking Cloud: 3 passage(s), nog niet nagelezen; Proportioneel Leveranciers- en Contractmanagement (PLC), IBD: 2 passage(s), nog niet nagelezen; Handreiking Maatregelen- en bewijsvoering Digitale Soevereiniteit (SVB, hackathonversie): 7 passage(s), nog niet nagelezen

### Beheer met toegang tot gegevens vanuit de EER, onder EU-recht  `B-BEHEER-EER` · V1 Wie kan erbij? V2 Onder welk recht, en bij wie ligt de zeggenschap?

> Beheer en support met toegang tot gegevens van opdrachtgever worden uitgevoerd vanuit de EER, en zijn zo ingericht dat partijen van buiten de EER zonder medewerking van opdrachtgever geen toegang tot die gegevens kunnen afdwingen. Opdrachtnemer beschrijft de maatregelen waarmee hij dit borgt.

**Waarom:** Bij een hoog risico (SEAL-3+, kritiek proces of bijzondere persoonsgegevens) bepaalt wie beheert wie erbij kan. Functioneel geformuleerd, niet als nationaliteit (DICTU 5.4.2, geherformuleerd).

**Bronnen:** Toetsingsinstrument Soevereiniteit Clouddiensten (DICTU), 5.4.2, functioneel geherformuleerd (zie bronnen/regels-informatie-naar-eis.md, herkomstladder, trede 1); Toetsingsinstrument Soevereiniteit Clouddiensten (DICTU), 5.4.2 Exclusief Europees personeel (niveau 3 tot 5); Cloud and AI Development Act (CADA, EU proposal), bijlage II, 1.1 (d); 2.1 (h); European Cloud Sovereignty Framework (SEAL levels), §4, SOV-4; Cloud and AI Development Act (CADA, EU proposal): 1 passage(s), nog niet nagelezen; Toetsingsinstrument Soevereiniteit Clouddiensten (DICTU): 1 passage(s), nog niet nagelezen; European Cloud Sovereignty Framework (SEAL levels): 1 passage(s), nog niet nagelezen; EuroStack: A Proposed Framework for a 'Buy European' Regulation of Strategic Digital Procurement: 1 passage(s), nog niet nagelezen; GEMMA (Gemeentelijke Model Architectuur): 1 passage(s), nog niet nagelezen; Handreiking Maatregelen- en bewijsvoering Digitale Soevereiniteit (SVB, hackathonversie): 4 passage(s), nog niet nagelezen

**Zo vragen anderen het** (1 voorbeeld uit echte aanbestedingen en modelvoorwaarden; ter inspiratie, geen norm):

- _Gemeente Den Helder, Datafundament gemeente Den Helder_ (contractclausule): “Alle gegevens (inclusief back-ups en logs) worden uitsluitend binnen de EER opgeslagen en verwerkt. Beheer vindt uitsluitend plaats onder EU-jurisdictie; toegang of doorgifte van buiten de EER is niet toegestaan.” [bron](https://www.tenderned.nl/aankondigingen/overzicht/440652)

### Inschrijver legt de jurisdictie per schakel in de keten vast  `B-JURISDICTIE-INFO` · V2 Onder welk recht, en bij wie ligt de zeggenschap?

> De inschrijver geeft per schakel in de keten (eigen organisatie, moeder, hosting, platform, support) aan onder welk recht die valt, welke wetgeving van buiten de EER toegang tot gegevens kan afdwingen, en of die wetgeving verplicht kwetsbaarheden te melden aan autoriteiten van buiten de EER voordat ze bekend zijn.

**Waarom:** Je kunt het jurisdictierisico alleen wegen als je het kent (SVB-voorvraag J). Het is informatie, geen uitsluitingsgrond.

**Bronnen:** Checklists soevereiniteit Profiel A, B en C (SVB, concept), Voorvraag J, jurisdictie en zeggenschap; Cloud and AI Development Act (CADA, EU proposal): 1 passage(s), nog niet nagelezen; European Cloud Sovereignty Framework (SEAL levels): 4 passage(s), nog niet nagelezen; GEMMA (Gemeentelijke Model Architectuur): 1 passage(s), nog niet nagelezen; Handreiking Maatregelen- en bewijsvoering Digitale Soevereiniteit (SVB, hackathonversie): 1 passage(s), nog niet nagelezen

**Zo vragen anderen het** (2 voorbeelden uit echte aanbestedingen en modelvoorwaarden; ter inspiratie, geen norm):

- _Belastingsamenwerking voor Gemeenten en Waterschappen (BsGW), Hosting, storage en kantoorinfrastructuur voor Belastingsamenwerking Gemeenten en Waterschappen (BsGW)_ (eis): “Wanneer bedrijfsonderdelen onderhevig zijn aan wet- en regelgeving uit landen buiten de EER c.q. landen waarover de Europese Commissie geen positief adequaatheidsbesluit heeft genomen, heeft Dienstverlener daarvoor een risicoanalyse uitgevoerd t.a.v. de risico's voor de rechten en vrijheden van betrokkenen waarvan gegevens worden verwerkt in de voorziening en neemt Dienstverlener in overleg met de opdrachtgever …” [bron](https://www.tenderned.nl/aankondigingen/overzicht/343710)
- _Gemeenschappelijke Regeling Belastingsamenwerking SaBeWa Zeeland, Beeldmateriaal  Sabewa Zeeland en deelnemende gemeenten_ (eis): “Opdrachtnemer verstrekt en actualiseert een overzicht van alle subverwerkers, hun rol en de gebruikte hostinglocaties. Data wordt uitsluitend opgeslagen en verwerkt binnen de EU/EER en valt niet onder jurisdictie buiten de EU/EER, tenzij Opdrachtgever vooraf schriftelijk anders instemt.” [bron](https://www.tenderned.nl/aankondigingen/overzicht/427069)
  - **Let op:** Combineert subverwerkers, locatie en jurisdictie in één eis. Dit advies scheidt ze, zodat elk onderdeel een eigen toets en beslissing heeft.

### Volledige export in een open formaat, op elk moment  `B-EXPORT` · V4 Kun je weg?

> Opdrachtgever kan op elk moment, zonder extra kosten, al zijn gegevens inclusief metadata exporteren in een gedocumenteerd, open en machineleesbaar formaat.

**Waarom:** Zonder export kun je niet weg, ook niet bij software die bij jou draait (VNG G07; DICTU 5.3.1). De gegevens zijn van de gemeente.

**Bronnen:** Handreiking Cloud, bijlage 10, G07; Archiefwet: 1 passage(s), nog niet nagelezen; Toetsingsinstrument Soevereiniteit Clouddiensten (DICTU): 1 passage(s), nog niet nagelezen; Digital Operational Resilience Act (DORA): 1 passage(s), nog niet nagelezen; Handreiking Cloud: 5 passage(s), nog niet nagelezen; Handreiking Maatregelen- en bewijsvoering Digitale Soevereiniteit (SVB, hackathonversie): 2 passage(s), nog niet nagelezen; Wet open overheid (Woo): 1 passage(s), nog niet nagelezen

**Zo vragen anderen het** (3 voorbeelden uit echte aanbestedingen en modelvoorwaarden; ter inspiratie, geen norm):

- _Gemeente Montfoort, Gemeente Montfoort - Financieel Systeem_ (eis): “Opdrachtnemer moet de opdrachtgever de mogelijkheid bieden alle gegevens die worden bewaard in de SaaS-applicatie geautomatiseerd, middels standaard functionaliteit (dus geen aanvullend maatwerk) en zonder tussenkomst van de aanbieder te kunnen ophalen gebruikmakend van open standaarden. (zie https://www.forumstandaardisatie.nl/open-standaarden) De actualiteit van deze beschikbaar gestelde gegevens komt overeen met …” [bron](https://www.tenderned.nl/aankondigingen/overzicht/451800)
- _ARBIT-2022 art. 32.3_ (contractclausule): “Na afloop van de Overeenkomst retourneert of vernietigt Wederpartij, dit naar keuze van Opdrachtgever, onverwijld alle haar door Opdrachtgever ter hand gestelde documenten, boeken, bescheiden en andere zaken (waaronder begrepen gegevensdragers). Wederpartij informeert Opdrachtgever indien wettelijke voorschriften het onverwijld vernietigen naar haar mening verhinderen.” [bron](https://wetten.overheid.nl/BWBR0047124/2022-09-10)
- _ARBIT-2022 art. 32.4_ (contractclausule): “Na afloop van de Overeenkomst retourneert of wist Wederpartij, dit naar keuze van Opdrachtgever, onverwijld alle haar door Opdrachtgever verstrekte, en op basis daarvan in opdracht van Opdrachtgever, gegenereerde gegevens, inclusief persoonsgegevens. Wederpartij zorgt ervoor dat, vanaf het door Opdrachtgever bepaalde moment en, indien toepasselijk, niet eerder dan na retournering, deze gegevens van haar systemen en …” [bron](https://wetten.overheid.nl/BWBR0047124/2022-09-10)

### Open standaarden en interoperabiliteit  `B-STANDAARDEN` · V4 Kun je weg?

> De oplossing ondersteunt de open standaarden die voor dit domein gelden (pas-toe-of-leg-uit-lijst van het Forum Standaardisatie) en biedt gedocumenteerde koppelvlakken zonder extra licentie.

**Waarom:** Open standaarden maken overstappen en koppelen mogelijk; ze verminderen lock-in.

**Bronnen:** European Cloud Sovereignty Framework (SEAL levels), §4, SOV-6; GEMMA (Gemeentelijke Model Architectuur), S3 EU/NL cloud met eisen (VNG Handreiking cloud, bijlage 8); EuroStack: A Proposed Framework for a 'Buy European' Regulation of Strategic Digital Procurement: 1 passage(s), nog niet nagelezen; Handreiking Cloud: 2 passage(s), nog niet nagelezen; NORA (Nederlandse Overheid Referentie Architectuur): 2 passage(s), nog niet nagelezen; Handreiking Maatregelen- en bewijsvoering Digitale Soevereiniteit (SVB, hackathonversie): 2 passage(s), nog niet nagelezen; De route naar digitale autonomie (position paper ACM, AFM, AP, DNB and RDI): 1 passage(s), nog niet nagelezen; VNG position paper Digitale autonomie: 1 passage(s), nog niet nagelezen

**Zo vragen anderen het** (11 voorbeelden uit echte aanbestedingen en modelvoorwaarden; ter inspiratie, geen norm):

- _Gemeente Den Helder, Datafundament gemeente Den Helder_ (eis): “De Opdrachtnemer past de relevante open standaarden van Forum Standaardisatie toe volgens het geldende ‘’pas toe of leg uit’’-regime.” [bron](https://www.tenderned.nl/aankondigingen/overzicht/440652)
- _Gemeente Montfoort, Gemeente Montfoort - Financieel Systeem_ (eis): “Binnen de architectuur van opdrachtgever wordt gebruik gemaakt van de 'Pas toe of leg uit'-lijst van het forum standaardisatie (zie https://www.forumstandaardisatie.nl/open-standaarden/verplicht). Voor zover voor de SaaS-applicatie van toepassing is, dient te worden voldaan aan deze standaarden.” [bron](https://www.tenderned.nl/aankondigingen/overzicht/451800)
- _Gemeente Zevenaar, Applicatie Schuldhulpverlening  _ (eis): “De applicatie moet voldoen aan de relevante open standaarden zoals opgenomen op de 'pas toe of leg uit'-lijst van het Forum Standaardisatie (https://www.forumstandaardisatie.nl/).” [bron](https://www.tenderned.nl/aankondigingen/overzicht/412980)
- _… en 8 meer in de voorwaardendatabank (`data/voorwaarden.yaml`)._

### Inrichting en configuratie overdraagbaar  `B-INRICHTING` · V4 Kun je weg?

> Opdrachtgever heeft toegang tot alle configuratie en inrichting. Bij beëindiging levert opdrachtnemer die over in een bruikbare vorm (bij platform en beheer: als infrastructure as code), zodat een andere partij de omgeving kan herbouwen.

**Waarom:** Bij platform en beheer is de omgeving zelf het werk; zonder inrichting kun je niet herbouwen (VNG P01, P02, P09).

**Bronnen:** Handreiking Cloud, bijlage 10, P01; European Cloud Sovereignty Framework (SEAL levels): 1 passage(s), nog niet nagelezen; Handreiking Cloud: 3 passage(s), nog niet nagelezen; Handreiking Maatregelen- en bewijsvoering Digitale Soevereiniteit (SVB, hackathonversie): 2 passage(s), nog niet nagelezen

### Back-up en herstel, ook zonder de leverancier  `B-BACKUP` · V5 Kun je doordraaien?

> Opdrachtgever ontvangt periodiek een volledige back-up in een bruikbaar formaat, of de back-up staat bij een partij die onafhankelijk is van opdrachtnemer. Herstel wordt jaarlijks aantoonbaar getest.

**Waarom:** Ernstige gevolgen bij uitval: je moet kunnen herstellen ook als de leverancier (of zijn jurisdictie) wegvalt (rijksbeleid §3.2; VNG G35).

**Bronnen:** Handreiking Cloud, bijlage 10, G32; Handreiking Cloud, bijlage 10, G35; Digital Operational Resilience Act (DORA): 1 passage(s), nog niet nagelezen; GEMMA (Gemeentelijke Model Architectuur): 1 passage(s), nog niet nagelezen; Handreiking Cloud: 7 passage(s), nog niet nagelezen; Proportioneel Leveranciers- en Contractmanagement (PLC), IBD: 1 passage(s), nog niet nagelezen; Handreiking Maatregelen- en bewijsvoering Digitale Soevereiniteit (SVB, hackathonversie): 2 passage(s), nog niet nagelezen; De route naar digitale autonomie (position paper ACM, AFM, AP, DNB and RDI): 1 passage(s), nog niet nagelezen

### Uitwijk naar een tweede locatie  `B-UITWIJK` · V5 Kun je doordraaien?

> De dienst draait op ten minste twee fysiek gescheiden locaties binnen de EER, met een vooraf afgesproken hersteltijd bij uitval van één locatie.

**Waarom:** Ernstige gevolgen bij uitval (VNG G29).

**Bronnen:** Handreiking Cloud, bijlage 10, G29; Digital Operational Resilience Act (DORA): 1 passage(s), nog niet nagelezen; Handreiking Cloud: 6 passage(s), nog niet nagelezen; Proportioneel Leveranciers- en Contractmanagement (PLC), IBD: 3 passage(s), nog niet nagelezen; Handreiking Maatregelen- en bewijsvoering Digitale Soevereiniteit (SVB, hackathonversie): 11 passage(s), nog niet nagelezen

## Gunningscriteria

_Waarop je inschrijvingen onderscheidt; geen knock-out._

### Sleutelbeheer  `B-SLEUTELS` · V1 Wie kan erbij?

> Gunningscriterium: wie beheert de sleutels? Schaal: leverancier (0), eigen sleutel aangeleverd (BYOK), sleutel in eigen HSM, sleutel volledig bij opdrachtgever (HYOK) (DICTU 5.2.2).

**Waarom:** Het rijksbeleid zegt 'bij voorkeur' sleutels bij de klant: dat maakt het een gunningscriterium, geen eis.

**Bronnen:** Toetsingsinstrument Soevereiniteit Clouddiensten (DICTU), 5.2.2 Technische toegangsbeveiliging; Algemene Beveiligingseisen voor Rijksoverheidsopdrachten (ABRO 2026), H5, 5.4.1; Toetsingsinstrument Soevereiniteit Clouddiensten (DICTU): 1 passage(s), nog niet nagelezen; European Cloud Sovereignty Framework (SEAL levels): 1 passage(s), nog niet nagelezen; EuroStack: A Proposed Framework for a 'Buy European' Regulation of Strategic Digital Procurement: 1 passage(s), nog niet nagelezen; GEMMA (Gemeentelijke Model Architectuur): 1 passage(s), nog niet nagelezen; Rijksbreed cloudbeleid (revision of 3 July 2026): 1 passage(s), nog niet nagelezen; Handreiking Maatregelen- en bewijsvoering Digitale Soevereiniteit (SVB, hackathonversie): 3 passage(s), nog niet nagelezen

### Gunningscriterium: bescherming tegen toegang onder niet-EU-recht  `B-JURISDICTIE-GUNNING` · V2 Onder welk recht, en bij wie ligt de zeggenschap?

> Gunningscriterium: hoe goed is de dienst afgeschermd tegen toegang onder recht van buiten de EER? Beoordeeld op functionele maatregelen (zeggenschap, beheer, sleutels, juridische structuur), niet op de nationaliteit van de inschrijver.

**Waarom:** Bij een hoog risico weeg je het jurisdictierisico mee. Als eis zou het herkomst zijn (poort 7; PIANOo derde landen); als gunningscriterium op functionele maatregelen mag het (DICTU 5.1.x; VNG G11).

**Bronnen:** Handreiking Cloud, bijlage 10, G11; Cloud and AI Development Act (CADA, EU proposal), bijlage II, 2.1 (g) i-iv; Cloud and AI Development Act (CADA, EU proposal): 2 passage(s), nog niet nagelezen; European Cloud Sovereignty Framework (SEAL levels): 1 passage(s), nog niet nagelezen; EuroStack: A Proposed Framework for a 'Buy European' Regulation of Strategic Digital Procurement: 1 passage(s), nog niet nagelezen; GEMMA (Gemeentelijke Model Architectuur): 1 passage(s), nog niet nagelezen; Handreiking Cloud: 1 passage(s), nog niet nagelezen; Handreiking Maatregelen- en bewijsvoering Digitale Soevereiniteit (SVB, hackathonversie): 3 passage(s), nog niet nagelezen

**Zo vragen anderen het** (2 voorbeelden uit echte aanbestedingen en modelvoorwaarden; ter inspiratie, geen norm):

- _Gemeente Den Helder, Datafundament gemeente Den Helder_ (gunningscriterium): “A. Beschrijf uw mogelijkheden en groeipad om een geheel autonome oplossing te creëren (hieronder verstaan wij bijvoorbeeld een oplossing die diensten van die volledig onder Europese jurisdictie opereren, ook al zijn die aangeboden in de vorm van een 'soevereine' cloud). B. Beschrijf op welke wijze beheerrechten binnen uw organisatie zijn ingericht voor de aangeboden ICT-prestatie. C. Beschrijf op welke wijze uw …” [bron](https://www.tenderned.nl/aankondigingen/overzicht/440652)
  - **Let op:** Als gunningscriterium: sluit aan bij dit advies. Let op dat de beoordeling over functionele maatregelen gaat en niet over de herkomst van de inschrijver.
- _Gemeente Montfoort, Gemeente Montfoort - Financieel Systeem_ (eis): “De applicatie en de bijbehorende data moeten volledig soeverein kunnen functioneren. Dit houdt in dat de opdrachtgever te allen tijde de volledige juridische, organisatorische en technische controle behoudt over alle data, metadata en de software. De oplossing dient vrij te zijn van extraterritoriale claims en mag geen technische of operationele barrières bevatten (vendor lock-in) die een migratie naar een andere …” [bron](https://www.tenderned.nl/aankondigingen/overzicht/451800)
  - **Let op:** Hier als eis geformuleerd en niet toetsbaar zonder naar herkomst te kijken ('vrij van extraterritoriale claims'). Dit advies maakt er een gunningscriterium van op functionele maatregelen, en bij een hoog risico een eis voor beheer vanuit de EER.

### Gunningscriterium: portabiliteit en lock-in  `B-LOCKIN-GUNNING` · V4 Kun je weg?

> Gunningscriterium: hoe eenvoudig kan opdrachtgever overstappen? Beoordeeld op exportmogelijkheden, open standaarden en open licenties, overstapkosten, een uitvoerbaar migratiepad, contractuele flexibiliteit en afhankelijkheden van eigen (propriëtaire) diensten (VNG bijlage 11, EMVI2 en EMVI4).

**Waarom:** Weinig alternatieven: onderscheid de inschrijvers op hoe makkelijk je later weg kunt.

**Bronnen:** Handreiking Cloud, bijlage 11, EMVI2; European Cloud Sovereignty Framework (SEAL levels): 2 passage(s), nog niet nagelezen; EuroStack: A Proposed Framework for a 'Buy European' Regulation of Strategic Digital Procurement: 1 passage(s), nog niet nagelezen; Handreiking Cloud: 1 passage(s), nog niet nagelezen

### Gunningscriterium: continuïteit en herstel  `B-CONTINUITEIT-GUNNING` · V5 Kun je doordraaien?

> Gunningscriterium: hoe borgt de inschrijver dat opdrachtgever doordraait als de dienst, de leverancier of zijn jurisdictie wegvalt? Beoordeeld op onafhankelijk herstel, geo-redundantie, spreiding over leveranciers en failover (VNG bijlage 11, EMVI1 en EMVI6).

**Waarom:** Ernstige gevolgen bij uitval: onderscheid inschrijvers op continuïteit.

**Bronnen:** Handreiking Cloud, bijlage 11, EMVI6; Handreiking Cloud: 1 passage(s), nog niet nagelezen

## Overeenkomst

_Bepalingen in de (concept)overeenkomst._

### Verwerkersovereenkomst  `B-VERWERKER` · V1 Wie kan erbij?

> Opdrachtnemer sluit een verwerkersovereenkomst volgens AVG art. 28 lid 3, inclusief subverwerkers alleen met voorafgaande schriftelijke toestemming (lid 2).

**Waarom:** De leverancier verwerkt persoonsgegevens voor jou: dat is een wettelijke plicht.

**GIBIT:** art. 31 (Verwerkersrelatie) regelt dit deels: verklaar het van toepassing en vul aan.

**Bronnen:** Algemene verordening gegevensbescherming (AVG / GDPR), art. 28 lid 3; Algemene verordening gegevensbescherming (AVG / GDPR), art. 28 lid 2

### Eisen gelden door de hele keten  `B-KETEN` · V1 Wie kan erbij?

> Opdrachtnemer legt de soevereiniteitseisen uit deze overeenkomst aantoonbaar op aan iedere partij in de keten die toegang heeft tot gegevens of systemen (hosting, platform, support) en staat in voor de naleving.

**Waarom:** De dienst draait (deels) bij een derde: zonder doorlegging gelden je eisen daar niet (IBD PLC §2.2 ketenpositie).

**Bronnen:** Proportioneel Leveranciers- en Contractmanagement (PLC), IBD, Classificatieproces PLC, §2.2 Ketenpositie; Baseline Informatiebeveiliging Overheid 2 (BIO2): 1 passage(s), nog niet nagelezen; Cloud and AI Development Act (CADA, EU proposal): 1 passage(s), nog niet nagelezen; European Cloud Sovereignty Framework (SEAL levels): 1 passage(s), nog niet nagelezen

**Zo vragen anderen het** (5 voorbeelden uit echte aanbestedingen en modelvoorwaarden; ter inspiratie, geen norm):

- _ARBIT-2022 art. 23.1_ (contractclausule): “Bij het uitvoeren van de Overeenkomst mag Wederpartij alleen met voorafgaande toestemming van Opdrachtgever gebruik maken van de diensten van derden. Deze toestemming, waaraan door Opdrachtgever nadere voorwaarden kunnen worden verbonden, wordt niet zonder redelijke grond geweigerd.” [bron](https://wetten.overheid.nl/BWBR0047124/2022-09-10)
- _ARBIT-2022 art. 23.2_ (contractclausule): “Toestemming van Opdrachtgever laat de eigen verantwoordelijkheid en aansprakelijkheid van Wederpartij voor de nakoming van de krachtens de Overeenkomst op hem rustende verplichtingen en de krachtens de belasting-, zorgverzekerings- en sociale verzekeringswetgeving op hem als werkgever rustende verplichtingen, onverlet.” [bron](https://wetten.overheid.nl/BWBR0047124/2022-09-10)
- _ARVODI-2025 art. 6.1_ (contractclausule): “Opdrachtnemer kan voor het uitvoeren van de Diensten alleen na toestemming van Opdrachtgever onderaannemers inschakelen of vervangen. Opdrachtgever weigert deze toestemming niet op onredelijke gronden. Opdrachtgever kan hieraan voorwaarden verbinden.” [bron](https://wetten.overheid.nl/BWBR0050901/2025-03-29)
- _… en 2 meer in de voorwaardendatabank (`data/voorwaarden.yaml`)._

### Verzoeken van buitenlandse autoriteiten melden en aanvechten  `B-VORDERINGEN` · V1 Wie kan erbij? V2 Onder welk recht, en bij wie ligt de zeggenschap?

> Opdrachtnemer meldt ieder verzoek of bevel van een autoriteit buiten de EER om gegevens van opdrachtgever te verstrekken direct aan opdrachtgever (tenzij dat wettelijk verboden is), toetst het aan het EU-recht, vecht het aan waar mogelijk en verstrekt niet meer dan strikt nodig. Hij neemt redelijke technische, juridische en organisatorische maatregelen om onrechtmatige toegang te voorkomen (Data Act art. 32).

**Waarom:** Geldt voor elke leverancier, ook een Europese (trede 2 van de herkomstladder): het is functioneel en dus geen herkomsteis. Voor clouddiensten is het een wettelijke plicht (Data Act art. 32).

**Bronnen:** Toetsingsinstrument Soevereiniteit Clouddiensten (DICTU), 5.2.3 Juridische toegangsbeveiliging (niveau 3 en 4); Cloud and AI Development Act (CADA, EU proposal), bijlage II, 2.1 (g) i-iv; Data Act (EU): 1 passage(s), nog niet nagelezen; Toetsingsinstrument Soevereiniteit Clouddiensten (DICTU): 1 passage(s), nog niet nagelezen; European Cloud Sovereignty Framework (SEAL levels): 1 passage(s), nog niet nagelezen; GEMMA (Gemeentelijke Model Architectuur): 1 passage(s), nog niet nagelezen; Handreiking Cloud: 1 passage(s), nog niet nagelezen; Handreiking Maatregelen- en bewijsvoering Digitale Soevereiniteit (SVB, hackathonversie): 1 passage(s), nog niet nagelezen

### Auditrecht, ook door een onafhankelijke derde  `B-AUDIT` · V1 Wie kan erbij?

> Opdrachtgever heeft het recht de naleving van de soevereiniteitseisen (locatie, toegang, keten) te laten controleren door een onafhankelijke auditor, ook bij onderaannemers. Opdrachtnemer werkt mee en legt geen beperkingen op aan toezicht door derden.

**Waarom:** Zonder controle zijn de eisen over wie erbij kan niet te verifiëren (VNG G22, G24; IBD-basisset).

**Bronnen:** Baseline Informatiebeveiliging Overheid 2 (BIO2), BIO2 v1.3, overheidsmaatregel 5.20.04; vgl. GIBIT 2025 art. 28.3 en IBD GIBIT-activeringstemplates PLC v1.0, brief D; Proportioneel Leveranciers- en Contractmanagement (PLC), IBD, Register leveranciersclassificatie PLC v1.0, legenda (ketenpositie, borgingsniveau 3); GIBIT-activeringstemplates PLC v1.0, brief D; Baseline Informatiebeveiliging Overheid 2 (BIO2): 1 passage(s), nog niet nagelezen; Digital Operational Resilience Act (DORA): 1 passage(s), nog niet nagelezen; European Cloud Sovereignty Framework (SEAL levels): 2 passage(s), nog niet nagelezen; Handreiking Cloud: 3 passage(s), nog niet nagelezen; Proportioneel Leveranciers- en Contractmanagement (PLC), IBD: 3 passage(s), nog niet nagelezen; Handreiking Maatregelen- en bewijsvoering Digitale Soevereiniteit (SVB, hackathonversie): 1 passage(s), nog niet nagelezen

**Zo vragen anderen het** (4 voorbeelden uit echte aanbestedingen en modelvoorwaarden; ter inspiratie, geen norm):

- _ARBIT-2022 art. 5.2_ (contractclausule): “Wederpartij stelt op verzoek van Opdrachtgever alle informatie ter beschikking die nodig is om aan te tonen dat de verplichtingen uit de Overeenkomst zijn en worden nagekomen.” [bron](https://wetten.overheid.nl/BWBR0047124/2022-09-10)
- _ARBIT-2022 art. 5.3_ (contractclausule): “Opdrachtgever kan een audit (laten) uitvoeren als concrete omstandigheden daartoe aanleiding geven. Wederpartij verleent alle medewerking aan audits, waaronder begrepen audits bij personeel van Wederpartij, tenzij dit redelijkerwijs niet van haar kan worden verwacht.” [bron](https://wetten.overheid.nl/BWBR0047124/2022-09-10)
- _ARBIT-2022 art. 5.5_ (contractclausule): “Opdrachtgever is steeds bevoegd om naar aanleiding van op grond van dit artikel verkregen informatie maatregelen voor te stellen. Wederpartij is gehouden aan die maatregelen in redelijkheid uitvoering te geven.” [bron](https://wetten.overheid.nl/BWBR0047124/2022-09-10)
- _… en 1 meer in de voorwaardendatabank (`data/voorwaarden.yaml`)._

### Overname of wijziging van zeggenschap melden, met recht op beëindiging  `B-OVERNAME` · V2 Onder welk recht, en bij wie ligt de zeggenschap?

> Opdrachtnemer meldt een voorgenomen overname of wijziging in zeggenschap (ook van zijn moeder of een kritieke onderaannemer) vooraf. Als daardoor de soevereiniteitseisen niet meer worden nageleefd of het risico op toegang onder niet-EU-recht toeneemt, mag opdrachtgever de overeenkomst beëindigen en de exitregeling inroepen.

**Waarom:** Een overname kan de jurisdictie van de leverancier van de ene op de andere dag veranderen (GIBIT art. 26; VNG G12). Geldt voor elk dienstmodel: ook support op licenties kan wegvallen.

**GIBIT:** art. 26 (Overname van onderneming) regelt dit deels: verklaar het van toepassing en vul aan.

**Bronnen:** GIBIT (Gemeentelijke Inkoopvoorwaarden bij IT), GIBIT 2025, art. 26.1; Baseline Informatiebeveiliging Overheid 2 (BIO2): 1 passage(s), nog niet nagelezen; Toetsingsinstrument Soevereiniteit Clouddiensten (DICTU): 2 passage(s), nog niet nagelezen; Digital Operational Resilience Act (DORA): 1 passage(s), nog niet nagelezen; European Cloud Sovereignty Framework (SEAL levels): 1 passage(s), nog niet nagelezen; Handreiking Cloud: 1 passage(s), nog niet nagelezen; Proportioneel Leveranciers- en Contractmanagement (PLC), IBD: 2 passage(s), nog niet nagelezen; Handreiking Maatregelen- en bewijsvoering Digitale Soevereiniteit (SVB, hackathonversie): 6 passage(s), nog niet nagelezen

**Zo vragen anderen het** (2 voorbeelden uit echte aanbestedingen en modelvoorwaarden; ter inspiratie, geen norm):

- _ARBIT-2022 art. 30.3_ (contractclausule): “Opdrachtgever kan zonder voorafgaande aanmaning of ingebrekestelling met onmiddellijke ingang buiten rechte de Overeenkomst schriftelijk ontbinden, indien Wederpartij (voorlopige) surseance van betaling aanvraagt, Wederpartij zijn faillissement aanvraagt of in staat van faillissement wordt verklaard, de onderneming van Wederpartij wordt ontbonden, Wederpartij zijn onderneming staakt, sprake is van een ingrijpende …” [bron](https://wetten.overheid.nl/BWBR0047124/2022-09-10)
- _ARVODI-2025 art. 21.3_ (contractclausule): “Opdrachtgever kan zonder voorafgaande aanmaning of ingebrekestelling met onmiddellijke ingang buiten rechte de Overeenkomst schriftelijk of per e-mail ontbinden, als: a. Opdrachtnemer (voorlopige) surseance van betaling aanvraagt of Opdrachtnemer (voorlopige) surseance van betaling wordt verleend, b. Opdrachtnemer faillissement aanvraagt of in staat van faillissement wordt verklaard, c. de onderneming van …” [bron](https://wetten.overheid.nl/BWBR0050901/2025-03-29)

### Nederlands recht en Nederlandse rechter  `B-RECHT` · V2 Onder welk recht, en bij wie ligt de zeggenschap?

> Op de overeenkomst is Nederlands recht van toepassing; geschillen worden voorgelegd aan de bevoegde Nederlandse rechter. Algemene voorwaarden van opdrachtnemer zijn niet van toepassing.

**Waarom:** Het recht van het contract bepaalt waar je je recht haalt (DICTU 5.1.3). Standaard bij iedere aanbesteding, maar bij leveranciersvoorwaarden van buiten de EER geen vanzelfsprekendheid.

**Bronnen:** European Cloud Sovereignty Framework (SEAL levels), §4, SOV-2; Baseline Informatiebeveiliging Overheid 2 (BIO2): 1 passage(s), nog niet nagelezen; Toetsingsinstrument Soevereiniteit Clouddiensten (DICTU): 1 passage(s), nog niet nagelezen

**Zo vragen anderen het** (2 voorbeelden uit echte aanbestedingen en modelvoorwaarden; ter inspiratie, geen norm):

- _ARVODI-2025 art. 32.2_ (contractclausule): “Op de Overeenkomst is uitsluitend Nederlands recht van toepassing.” [bron](https://wetten.overheid.nl/BWBR0050901/2025-03-29)
- _ARBIT-2022 art. 37.2_ (contractclausule): “Op de Overeenkomst is Nederlands recht van toepassing met uitdrukkelijke uitsluiting van regels van internationaal privaatrecht waaronder het Weens Koopverdrag.” [bron](https://wetten.overheid.nl/BWBR0047124/2022-09-10)

### Periodieke heroverweging en informatie over alternatieven  `B-HEROVERWEGING` · V2 Onder welk recht, en bij wie ligt de zeggenschap? V4 Kun je weg?

> Opdrachtgever heeft het recht de afhankelijkheid periodiek (bijvoorbeeld bij elke verlenging) te heroverwegen. Opdrachtnemer levert daarvoor de informatie die nodig is om alternatieven te vergelijken.

**Waarom:** Bij een hoog risico en aanbieders onder niet-EU-recht hoort een keuze voor zo'n aanbieder tijdelijk te zijn en opnieuw bekeken te worden (VNG G18, G19, G21).

**Bronnen:** Quick scan soevereiniteit (Gemeente Venlo / VNG), VNG, 'Digitale autonomie: wat kunnen gemeenten nu al doen?' (8 juli 2026), onder 'Gebruik inkoop als strategisch instrument'; Handreiking Cloud: 3 passage(s), nog niet nagelezen; De route naar digitale autonomie (position paper ACM, AFM, AP, DNB and RDI): 1 passage(s), nog niet nagelezen

### Exitplan en exitondersteuning  `B-EXIT` · V4 Kun je weg?

> Opdrachtnemer levert binnen drie maanden na ingang een exitplan (gegevens, inrichting, migratie, verwijdering met bewijs) en test het met opdrachtgever vóór de eerste verlenging. Bij beëindiging ondersteunt hij de overstap tegen vooraf afgesproken tarieven.

**Waarom:** Bij een hoog risico moet je zeker weten dat de exit werkt (IBD PLC borgingsniveau 3).

**GIBIT:** art. 29 (Exit-plan, overstap, beperkte voortzetting) regelt dit deels: verklaar het van toepassing en vul aan.

**Bronnen:** Handreiking Cloud, bijlage 10, G09; Baseline Informatiebeveiliging Overheid 2 (BIO2), BIO2 v1.3, overheidsmaatregel 5.20.06; Proportioneel Leveranciers- en Contractmanagement (PLC), IBD, Contracteisen PLC, §6.3 borgingsniveau 3; Introductie PLC, §9.4.1 en tabel 6; Rijksbreed cloudbeleid (revision of 3 July 2026), §3.2 Exit-plan; Baseline Informatiebeveiliging Overheid 2 (BIO2): 1 passage(s), nog niet nagelezen; Toetsingsinstrument Soevereiniteit Clouddiensten (DICTU): 1 passage(s), nog niet nagelezen; Digital Operational Resilience Act (DORA): 1 passage(s), nog niet nagelezen; European Cloud Sovereignty Framework (SEAL levels): 2 passage(s), nog niet nagelezen; GEMMA (Gemeentelijke Model Architectuur): 3 passage(s), nog niet nagelezen; Handreiking Cloud: 3 passage(s), nog niet nagelezen; Proportioneel Leveranciers- en Contractmanagement (PLC), IBD: 2 passage(s), nog niet nagelezen; Handreiking Maatregelen- en bewijsvoering Digitale Soevereiniteit (SVB, hackathonversie): 10 passage(s), nog niet nagelezen; De route naar digitale autonomie (position paper ACM, AFM, AP, DNB and RDI): 2 passage(s), nog niet nagelezen; VNG position paper Digitale autonomie: 1 passage(s), nog niet nagelezen

**Zo vragen anderen het** (31 voorbeelden uit echte aanbestedingen en modelvoorwaarden; ter inspiratie, geen norm):

- _Gemeente Montfoort, Gemeente Montfoort - Financieel Systeem_ (contractclausule): “Opdrachtnemer stelt uiterlijk binnen drie (3) maanden na inwerkingtreding van de Overeenkomst, in overleg met Opdrachtgever, een definitief exitplan op. Het exitplan wordt opgesteld met inachtneming van Bijlage L – Exitplan en artikel 29 van de GIBIT 2025.” [bron](https://www.tenderned.nl/aankondigingen/overzicht/451800)
- _Gemeente Den Helder, Datafundament gemeente Den Helder_ (contractclausule): “Uiterlijk 8 weken na inwerkingtreding van de Overeenkomst stelt Opdrachtnemer een eerste versie van het Exit-plan op conform artikel 29 GIBIT 2025.” [bron](https://www.tenderned.nl/aankondigingen/overzicht/440652)
- _Omgevingsdienst Noord-Holland Noord, Zaak- en VTH applicatie op basis van open source software_ (contractclausule): “Opdrachtnemer verplicht zich om binnen 8 weken na ondertekening een exit-plan als bedoeld in artikel 26 GIBIT op te stellen. De overstap van Opdrachtgever naar een ander systeem, afschaling en/of overdracht wordt nader uitgewerkt in dat Exit-plan.” [bron](https://www.tenderned.nl/aankondigingen/overzicht/372209)
- _… en 28 meer in de voorwaardendatabank (`data/voorwaarden.yaml`)._

### Overstapvoorwaarden volgens de Data Act  `B-OVERSTAP-DATAACT` · V4 Kun je weg?

> De overeenkomst bevat de overstapvoorwaarden van Data Act art. 25: een opzegtermijn van ten hoogste twee maanden; een overgangsperiode van ten hoogste 30 kalenderdagen (verlengbaar in de gevallen van art. 25 lid 4); daarna een ophaalperiode van ten minste 30 dagen; volledige overdracht van exporteerbare gegevens en digitale activa; en vanaf 12 januari 2027 geen overstapkosten (tot dan ten hoogste de kosten die de aanbieder ervoor maakt, art. 29).

**Waarom:** Wettelijke plicht voor gegevensverwerkingsdiensten. GIBIT art. 29 dekt de minimumtermijnen niet volledig.

**Bronnen:** Data Act (EU), art. 25 lid 1 en lid 2 onder d, e en g

### Dienst blijft draaien tijdens de exit  `B-EXIT-CONTINUITEIT` · V4 Kun je weg? V5 Kun je doordraaien?

> Tijdens de exitperiode levert opdrachtnemer de dienst ongewijzigd door, zonder de toegang tot gegevens te beperken, tot de overdracht is afgerond.

**Waarom:** Anders kan de leverancier de exit gebruiken als drukmiddel (VNG S05).

**Bronnen:** Handreiking Cloud, bijlage 10, S05; Digital Operational Resilience Act (DORA): 1 passage(s), nog niet nagelezen; Handreiking Maatregelen- en bewijsvoering Digitale Soevereiniteit (SVB, hackathonversie): 1 passage(s), nog niet nagelezen

**Zo vragen anderen het** (2 voorbeelden uit echte aanbestedingen en modelvoorwaarden; ter inspiratie, geen norm):

- _Gemeente Purmerend, SaaS BAG applicatie gemeente Purmerend_ (eis): “De opdrachtnemer is verantwoordelijk voor een ongestoorde dienstverlening. Deze eindigt op het moment dat de opdrachtgever expliciet aangeeft dat de dienstverlening overgenomen en geaccepteerd is volgens de opgestelde acceptatiecriteria in het exitplan.” [bron](https://www.tenderned.nl/aankondigingen/overzicht/410389)
- _ARBIT-2022 art. 32.5_ (contractclausule): “Gedurende de transitie of re-transitie garandeert Wederpartij de in lid 4 bedoelde gegevens beschikbaar te houden voor een onbelemmerde inzage door Opdrachtgever tot het moment dat deze gegevens zijn geretourneerd aan Opdrachtgever, dan wel na afstemming met Opdrachtgever zijn gewist.” [bron](https://wetten.overheid.nl/BWBR0047124/2022-09-10)

### Escrow of broncode bij faillissement of stoppen  `B-ESCROW` · V4 Kun je weg? V5 Kun je doordraaien?

> Er geldt een escrowregeling (of overdracht van broncode) voor de software, het maatwerk en de configuratie, opeisbaar bij faillissement of het stoppen van de dienst, inclusief de middelen om ze te gebruiken.

**Waarom:** Maatwerk en weinig alternatieven: zonder escrow sta je met lege handen als de leverancier wegvalt (IBD PLC §9.4.2). De GIBIT regelt dit niet: art. 39 noemt alleen data-escrow en art. 29.5 sluit afgifte van broncode uit.

**GIBIT:** art. 39 (alleen data-escrow; art. 29.5 sluit afgifte van broncode uit, dus deze bepaling vult aan) regelt dit deels: verklaar het van toepassing en vul aan.

**Bronnen:** Proportioneel Leveranciers- en Contractmanagement (PLC), IBD, Contracteisen PLC, §6.3 borgingsniveau 3; Introductie PLC, §9.4.2 en tabel 7; Cloud and AI Development Act (CADA, EU proposal), bijlage II, 2.1 (i) ii en (j); Toetsingsinstrument Soevereiniteit Clouddiensten (DICTU): 2 passage(s), nog niet nagelezen; European Cloud Sovereignty Framework (SEAL levels): 3 passage(s), nog niet nagelezen; Handreiking Cloud: 1 passage(s), nog niet nagelezen; Proportioneel Leveranciers- en Contractmanagement (PLC), IBD: 1 passage(s), nog niet nagelezen

**Zo vragen anderen het** (8 voorbeelden uit echte aanbestedingen en modelvoorwaarden; ter inspiratie, geen norm):

- _Gemeente Den Helder, Datafundament gemeente Den Helder_ (eis): “Opdrachtnemer beschikt, uiterlijk bij Acceptatie, over een voorziening voor SaaS‐ escrow ten behoeve van de componenten die gehost worden aangeboden en sluit hiertoe een driepartijenovereenkomst met de hostingpartij en een onafhankelijke escrow-agent die zorgdraagt voor continuïteit van de beschikbaarheid van en toegang tot de Oplossing in geval van faillissement van de softwareleverancier.” [bron](https://www.tenderned.nl/aankondigingen/overzicht/440652)
- _Gemeente Den Helder, Datafundament gemeente Den Helder_ (contractclausule): “Opdrachtnemer beschikt uiterlijk bij Acceptatie over een werkende SaaS-escrow (driepartijenovereenkomst) voor minimaal de IaC, de opgeslagen data en de ETL-pipelines, ter borging van de continuïteit bij faillissement.” [bron](https://www.tenderned.nl/aankondigingen/overzicht/440652)
- _ARBIT-2022 art. 47.1_ (contractclausule): “Opdrachtgever heeft er te allen tijde aanspraak op dat Leverancier in Escrow voorziet, ook indien dat aanvankelijk niet is overeengekomen.” [bron](https://wetten.overheid.nl/BWBR0047124/2022-09-10)
- _… en 5 meer in de voorwaardendatabank (`data/voorwaarden.yaml`)._

### Noodscenario: de dienst valt plotseling weg (sanctie, stopzetting)  `B-NOODSCENARIO` · V5 Kun je doordraaien?

> Het exitplan bevat naast een geplande overstap een scenario voor plotselinge onderbreking (bijvoorbeeld door sancties of een besluit van een overheid buiten de EER), met een back-up buiten de dienst en een aanpak om binnen een afgesproken termijn door te draaien.

**Waarom:** Aanbieders onder niet-EU-recht en ernstige gevolgen bij uitval: het rijksbeleid vraagt twee exitscenario's (§3.2).

**Bronnen:** Cloud and AI Development Act (CADA, EU proposal), bijlage II, 2.1 (g) i-iv; European Cloud Sovereignty Framework (SEAL levels), §4, SOV-1; Rijksbreed cloudbeleid (revision of 3 July 2026), §3.2 Exit-plan; Rijksbreed cloudbeleid (revision of 3 July 2026), §3.2 Exitplan: geplande exit en disruptieve onderbreking; European Cloud Sovereignty Framework (SEAL levels): 1 passage(s), nog niet nagelezen; Handreiking Maatregelen- en bewijsvoering Digitale Soevereiniteit (SVB, hackathonversie): 1 passage(s), nog niet nagelezen

### Continuïteit bij faillissement of stoppen van de leverancier  `B-FAILLISSEMENT` · V5 Kun je doordraaien?

> Bij faillissement, surseance of het stoppen van de dienst heeft opdrachtgever recht op zijn gegevens en op voortzetting gedurende een overgangsperiode.

**Waarom:** Als de leverancier wegvalt, moet je bij je gegevens kunnen.

**GIBIT:** art. 39 (Waarborgen continuïteit) regelt dit deels: verklaar het van toepassing en vul aan.

**Bronnen:** GIBIT (Gemeentelijke Inkoopvoorwaarden bij IT), GIBIT 2025, art. 39 (Waarborgen continuïteit); vgl. VNG bijlage 10, S10 (escrow); Digital Operational Resilience Act (DORA): 1 passage(s), nog niet nagelezen; Handreiking Maatregelen- en bewijsvoering Digitale Soevereiniteit (SVB, hackathonversie): 1 passage(s), nog niet nagelezen

**Zo vragen anderen het** (4 voorbeelden uit echte aanbestedingen en modelvoorwaarden; ter inspiratie, geen norm):

- _Belastingsamenwerking voor Gemeenten en Waterschappen (BsGW), Hosting, storage en kantoorinfrastructuur voor Belastingsamenwerking Gemeenten en Waterschappen (BsGW)_ (eis): “Dienstverlener stelt data en systemen op een gestructureerde wijze veilig zodat in geval van onvermogen van de Dienstverlener (zoals faillissement) Opdrachtgever deze zonder tussenkomst van derden ter beschikking heeft (Escrow)” [bron](https://www.tenderned.nl/aankondigingen/overzicht/343710)
- _Gemeenschappelijke Regeling Belastingsamenwerking SaBeWa Zeeland, Beeldmateriaal  Sabewa Zeeland en deelnemende gemeenten_ (eis): “Opdrachtnemer beschikt over een continuïteitsregeling, waaronder escrow of een gelijkwaardige voorziening, zodat Opdrachtgever bij uitval of beëindiging toegang behoudt tot data, documentatie en noodzakelijke overdrachtsmiddelen.” [bron](https://www.tenderned.nl/aankondigingen/overzicht/427069)
- _ARBIT-2022 art. 30.3_ (contractclausule): “Opdrachtgever kan zonder voorafgaande aanmaning of ingebrekestelling met onmiddellijke ingang buiten rechte de Overeenkomst schriftelijk ontbinden, indien Wederpartij (voorlopige) surseance van betaling aanvraagt, Wederpartij zijn faillissement aanvraagt of in staat van faillissement wordt verklaard, de onderneming van Wederpartij wordt ontbonden, Wederpartij zijn onderneming staakt, sprake is van een ingrijpende …” [bron](https://wetten.overheid.nl/BWBR0047124/2022-09-10)
- _… en 1 meer in de voorwaardendatabank (`data/voorwaarden.yaml`)._

## Overwogen en niet nodig

- Bij een reseller: eisen bij de maker of aanbieder: Je koopt rechtstreeks in.
- AI: geen training op je gegevens, bekende plaats van verwerking: Geen AI in de dienst.
- Vóór publicatie: kiezen hoe je zware eisen toepast bij processen van verschillende zwaarte: Eén soort proces, of processen van gelijke zwaarte: het advies geldt voor de hele dienst.
- Afbakening: voor welke processen de dienst is, en welke eisen per proces gelden: Eén soort proces: alle eisen gelden voor de hele dienst.
- Zwaardere maatregelen alleen waar nodig: het zware proces gescheiden houden: Eén soort proces, geen zware eisen, of licenties: de leverancier draait dan geen omgeving die hij kan scheiden.
- Als het gebruik zwaarder wordt: de eisen van het zwaardere niveau gaan gelden: Eén soort proces: valt onder de gewone wijzigingsafspraken.
- Gegevens per deelnemer gescheiden en apart over te dragen: Je koopt alleen in.
- Gegevens van apparaten toegankelijk voor opdrachtgever: Geen apparaten in de scope.
- Beveiligingsupdates gedurende een vaste ondersteuningstermijn: Bij een dienst (SaaS, platform, beheer) houdt de leverancier de software zelf bij; dat valt onder de dienstafspraken.
- Geen uitschakeling op afstand: Bij SaaS en beheer draait de dienst bij de leverancier: daar dekken het noodscenario en de exit dit risico. Zonder hoog risico of kritiek proces is de eis niet proportioneel.
- Vóór publicatie: e-mail en documenten in de publieke cloud (rijksdienst): Alleen voor de rijksdienst, bij e-mail of documentopslag als clouddienst.

## Antwoorden waarop dit advies rust

- SEAL-niveau (vooraf bepaald): SEAL-3
- Voor wat voor organisatie koop je in? **Gemeente, provincie, waterschap of andere decentrale overheid (ook een samenwerkingsverband zoals een GGD)**
- Wat koop je in? **Hosting en/of beheer van je eigen applicaties door de leverancier**
- Koop je via een tussenpartij (reseller) in plaats van rechtstreeks bij de maker of aanbieder? **nee**
- Draait de dienst (deels) bij een andere partij dan de leverancier, bijvoorbeeld een groot cloudplatform? **ja**
- Gebruiken processen van duidelijk verschillende zwaarte deze dienst? Bijvoorbeeld vergunningen en jeugdzorgdossiers in hetzelfde zaaksysteem. **nee**
- Worden er persoonsgegevens verwerkt, ook in accounts, logbestanden of dossiers? **ja**
- Gaat het ook om bijzondere persoonsgegevens (gezondheid, strafrechtelijke gegevens) of BSN op grote schaal? **ja**
- Gaat het om gerubriceerde informatie (Departementaal Vertrouwelijk of hoger) of om gegevens die de nationale veiligheid raken? **nee**
- Is dit proces kritiek: een vitaal proces, het primaire proces van een essentiële entiteit, of (voor gemeenten) een proces op de IBD-lijst kritieke processen? **ja**
- Komen er volgens de marktverkenning aanbieders in aanmerking die (via moeder, platform of support) onder recht van buiten de EER vallen? **ja**
- Hoe erg is het als de dienst een werkdag niet beschikbaar is? **Ernstig: veiligheid, gezondheid of een wettelijke plicht komt in gevaar**
- Wordt er veel ingericht, geconfigureerd of maatwerk gebouwd dat je bij een overstap zou kwijtraken? **ja**
- Zijn er volgens de marktverkenning genoeg alternatieven om later over te stappen? **nee**
- Koop je samen met andere organisaties in? **nee**
- Zit er AI in de dienst die met je gegevens werkt (bijvoorbeeld een taalmodel of automatische beoordeling)? **nee**
- Koop je apparaten of sensoren die gegevens maken (camera's, sensoren, meters)? **nee**
- Gaat het om een basisregistratie (zoals BAG, BRP of BGT)? **ja**

## Bronnen van dit advies

- Handreiking Maatregelen- en bewijsvoering Digitale Soevereiniteit (SVB, hackathonversie): 76
- Handreiking Cloud: 65
- European Cloud Sovereignty Framework (SEAL levels): 34
- Proportioneel Leveranciers- en Contractmanagement (PLC), IBD: 22
- Toetsingsinstrument Soevereiniteit Clouddiensten (DICTU): 19
- GEMMA (Gemeentelijke Model Architectuur): 17
- Cloud and AI Development Act (CADA, EU proposal): 16
- Rijksbreed cloudbeleid (revision of 3 July 2026): 13
- Digital Operational Resilience Act (DORA): 9
- Baseline Informatiebeveiliging Overheid 2 (BIO2): 9
- De route naar digitale autonomie (position paper ACM, AFM, AP, DNB and RDI): 8
- EuroStack: A Proposed Framework for a 'Buy European' Regulation of Strategic Digital Procurement: 7
- Algemene verordening gegevensbescherming (AVG / GDPR): 4
- GIBIT (Gemeentelijke Inkoopvoorwaarden bij IT): 3
- VNG position paper Digitale autonomie: 3
- Algemene Beveiligingseisen voor Rijksoverheidsopdrachten (ABRO 2026): 2
- Data Act (EU): 2
- Checklists soevereiniteit Profiel A, B en C (SVB, concept): 2
- NORA (Nederlandse Overheid Referentie Architectuur): 2
- Cyber Resilience Act (EU): 1
- DPIA framework: 1
- Quick scan soevereiniteit (Gemeente Venlo / VNG): 1
- Archiefwet: 1
- Wet open overheid (Woo): 1

