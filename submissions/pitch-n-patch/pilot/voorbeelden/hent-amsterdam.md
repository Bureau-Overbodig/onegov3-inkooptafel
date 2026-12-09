# Soevereiniteit in de aanbesteding: HenT: hosting en technisch applicatiebeheer, Amsterdam

**SEAL-3** · 16 eisen in plaats van 30 op dit niveau, 0 via de GIBIT, 2 gunningscriteria, 3 open vragen.

## 1. Vóór publicatie: zelf regelen

_Wat de organisatie zelf moet uitzoeken of vastleggen voordat de aanbesteding de markt op gaat._

- **Uitzoeken:** Worden met deze dienst basisregistraties bijgehouden? Kies alles wat van toepassing is.  
  Voor een basisregistratie schrijft de wet voor hoe en hoe snel gegevens naar de landelijke voorziening gaan. Hangt ervan af: `WET-BAG-01`, `WET-BAG-02`

- **Uitzoeken:** Neem je de GIBIT 2025 op als inkoopvoorwaarden?  
  Veel contractafspraken (exit, verwerkersovereenkomst, SBOM, overname) staan al in de GIBIT. Die hoef je niet opnieuw als eis te schrijven, alleen te activeren. Hangt ervan af: `WET-AVG-01`, `WET-AVG-02`, `VNG-G09`, `GIBIT-25`, `GIBIT-26`

- **Uitzoeken:** Zit er AI in de dienst (bijvoorbeeld een taalmodel of automatische classificatie)?  
  Bij AI vraag je naar training op jouw gegevens, de plek waar de AI draait, en de AI-verordening. Hangt ervan af: `AI-01`

### VNG-G16 Niet-EU-leveranciers alleen als er geen alternatief is

> Niet als knock-out-eis opnemen. Weeg herkomst mee via EMVI3, of besluit vooraf, gemotiveerd in de aanbestedingsstukken, om ondernemers uit derde landen zonder handelsakkoord uit te sluiten.

Waarom: Een eis over de herkomst van de leverancier is juridisch gevoelig. Ondernemers uit landen met een handelsakkoord (GPA) hebben recht op gelijke toegang. Zie PIANOo, 'Aanbesteden en derde landen'.  
Aan: gemeente · Bron: _Handreiking Cloud, bijlage 10, G16 · basis: baseline · ✓ nagelezen_

## 2. Selectieleidraad: geschiktheid van de inschrijver

_Grenzen voor wat je van de inschrijver zelf vraagt, zodat je niet onnodig partijen uitsluit._

- Stel in beginsel geen omzeteis. Doe je het toch, motiveer dat dan zwaarwegend, en vraag ten hoogste driemaal de opdrachtwaarde: **€ 460.200.000**. _Aanbestedingswet 2012 and Aanbestedingsbesluit, art. 2.90 lid 3 en lid 5 · ✓ nagelezen_

- Vraag hoogstens één referentie per kerncompetentie, met een omvang van ten hoogste 60% van de opdrachtwaarde: **€ 92.040.000**. _Gids Proportionaliteit, 3e herziening, voorschrift 3.5 G · ✓ nagelezen_

## 3. Programma van Eisen

_Eisen waaraan de aangeboden dienst moet voldoen. De inschrijver toont dat aan bij de inschrijving._

### WET-AVG-03 DPIA vóór contractering, met medewerking van de leverancier

> De leverancier verleent de organisatie bijstand bij het uitvoeren van een gegevensbeschermingseffectbeoordeling (DPIA) en levert daarvoor de benodigde informatie over de verwerking, de beveiliging en de subverwerkers.

Bewijs bij inschrijving: Ingevulde informatie voor de DPIA (verwerkingen, locaties, beveiliging, subverwerkers).  
Waarom: De DPIA is een plicht van de organisatie zelf, en moet klaar zijn vóór de gunning. Van de leverancier vraag je de informatie die daarvoor nodig is. Gebruik bijvoorbeeld het Model DPIA Rijksdienst.  
Aan: dienstverlener · Bron: _Algemene verordening gegevensbescherming (AVG / GDPR), art. 35 lid 3 onder b (DPIA bij grootschalige verwerking van bijzondere categorieën); art. 28 lid 3 onder f (bijstand van de verwerker) · basis: wet · ✓ nagelezen_

### VNG-G07 Volledige data-export in een open formaat

> De gemeente kan op elk moment al haar gegevens exporteren, inclusief structuur en metadata, in een open en gedocumenteerd formaat.

