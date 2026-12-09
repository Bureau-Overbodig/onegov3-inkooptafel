# Standaardprogrammatuur via een reseller, GGD Hollands Noorden

**SEAL-niveau:** SEAL-2 · **Scope:** dienstmodel = licentie, persoonsgegevens = onbekend, wettelijke_registratie = geen, gezamenlijke_inkoop = nee, gibit = onbekend, continuiteit = midden, ai = onbekend, hosting_door_derde = onbekend, opdrachtwaarde = 14000000, rol_leverancier = reseller, bijzondere_persoonsgegevens = onbekend, beheertoegang_leverancier = nee, raamovereenkomst = ja

> Op SEAL-2 staan **21** items in de bibliotheek. Passend bij deze scope: **1** eisen, **0** via GIBIT, **0** gunningscriteria. **23** weggelaten met reden, **4** open vragen.

## Eerst beantwoorden

**Verwerkt de dienst persoonsgegevens? Denk ook aan gebruikersaccounts, dossiers, notities en logbestanden.**  
Waarom: Bij persoonsgegevens is de leverancier verwerker. De AVG verplicht dan een verwerkersovereenkomst.  
Hangt ervan af: `WET-AVG-01`, `WET-AVG-02`

**Gaat het om gevoelige persoonsgegevens: medische gegevens, strafrechtelijke gegevens, of andere bijzondere categorieën?**  
Waarom: Bij grootschalige verwerking daarvan is een DPIA verplicht, en vraag je de leverancier daaraan mee te werken.  
Hangt ervan af: `WET-AVG-03`

**Draait de leverancier de dienst in een eigen datacenter, of bij een ander bedrijf (bijvoorbeeld een grote cloudaanbieder)?**  
Waarom: Een eis aan 'de leverancier' raakt de hoster niet vanzelf. Je moet dan ook naar de keten vragen.  
Hangt ervan af: `KETEN-01`

**Zit er AI in de dienst (bijvoorbeeld een taalmodel of automatische classificatie)?**  
Waarom: Bij AI vraag je naar training op jouw gegevens, de plek waar de AI draait, en de AI-verordening.  
Hangt ervan af: `AI-01`

## Eisen (1)

### BEV-01 Informatiebeveiliging aantoonbaar
*Aan: dienstverlener*

> De leverancier toont aan dat zijn informatiebeveiliging is ingericht volgens ISO/IEC 27001 of een gelijkwaardige norm.

Waarom: Vraag 'of gelijkwaardig' en accepteer ander bewijs. Een certificaat is voor een kleine leverancier duur; de Gids Proportionaliteit vraagt alternatieven toe te laten.  
Bewijs: ISO/IEC 27001-certificaat met een passende scope.  
Ook goed: ISAE 3402 type II- of SOC 2-verklaring; of een onderbouwde eigen verklaring (IBD PLC: volstaat bij een lager borgingsniveau).  
Bron: _GIBIT (Gemeentelijke Inkoopvoorwaarden bij IT), GIBIT 2025, art. 32 (Informatiebeveiliging) en art. 38 (Periodieke derdenverklaring); dit is het bewijs bij inschrijving, de GIBIT regelt de verplichting tijdens het contract · basis: contract · ✓ nagelezen_

## Let op (1)

### RES-01 Bij een reseller liggen de eisen bij de softwaremaker en de hoster
*Aan: gemeente*

> Vraag de reseller de voorwaarden van de producent te leveren, en beoordeel per nadere overeenkomst of het product een clouddienst is. Is dat zo, stel de eisen voor dat dienstmodel dan aan de producent of de hoster, via de reseller.

Waarom: Een reseller verkoopt licenties en draait niets. Eisen over data, locatie, back-up en exit raken hem niet. De IBD noemt dit de ketenpositie.  
Bewijs: n.v.t.  
Bron: _Proportioneel Leveranciers- en Contractmanagement (PLC), IBD, Classificatieproces PLC, §2.2 Ketenpositie · basis: referentie · ✓ nagelezen_

## Proportionaliteit

- Stel in beginsel geen omzeteis. Bij een raamovereenkomst geldt als grens driemaal de waarde van de specifieke opdrachten die gelijktijdig worden uitgevoerd; is die niet bekend, dan driemaal de waarde van de raamovereenkomst (**€ 42.000.000**). Reken met de eerste als dat kan. _Aanbestedingswet 2012 and Aanbestedingsbesluit, art. 2.90 lid 3 en lid 5 onder c en d · ✓ nagelezen_
- Vraag hoogstens één referentie per kerncompetentie, met een omvang van ten hoogste 60% van de opdrachtwaarde: **€ 8.400.000**. _Gids Proportionaliteit, 3e herziening, voorschrift 3.5 G · ✓ nagelezen_

## Weggelaten (23)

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

