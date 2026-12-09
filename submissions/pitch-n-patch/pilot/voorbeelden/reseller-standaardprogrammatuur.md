# Soevereiniteit in de aanbesteding: Standaardprogrammatuur via een reseller, GGD Hollands Noorden

**SEAL-2** · 1 nagelezen eisen en gunningscriteria, plus 0 kandidaten uit de bronnen (van 139 op dit niveau); 0 via de GIBIT, 10 open vragen.

## 1. Vóór publicatie: zelf regelen

_Wat de organisatie zelf moet uitzoeken of vastleggen voordat de aanbesteding de markt op gaat._

- **Uitzoeken:** Verwerkt de dienst persoonsgegevens? Denk ook aan gebruikersaccounts, dossiers, notities en logbestanden.  
  Bij persoonsgegevens is de leverancier verwerker. De AVG verplicht dan een verwerkersovereenkomst. Hangt ervan af: `WET-AVG-01`, `WET-AVG-02`, `WET-AVG-04`

- **Uitzoeken:** Gaat het om gevoelige persoonsgegevens: medische gegevens, strafrechtelijke gegevens, of andere bijzondere categorieën?  
  Bij grootschalige verwerking daarvan is een DPIA verplicht, en vraag je de leverancier daaraan mee te werken. Hangt ervan af: `WET-AVG-03`

- **Uitzoeken:** Draait de leverancier de dienst in een eigen datacenter, of bij een ander bedrijf (bijvoorbeeld een grote cloudaanbieder)?  
  Een eis aan 'de leverancier' raakt de hoster niet vanzelf. Je moet dan ook naar de keten vragen. Hangt ervan af: `KETEN-01`

- **Uitzoeken:** Zit er AI in de dienst (bijvoorbeeld een taalmodel of automatische classificatie)?  
  Bij AI vraag je naar training op jouw gegevens, de plek waar de AI draait, en de AI-verordening. Hangt ervan af: `AI-01`

- **Uitzoeken:** Kan de leverancier, zijn moederbedrijf, een onderaannemer, het beheer of het support onder recht van een land buiten de EU/EER vallen?  
  Dan kan een buitenlandse autoriteit de leverancier verplichten gegevens te geven. De leverancier moet zulke verzoeken melden en aanvechten, en jij legt vast hoe je dit restrisico beoordeelt. Hangt ervan af: `JUR-02`

- **Uitzoeken:** Is dit proces kritiek of vitaal: staat het op de IBD-lijst van kritieke processen, of is het een vitaal proces onder de Wwke?  
  Voor kritieke processen raadt het rijksbrede cloudbeleid af om diensten af te nemen van een leverancier die onder recht buiten de EU valt. Dat weeg je dan zwaarder mee. Hangt ervan af: `KRIT-01`

- **Uitzoeken:** Welk basisbeveiligingsniveau (BBN) heeft het proces?  
  De VNG-handreiking kiest haar eisen per BBN: wat bij BBN1 een wens is, is bij BBN2 of BBN3 vereist. Ook stelt zij bij BBN2 en BBN3 extra voorwaarden aan diensten die niet onder EU-recht vallen. Het SEAL-niveau is daar niet hetzelfde als. Hangt ervan af: `BBN-01`

- **Uitzoeken:** Neem je de GIBIT 2025 op als inkoopvoorwaarden?  
  Veel contractafspraken (exit, verwerkersovereenkomst, SBOM, overname) staan al in de GIBIT. Die hoef je niet opnieuw als eis te schrijven, alleen te activeren. Hangt ervan af: `GIBIT-NORM`

- **Uitzoeken:** Bestaat er een reëel alternatief als je van leverancier wilt wisselen?  
  Bij lage vervangbaarheid heb je extra borging nodig: escrow ook van configuraties en sleutels. Hangt ervan af: `LOOP-01`