Bewijs bij inschrijving: Beschrijving van de exportfunctie en het formaat.  
Kan ook als gunningscriterium: EMVI2 Portabiliteit en lock-in  
Waarom: Zonder volledige export kun je niet overstappen. Dit maakt de overstaprechten uit de Dataverordening praktisch uitvoerbaar.  
Aan: dienstverlener · Bron: _Handreiking Cloud, bijlage 10, G07 · basis: baseline · ✓ nagelezen_

### VNG-G11 Data en dienstverlening onder EU-recht

> Gegevens en dienstverlening vallen onder EU-recht, of onder een aantoonbaar gelijkwaardig beschermingsniveau.

Bewijs bij inschrijving: Beschrijving van de juridische structuur.  
Kan ook als gunningscriterium: EMVI3 Juridische soevereiniteit  
Waarom: Hoort bij SEAL-3: EU-recht is van toepassing en afdwingbaar.  
Aan: dienstverlener · Bron: _Handreiking Cloud, bijlage 10, G11 · basis: baseline · ✓ nagelezen_

### VNG-G32 Inzicht in back-up en herstel

> De leverancier beschrijft hoe back-up en herstel zijn ingericht: frequentie, bewaartermijn, locatie en hersteltijd.

Bewijs bij inschrijving: Beschrijving van back-up en herstel.  
Waarom: De gemeente moet weten hoeveel gegevens ze kwijt kan raken en hoe lang herstel duurt.  
Aan: dienstverlener · Bron: _Handreiking Cloud, bijlage 10, G32 · basis: baseline · ✓ nagelezen_

### VNG-G29 Geo-redundantie

> De dienst draait in ten minste twee geografisch gescheiden datacenters binnen de EU, met automatische uitwijk.

Bewijs bij inschrijving: Ontwerp voor noodherstel (DR).  
Waarom: Alleen nodig als een dag uitval niet acceptabel is. Anders is het duur en beperkt het de markt onnodig.  
Aan: dienstverlener · Bron: _Handreiking Cloud, bijlage 10, G29 · basis: baseline · ✓ nagelezen_

### BEV-01 Informatiebeveiliging aantoonbaar

> De leverancier toont aan dat zijn informatiebeveiliging is ingericht volgens ISO/IEC 27001 of een gelijkwaardige norm.

Bewijs bij inschrijving: ISO/IEC 27001-certificaat met een passende scope.  
Ook goed: ISAE 3402 type II- of SOC 2-verklaring; of een onderbouwde eigen verklaring (IBD PLC: volstaat bij een lager borgingsniveau).  
Waarom: Vraag 'of gelijkwaardig' en accepteer ander bewijs. Een certificaat is voor een kleine leverancier duur; de Gids Proportionaliteit vraagt alternatieven toe te laten.  
Aan: dienstverlener · Bron: _GIBIT (Gemeentelijke Inkoopvoorwaarden bij IT), GIBIT 2025, art. 32 (Informatiebeveiliging) en art. 38 (Periodieke derdenverklaring); dit is het bewijs bij inschrijving, de GIBIT regelt de verplichting tijdens het contract · basis: contract · ✓ nagelezen_

### SVB-O2 Privileged access tot infrastructuurbeheer (PAM/PIM)

> Beheeraccounts met verhoogde rechten worden beheerd via privileged access management: persoonsgebonden, tijdelijk toegekend, met sterke authenticatie, en alle handelingen worden gelogd.

Bewijs bij inschrijving: Beschrijving van de PAM-inrichting en een voorbeeld van de logging.  
Waarom: Bij hosting en technisch beheer heeft de leverancier de sleutels van het hele landschap. In de SVB-checklist is dit een aansluitverplichting voor het hele landschap. De toetspunten zijn nog niet door het team nagelezen.  
Aan: hoster · Bron: _Checklists soevereiniteit Profiel A, B en C (SVB, concept), checklist profiel B, O2 Privileged access tot infrastructuurbeheer (PAM/PIM) · basis: referentie · niet nagelezen_

### VNG-P01 Infrastructure as Code

> De infrastructuur is beschreven als code en kan daarmee opnieuw worden opgebouwd, ook bij een andere aanbieder.

Bewijs bij inschrijving: Voorbeeld van de IaC.  
Waarom: Alleen zinvol als je zelf een platform of infrastructuur afneemt.  
Aan: hoster · Bron: _Handreiking Cloud, bijlage 10, P01 · basis: baseline · ✓ nagelezen_

## 4. Gunningscriteria

_Hier kunnen inschrijvers zich onderscheiden. Je beoordeelt een plan of beschrijving; het is geen knock-out._

### EMVI-2 Gunningscriterium: portabiliteit en lock-in

