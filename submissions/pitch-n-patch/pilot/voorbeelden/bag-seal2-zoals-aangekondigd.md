# Soevereiniteit in de aanbesteding: SaaS BAG-applicatie, Purmerend (met Oostzaan, Waterland en Wormerland)

**SEAL-2** · 13 eisen in plaats van 21 op dit niveau, 0 via de GIBIT, 1 gunningscriteria, 3 open vragen.

## 1. Vóór publicatie: zelf regelen

_Wat de organisatie zelf moet uitzoeken of vastleggen voordat de aanbesteding de markt op gaat._

- **Uitzoeken:** Verwerkt de dienst persoonsgegevens? Denk ook aan gebruikersaccounts, dossiers, notities en logbestanden.  
  Bij persoonsgegevens is de leverancier verwerker. De AVG verplicht dan een verwerkersovereenkomst. Hangt ervan af: `WET-AVG-01`, `WET-AVG-02`

- **Uitzoeken:** Neem je de GIBIT 2025 op als inkoopvoorwaarden?  
  Veel contractafspraken (exit, verwerkersovereenkomst, SBOM, overname) staan al in de GIBIT. Die hoef je niet opnieuw als eis te schrijven, alleen te activeren. Hangt ervan af: `VNG-G09`, `GIBIT-39`

- **Uitzoeken:** Draait de leverancier de dienst in een eigen datacenter, of bij een ander bedrijf (bijvoorbeeld een grote cloudaanbieder)?  
  Een eis aan 'de leverancier' raakt de hoster niet vanzelf. Je moet dan ook naar de keten vragen. Hangt ervan af: `KETEN-01`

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

## 5. Overeenkomst

_Bepalingen die in het contract komen. Wat al in de GIBIT staat, verklaar je van toepassing in plaats van het opnieuw te eisen._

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

### GIBIT-39 Continuïteit bij faillissement van de leverancier

> De leverancier maakt op verzoek aanvullende afspraken om het continuïteitsrisico bij faillissement te beperken (bijvoorbeeld escrow van broncode en gegevens).

Of: GIBIT art. 39 (Waarborgen continuïteit) van toepassing verklaren, als je de GIBIT gebruikt  
Waarom: Bij een kleine markt en een wettelijke registratie wil je niet afhankelijk zijn van het voortbestaan van één bedrijf.  
Aan: dienstverlener · Bron: _GIBIT (Gemeentelijke Inkoopvoorwaarden bij IT), GIBIT 2025, art. 39 (Waarborgen continuïteit); vgl. VNG bijlage 10, S10 (escrow) · basis: contract · ✓ nagelezen_

## 6. Verantwoording voor het aanbestedingsdossier

_Wat je bewust niet vraagt, en waarom. Daarmee onderbouw je dat je eisen proportioneel zijn._

- `WET-AVG-03` DPIA vóór contractering, met medewerking van de leverancier: geldt alleen als bijzondere_persoonsgegevens = ja (hier: nee)

- `VNG-S05` Dienst blijft beschikbaar tijdens de exitfase: hoort niet bij SEAL-2 (wel bij SEAL-3, SEAL-4)

- `VNG-S09` Wijzigingen in subverwerkers actief melden: hoort niet bij SEAL-2 (wel bij SEAL-3, SEAL-4)

- `VNG-G11` Data en dienstverlening onder EU-recht: hoort niet bij SEAL-2 (wel bij SEAL-3, SEAL-4)

- `VNG-G16` Niet-EU-leveranciers alleen als er geen alternatief is: hoort niet bij SEAL-2 (wel bij SEAL-3, SEAL-4)

- `RES-01` Bij een reseller liggen de eisen bij de softwaremaker en de hoster: geldt alleen als rol_leverancier = reseller (hier: dienstverlener)

- `VNG-G29` Geo-redundantie: hoort niet bij SEAL-2 (wel bij SEAL-3, SEAL-4)

- `GIBIT-25` Software Bill of Materials (SBOM): hoort niet bij SEAL-2 (wel bij SEAL-3, SEAL-4)

- `GIBIT-26` Overname van de leverancier: hoort niet bij SEAL-2 (wel bij SEAL-3, SEAL-4)

- `SVB-O2` Privileged access tot infrastructuurbeheer (PAM/PIM): hoort niet bij SEAL-2 (wel bij SEAL-3, SEAL-4)

- `AI-01` Geen training op gegevens van de gemeente: geldt alleen als ai = ja (hier: nee)

- `EMVI-6` Gunningscriterium: continuïteit en herstel: hoort niet bij SEAL-2 (wel bij SEAL-3, SEAL-4)

- `VNG-P01` Infrastructure as Code: geldt alleen als dienstmodel = paas of iaas (hier: saas)

## Antwoorden waarop dit advies rust

- Wat koop je: software die de leverancier voor je draait (SaaS), een platform of infrastructuur, of alleen licenties? **saas**
- Verwerkt de dienst persoonsgegevens? Denk ook aan gebruikersaccounts, dossiers, notities en logbestanden. **onbekend**
- Worden met deze dienst basisregistraties bijgehouden? Kies alles wat van toepassing is. **bag**
- Wat doet de partij die je contracteert: levert en draait zij de dienst, maakt zij de software, of verkoopt zij alleen door (reseller)? **dienstverlener**
- Gaat het om gevoelige persoonsgegevens: medische gegevens, strafrechtelijke gegevens, of andere bijzondere categorieën? **nee**
- Krijgt de leverancier beheertoegang tot systemen of gegevens (bijvoorbeeld voor hosting, technisch beheer of support)? **ja**
- Sluit je een raamovereenkomst waaronder later losse opdrachten (nadere overeenkomsten) worden geplaatst? **nee**
- Koop je samen met andere organisaties in (bijvoorbeeld andere gemeenten of GGD's)? **ja**
- Neem je de GIBIT 2025 op als inkoopvoorwaarden? **onbekend**
- Hoe erg is het als de dienst een werkdag niet werkt? **midden**
- Zit er AI in de dienst (bijvoorbeeld een taalmodel of automatische classificatie)? **nee**
- Draait de leverancier de dienst in een eigen datacenter, of bij een ander bedrijf (bijvoorbeeld een grote cloudaanbieder)? **onbekend**
- Wat is de geraamde opdrachtwaarde in euro's, exclusief btw, over de hele looptijd? **200000**

