# Soevereiniteit in de aanbesteding: SaaS BAG-applicatie, Purmerend (met Oostzaan, Waterland en Wormerland) (met de aannames uit gouden/)

**SEAL-2** · 21 bouwstenen opnemen, 0 nog uit te zoeken, 18 niet nodig. Alleen soevereiniteit: gewone beveiliging en privacy staan hier bewust niet in.

## Vóór publicatie

_Wat je zelf vastlegt voordat de aanbesteding de markt op gaat._

### Vóór publicatie: afweging van het jurisdictierisico vastleggen  `B-RESTRISICO` · V2 Onder welk recht, en bij wie ligt de zeggenschap?

> Leg vóór publicatie vast welk restrisico van toegang onder niet-EU-recht je accepteert en welke functionele maatregelen je daarom vraagt (rijksbeleid §3.1).

**Waarom:** Er zijn aanbieders onder niet-EU-recht; herkomst mag geen knock-out zijn, dus je bepaalt vooraf welk risico je accepteert.

**Bronnen:** Handreiking Cloud, bijlage 10, G16; Rijksbreed cloudbeleid (revision of 3 July 2026), §4.3 Kritieke of Essentiële Entiteiten; Handreiking Cloud, §4.3 en bijlage 7, BBN2 en BBN3; Cloud and AI Development Act (CADA, EU proposal): 2 passage(s), nog niet nagelezen; DPIA framework: 1 passage(s), nog niet nagelezen; GEMMA (Gemeentelijke Model Architectuur): 1 passage(s), nog niet nagelezen; Handreiking Cloud: 1 passage(s), nog niet nagelezen; Rijksbreed cloudbeleid (revision of 3 July 2026): 6 passage(s), nog niet nagelezen; Handreiking Maatregelen- en bewijsvoering Digitale Soevereiniteit (SVB, hackathonversie): 4 passage(s), nog niet nagelezen

### Vóór publicatie: basisregistratie en publieke cloud afwegen  `B-BASISREGISTRATIE` · V3 Waar staan en lopen de gegevens en de controle? V5 Kun je doordraaien?

> Het rijksbrede cloudbeleid stelt dat brongegevens van basisregistraties niet (alleen) in een publieke cloud horen. Voor decentrale overheden is dat referentie: leg vast hoe je dit weegt, en of de brongegevens ook buiten de dienst beschikbaar blijven.

**Waarom:** Basisregistratie bij een leverancier; het rijksbeleid (§5.4) is voor jou referentie.

**Bronnen:** Rijksbreed cloudbeleid (revision of 3 July 2026): 1 passage(s), nog niet nagelezen

## Programma van Eisen

_Eisen waaraan de oplossing moet voldoen (knock-out)._

### Datalocatie in de EER  `B-LOCATIE` · V3 Waar staan en lopen de gegevens en de controle?

> Opdrachtnemer slaat de gegevens van opdrachtgever op en verwerkt ze uitsluitend binnen de EER. Dit geldt ook voor back-ups, metadata, logbestanden en telemetrie. Opdrachtnemer geeft per locatie aan welke gegevens daar staan en meldt een voorgenomen wijziging van locatie vooraf.

**Waarom:** De leverancier heeft je gegevens. De IBD-basisset vraagt ketentransparantie over locatie; de EER is de ondergrens die past bij AVG-doorgifte (art. 44) zonder herkomsteis.