- **Uitzoeken:** Kun je gegevens en configuratie eenvoudig meenemen naar een andere leverancier?  
  Bij lage portabiliteit wil je een uitgewerkt exitplan met datamigratie en export van de configuratie. Hangt ervan af: `AUT-01`

### RES-01 Bij een reseller liggen de eisen bij de softwaremaker en de hoster

> Vraag de reseller de voorwaarden van de producent te leveren, en beoordeel per nadere overeenkomst of het product een clouddienst is. Is dat zo, stel de eisen voor dat dienstmodel dan aan de producent of de hoster, via de reseller.

Waarom: Een reseller verkoopt licenties en draait niets. Eisen over data, locatie, back-up en exit raken hem niet. De IBD noemt dit de ketenpositie.  
Aan: gemeente · Bron: _Proportioneel Leveranciers- en Contractmanagement (PLC), IBD, Classificatieproces PLC, §2.2 Ketenpositie · basis: referentie · ✓ nagelezen_

**Aanvullende kandidaat-eisen uit de bronnen (1, nog niet nagelezen)**

- _Eigen organisatie (geen eis aan de leverancier)_
  - `WET-CBW-01` Leverancier past in je zorgplicht voor de toeleveringsketen (Cyberbeveiligingswet (Cbw, Dutch implementation of NIS2))

## 2. Selectieleidraad: geschiktheid van de inschrijver

_Grenzen voor wat je van de inschrijver zelf vraagt, zodat je niet onnodig partijen uitsluit._

- Stel in beginsel geen omzeteis. Bij een raamovereenkomst geldt als grens driemaal de waarde van de specifieke opdrachten die gelijktijdig worden uitgevoerd; is die niet bekend, dan driemaal de waarde van de raamovereenkomst (**€ 42.000.000**). Reken met de eerste als dat kan. _Aanbestedingswet 2012 and Aanbestedingsbesluit, art. 2.90 lid 3 en lid 5 onder c en d · ✓ nagelezen_

- Vraag hoogstens één referentie per kerncompetentie, met een omvang van ten hoogste 60% van de opdrachtwaarde: **€ 8.400.000**. _Gids Proportionaliteit, 3e herziening, voorschrift 3.5 G · ✓ nagelezen_

## 3. Programma van Eisen

_Eisen waaraan de aangeboden dienst moet voldoen. De inschrijver toont dat aan bij de inschrijving._

### BEV-01 Informatiebeveiliging aantoonbaar

> De leverancier toont aan dat zijn informatiebeveiliging is ingericht volgens ISO/IEC 27001 of een gelijkwaardige norm.

Bewijs bij inschrijving: ISO/IEC 27001-certificaat met een passende scope.  
Ook goed: ISAE 3402 type II- of SOC 2-verklaring; of een onderbouwde eigen verklaring (IBD PLC: volstaat bij een lager borgingsniveau).  
Waarom: Vraag 'of gelijkwaardig' en accepteer ander bewijs. Een certificaat is voor een kleine leverancier duur; de Gids Proportionaliteit vraagt alternatieven toe te laten.  
Aan: dienstverlener · Bron: _GIBIT (Gemeentelijke Inkoopvoorwaarden bij IT), GIBIT 2025, art. 32 (Informatiebeveiliging) en art. 38 (Periodieke derdenverklaring); dit is het bewijs bij inschrijving, de GIBIT regelt de verplichting tijdens het contract · basis: contract · ✓ nagelezen_

## 4. Verantwoording voor het aanbestedingsdossier

_Wat je bewust niet vraagt, en waarom. Daarmee onderbouw je dat je eisen proportioneel zijn._

- `WET-BAG-01` Koppeling met de landelijke voorziening BAG: geldt alleen als wettelijke_registratie = bag (hier: geen)

- `WET-BAG-02` Wijzigingen binnen een werkdag doorgeven: geldt alleen als wettelijke_registratie = bag (hier: geen)

- `WET-DA-01` Overstapvoorwaarden in het contract: geldt alleen als dienstmodel = saas of paas of iaas (hier: licentie)

