# Soevereiniteit in de aanbesteding: SaaS BAG-applicatie, Purmerend (met Oostzaan, Waterland en Wormerland)

**SEAL-3** · 15 eisen in plaats van 30 op dit niveau, 6 via de GIBIT, 2 gunningscriteria, 0 open vragen.

## 1. Vóór publicatie: zelf regelen

_Wat de organisatie zelf moet uitzoeken of vastleggen voordat de aanbesteding de markt op gaat._

### VNG-G16 Niet-EU-leveranciers alleen als er geen alternatief is

> Niet als knock-out-eis opnemen. Weeg herkomst mee via EMVI3, of besluit vooraf, gemotiveerd in de aanbestedingsstukken, om ondernemers uit derde landen zonder handelsakkoord uit te sluiten.

Waarom: Een eis over de herkomst van de leverancier is juridisch gevoelig. Ondernemers uit landen met een handelsakkoord (GPA) hebben recht op gelijke toegang. Zie PIANOo, 'Aanbesteden en derde landen'.  
Aan: gemeente · Bron: _Handreiking Cloud, bijlage 10, G16 · basis: baseline · ✓ nagelezen_

- Je voegt de behoefte van meerdere gemeenten samen. Motiveer in de aanbestedingsstukken waarom je niet in percelen opdeelt (toegang voor het MKB). _Aanbestedingswet 2012 and Aanbestedingsbesluit, art. 1.5 lid 2 en lid 3 · ✓ nagelezen_

## 2. Selectieleidraad: geschiktheid van de inschrijver

_Grenzen voor wat je van de inschrijver zelf vraagt, zodat je niet onnodig partijen uitsluit._

- Stel in beginsel geen omzeteis. Doe je het toch, motiveer dat dan zwaarwegend, en vraag ten hoogste driemaal de opdrachtwaarde: **€ 600.000**. _Aanbestedingswet 2012 and Aanbestedingsbesluit, art. 2.90 lid 3 en lid 5 · ✓ nagelezen_

- Vraag hoogstens één referentie per kerncompetentie, met een omvang van ten hoogste 60% van de opdrachtwaarde: **€ 120.000**. _Gids Proportionaliteit, 3e herziening, voorschrift 3.5 G · ✓ nagelezen_

## 3. Programma van Eisen

_Eisen waaraan de aangeboden dienst moet voldoen. De inschrijver toont dat aan bij de inschrijving._

### WET-BAG-01 Koppeling met de landelijke voorziening BAG

> De applicatie levert gegevens en wijzigingen aan de landelijke voorziening BAG volgens de geldende beschrijving van het koppelvlak uit de systeembeschrijving BAG.

Bewijs bij inschrijving: Aantoonbaar werkende aansluiting op de landelijke voorziening (bijv. bij andere gemeenten), versie van het koppelvlak.  
Waarom: De wet verplicht de gemeente het voorgeschreven koppelvlak te gebruiken. Kan de software dat niet, dan kan de gemeente haar wettelijke taak niet uitvoeren.  
Aan: softwaremaker · Bron: _Wet basisregistratie adressen en gebouwen (Wet BAG), art. 31 lid 2 jo. art. 17 lid 2 onder b · basis: wet · ✓ nagelezen_

### WET-BAG-02 Wijzigingen binnen een werkdag doorgeven

> De dienst stelt de gemeente in staat verwerkte gegevens en wijzigingen binnen een werkdag na verwerking aan de landelijke voorziening te verstrekken. De beschikbaarheid en de hersteltijd zijn daarop afgestemd.

Bewijs bij inschrijving: Beschikbaarheidsgarantie en maximale hersteltijd in de dienstverleningsovereenkomst.  
Waarom: De gemeente moet wijzigingen binnen een werkdag doorgeven. Daarom mag een storing niet langer dan ongeveer een werkdag duren. Dit is de reden dat continuïteit hier 'midden' is.  
Aan: dienstverlener · Bron: _Wet basisregistratie adressen en gebouwen (Wet BAG), art. 31 lid 1 · basis: wet · ✓ nagelezen_

