# Soevereiniteit in de aanbesteding: Forensische applicatie, GGD (vervanging eigenbouw)

**SEAL-3** · 6 eisen in plaats van 30 op dit niveau, 0 via de GIBIT, 0 gunningscriteria, 7 open vragen.

## 1. Vóór publicatie: zelf regelen

_Wat de organisatie zelf moet uitzoeken of vastleggen voordat de aanbesteding de markt op gaat._

- **Uitzoeken:** Neem je de GIBIT 2025 op als inkoopvoorwaarden?  
  Veel contractafspraken (exit, verwerkersovereenkomst, SBOM, overname) staan al in de GIBIT. Die hoef je niet opnieuw als eis te schrijven, alleen te activeren. Hangt ervan af: `WET-AVG-01`, `WET-AVG-02`, `GIBIT-25`, `GIBIT-26`

- **Uitzoeken:** Wat koop je: software die de leverancier voor je draait (SaaS), een platform of infrastructuur, of alleen licenties?  
  Bepaalt welke eisen technisch zinvol zijn. Een SaaS-leverancier vraag je geen Infrastructure as Code. Hangt ervan af: `WET-DA-01`, `VNG-G07`, `VNG-G09`, `VNG-S05`, `GEZ-01`, `VNG-S03`, `VNG-S09`, `VNG-G11`, `VNG-G16`, `VNG-G26`, `VNG-G32`, `VNG-G35`, `VNG-G29`, `GIBIT-39`, `VNG-S04`, `SVB-O2`, `EMVI-2`, `VNG-P01`

- **Uitzoeken:** Draait de leverancier de dienst in een eigen datacenter, of bij een ander bedrijf (bijvoorbeeld een grote cloudaanbieder)?  
  Een eis aan 'de leverancier' raakt de hoster niet vanzelf. Je moet dan ook naar de keten vragen. Hangt ervan af: `KETEN-01`

- **Uitzoeken:** Wat doet de partij die je contracteert: levert en draait zij de dienst, maakt zij de software, of verkoopt zij alleen door (reseller)?  
  Een reseller draait niets. Eisen over data, locatie en continuïteit moet je dan bij de softwaremaker of de hoster neerleggen. Hangt ervan af: `RES-01`

- **Uitzoeken:** Hoe erg is het als de dienst een werkdag niet werkt?  
  Bepaalt of je uitwijk en geo-redundantie vraagt, of dat back-up en herstel volstaan. Hangt ervan af: `VNG-G35`, `VNG-G29`, `EMVI-6`

- **Uitzoeken:** Krijgt de leverancier beheertoegang tot systemen of gegevens (bijvoorbeeld voor hosting, technisch beheer of support)?  
  Wie beheertoegang heeft, kan bij de gegevens. Die toegang moet beperkt, gecontroleerd en gelogd zijn. Hangt ervan af: `VNG-S04`, `SVB-O2`

- **Uitzoeken:** Zit er AI in de dienst (bijvoorbeeld een taalmodel of automatische classificatie)?  
  Bij AI vraag je naar training op jouw gegevens, de plek waar de AI draait, en de AI-verordening. Hangt ervan af: `AI-01`

- Je voegt de behoefte van meerdere gemeenten samen. Motiveer in de aanbestedingsstukken waarom je niet in percelen opdeelt (toegang voor het MKB). _Aanbestedingswet 2012 and Aanbestedingsbesluit, art. 1.5 lid 2 en lid 3 · ✓ nagelezen_

## 2. Programma van Eisen

_Eisen waaraan de aangeboden dienst moet voldoen. De inschrijver toont dat aan bij de inschrijving._

### WET-AVG-03 DPIA vóór contractering, met medewerking van de leverancier

> De leverancier verleent de organisatie bijstand bij het uitvoeren van een gegevensbeschermingseffectbeoordeling (DPIA) en levert daarvoor de benodigde informatie over de verwerking, de beveiliging en de subverwerkers.