- `VNG-G07` Volledige data-export in een open formaat: geldt alleen als dienstmodel = saas of paas of iaas (hier: licentie)

- `VNG-G09` Exitplan vooraf geregeld: geldt alleen als dienstmodel = saas of paas of iaas (hier: licentie)

- `VNG-S05` Dienst blijft beschikbaar tijdens de exitfase: hoort niet bij SEAL-2 (wel bij SEAL-3, SEAL-4)

- `GEZ-01` Gegevens per deelnemer gescheiden en apart over te dragen: geldt alleen als gezamenlijke_inkoop = ja (hier: nee)

- `VNG-S03` Inzicht in subverwerkers en locaties: geldt alleen als dienstmodel = saas (hier: licentie)

- `VNG-S09` Wijzigingen in subverwerkers actief melden: hoort niet bij SEAL-2 (wel bij SEAL-3, SEAL-4)

- `VNG-G11` Data en dienstverlening onder EU-recht: hoort niet bij SEAL-2 (wel bij SEAL-3, SEAL-4)

- `VNG-G16` Niet-EU-leveranciers alleen als er geen alternatief is: hoort niet bij SEAL-2 (wel bij SEAL-3, SEAL-4)

- `VNG-G26` Continuïteit en incidentafhandeling met responstijden: geldt alleen als dienstmodel = saas of paas of iaas (hier: licentie)

- `VNG-G32` Inzicht in back-up en herstel: geldt alleen als dienstmodel = saas of paas of iaas (hier: licentie)

- `VNG-G35` Herstel aantoonbaar getest: geldt alleen als dienstmodel = saas of paas of iaas (hier: licentie)

- `VNG-G29` Geo-redundantie: hoort niet bij SEAL-2 (wel bij SEAL-3, SEAL-4)

- `GIBIT-39` Continuïteit bij faillissement van de leverancier: geldt alleen als dienstmodel = saas (hier: licentie)

- `GIBIT-25` Software Bill of Materials (SBOM): hoort niet bij SEAL-2 (wel bij SEAL-3, SEAL-4)

- `GIBIT-26` Overname van de leverancier: hoort niet bij SEAL-2 (wel bij SEAL-3, SEAL-4)

- `VNG-S04` Toegang van de leverancier beperkt, gecontroleerd en gelogd: geldt alleen als beheertoegang_leverancier = ja (hier: nee)

- `SVB-O2` Privileged access tot infrastructuurbeheer (PAM/PIM): hoort niet bij SEAL-2 (wel bij SEAL-3, SEAL-4)

- `EMVI-2` Gunningscriterium: portabiliteit en lock-in: geldt alleen als dienstmodel = saas of paas of iaas (hier: licentie)

- `EMVI-6` Gunningscriterium: continuïteit en herstel: hoort niet bij SEAL-2 (wel bij SEAL-3, SEAL-4)

- `VNG-P01` Infrastructure as Code: geldt alleen als dienstmodel = paas of iaas (hier: licentie)

- `LOC-01` Gegevens aantoonbaar binnen de EER: geldt alleen als dienstmodel = saas of paas of iaas (hier: licentie)

- `KEY-01` Gunningscriterium: wie beheert de sleutels: hoort niet bij SEAL-2 (wel bij SEAL-3, SEAL-4)

- `ABRO-01` Gerubriceerde gegevens blijven in Nederland of de EER: hoort niet bij SEAL-2 (wel bij SEAL-3, SEAL-4)

- `ABRO-02` Sleutelbeheer door de gemeente of een derde partij: hoort niet bij SEAL-2 (wel bij SEAL-3, SEAL-4)

- `JUR-01` Verzoeken van autoriteiten buiten de EU melden en aanvechten: hoort niet bij SEAL-2 (wel bij SEAL-3, SEAL-4)

- `PERS-01` Beheer met toegang tot gegevens vanuit de EER en onder EU-recht: hoort niet bij SEAL-2 (wel bij SEAL-3, SEAL-4)

