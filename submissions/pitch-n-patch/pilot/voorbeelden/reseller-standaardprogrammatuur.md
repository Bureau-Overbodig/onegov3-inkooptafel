# Soevereiniteit in de aanbesteding: Standaardprogrammatuur via een reseller, GGD Hollands Noorden

**SEAL-2** · 1 eisen in plaats van 21 op dit niveau, 0 via de GIBIT, 0 gunningscriteria, 4 open vragen.

## 1. Vóór publicatie: zelf regelen

_Wat de organisatie zelf moet uitzoeken of vastleggen voordat de aanbesteding de markt op gaat._

- **Uitzoeken:** Verwerkt de dienst persoonsgegevens? Denk ook aan gebruikersaccounts, dossiers, notities en logbestanden.  
  Bij persoonsgegevens is de leverancier verwerker. De AVG verplicht dan een verwerkersovereenkomst. Hangt ervan af: `WET-AVG-01`, `WET-AVG-02`

- **Uitzoeken:** Gaat het om gevoelige persoonsgegevens: medische gegevens, strafrechtelijke gegevens, of andere bijzondere categorieën?  
  Bij grootschalige verwerking daarvan is een DPIA verplicht, en vraag je de leverancier daaraan mee te werken. Hangt ervan af: `WET-AVG-03`

- **Uitzoeken:** Draait de leverancier de dienst in een eigen datacenter, of bij een ander bedrijf (bijvoorbeeld een grote cloudaanbieder)?  
  Een eis aan 'de leverancier' raakt de hoster niet vanzelf. Je moet dan ook naar de keten vragen. Hangt ervan af: `KETEN-01`

- **Uitzoeken:** Zit er AI in de dienst (bijvoorbeeld een taalmodel of automatische classificatie)?  
  Bij AI vraag je naar training op jouw gegevens, de plek waar de AI draait, en de AI-verordening. Hangt ervan af: `AI-01`

### RES-01 Bij een reseller liggen de eisen bij de softwaremaker en de hoster

> Vraag de reseller de voorwaarden van de producent te leveren, en beoordeel per nadere overeenkomst of het product een clouddienst is. Is dat zo, stel de eisen voor dat dienstmodel dan aan de producent of de hoster, via de reseller.

Waarom: Een reseller verkoopt licenties en draait niets. Eisen over data, locatie, back-up en exit raken hem niet. De IBD noemt dit de ketenpositie.  
Aan: gemeente · Bron: _Proportioneel Leveranciers- en Contractmanagement (PLC), IBD, Classificatieproces PLC, §2.2 Ketenpositie · basis: referentie · ✓ nagelezen_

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