**Bronnen:** Proportioneel Leveranciers- en Contractmanagement (PLC), IBD, Contracteisen PLC, H4 normatieve basisset, ketentransparantie (locatie dataverwerking EER); Algemene Beveiligingseisen voor Rijksoverheidsopdrachten (ABRO 2026), H5, 5.1.4 en 5.1.5; Algemene verordening gegevensbescherming (AVG / GDPR): 1 passage(s), nog niet nagelezen; Cloud and AI Development Act (CADA, EU proposal): 1 passage(s), nog niet nagelezen; Toetsingsinstrument Soevereiniteit Clouddiensten (DICTU): 1 passage(s), nog niet nagelezen; Digital Operational Resilience Act (DORA): 1 passage(s), nog niet nagelezen; European Cloud Sovereignty Framework (SEAL levels): 1 passage(s), nog niet nagelezen; EuroStack: A Proposed Framework for a 'Buy European' Regulation of Strategic Digital Procurement: 1 passage(s), nog niet nagelezen; GEMMA (Gemeentelijke Model Architectuur): 2 passage(s), nog niet nagelezen; Proportioneel Leveranciers- en Contractmanagement (PLC), IBD: 1 passage(s), nog niet nagelezen; Rijksbreed cloudbeleid (revision of 3 July 2026): 1 passage(s), nog niet nagelezen; Handreiking Maatregelen- en bewijsvoering Digitale Soevereiniteit (SVB, hackathonversie): 5 passage(s), nog niet nagelezen; De route naar digitale autonomie (position paper ACM, AFM, AP, DNB and RDI): 1 passage(s), nog niet nagelezen

### Subverwerkers en keten inzichtelijk, wijzigingen melden  `B-SUBVERWERKERS` · V1 Wie kan erbij?

> Opdrachtnemer levert een volledig overzicht van subverwerkers en onderaannemers die toegang hebben tot gegevens of systemen, met hun rol, locatie en het recht waaronder zij vallen. Wijzigingen meldt hij vooraf; opdrachtgever kan bezwaar maken.

**Waarom:** Wie erbij kan, gaat verder dan je contractpartij (VNG S03, S09; AVG art. 28 lid 2).

**Bronnen:** Handreiking Cloud, bijlage 10, S03; Handreiking Cloud, bijlage 10, S09; Baseline Informatiebeveiliging Overheid 2 (BIO2): 2 passage(s), nog niet nagelezen; Cloud and AI Development Act (CADA, EU proposal): 1 passage(s), nog niet nagelezen; Toetsingsinstrument Soevereiniteit Clouddiensten (DICTU): 1 passage(s), nog niet nagelezen; European Cloud Sovereignty Framework (SEAL levels): 3 passage(s), nog niet nagelezen; GEMMA (Gemeentelijke Model Architectuur): 2 passage(s), nog niet nagelezen; Handreiking Cloud: 1 passage(s), nog niet nagelezen; Proportioneel Leveranciers- en Contractmanagement (PLC), IBD: 2 passage(s), nog niet nagelezen; Handreiking Maatregelen- en bewijsvoering Digitale Soevereiniteit (SVB, hackathonversie): 5 passage(s), nog niet nagelezen

### Toegang van de leverancier beperkt, gelogd en inzichtelijk  `B-BEHEERTOEGANG` · V1 Wie kan erbij?

> Toegang van opdrachtnemer tot gegevens en systemen van opdrachtgever is beperkt tot wat nodig is, persoonsgebonden, met sterke authenticatie, en wordt gelogd. Opdrachtgever kan de toegangslogs inzien.

**Waarom:** Wie erbij kan, moet je kunnen zien (VNG S04, G23; SVB-checklist profiel B, O2).

**Bronnen:** Handreiking Cloud, bijlage 10, S04; Checklists soevereiniteit Profiel A, B en C (SVB, concept), checklist profiel B, O2 Privileged access tot infrastructuurbeheer (PAM/PIM); Toetsingsinstrument Soevereiniteit Clouddiensten (DICTU): 2 passage(s), nog niet nagelezen; European Cloud Sovereignty Framework (SEAL levels): 2 passage(s), nog niet nagelezen; Handreiking Cloud: 3 passage(s), nog niet nagelezen; Proportioneel Leveranciers- en Contractmanagement (PLC), IBD: 2 passage(s), nog niet nagelezen; Handreiking Maatregelen- en bewijsvoering Digitale Soevereiniteit (SVB, hackathonversie): 7 passage(s), nog niet nagelezen

### Inschrijver legt de jurisdictie per schakel in de keten vast  `B-JURISDICTIE-INFO` · V2 Onder welk recht, en bij wie ligt de zeggenschap?