- `PERS-02` Gunningscriterium: Europees beheerpersoneel: hoort niet bij SEAL-2 (wel bij SEAL-3, SEAL-4)

- `BIO-EXIT` Exitstrategie in elk contract: geldt alleen als rol_leverancier = dienstverlener of softwaremaker (hier: reseller)

- `AUDIT-01` Periodiek auditrecht, ook zonder aanleiding: geldt alleen als rol_leverancier = dienstverlener of softwaremaker (hier: reseller)

- `AUDIT-02` Auditrecht per kwartaal bij toegang tot een bronsysteem of het BSN: geldt alleen als bronsysteem_toegang = ja (hier: nee)

- `FUNC-01` Nieuwe functies met gegevensdeling staan standaard uit: geldt alleen als dienstmodel = saas (hier: licentie)

- `AUT-02` Escrow ook van configuraties en sleutels: hoort niet bij SEAL-2 (wel bij SEAL-3, SEAL-4)

- `APP-01` Gegevens van verbonden apparaten toegankelijk voor de gemeente: geldt alleen als verbonden_apparaten = ja (hier: nee)

- 201 kandidaat-eisen uit de bronnen passen niet bij dit niveau of deze scope.

## Bronnen van dit advies

- **GIBIT (Gemeentelijke Inkoopvoorwaarden bij IT)**: 1 nagelezen
- **Proportioneel Leveranciers- en Contractmanagement (PLC), IBD**: 1 nagelezen
- **Cyberbeveiligingswet (Cbw, Dutch implementation of NIS2)**: 1 kandidaat
- **Aanbestedingswet 2012 and Aanbestedingsbesluit**: 1 regel(s)
- **Gids Proportionaliteit, 3e herziening**: 1 regel(s)

Ook geraadpleegd, zonder bijdrage aan dit advies:

- Handreiking Cloud (eisen): Bijlage 10 (59 eisen, met BBN-selectie per niveau) en bijlage 11 (EMVI). De belangrijkste bron voor gemeenten.
- Handreiking Maatregelen- en bewijsvoering Digitale Soevereiniteit (SVB, hackathonversie) (eisen): 113 maatregelen per profiel A/B/C, via data/svb-maatregelen.yaml; 4 organisatiespecifieke overgeslagen.
- Handreiking Soevereiniteitsprofielen (SVB, hackathonversie) (regels): Koppeling profiel A/B/C aan SEAL-2/3/4 (§2.4.1, indicatief), stelknoppen en workloadfamilies.
- Checklists soevereiniteit Profiel A, B en C (SVB, concept) (onderliggend): De checklistcriteria overlappen met de maatregelen; de structuur kern/verdieping/signaal is nog niet als regel gebruikt.
- ATLAS (Assessment Tool voor Leveranciers, Autonomie en Soevereiniteit), SVB (onderliggend): Bron van data/svb-maatregelen.yaml.
- BIO2 kritieke processen gemeenten (IBD) (achtergrond): Lijst van kritieke processen met RTO/RPO: bruikbaar om de vraag naar continuïteit te onderbouwen; nog niet als vraag uitgewerkt.
- Toetsingsinstrument Soevereiniteit Clouddiensten (DICTU) (eisen): 15 criteria met schaal 1-5: functionele criteria als eis (SEAL-4) of wens; herkomstcriteria alleen als gunningscriterium.
- European Cloud Sovereignty Framework (SEAL levels) (regels): Definitie van SEAL-0 t/m 4 en de soevereiniteitsdoelen SOV-1 t/m 8; geeft geen eisteksten. Onderliggend bij SVB-maatregelen.
- Algemene verordening gegevensbescherming (AVG / GDPR) (wet): Art. 28 (verwerker), art. 35 (DPIA), art. 44 (doorgifte).
- Uitvoeringswet Algemene verordening gegevensbescherming (UAVG) (achtergrond): Geen aanvullende eis voor de inkoop gevonden boven op de AVG.
- Data Act (EU) (wet): Art. 25 (overstapvoorwaarden) en art. 32 (internationale overheidstoegang).
- Wet basisregistratie adressen en gebouwen (Wet BAG) (wet): Art. 31 jo. 17: aansluiting op de landelijke voorziening, termijn van een werkdag.
- Archiefwet (wet): Art. 3: archiefbescheiden goed, geordend en toegankelijk bewaren.
- NIS2 directive (EU) 2022/2555 (onderliggend): Omgezet in de Cbw; via de Cbw toegepast.
- Wet weerbaarheid kritieke entiteiten (Wwke, Dutch implementation of the EU CER directive) (onderliggend): Geldt alleen voor aangewezen kritieke entiteiten; via SVB-maatregelen (wettelijk/anticiperend).
- Critical Entities Resilience directive (EU) 2022/2557 (onderliggend): Omgezet in de Wwke.
- Baseline Informatiebeveiliging Overheid 2 (BIO2) (onderliggend): Onderliggend bij SVB- en IBD-eisen (o.a. 5.14, 5.17, 8.08, 8.13, 8.15), en direct bron van BIO-EXIT (5.20.06) en AUDIT-01 (5.20.04). Het document zelf moet handmatig worden gedownload.
- Rijksbrede handreiking IT-sourcing (BZK) (onderliggend): Onderliggend bij 15 SVB-maatregelen; de leveringsvormen staan in bronnen/dimensies.md. Nog niet direct als eisen opgenomen.
- Algemene Beveiligingseisen voor Rijksoverheidsopdrachten (ABRO 2026) (onderliggend): Onderliggend bij 15 SVB-maatregelen. De ABRO geldt voor rijksopdrachten, niet direct voor gemeenten.
- EuroStack: A Proposed Framework for a 'Buy European' Regulation of Strategic Digital Procurement (onderliggend): Onderliggend bij SVB-maatregelen (verzwarend) en de basis van het DICTU-instrument.
- Directive 2014/24/EU on public procurement (achtergrond): Omgezet in de Aanbestedingswet 2012.
- PIANOo: Aanbesteden en derde landen (regels): Herkomst van de leverancier nooit als knock-out: de kwaliteitscheck weigert zo'n eis.
- Rijksbreed cloudbeleid (revision of 3 July 2026) (achtergrond): Rijksbeleid; geen eisen voor gemeenten.
- De route naar digitale autonomie (position paper ACM, AFM, AP, DNB and RDI) (achtergrond): Visie van toezichthouders; geen eisen.
- VNG position paper Digitale autonomie (eisen): Positie van de VNG. Levert één eis (FUNC-01: nieuwe functies met gegevensdeling staan standaard uit) en de onderbouwing van de vraag naar de hoster.
- DPIA framework (achtergrond): Model DPIA Rijksdienst: genoemd bij de DPIA-eis (WET-AVG-03).
- GEMMA (Gemeentelijke Model Architectuur) (achtergrond): Architectuur; de S1-S4-indeling staat in de samenvatting van de Handreiking cloud.
- Quick scan soevereiniteit (Gemeente Venlo / VNG) (eisen): De quick scan zelf is niet uitgewerkt; de VNG-pagina waarop hij staat levert het aandachtspunt over korte looptijden (LOOP-01).
- HenT tender (Hosting en Technisch applicatiebeheer), gemeente Amsterdam (achtergrond): Casus (TenderNed); gebruikt als testcasus.
- PIANOo Expertisecentrum Aanbesteden (achtergrond): Algemene inkoopkennis.

