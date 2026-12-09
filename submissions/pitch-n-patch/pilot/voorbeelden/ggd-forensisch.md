# Forensische applicatie, GGD (vervanging eigenbouw)

**SEAL-niveau:** SEAL-3 · **Scope:** dienstmodel = onbekend, persoonsgegevens = ja, wettelijke_registratie = geen, gezamenlijke_inkoop = ja, gibit = onbekend, continuiteit = onbekend, ai = onbekend, hosting_door_derde = onbekend, opdrachtwaarde = onbekend, rol_leverancier = onbekend, bijzondere_persoonsgegevens = ja, beheertoegang_leverancier = onbekend, raamovereenkomst = onbekend

> Op SEAL-3 staan **30** items in de bibliotheek. Passend bij deze scope: **6** eisen, **0** via GIBIT, **0** gunningscriteria. **2** weggelaten met reden, **7** open vragen.

## Eerst beantwoorden

**Neem je de GIBIT 2025 op als inkoopvoorwaarden?**  
Waarom: Veel contractafspraken (exit, verwerkersovereenkomst, SBOM, overname) staan al in de GIBIT. Die hoef je niet opnieuw als eis te schrijven, alleen te activeren.  
Hangt ervan af: `WET-AVG-01`, `WET-AVG-02`, `GIBIT-25`, `GIBIT-26`

**Wat koop je: software die de leverancier voor je draait (SaaS), een platform of infrastructuur, of alleen licenties?**  
Waarom: Bepaalt welke eisen technisch zinvol zijn. Een SaaS-leverancier vraag je geen Infrastructure as Code.  
Hangt ervan af: `WET-DA-01`, `VNG-G07`, `VNG-G09`, `VNG-S05`, `GEZ-01`, `VNG-S03`, `VNG-S09`, `VNG-G11`, `VNG-G16`, `VNG-G26`, `VNG-G32`, `VNG-G35`, `VNG-G29`, `GIBIT-39`, `VNG-S04`, `SVB-O2`, `EMVI-2`, `VNG-P01`

**Draait de leverancier de dienst in een eigen datacenter, of bij een ander bedrijf (bijvoorbeeld een grote cloudaanbieder)?**  
Waarom: Een eis aan 'de leverancier' raakt de hoster niet vanzelf. Je moet dan ook naar de keten vragen.  
Hangt ervan af: `KETEN-01`

**Wat doet de partij die je contracteert: levert en draait zij de dienst, maakt zij de software, of verkoopt zij alleen door (reseller)?**  
Waarom: Een reseller draait niets. Eisen over data, locatie en continuïteit moet je dan bij de softwaremaker of de hoster neerleggen.  
Hangt ervan af: `RES-01`

**Hoe erg is het als de dienst een werkdag niet werkt?**  
Waarom: Bepaalt of je uitwijk en geo-redundantie vraagt, of dat back-up en herstel volstaan.  
Hangt ervan af: `VNG-G35`, `VNG-G29`, `EMVI-6`

**Krijgt de leverancier beheertoegang tot systemen of gegevens (bijvoorbeeld voor hosting, technisch beheer of support)?**  
Waarom: Wie beheertoegang heeft, kan bij de gegevens. Die toegang moet beperkt, gecontroleerd en gelogd zijn.  
Hangt ervan af: `VNG-S04`, `SVB-O2`

**Zit er AI in de dienst (bijvoorbeeld een taalmodel of automatische classificatie)?**  
Waarom: Bij AI vraag je naar training op jouw gegevens, de plek waar de AI draait, en de AI-verordening.  
Hangt ervan af: `AI-01`

## Eisen (6)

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

### WET-AVG-03 DPIA vóór contractering, met medewerking van de leverancier
*Aan: dienstverlener*

> De leverancier verleent de organisatie bijstand bij het uitvoeren van een gegevensbeschermingseffectbeoordeling (DPIA) en levert daarvoor de benodigde informatie over de verwerking, de beveiliging en de subverwerkers.

Waarom: De DPIA is een plicht van de organisatie zelf, en moet klaar zijn vóór de gunning. Van de leverancier vraag je de informatie die daarvoor nodig is. Gebruik bijvoorbeeld het Model DPIA Rijksdienst.  
Bewijs: Ingevulde informatie voor de DPIA (verwerkingen, locaties, beveiliging, subverwerkers).  
Bron: _Algemene verordening gegevensbescherming (AVG / GDPR), art. 35 lid 3 onder b (DPIA bij grootschalige verwerking van bijzondere categorieën); art. 28 lid 3 onder f (bijstand van de verwerker) · basis: wet · ✓ nagelezen_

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

## Proportionaliteit

- Je voegt de behoefte van meerdere gemeenten samen. Motiveer in de aanbestedingsstukken waarom je niet in percelen opdeelt (toegang voor het MKB). _Aanbestedingswet 2012 and Aanbestedingsbesluit, art. 1.5 lid 2 en lid 3 · ✓ nagelezen_

## Weggelaten (2)

- `WET-BAG-01` Koppeling met de landelijke voorziening BAG: geldt alleen als wettelijke_registratie = bag (hier: geen)
- `WET-BAG-02` Wijzigingen binnen een werkdag doorgeven: geldt alleen als wettelijke_registratie = bag (hier: geen)

