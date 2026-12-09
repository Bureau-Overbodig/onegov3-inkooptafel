# HenT: hosting en technisch applicatiebeheer, Amsterdam

**SEAL-niveau:** SEAL-3 · **Scope:** dienstmodel = iaas, persoonsgegevens = ja, wettelijke_registratie = onbekend, gezamenlijke_inkoop = nee, gibit = onbekend, continuiteit = hoog, ai = onbekend, hosting_door_derde = nee, opdrachtwaarde = 153400000, rol_leverancier = dienstverlener, bijzondere_persoonsgegevens = ja, beheertoegang_leverancier = ja, raamovereenkomst = onbekend

> Op SEAL-3 staan **30** items in de bibliotheek. Passend bij deze scope: **16** eisen, **0** via GIBIT, **2** gunningscriteria. **8** weggelaten met reden, **3** open vragen.

## Eerst beantwoorden

**Worden met deze dienst basisregistraties bijgehouden? Kies alles wat van toepassing is.**  
Waarom: Voor een basisregistratie schrijft de wet voor hoe en hoe snel gegevens naar de landelijke voorziening gaan.  
Hangt ervan af: `WET-BAG-01`, `WET-BAG-02`

**Neem je de GIBIT 2025 op als inkoopvoorwaarden?**  
Waarom: Veel contractafspraken (exit, verwerkersovereenkomst, SBOM, overname) staan al in de GIBIT. Die hoef je niet opnieuw als eis te schrijven, alleen te activeren.  
Hangt ervan af: `WET-AVG-01`, `WET-AVG-02`, `VNG-G09`, `GIBIT-25`, `GIBIT-26`

**Zit er AI in de dienst (bijvoorbeeld een taalmodel of automatische classificatie)?**  
Waarom: Bij AI vraag je naar training op jouw gegevens, de plek waar de AI draait, en de AI-verordening.  
Hangt ervan af: `AI-01`

## Eisen (16)

### WET-AVG-01 Verwerkersovereenkomst
*Aan: dienstverlener*

> De leverancier sluit een verwerkersovereenkomst die voldoet aan artikel 28 lid 3 AVG (bij voorkeur de standaard verwerkersovereenkomst gemeenten).

Waarom: Verwerkt een leverancier persoonsgegevens voor de gemeente, dan is een verwerkersovereenkomst wettelijk verplicht.  
Bewijs: Getekende verwerkersovereenkomst.  
Geregeld in GIBIT art. 31 (Verwerkersrelatie), als je de GIBIT gebruikt  
Bron: _Algemene verordening gegevensbescherming (AVG / GDPR), art. 28 lid 3 · basis: wet · ✓ nagelezen_

### WET-AVG-02 Subverwerkers alleen met toestemming
*Aan: dienstverlener*

> De leverancier schakelt geen andere verwerker in zonder voorafgaande schriftelijke toestemming van de gemeente, en meldt voorgenomen wijzigingen.

Waarom: De gemeente moet weten wie er nog meer bij de persoonsgegevens kan, ook bij de hoster.  
Bewijs: Lijst van subverwerkers met vestigingsland en rol.  
Geregeld in GIBIT art. 31 (Verwerkersrelatie, via de verwerkersovereenkomst), als je de GIBIT gebruikt  
Bron: _Algemene verordening gegevensbescherming (AVG / GDPR), art. 28 lid 2 · basis: wet · ✓ nagelezen_

### WET-DA-01 Overstapvoorwaarden in het contract
*Aan: dienstverlener*

> Het contract legt de overstaprechten schriftelijk vast, met ten minste: een opzegtermijn voor het starten van de overstap van hoogstens twee maanden; een volledige specificatie van de gegevens die worden overgedragen (ten minste alle exporteerbare data); en een termijn van ten minste 30 kalenderdagen om gegevens op te vragen na de overgangsperiode.

Waarom: De Dataverordening verplicht aanbieders van clouddiensten dit in het contract te zetten. De gemeente hoeft er niet om te onderhandelen, maar moet wel controleren dat het erin staat. Let op: GIBIT 2025 art. 29 regelt het exitplan en de overstap, maar noemt deze termijnen niet. Neem ze daarom ook bij gebruik van de GIBIT expliciet op.  
Bewijs: Conceptcontract of algemene voorwaarden van de leverancier.  
Bron: _Data Act (EU), art. 25 lid 1 en lid 2 onder d, e en g · basis: wet · ✓ nagelezen_