### VNG-G07 Volledige data-export in een open formaat

> De gemeente kan op elk moment al haar gegevens exporteren, inclusief structuur en metadata, in een open en gedocumenteerd formaat.

Bewijs bij inschrijving: Beschrijving van de exportfunctie en het formaat.  
Kan ook als gunningscriterium: EMVI2 Portabiliteit en lock-in  
Waarom: Zonder volledige export kun je niet overstappen. Dit maakt de overstaprechten uit de Dataverordening praktisch uitvoerbaar.  
Aan: dienstverlener · Bron: _Handreiking Cloud, bijlage 10, G07 · basis: baseline · ✓ nagelezen_

### GEZ-01 Gegevens per deelnemer gescheiden en apart over te dragen

> De gegevens van elke deelnemende organisatie zijn logisch gescheiden en kunnen per deelnemer worden geëxporteerd en overgedragen, zonder medewerking van de andere deelnemers.

Bewijs bij inschrijving: Beschrijving van het datamodel en de exportfunctie per tenant.  
Waarom: Bij een gezamenlijke inkoop moet één deelnemer kunnen uitstappen (bijvoorbeeld na een herindeling) zonder de anderen mee te slepen. Dit is een toepassing van twee VNG-eisen op de gezamenlijke situatie (eigen afleiding van het team).  
Aan: dienstverlener · Bron: _Handreiking Cloud, bijlage 10, S01 en G07 (toegepast per deelnemer) · basis: baseline · ✓ nagelezen_

### VNG-S03 Inzicht in subverwerkers en locaties

> De leverancier geeft een volledig overzicht van subverwerkers, hostingpartijen en de locaties waar gegevens worden opgeslagen en verwerkt.

Bewijs bij inschrijving: Subverwerkerslijst met locaties.  
Waarom: Ook als er geen persoonsgegevens zijn, wil je weten waar de registratie draait en wie erbij kan.  
Aan: dienstverlener · Bron: _Handreiking Cloud, bijlage 10, S03 · basis: baseline · ✓ nagelezen_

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

### BEV-01 Informatiebeveiliging aantoonbaar

> De leverancier toont aan dat zijn informatiebeveiliging is ingericht volgens ISO/IEC 27001 of een gelijkwaardige norm.

Bewijs bij inschrijving: ISO/IEC 27001-certificaat met een passende scope.  
Ook goed: ISAE 3402 type II- of SOC 2-verklaring; of een onderbouwde eigen verklaring (IBD PLC: volstaat bij een lager borgingsniveau).  
Waarom: Vraag 'of gelijkwaardig' en accepteer ander bewijs. Een certificaat is voor een kleine leverancier duur; de Gids Proportionaliteit vraagt alternatieven toe te laten.  
Aan: dienstverlener · Bron: _GIBIT (Gemeentelijke Inkoopvoorwaarden bij IT), GIBIT 2025, art. 32 (Informatiebeveiliging) en art. 38 (Periodieke derdenverklaring); dit is het bewijs bij inschrijving, de GIBIT regelt de verplichting tijdens het contract · basis: contract · ✓ nagelezen_

### VNG-S04 Toegang van de leverancier beperkt, gecontroleerd en gelogd

> Toegang van de leverancier tot gegevens van de organisatie is beperkt tot wat nodig is, vooraf geautoriseerd en wordt gelogd. De organisatie kan de logging inzien.

Bewijs bij inschrijving: Beschrijving van het toegangsmodel en de logging.  
Waarom: Wie beheertoegang heeft, kan bij de gegevens. Dat moet uitzondering zijn, niet regel.  
Aan: dienstverlener · Bron: _Handreiking Cloud, bijlage 10, S04 · basis: baseline · ✓ nagelezen_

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