Niet gebruikt: Kadernota bestuurlijke bandbreedtes digitale voorzieningenplaatsing (SVB, concept) (Alleen gedeeld via Alkemio; mag niet in de repository of de tool.); AI Act (EU) (Nog niet uitgewerkt; de AI-vraag gebruikt nu een SVB-maatregel.); Cyber Resilience Act (EU) (Nog niet uitgewerkt; de verplichtingen gelden gefaseerd. SBOM en CVD komen nu via de IBD en de GIBIT.); Digital Operational Resilience Act (DORA) (Geldt voor de financiële sector, niet voor gemeenten.); Wet open overheid (Woo) (Nog niet uitgewerkt.); Cloud and AI Development Act (CADA, EU proposal) (Voorstel van de Commissie, nog geen geldend recht.); Handreiking exitstrategie en tijdlijnen / technologierisico's (Niet openbaar gevonden; exit komt nu via VNG, IBD, GIBIT en Data Act.); VNG handreiking Eisen aan gemeentelijke cloudvoorzieningen (with PvE and award criteria, incl. PaaS / IaaS) (Nog niet uitgewerkt; overlapt naar verwachting met de Handreiking cloud.); NORA (Nederlandse Overheid Referentie Architectuur) (Architectuurkader; geen eisen voor deze tool.); Volwassenheidsmodel Digitale Autonomie (DACC) (Bonusvraag van de challenge; niet uitgewerkt.); Referentiekader digitale autonomie (BZK) (Niet uitgewerkt.); Requirement library of the DACC procurement-requirements tool (Lijst van tools; geen eisen.)

## Antwoorden waarop dit advies rust

- Wat koop je: software die de leverancier voor je draait (SaaS), een platform of infrastructuur, of alleen licenties? **licentie**
- Verwerkt de dienst persoonsgegevens? Denk ook aan gebruikersaccounts, dossiers, notities en logbestanden. **onbekend**
- Worden met deze dienst basisregistraties bijgehouden? Kies alles wat van toepassing is. **geen**
- Wat doet de partij die je contracteert: levert en draait zij de dienst, maakt zij de software, of verkoopt zij alleen door (reseller)? **reseller**
- Gaat het om gevoelige persoonsgegevens: medische gegevens, strafrechtelijke gegevens, of andere bijzondere categorieën? **onbekend**
- Krijgt de leverancier beheertoegang tot systemen of gegevens (bijvoorbeeld voor hosting, technisch beheer of support)? **nee**
- Sluit je een raamovereenkomst waaronder later losse opdrachten (nadere overeenkomsten) worden geplaatst? **ja**
- Koop je samen met andere organisaties in (bijvoorbeeld andere gemeenten of GGD's)? **nee**
- Neem je de GIBIT 2025 op als inkoopvoorwaarden? **onbekend**
- Hoe erg is het als de dienst een werkdag niet werkt? **midden**
- Zit er AI in de dienst (bijvoorbeeld een taalmodel of automatische classificatie)? **onbekend**
- Draait de leverancier de dienst in een eigen datacenter, of bij een ander bedrijf (bijvoorbeeld een grote cloudaanbieder)? **onbekend**
- Wat is de geraamde opdrachtwaarde in euro's, exclusief btw, over de hele looptijd? **14000000**
- Is dit proces kritiek of vitaal: staat het op de IBD-lijst van kritieke processen, of is het een vitaal proces onder de Wwke? **onbekend**
- Gaat het om gerubriceerde informatie of om gegevens die de nationale veiligheid raken? **onbekend**
- Kan de leverancier, zijn moederbedrijf, een onderaannemer, het beheer of het support onder recht van een land buiten de EU/EER vallen? **onbekend**
- Bestaat er een reëel alternatief als je van leverancier wilt wisselen? **onbekend**
- Kun je gegevens en configuratie eenvoudig meenemen naar een andere leverancier? **onbekend**
- Krijgt de leverancier directe toegang tot een bronsysteem (zoals een basisregistratie) of tot het BSN, of wordt de dienst een single point of failure? **nee**
- Welk basisbeveiligingsniveau (BBN) heeft het proces? **onbekend**
- Bevat de scope apparaten of sensoren die gegevens genereren (bijvoorbeeld camera's, verkeerssensoren of energiemeters)? **nee**