> Beoordeeld worden: het gebruik van open standaarden, de volledigheid en bruikbaarheid van de data-export, en de reproduceerbaarheid van de dienst bij een andere aanbieder (score 1, 3 of 5).

Waarom: Beloont leveranciers die overstappen makkelijk maken, zonder iemand uit te sluiten.  
Aan: dienstverlener · Bron: _Handreiking Cloud, bijlage 11, EMVI2 · basis: baseline · ✓ nagelezen_

### EMVI-6 Gunningscriterium: continuïteit en herstel

> Beoordeeld worden: de continuïteitsarchitectuur, de herstelcapaciteit, en de testbaarheid en validatie daarvan (score 1, 3 of 5).

Waarom: Laat leveranciers laten zien hoe goed ze herstel geregeld hebben, in plaats van één oplossing voor te schrijven.  
Aan: dienstverlener · Bron: _Handreiking Cloud, bijlage 11, EMVI6 · basis: baseline · ✓ nagelezen_

## 5. Overeenkomst

_Bepalingen die in het contract komen. Wat al in de GIBIT staat, verklaar je van toepassing in plaats van het opnieuw te eisen._

### WET-AVG-01 Verwerkersovereenkomst

> De leverancier sluit een verwerkersovereenkomst die voldoet aan artikel 28 lid 3 AVG (bij voorkeur de standaard verwerkersovereenkomst gemeenten).

Of: GIBIT art. 31 (Verwerkersrelatie) van toepassing verklaren, als je de GIBIT gebruikt  
Waarom: Verwerkt een leverancier persoonsgegevens voor de gemeente, dan is een verwerkersovereenkomst wettelijk verplicht.  
Aan: dienstverlener · Bron: _Algemene verordening gegevensbescherming (AVG / GDPR), art. 28 lid 3 · basis: wet · ✓ nagelezen_

### WET-AVG-02 Subverwerkers alleen met toestemming

> De leverancier schakelt geen andere verwerker in zonder voorafgaande schriftelijke toestemming van de gemeente, en meldt voorgenomen wijzigingen.

Of: GIBIT art. 31 (Verwerkersrelatie, via de verwerkersovereenkomst) van toepassing verklaren, als je de GIBIT gebruikt  
Waarom: De gemeente moet weten wie er nog meer bij de persoonsgegevens kan, ook bij de hoster.  
Aan: dienstverlener · Bron: _Algemene verordening gegevensbescherming (AVG / GDPR), art. 28 lid 2 · basis: wet · ✓ nagelezen_

### WET-DA-01 Overstapvoorwaarden in het contract

> Het contract legt de overstaprechten schriftelijk vast, met ten minste: een opzegtermijn voor het starten van de overstap van hoogstens twee maanden; een volledige specificatie van de gegevens die worden overgedragen (ten minste alle exporteerbare data); en een termijn van ten minste 30 kalenderdagen om gegevens op te vragen na de overgangsperiode.

Waarom: De Dataverordening verplicht aanbieders van clouddiensten dit in het contract te zetten. De gemeente hoeft er niet om te onderhandelen, maar moet wel controleren dat het erin staat. Let op: GIBIT 2025 art. 29 regelt het exitplan en de overstap, maar noemt deze termijnen niet. Neem ze daarom ook bij gebruik van de GIBIT expliciet op.  
Aan: dienstverlener · Bron: _Data Act (EU), art. 25 lid 1 en lid 2 onder d, e en g · basis: wet · ✓ nagelezen_

### VNG-G09 Exitplan vooraf geregeld

> Exit en migratie zijn vooraf contractueel geregeld, inclusief ondersteuning door de leverancier.

Of: GIBIT art. 29 (Exit-plan, overstap, beperkte voortzetting) van toepassing verklaren, als je de GIBIT gebruikt  
Waarom: Een exitplan maak je bij het begin, niet als het misgaat.  
Aan: dienstverlener · Bron: _Handreiking Cloud, bijlage 10, G09 · basis: baseline · ✓ nagelezen_

### VNG-G26 Continuïteit en incidentafhandeling met responstijden

> Continuïteit en incidentafhandeling zijn contractueel geregeld, inclusief responstijden en hersteltijden.

Waarom: Basis voor elke dienst, en nodig om de wettelijke termijnen te halen.  
Aan: dienstverlener · Bron: _Handreiking Cloud, bijlage 10, G26 · basis: baseline · ✓ nagelezen_

### VNG-G35 Herstel aantoonbaar getest

> De leverancier test het herstel van de dienst ten minste jaarlijks en deelt de uitkomst met de gemeente.