### WET-DA-01 Overstapvoorwaarden in het contract

> Het contract legt de overstaprechten schriftelijk vast, met ten minste: een opzegtermijn voor het starten van de overstap van hoogstens twee maanden; een volledige specificatie van de gegevens die worden overgedragen (ten minste alle exporteerbare data); en een termijn van ten minste 30 kalenderdagen om gegevens op te vragen na de overgangsperiode.

Waarom: De Dataverordening verplicht aanbieders van clouddiensten dit in het contract te zetten. De gemeente hoeft er niet om te onderhandelen, maar moet wel controleren dat het erin staat. Let op: GIBIT 2025 art. 29 regelt het exitplan en de overstap, maar noemt deze termijnen niet. Neem ze daarom ook bij gebruik van de GIBIT expliciet op.  
Aan: dienstverlener · Bron: _Data Act (EU), art. 25 lid 1 en lid 2 onder d, e en g · basis: wet · ✓ nagelezen_

### VNG-S05 Dienst blijft beschikbaar tijdens de exitfase

> De dienst blijft volledig beschikbaar tot de migratie naar een nieuwe leverancier is afgerond.

Waarom: Voorkomt dat de gemeente tijdens een overstap zonder systeem zit.  
Aan: dienstverlener · Bron: _Handreiking Cloud, bijlage 10, S05 · basis: baseline · ✓ nagelezen_

### VNG-S09 Wijzigingen in subverwerkers actief melden

> De leverancier meldt voorgenomen wijzigingen in subverwerkers en hostinglocaties vooraf aan de gemeente.

Waarom: Een overstap van de hoster naar een ander land of bedrijf mag niet ongemerkt gebeuren.  
Aan: dienstverlener · Bron: _Handreiking Cloud, bijlage 10, S09 · basis: baseline · ✓ nagelezen_

### KETEN-01 Eisen gelden ook voor de hoster

> De leverancier legt de eisen over locatie, beveiliging, back-up en exit ook op aan de partij die de dienst host, en toont dat aan.

Waarom: Een eis aan de leverancier raakt de hoster niet vanzelf. De IBD noemt dit de ketenpositie: hoe meer partijen in de keten, hoe meer je moet doorvragen.  
Aan: dienstverlener · Bron: _Proportioneel Leveranciers- en Contractmanagement (PLC), IBD, Classificatieproces PLC, §2.2 Ketenpositie · basis: referentie · ✓ nagelezen_

### VNG-G26 Continuïteit en incidentafhandeling met responstijden

> Continuïteit en incidentafhandeling zijn contractueel geregeld, inclusief responstijden en hersteltijden.

Waarom: Basis voor elke dienst, en nodig om de wettelijke termijnen te halen.  
Aan: dienstverlener · Bron: _Handreiking Cloud, bijlage 10, G26 · basis: baseline · ✓ nagelezen_

### VNG-G35 Herstel aantoonbaar getest

> De leverancier test het herstel van de dienst ten minste jaarlijks en deelt de uitkomst met de gemeente.

Kan ook als gunningscriterium: EMVI6 Continuïteit en herstel  
Waarom: Een back-up die nooit is teruggezet, is een hoop, geen garantie.  
Aan: dienstverlener · Bron: _Handreiking Cloud, bijlage 10, G35 · basis: baseline · ✓ nagelezen_

- **GIBIT 2025 art. 31 (Verwerkersrelatie)** van toepassing verklaren: Verwerkersovereenkomst. Bron: _Algemene verordening gegevensbescherming (AVG / GDPR), art. 28 lid 3 · basis: wet · ✓ nagelezen_

- **GIBIT 2025 art. 31 (Verwerkersrelatie, via de verwerkersovereenkomst)** van toepassing verklaren: Subverwerkers alleen met toestemming. Bron: _Algemene verordening gegevensbescherming (AVG / GDPR), art. 28 lid 2 · basis: wet · ✓ nagelezen_