> De inschrijver geeft per schakel in de keten (eigen organisatie, moeder, hosting, platform, support) aan onder welk recht die valt, welke wetgeving van buiten de EU toegang tot gegevens kan afdwingen, en of die wetgeving verplicht kwetsbaarheden te melden aan autoriteiten van buiten de EU voordat ze bekend zijn.

**Waarom:** Je kunt het jurisdictierisico alleen wegen als je het kent (SVB-voorvraag J). Het is informatie, geen uitsluitingsgrond.

**Bronnen:** Checklists soevereiniteit Profiel A, B en C (SVB, concept), Voorvraag J, jurisdictie en zeggenschap; Cloud and AI Development Act (CADA, EU proposal): 1 passage(s), nog niet nagelezen; European Cloud Sovereignty Framework (SEAL levels): 4 passage(s), nog niet nagelezen; GEMMA (Gemeentelijke Model Architectuur): 1 passage(s), nog niet nagelezen; Handreiking Maatregelen- en bewijsvoering Digitale Soevereiniteit (SVB, hackathonversie): 1 passage(s), nog niet nagelezen

### Volledige export in een open formaat, op elk moment  `B-EXPORT` · V4 Kun je weg?

> Opdrachtgever kan op elk moment, zonder extra kosten, al zijn gegevens inclusief metadata exporteren in een gedocumenteerd, open en machineleesbaar formaat.

**Waarom:** Zonder export kun je niet weg, ook niet bij software die bij jou draait (VNG G07; DICTU 5.3.1). De gegevens zijn van de gemeente.

**Bronnen:** Handreiking Cloud, bijlage 10, G07; Archiefwet: 1 passage(s), nog niet nagelezen; Toetsingsinstrument Soevereiniteit Clouddiensten (DICTU): 1 passage(s), nog niet nagelezen; Digital Operational Resilience Act (DORA): 1 passage(s), nog niet nagelezen; Handreiking Cloud: 5 passage(s), nog niet nagelezen; Handreiking Maatregelen- en bewijsvoering Digitale Soevereiniteit (SVB, hackathonversie): 2 passage(s), nog niet nagelezen; Wet open overheid (Woo): 1 passage(s), nog niet nagelezen

### Open standaarden en interoperabiliteit  `B-STANDAARDEN` · V4 Kun je weg?

> De oplossing ondersteunt de open standaarden die voor dit domein gelden (pas-toe-of-leg-uit-lijst van het Forum Standaardisatie) en biedt gedocumenteerde koppelvlakken zonder extra licentie.

**Waarom:** Open standaarden maken overstappen en koppelen mogelijk; ze verminderen lock-in.

**Bronnen:** European Cloud Sovereignty Framework (SEAL levels): 1 passage(s), nog niet nagelezen; EuroStack: A Proposed Framework for a 'Buy European' Regulation of Strategic Digital Procurement: 1 passage(s), nog niet nagelezen; GEMMA (Gemeentelijke Model Architectuur): 1 passage(s), nog niet nagelezen; Handreiking Cloud: 2 passage(s), nog niet nagelezen; NORA (Nederlandse Overheid Referentie Architectuur): 2 passage(s), nog niet nagelezen; Handreiking Maatregelen- en bewijsvoering Digitale Soevereiniteit (SVB, hackathonversie): 2 passage(s), nog niet nagelezen; De route naar digitale autonomie (position paper ACM, AFM, AP, DNB and RDI): 1 passage(s), nog niet nagelezen; VNG position paper Digitale autonomie: 1 passage(s), nog niet nagelezen

### Gegevens per deelnemer gescheiden en apart over te dragen  `B-GEZAMENLIJK` · V4 Kun je weg?

> De gegevens van iedere deelnemende organisatie zijn logisch gescheiden en kunnen per deelnemer afzonderlijk worden geëxporteerd en overgedragen, ook als één deelnemer eerder uitstapt.

**Waarom:** Elke deelnemer moet zelfstandig kunnen weggaan (VNG S01 en G07, per deelnemer).