### WET-AVG-03 DPIA vóór contractering, met medewerking van de leverancier
*Aan: dienstverlener*

> De leverancier verleent de organisatie bijstand bij het uitvoeren van een gegevensbeschermingseffectbeoordeling (DPIA) en levert daarvoor de benodigde informatie over de verwerking, de beveiliging en de subverwerkers.

Waarom: De DPIA is een plicht van de organisatie zelf, en moet klaar zijn vóór de gunning. Van de leverancier vraag je de informatie die daarvoor nodig is. Gebruik bijvoorbeeld het Model DPIA Rijksdienst.  
Bewijs: Ingevulde informatie voor de DPIA (verwerkingen, locaties, beveiliging, subverwerkers).  
Bron: _Algemene verordening gegevensbescherming (AVG / GDPR), art. 35 lid 3 onder b (DPIA bij grootschalige verwerking van bijzondere categorieën); art. 28 lid 3 onder f (bijstand van de verwerker) · basis: wet · ✓ nagelezen_

### VNG-G07 Volledige data-export in een open formaat
*Aan: dienstverlener*

> De gemeente kan op elk moment al haar gegevens exporteren, inclusief structuur en metadata, in een open en gedocumenteerd formaat.

Waarom: Zonder volledige export kun je niet overstappen. Dit maakt de overstaprechten uit de Dataverordening praktisch uitvoerbaar.  
Bewijs: Beschrijving van de exportfunctie en het formaat.  
Kan ook als gunningscriterium: EMVI2 Portabiliteit en lock-in  
Bron: _Handreiking Cloud, bijlage 10, G07 · basis: baseline · ✓ nagelezen_

### VNG-G09 Exitplan vooraf geregeld
*Aan: dienstverlener*

> Exit en migratie zijn vooraf contractueel geregeld, inclusief ondersteuning door de leverancier.

Waarom: Een exitplan maak je bij het begin, niet als het misgaat.  
Bewijs: Exitplan.  
Geregeld in GIBIT art. 29 (Exit-plan, overstap, beperkte voortzetting), als je de GIBIT gebruikt  
Bron: _Handreiking Cloud, bijlage 10, G09 · basis: baseline · ✓ nagelezen_

### VNG-G11 Data en dienstverlening onder EU-recht
*Aan: dienstverlener*

> Gegevens en dienstverlening vallen onder EU-recht, of onder een aantoonbaar gelijkwaardig beschermingsniveau.

Waarom: Hoort bij SEAL-3: EU-recht is van toepassing en afdwingbaar.  
Bewijs: Beschrijving van de juridische structuur.  
Kan ook als gunningscriterium: EMVI3 Juridische soevereiniteit  
Bron: _Handreiking Cloud, bijlage 10, G11 · basis: baseline · ✓ nagelezen_

### VNG-G26 Continuïteit en incidentafhandeling met responstijden
*Aan: dienstverlener*

> Continuïteit en incidentafhandeling zijn contractueel geregeld, inclusief responstijden en hersteltijden.

Waarom: Basis voor elke dienst, en nodig om de wettelijke termijnen te halen.  
Bewijs: Continuïteitsplan en dienstverleningsovereenkomst.  
Bron: _Handreiking Cloud, bijlage 10, G26 · basis: baseline · ✓ nagelezen_

### VNG-G32 Inzicht in back-up en herstel
*Aan: dienstverlener*

> De leverancier beschrijft hoe back-up en herstel zijn ingericht: frequentie, bewaartermijn, locatie en hersteltijd.

Waarom: De gemeente moet weten hoeveel gegevens ze kwijt kan raken en hoe lang herstel duurt.  
Bewijs: Beschrijving van back-up en herstel.  
Bron: _Handreiking Cloud, bijlage 10, G32 · basis: baseline · ✓ nagelezen_

### VNG-G35 Herstel aantoonbaar getest
*Aan: dienstverlener*