- **GIBIT 2025 art. 29 (Exit-plan, overstap, beperkte voortzetting)** van toepassing verklaren: Exitplan vooraf geregeld. Bron: _Handreiking Cloud, bijlage 10, G09 · basis: baseline · ✓ nagelezen_

- **GIBIT 2025 art. 39 (Waarborgen continuïteit)** van toepassing verklaren: Continuïteit bij faillissement van de leverancier. Bron: _GIBIT (Gemeentelijke Inkoopvoorwaarden bij IT), GIBIT 2025, art. 39 (Waarborgen continuïteit); vgl. VNG bijlage 10, S10 (escrow) · basis: contract · ✓ nagelezen_

- **GIBIT 2025 art. 25 (Software Bill of Materials)** van toepassing verklaren: Software Bill of Materials (SBOM). Bron: _GIBIT (Gemeentelijke Inkoopvoorwaarden bij IT), GIBIT 2025, art. 25 · basis: contract · ✓ nagelezen_

- **GIBIT 2025 art. 26 (Overname van onderneming)** van toepassing verklaren: Overname van de leverancier. Bron: _GIBIT (Gemeentelijke Inkoopvoorwaarden bij IT), GIBIT 2025, art. 26.1 · basis: contract · ✓ nagelezen_

## 6. Verantwoording voor het aanbestedingsdossier

_Wat je bewust niet vraagt, en waarom. Daarmee onderbouw je dat je eisen proportioneel zijn._

- `WET-AVG-03` DPIA vóór contractering, met medewerking van de leverancier: geldt alleen als bijzondere_persoonsgegevens = ja (hier: nee)

- `RES-01` Bij een reseller liggen de eisen bij de softwaremaker en de hoster: geldt alleen als rol_leverancier = reseller (hier: dienstverlener)

- `VNG-G29` Geo-redundantie: geldt alleen als continuiteit = hoog (hier: midden)

- `SVB-O2` Privileged access tot infrastructuurbeheer (PAM/PIM): geldt alleen als dienstmodel = paas of iaas (hier: saas)

- `AI-01` Geen training op gegevens van de gemeente: geldt alleen als ai = ja (hier: nee)

- `VNG-P01` Infrastructure as Code: geldt alleen als dienstmodel = paas of iaas (hier: saas)

## Antwoorden waarop dit advies rust

- Wat koop je: software die de leverancier voor je draait (SaaS), een platform of infrastructuur, of alleen licenties? **saas**
- Verwerkt de dienst persoonsgegevens? Denk ook aan gebruikersaccounts, dossiers, notities en logbestanden. **ja**
- Worden met deze dienst basisregistraties bijgehouden? Kies alles wat van toepassing is. **bag**
- Wat doet de partij die je contracteert: levert en draait zij de dienst, maakt zij de software, of verkoopt zij alleen door (reseller)? **dienstverlener**
- Gaat het om gevoelige persoonsgegevens: medische gegevens, strafrechtelijke gegevens, of andere bijzondere categorieën? **nee**
- Krijgt de leverancier beheertoegang tot systemen of gegevens (bijvoorbeeld voor hosting, technisch beheer of support)? **ja**
- Sluit je een raamovereenkomst waaronder later losse opdrachten (nadere overeenkomsten) worden geplaatst? **nee**
- Koop je samen met andere organisaties in (bijvoorbeeld andere gemeenten of GGD's)? **ja**
- Neem je de GIBIT 2025 op als inkoopvoorwaarden? **ja**
- Hoe erg is het als de dienst een werkdag niet werkt? **midden**
- Zit er AI in de dienst (bijvoorbeeld een taalmodel of automatische classificatie)? **nee**
- Draait de leverancier de dienst in een eigen datacenter, of bij een ander bedrijf (bijvoorbeeld een grote cloudaanbieder)? **ja**
- Wat is de geraamde opdrachtwaarde in euro's, exclusief btw, over de hele looptijd? **200000**