**Bronnen:** Handreiking Cloud, bijlage 10, S01 en G07 (toegepast per deelnemer)

### Back-up en herstel, ook zonder de leverancier  `B-BACKUP` · V5 Kun je doordraaien?

> Opdrachtnemer geeft inzicht in back-up en herstel (frequentie, locatie, hersteltijd) en toont herstel periodiek aan.

**Waarom:** Merkbare gevolgen: je wilt weten dat herstel werkt (VNG G32).

**Bronnen:** Handreiking Cloud, bijlage 10, G32; Handreiking Cloud, bijlage 10, G35; Digital Operational Resilience Act (DORA): 1 passage(s), nog niet nagelezen; GEMMA (Gemeentelijke Model Architectuur): 1 passage(s), nog niet nagelezen; Handreiking Cloud: 7 passage(s), nog niet nagelezen; Proportioneel Leveranciers- en Contractmanagement (PLC), IBD: 1 passage(s), nog niet nagelezen; Handreiking Maatregelen- en bewijsvoering Digitale Soevereiniteit (SVB, hackathonversie): 2 passage(s), nog niet nagelezen; De route naar digitale autonomie (position paper ACM, AFM, AP, DNB and RDI): 1 passage(s), nog niet nagelezen

## Gunningscriteria

_Waarop je inschrijvingen onderscheidt; geen knock-out._

### Beheer met toegang tot gegevens vanuit de EER, onder EU-recht  `B-BEHEER-EER` · V1 Wie kan erbij? V2 Onder welk recht, en bij wie ligt de zeggenschap?

> Gunningscriterium: in welke mate is het beheer met toegang tot gegevens georganiseerd vanuit de EER en onder EU-recht? Beoordeeld op het ontwerp, met een schaal (vgl. DICTU 5.4.2).

**Waarom:** Op SEAL-2 is dit een wens: gunningscriterium in plaats van eis.

**Bronnen:** Toetsingsinstrument Soevereiniteit Clouddiensten (DICTU), 5.4.2, functioneel geherformuleerd (zie bronnen/regels-informatie-naar-eis.md, herkomstladder, trede 1); Toetsingsinstrument Soevereiniteit Clouddiensten (DICTU), 5.4.2 Exclusief Europees personeel (niveau 3 tot 5); Cloud and AI Development Act (CADA, EU proposal): 2 passage(s), nog niet nagelezen; Toetsingsinstrument Soevereiniteit Clouddiensten (DICTU): 1 passage(s), nog niet nagelezen; European Cloud Sovereignty Framework (SEAL levels): 2 passage(s), nog niet nagelezen; EuroStack: A Proposed Framework for a 'Buy European' Regulation of Strategic Digital Procurement: 1 passage(s), nog niet nagelezen; GEMMA (Gemeentelijke Model Architectuur): 1 passage(s), nog niet nagelezen; Handreiking Maatregelen- en bewijsvoering Digitale Soevereiniteit (SVB, hackathonversie): 4 passage(s), nog niet nagelezen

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

### Verzoeken van buitenlandse autoriteiten melden en aanvechten  `B-VORDERINGEN` · V1 Wie kan erbij? V2 Onder welk recht, en bij wie ligt de zeggenschap?

> Opdrachtnemer meldt ieder verzoek of bevel van een autoriteit buiten de EU om gegevens van opdrachtgever te verstrekken direct aan opdrachtgever (tenzij dat wettelijk verboden is), toetst het aan het EU-recht, vecht het aan waar mogelijk en verstrekt niet meer dan strikt nodig. Hij neemt redelijke technische, juridische en organisatorische maatregelen om onrechtmatige toegang te voorkomen (Data Act art. 32).

**Waarom:** Geldt voor elke leverancier, ook een Europese (trede 2 van de herkomstladder): het is functioneel en dus geen herkomsteis. Voor clouddiensten is het een wettelijke plicht (Data Act art. 32).