Bewijs bij inschrijving: Ingevulde informatie voor de DPIA (verwerkingen, locaties, beveiliging, subverwerkers).  
Waarom: De DPIA is een plicht van de organisatie zelf, en moet klaar zijn vóór de gunning. Van de leverancier vraag je de informatie die daarvoor nodig is. Gebruik bijvoorbeeld het Model DPIA Rijksdienst.  
Aan: dienstverlener · Bron: _Algemene verordening gegevensbescherming (AVG / GDPR), art. 35 lid 3 onder b (DPIA bij grootschalige verwerking van bijzondere categorieën); art. 28 lid 3 onder f (bijstand van de verwerker) · basis: wet · ✓ nagelezen_

### BEV-01 Informatiebeveiliging aantoonbaar

> De leverancier toont aan dat zijn informatiebeveiliging is ingericht volgens ISO/IEC 27001 of een gelijkwaardige norm.

Bewijs bij inschrijving: ISO/IEC 27001-certificaat met een passende scope.  
Ook goed: ISAE 3402 type II- of SOC 2-verklaring; of een onderbouwde eigen verklaring (IBD PLC: volstaat bij een lager borgingsniveau).  
Waarom: Vraag 'of gelijkwaardig' en accepteer ander bewijs. Een certificaat is voor een kleine leverancier duur; de Gids Proportionaliteit vraagt alternatieven toe te laten.  
Aan: dienstverlener · Bron: _GIBIT (Gemeentelijke Inkoopvoorwaarden bij IT), GIBIT 2025, art. 32 (Informatiebeveiliging) en art. 38 (Periodieke derdenverklaring); dit is het bewijs bij inschrijving, de GIBIT regelt de verplichting tijdens het contract · basis: contract · ✓ nagelezen_

## 3. Overeenkomst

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

## 4. Verantwoording voor het aanbestedingsdossier

_Wat je bewust niet vraagt, en waarom. Daarmee onderbouw je dat je eisen proportioneel zijn._

- `WET-BAG-01` Koppeling met de landelijke voorziening BAG: geldt alleen als wettelijke_registratie = bag (hier: geen)

- `WET-BAG-02` Wijzigingen binnen een werkdag doorgeven: geldt alleen als wettelijke_registratie = bag (hier: geen)

## Antwoorden waarop dit advies rust

- Wat koop je: software die de leverancier voor je draait (SaaS), een platform of infrastructuur, of alleen licenties? **onbekend**
- Verwerkt de dienst persoonsgegevens? Denk ook aan gebruikersaccounts, dossiers, notities en logbestanden. **ja**
- Worden met deze dienst basisregistraties bijgehouden? Kies alles wat van toepassing is. **geen**
- Wat doet de partij die je contracteert: levert en draait zij de dienst, maakt zij de software, of verkoopt zij alleen door (reseller)? **onbekend**
- Gaat het om gevoelige persoonsgegevens: medische gegevens, strafrechtelijke gegevens, of andere bijzondere categorieën? **ja**
- Krijgt de leverancier beheertoegang tot systemen of gegevens (bijvoorbeeld voor hosting, technisch beheer of support)? **onbekend**
- Sluit je een raamovereenkomst waaronder later losse opdrachten (nadere overeenkomsten) worden geplaatst? **onbekend**
- Koop je samen met andere organisaties in (bijvoorbeeld andere gemeenten of GGD's)? **ja**
- Neem je de GIBIT 2025 op als inkoopvoorwaarden? **onbekend**
- Hoe erg is het als de dienst een werkdag niet werkt? **onbekend**
- Zit er AI in de dienst (bijvoorbeeld een taalmodel of automatische classificatie)? **onbekend**
- Draait de leverancier de dienst in een eigen datacenter, of bij een ander bedrijf (bijvoorbeeld een grote cloudaanbieder)? **onbekend**
- Wat is de geraamde opdrachtwaarde in euro's, exclusief btw, over de hele looptijd? **onbekend**