> De leverancier test het herstel van de dienst ten minste jaarlijks en deelt de uitkomst met de gemeente.

Waarom: Een back-up die nooit is teruggezet, is een hoop, geen garantie.  
Bewijs: Verklaring of rapport van de laatste hersteltest.  
Kan ook als gunningscriterium: EMVI6 Continuïteit en herstel  
Bron: _Handreiking Cloud, bijlage 10, G35 · basis: baseline · ✓ nagelezen_

### VNG-G29 Geo-redundantie
*Aan: dienstverlener*

> De dienst draait in ten minste twee geografisch gescheiden datacenters binnen de EU, met automatische uitwijk.

Waarom: Alleen nodig als een dag uitval niet acceptabel is. Anders is het duur en beperkt het de markt onnodig.  
Bewijs: Ontwerp voor noodherstel (DR).  
Bron: _Handreiking Cloud, bijlage 10, G29 · basis: baseline · ✓ nagelezen_

### BEV-01 Informatiebeveiliging aantoonbaar
*Aan: dienstverlener*

> De leverancier toont aan dat zijn informatiebeveiliging is ingericht volgens ISO/IEC 27001 of een gelijkwaardige norm.

Waarom: Vraag 'of gelijkwaardig' en accepteer ander bewijs. Een certificaat is voor een kleine leverancier duur; de Gids Proportionaliteit vraagt alternatieven toe te laten.  
Bewijs: ISO/IEC 27001-certificaat met een passende scope.  
Ook goed: ISAE 3402 type II- of SOC 2-verklaring; of een onderbouwde eigen verklaring (IBD PLC: volstaat bij een lager borgingsniveau).  
Bron: _GIBIT (Gemeentelijke Inkoopvoorwaarden bij IT), GIBIT 2025, art. 32 (Informatiebeveiliging) en art. 38 (Periodieke derdenverklaring); dit is het bewijs bij inschrijving, de GIBIT regelt de verplichting tijdens het contract · basis: contract · ✓ nagelezen_

### GIBIT-25 Software Bill of Materials (SBOM)
*Aan: softwaremaker*

> De leverancier onderhoudt een SBOM van de geleverde software en stelt die kosteloos beschikbaar.

Waarom: Laat zien welke onderdelen van derden in de software zitten, zodat je bij een kwetsbaarheid snel weet of je geraakt bent.  
Bewijs: SBOM.  
Geregeld in GIBIT art. 25 (Software Bill of Materials), als je de GIBIT gebruikt  
Bron: _GIBIT (Gemeentelijke Inkoopvoorwaarden bij IT), GIBIT 2025, art. 25 · basis: contract · ✓ nagelezen_

### GIBIT-26 Overname van de leverancier
*Aan: dienstverlener*

> Na een overname van de leverancier blijft de leverancier aan alle contractuele eisen voldoen, en blijft de continuïteit geborgd.

Waarom: Een overname door een partij buiten de EU kan de afspraken over locatie en zeggenschap ongemerkt veranderen.  
Bewijs: n.v.t. (contractbepaling)  
Geregeld in GIBIT art. 26 (Overname van onderneming), als je de GIBIT gebruikt  
Bron: _GIBIT (Gemeentelijke Inkoopvoorwaarden bij IT), GIBIT 2025, art. 26.1 · basis: contract · ✓ nagelezen_

### SVB-O2 Privileged access tot infrastructuurbeheer (PAM/PIM)
*Aan: hoster*

> Beheeraccounts met verhoogde rechten worden beheerd via privileged access management: persoonsgebonden, tijdelijk toegekend, met sterke authenticatie, en alle handelingen worden gelogd.

Waarom: Bij hosting en technisch beheer heeft de leverancier de sleutels van het hele landschap. In de SVB-checklist is dit een aansluitverplichting voor het hele landschap. De toetspunten zijn nog niet door het team nagelezen.  
Bewijs: Beschrijving van de PAM-inrichting en een voorbeeld van de logging.  
Bron: _Checklists soevereiniteit Profiel A, B en C (SVB, concept), checklist profiel B, O2 Privileged access tot infrastructuurbeheer (PAM/PIM) · basis: referentie · niet nagelezen_

### VNG-P01 Infrastructure as Code
*Aan: hoster*