**Bronnen:** Toetsingsinstrument Soevereiniteit Clouddiensten (DICTU), 5.2.3 Juridische toegangsbeveiliging (niveau 3 en 4); Cloud and AI Development Act (CADA, EU proposal): 1 passage(s), nog niet nagelezen; Data Act (EU): 1 passage(s), nog niet nagelezen; Toetsingsinstrument Soevereiniteit Clouddiensten (DICTU): 1 passage(s), nog niet nagelezen; European Cloud Sovereignty Framework (SEAL levels): 1 passage(s), nog niet nagelezen; GEMMA (Gemeentelijke Model Architectuur): 1 passage(s), nog niet nagelezen; Handreiking Cloud: 1 passage(s), nog niet nagelezen; Handreiking Maatregelen- en bewijsvoering Digitale Soevereiniteit (SVB, hackathonversie): 1 passage(s), nog niet nagelezen

### Auditrecht, ook door een onafhankelijke derde  `B-AUDIT` · V1 Wie kan erbij?

> Opdrachtgever heeft het recht de naleving van de soevereiniteitseisen (locatie, toegang, keten) te laten controleren door een onafhankelijke auditor, ook bij onderaannemers. Opdrachtnemer werkt mee en legt geen beperkingen op aan toezicht door derden.

**Waarom:** Zonder controle zijn de eisen over wie erbij kan niet te verifiëren (VNG G22, G24; IBD-basisset).

**Bronnen:** Baseline Informatiebeveiliging Overheid 2 (BIO2), BIO2 v1.3, overheidsmaatregel 5.20.04; vgl. GIBIT 2025 art. 28.3 en IBD GIBIT-activeringstemplates PLC v1.0, brief D; Proportioneel Leveranciers- en Contractmanagement (PLC), IBD, Register leveranciersclassificatie PLC v1.0, legenda (ketenpositie, borgingsniveau 3); GIBIT-activeringstemplates PLC v1.0, brief D; Baseline Informatiebeveiliging Overheid 2 (BIO2): 1 passage(s), nog niet nagelezen; Digital Operational Resilience Act (DORA): 1 passage(s), nog niet nagelezen; European Cloud Sovereignty Framework (SEAL levels): 2 passage(s), nog niet nagelezen; Handreiking Cloud: 3 passage(s), nog niet nagelezen; Proportioneel Leveranciers- en Contractmanagement (PLC), IBD: 3 passage(s), nog niet nagelezen; Handreiking Maatregelen- en bewijsvoering Digitale Soevereiniteit (SVB, hackathonversie): 1 passage(s), nog niet nagelezen

### Overname of wijziging van zeggenschap melden, met recht op beëindiging  `B-OVERNAME` · V2 Onder welk recht, en bij wie ligt de zeggenschap?

> Opdrachtnemer meldt een voorgenomen overname of wijziging in zeggenschap (ook van zijn moeder of een kritieke onderaannemer) vooraf. Als daardoor de soevereiniteitseisen niet meer worden nageleefd of het risico op toegang onder niet-EU-recht toeneemt, mag opdrachtgever de overeenkomst beëindigen en de exitregeling inroepen.

**Waarom:** Een overname kan de jurisdictie van de leverancier van de ene op de andere dag veranderen (GIBIT art. 26; VNG G12). Geldt voor elk dienstmodel: ook support op licenties kan wegvallen.

**GIBIT:** art. 26 (Overname van onderneming) regelt dit deels: verklaar het van toepassing en vul aan.

**Bronnen:** GIBIT (Gemeentelijke Inkoopvoorwaarden bij IT), GIBIT 2025, art. 26.1; Baseline Informatiebeveiliging Overheid 2 (BIO2): 1 passage(s), nog niet nagelezen; Toetsingsinstrument Soevereiniteit Clouddiensten (DICTU): 2 passage(s), nog niet nagelezen; Digital Operational Resilience Act (DORA): 1 passage(s), nog niet nagelezen; European Cloud Sovereignty Framework (SEAL levels): 1 passage(s), nog niet nagelezen; Handreiking Cloud: 1 passage(s), nog niet nagelezen; Proportioneel Leveranciers- en Contractmanagement (PLC), IBD: 2 passage(s), nog niet nagelezen; Handreiking Maatregelen- en bewijsvoering Digitale Soevereiniteit (SVB, hackathonversie): 6 passage(s), nog niet nagelezen