Kan ook als gunningscriterium: EMVI6 Continuïteit en herstel  
Waarom: Een back-up die nooit is teruggezet, is een hoop, geen garantie.  
Aan: dienstverlener · Bron: _Handreiking Cloud, bijlage 10, G35 · basis: baseline · ✓ nagelezen_

### GIBIT-25 Software Bill of Materials (SBOM)

> De leverancier onderhoudt een SBOM van de geleverde software en stelt die kosteloos beschikbaar.

Of: GIBIT art. 25 (Software Bill of Materials) van toepassing verklaren, als je de GIBIT gebruikt  
Waarom: Laat zien welke onderdelen van derden in de software zitten, zodat je bij een kwetsbaarheid snel weet of je geraakt bent.  
Aan: softwaremaker · Bron: _GIBIT (Gemeentelijke Inkoopvoorwaarden bij IT), GIBIT 2025, art. 25 · basis: contract · ✓ nagelezen_

### GIBIT-26 Overname van de leverancier

> Na een overname van de leverancier blijft de leverancier aan alle contractuele eisen voldoen, en blijft de continuïteit geborgd.

Of: GIBIT art. 26 (Overname van onderneming) van toepassing verklaren, als je de GIBIT gebruikt  
Waarom: Een overname door een partij buiten de EU kan de afspraken over locatie en zeggenschap ongemerkt veranderen.  
Aan: dienstverlener · Bron: _GIBIT (Gemeentelijke Inkoopvoorwaarden bij IT), GIBIT 2025, art. 26.1 · basis: contract · ✓ nagelezen_

## 6. Verantwoording voor het aanbestedingsdossier

_Wat je bewust niet vraagt, en waarom. Daarmee onderbouw je dat je eisen proportioneel zijn._

- `VNG-S05` Dienst blijft beschikbaar tijdens de exitfase: geldt alleen als dienstmodel = saas (hier: iaas)

- `GEZ-01` Gegevens per deelnemer gescheiden en apart over te dragen: geldt alleen als gezamenlijke_inkoop = ja (hier: nee)

- `VNG-S03` Inzicht in subverwerkers en locaties: geldt alleen als dienstmodel = saas (hier: iaas)

- `VNG-S09` Wijzigingen in subverwerkers actief melden: geldt alleen als dienstmodel = saas (hier: iaas)

- `KETEN-01` Eisen gelden ook voor de hoster: geldt alleen als hosting_door_derde = ja (hier: nee)

- `RES-01` Bij een reseller liggen de eisen bij de softwaremaker en de hoster: geldt alleen als rol_leverancier = reseller (hier: dienstverlener)

- `GIBIT-39` Continuïteit bij faillissement van de leverancier: geldt alleen als dienstmodel = saas (hier: iaas)

- `VNG-S04` Toegang van de leverancier beperkt, gecontroleerd en gelogd: geldt alleen als dienstmodel = saas (hier: iaas)

## Antwoorden waarop dit advies rust

- Wat koop je: software die de leverancier voor je draait (SaaS), een platform of infrastructuur, of alleen licenties? **iaas**
- Verwerkt de dienst persoonsgegevens? Denk ook aan gebruikersaccounts, dossiers, notities en logbestanden. **ja**
- Worden met deze dienst basisregistraties bijgehouden? Kies alles wat van toepassing is. **onbekend**
- Wat doet de partij die je contracteert: levert en draait zij de dienst, maakt zij de software, of verkoopt zij alleen door (reseller)? **dienstverlener**
- Gaat het om gevoelige persoonsgegevens: medische gegevens, strafrechtelijke gegevens, of andere bijzondere categorieën? **ja**
- Krijgt de leverancier beheertoegang tot systemen of gegevens (bijvoorbeeld voor hosting, technisch beheer of support)? **ja**
- Sluit je een raamovereenkomst waaronder later losse opdrachten (nadere overeenkomsten) worden geplaatst? **onbekend**
- Koop je samen met andere organisaties in (bijvoorbeeld andere gemeenten of GGD's)? **nee**
- Neem je de GIBIT 2025 op als inkoopvoorwaarden? **onbekend**
- Hoe erg is het als de dienst een werkdag niet werkt? **hoog**
- Zit er AI in de dienst (bijvoorbeeld een taalmodel of automatische classificatie)? **onbekend**
- Draait de leverancier de dienst in een eigen datacenter, of bij een ander bedrijf (bijvoorbeeld een grote cloudaanbieder)? **nee**
- Wat is de geraamde opdrachtwaarde in euro's, exclusief btw, over de hele looptijd? **153400000**