> De infrastructuur is beschreven als code en kan daarmee opnieuw worden opgebouwd, ook bij een andere aanbieder.

Waarom: Alleen zinvol als je zelf een platform of infrastructuur afneemt.  
Bewijs: Voorbeeld van de IaC.  
Bron: _Handreiking Cloud, bijlage 10, P01 · basis: baseline · ✓ nagelezen_

## Gunningscriteria (2)

### EMVI-2 Gunningscriterium: portabiliteit en lock-in
*Aan: dienstverlener*

> Beoordeeld worden: het gebruik van open standaarden, de volledigheid en bruikbaarheid van de data-export, en de reproduceerbaarheid van de dienst bij een andere aanbieder (score 1, 3 of 5).

Waarom: Beloont leveranciers die overstappen makkelijk maken, zonder iemand uit te sluiten.  
Bewijs: Plan van aanpak van de inschrijver.  
Bron: _Handreiking Cloud, bijlage 11, EMVI2 · basis: baseline · ✓ nagelezen_

### EMVI-6 Gunningscriterium: continuïteit en herstel
*Aan: dienstverlener*

> Beoordeeld worden: de continuïteitsarchitectuur, de herstelcapaciteit, en de testbaarheid en validatie daarvan (score 1, 3 of 5).

Waarom: Laat leveranciers laten zien hoe goed ze herstel geregeld hebben, in plaats van één oplossing voor te schrijven.  
Bewijs: Plan van aanpak van de inschrijver.  
Bron: _Handreiking Cloud, bijlage 11, EMVI6 · basis: baseline · ✓ nagelezen_

## Let op (1)

### VNG-G16 Niet-EU-leveranciers alleen als er geen alternatief is
*Aan: gemeente*

> Niet als knock-out-eis opnemen. Weeg herkomst mee via EMVI3, of besluit vooraf, gemotiveerd in de aanbestedingsstukken, om ondernemers uit derde landen zonder handelsakkoord uit te sluiten.

Waarom: Een eis over de herkomst van de leverancier is juridisch gevoelig. Ondernemers uit landen met een handelsakkoord (GPA) hebben recht op gelijke toegang. Zie PIANOo, 'Aanbesteden en derde landen'.  
Bewijs: n.v.t.  
Bron: _Handreiking Cloud, bijlage 10, G16 · basis: baseline · ✓ nagelezen_

## Proportionaliteit

- Stel in beginsel geen omzeteis. Doe je het toch, motiveer dat dan zwaarwegend, en vraag ten hoogste driemaal de opdrachtwaarde: **€ 460.200.000**. _Aanbestedingswet 2012 and Aanbestedingsbesluit, art. 2.90 lid 3 en lid 5 · ✓ nagelezen_
- Vraag hoogstens één referentie per kerncompetentie, met een omvang van ten hoogste 60% van de opdrachtwaarde: **€ 92.040.000**. _Gids Proportionaliteit, 3e herziening, voorschrift 3.5 G · ✓ nagelezen_

## Weggelaten (8)

- `VNG-S05` Dienst blijft beschikbaar tijdens de exitfase: geldt alleen als dienstmodel = saas (hier: iaas)
- `GEZ-01` Gegevens per deelnemer gescheiden en apart over te dragen: geldt alleen als gezamenlijke_inkoop = ja (hier: nee)
- `VNG-S03` Inzicht in subverwerkers en locaties: geldt alleen als dienstmodel = saas (hier: iaas)
- `VNG-S09` Wijzigingen in subverwerkers actief melden: geldt alleen als dienstmodel = saas (hier: iaas)
- `KETEN-01` Eisen gelden ook voor de hoster: geldt alleen als hosting_door_derde = ja (hier: nee)
- `RES-01` Bij een reseller liggen de eisen bij de softwaremaker en de hoster: geldt alleen als rol_leverancier = reseller (hier: dienstverlener)
- `GIBIT-39` Continuïteit bij faillissement van de leverancier: geldt alleen als dienstmodel = saas (hier: iaas)
- `VNG-S04` Toegang van de leverancier beperkt, gecontroleerd en gelogd: geldt alleen als dienstmodel = saas (hier: iaas)