### Nederlands recht en Nederlandse rechter  `B-RECHT` · V2 Onder welk recht, en bij wie ligt de zeggenschap?

> Op de overeenkomst is Nederlands recht van toepassing; geschillen worden voorgelegd aan de bevoegde Nederlandse rechter. Algemene voorwaarden van opdrachtnemer zijn niet van toepassing.

**Waarom:** Het recht van het contract bepaalt waar je je recht haalt (DICTU 5.1.3). Standaard bij iedere aanbesteding, maar bij leveranciersvoorwaarden van buiten de EU geen vanzelfsprekendheid.

**Bronnen:** Baseline Informatiebeveiliging Overheid 2 (BIO2): 1 passage(s), nog niet nagelezen; Toetsingsinstrument Soevereiniteit Clouddiensten (DICTU): 1 passage(s), nog niet nagelezen; European Cloud Sovereignty Framework (SEAL levels): 1 passage(s), nog niet nagelezen

### Exitplan en exitondersteuning  `B-EXIT` · V4 Kun je weg?

> Opdrachtnemer levert een exitplan (gegevens, migratie, verwijdering met bewijs) en ondersteunt bij beëindiging de overstap naar opdrachtgever of een opvolger tegen vooraf afgesproken tarieven.

**Waarom:** De leverancier heeft je gegevens: zonder exitplan kun je niet weg (VNG G09).

**GIBIT:** art. 29 (Exit-plan, overstap, beperkte voortzetting) regelt dit deels: verklaar het van toepassing en vul aan.

**Bronnen:** Handreiking Cloud, bijlage 10, G09; Baseline Informatiebeveiliging Overheid 2 (BIO2), BIO2 v1.3, overheidsmaatregel 5.20.06; Proportioneel Leveranciers- en Contractmanagement (PLC), IBD, Contracteisen PLC, §6.3 borgingsniveau 3; Introductie PLC, §9.4.1 en tabel 6; Baseline Informatiebeveiliging Overheid 2 (BIO2): 1 passage(s), nog niet nagelezen; Toetsingsinstrument Soevereiniteit Clouddiensten (DICTU): 1 passage(s), nog niet nagelezen; Digital Operational Resilience Act (DORA): 1 passage(s), nog niet nagelezen; European Cloud Sovereignty Framework (SEAL levels): 2 passage(s), nog niet nagelezen; GEMMA (Gemeentelijke Model Architectuur): 3 passage(s), nog niet nagelezen; Handreiking Cloud: 3 passage(s), nog niet nagelezen; Proportioneel Leveranciers- en Contractmanagement (PLC), IBD: 2 passage(s), nog niet nagelezen; Rijksbreed cloudbeleid (revision of 3 July 2026): 1 passage(s), nog niet nagelezen; Handreiking Maatregelen- en bewijsvoering Digitale Soevereiniteit (SVB, hackathonversie): 10 passage(s), nog niet nagelezen; De route naar digitale autonomie (position paper ACM, AFM, AP, DNB and RDI): 2 passage(s), nog niet nagelezen; VNG position paper Digitale autonomie: 1 passage(s), nog niet nagelezen

### Overstapvoorwaarden volgens de Data Act  `B-OVERSTAP-DATAACT` · V4 Kun je weg?

> De overeenkomst bevat de overstapvoorwaarden van Data Act art. 25: opzegtermijn van ten hoogste twee maanden, een overgangsperiode van ten minste 30 dagen, volledige overdracht van exporteerbare gegevens en digitale activa, en afbouw van overstapkosten.

**Waarom:** Wettelijke plicht voor gegevensverwerkingsdiensten. GIBIT art. 29 dekt de minimumtermijnen niet volledig.

**Bronnen:** Data Act (EU), art. 25 lid 1 en lid 2 onder d, e en g

### Dienst blijft draaien tijdens de exit  `B-EXIT-CONTINUITEIT` · V4 Kun je weg? V5 Kun je doordraaien?

> Tijdens de exitperiode levert opdrachtnemer de dienst ongewijzigd door, zonder de toegang tot gegevens te beperken, tot de overdracht is afgerond.

**Waarom:** Anders kan de leverancier de exit gebruiken als drukmiddel (VNG S05).

**Bronnen:** Handreiking Cloud, bijlage 10, S05; Digital Operational Resilience Act (DORA): 1 passage(s), nog niet nagelezen; Handreiking Maatregelen- en bewijsvoering Digitale Soevereiniteit (SVB, hackathonversie): 1 passage(s), nog niet nagelezen

### Continuïteit bij faillissement of stoppen van de leverancier  `B-FAILLISSEMENT` · V5 Kun je doordraaien?

> Bij faillissement, surseance of het stoppen van de dienst heeft opdrachtgever recht op zijn gegevens en op voortzetting gedurende een overgangsperiode.

**Waarom:** Als de leverancier wegvalt, moet je bij je gegevens kunnen.

**GIBIT:** art. 39 (Waarborgen continuïteit) regelt dit deels: verklaar het van toepassing en vul aan.

**Bronnen:** GIBIT (Gemeentelijke Inkoopvoorwaarden bij IT), GIBIT 2025, art. 39 (Waarborgen continuïteit); vgl. VNG bijlage 10, S10 (escrow); Digital Operational Resilience Act (DORA): 1 passage(s), nog niet nagelezen; Handreiking Maatregelen- en bewijsvoering Digitale Soevereiniteit (SVB, hackathonversie): 1 passage(s), nog niet nagelezen

## Overwogen en niet nodig

- Beheeromgeving (control plane) en support in de EER: Bij SaaS zonder hoog risico valt dit onder de datalocatie; bij licenties is er geen beheeromgeving bij de leverancier.
- Softwarestuklijst (SBOM) en afhankelijkheden: Bij een dienst zonder hoog risico draagt de leverancier de zorg voor zijn componenten; de keten zie je via de subverwerkers.
- Bij een reseller: eisen bij de maker of aanbieder: Je koopt rechtstreeks in.
- Sleutelbeheer: Zonder hoog risico of gerubriceerde gegevens is sleutelbeheer bij de leverancier aanvaardbaar.
- AI: geen training op je gegevens, bekende plaats van verwerking: Geen AI in de dienst.
- Gunningscriterium: bescherming tegen toegang onder niet-EU-recht: Zonder hoog risico weegt de meld- en betwistplicht voldoende.
- Periodieke heroverweging en informatie over alternatieven: Alleen nodig als je bij een hoog risico mogelijk kiest voor een aanbieder onder niet-EU-recht.
- Inrichting en configuratie overdraagbaar: Weinig inrichting, of licenties zonder toegang.
- Escrow of broncode bij faillissement of stoppen: Geen maatwerk dat verloren gaat, genoeg alternatieven, of geen ernstige gevolgen bij uitval.
- Gegevens van apparaten toegankelijk voor opdrachtgever: Geen apparaten in de scope.
- Gunningscriterium: portabiliteit en lock-in: Bij genoeg alternatieven en zonder hoog risico volstaan de eisen.
- Vóór publicatie: spreiding over leveranciers of percelen overwegen: Geen kritiek proces met weinig alternatieven.
- Beveiligingsupdates gedurende een vaste ondersteuningstermijn: Bij een dienst (SaaS, platform, beheer) houdt de leverancier de software zelf bij; dat valt onder de dienstafspraken.
- Geen uitschakeling op afstand: Bij SaaS en beheer draait de dienst bij de leverancier: daar dekken het noodscenario en de exit dit risico. Zonder hoog risico of kritiek proces is de eis niet proportioneel.
- Uitwijk naar een tweede locatie: Uitwijk alleen bij hoge gevolgen of een kritiek proces (proportionaliteit).
- Noodscenario: de dienst valt plotseling weg (sanctie, stopzetting): Alleen nodig als een buitenlandse overheid de dienst kan stoppen en uitval ernstig is.
- Gunningscriterium: continuïteit en herstel: Alleen bij hoge gevolgen van uitval.
- Vóór publicatie: e-mail en documenten in de publieke cloud (rijksdienst): Alleen voor de rijksdienst, bij e-mail of documentopslag als clouddienst.

## Antwoorden waarop dit advies rust

- SEAL-niveau (vooraf bepaald): SEAL-2
- Voor wat voor organisatie koop je in? **Gemeente, provincie, waterschap of andere decentrale overheid (ook een samenwerkingsverband zoals een GGD)**
- Wat koop je in? **Software als dienst (SaaS): de leverancier draait de applicatie**
- Koop je via een tussenpartij (reseller) in plaats van rechtstreeks bij de maker of aanbieder? **nee**
- Draait de dienst (deels) bij een andere partij dan de leverancier, bijvoorbeeld een groot cloudplatform? **ja**
- Worden er persoonsgegevens verwerkt, ook in accounts, logbestanden of dossiers? **ja**
- Gaat het ook om bijzondere persoonsgegevens (gezondheid, strafrechtelijke gegevens) of BSN op grote schaal? **nee**
- Gaat het om gerubriceerde informatie (Departementaal Vertrouwelijk of hoger) of om gegevens die de nationale veiligheid raken? **nee**
- Is dit proces kritiek: een vitaal proces, het primaire proces van een essentiële entiteit, of (voor gemeenten) een proces op de IBD-lijst kritieke processen? **nee**
- Komen er volgens de marktverkenning aanbieders in aanmerking die (via moeder, platform of support) onder recht van buiten de EU vallen? **ja**
- Hoe erg is het als de dienst een werkdag niet beschikbaar is? **Hinderlijk: burgers of wettelijke termijnen merken het**
- Wordt er veel ingericht, geconfigureerd of maatwerk gebouwd dat je bij een overstap zou kwijtraken? **nee**
- Zijn er volgens de marktverkenning genoeg alternatieven om later over te stappen? **ja**
- Koop je samen met andere organisaties in? **ja**
- Zit er AI in de dienst die met je gegevens werkt (bijvoorbeeld een taalmodel of automatische beoordeling)? **nee**
- Koop je apparaten of sensoren die gegevens maken (camera's, sensoren, meters)? **nee**
- Gaat het om een basisregistratie (zoals BAG, BRP of BGT)? **ja**

## Bronnen van dit advies

- Handreiking Maatregelen- en bewijsvoering Digitale Soevereiniteit (SVB, hackathonversie): 52
- Handreiking Cloud: 38
- European Cloud Sovereignty Framework (SEAL levels): 21
- Proportioneel Leveranciers- en Contractmanagement (PLC), IBD: 17
- Toetsingsinstrument Soevereiniteit Clouddiensten (DICTU): 14
- GEMMA (Gemeentelijke Model Architectuur): 13
- Rijksbreed cloudbeleid (revision of 3 July 2026): 10
- Cloud and AI Development Act (CADA, EU proposal): 9
- Baseline Informatiebeveiliging Overheid 2 (BIO2): 9
- Digital Operational Resilience Act (DORA): 8
- De route naar digitale autonomie (position paper ACM, AFM, AP, DNB and RDI): 5
- Algemene verordening gegevensbescherming (AVG / GDPR): 3
- EuroStack: A Proposed Framework for a 'Buy European' Regulation of Strategic Digital Procurement: 3
- Data Act (EU): 2
- Checklists soevereiniteit Profiel A, B en C (SVB, concept): 2
- GIBIT (Gemeentelijke Inkoopvoorwaarden bij IT): 2
- NORA (Nederlandse Overheid Referentie Architectuur): 2
- VNG position paper Digitale autonomie: 2
- Algemene Beveiligingseisen voor Rijksoverheidsopdrachten (ABRO 2026): 1
- DPIA framework: 1
- Archiefwet: 1
- Wet open overheid (Woo): 1
