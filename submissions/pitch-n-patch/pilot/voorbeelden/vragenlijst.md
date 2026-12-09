# Vragenlijst en herkomst

Elke vraag bestaat omdat het antwoord een eis aan- of uitzet, of een regel stuurt. Hieronder per vraag welke, met bron en vindplaats. Gegenereerd door `pilot.py --vragen`.

## Wat koop je: software die de leverancier voor je draait (SaaS), een platform of infrastructuur, of alleen licenties?

`dienstmodel` · keuze: saas, paas, iaas, licentie

Bepaalt welke eisen technisch zinvol zijn. Een SaaS-leverancier vraag je geen Infrastructure as Code.

- `WET-DA-01` Overstapvoorwaarden in het contract: _Data Act (EU), art. 25 lid 1 en lid 2 onder d, e en g_
- `VNG-G07` Volledige data-export in een open formaat: _Handreiking Cloud, bijlage 10, G07_
- `VNG-G09` Exitplan vooraf geregeld: _Handreiking Cloud, bijlage 10, G09_
- `VNG-S05` Dienst blijft beschikbaar tijdens de exitfase: _Handreiking Cloud, bijlage 10, S05_
- `GEZ-01` Gegevens per deelnemer gescheiden en apart over te dragen: _Handreiking Cloud, bijlage 10, S01 en G07 (toegepast per deelnemer)_
- `VNG-S03` Inzicht in subverwerkers en locaties: _Handreiking Cloud, bijlage 10, S03_
- `VNG-S09` Wijzigingen in subverwerkers actief melden: _Handreiking Cloud, bijlage 10, S09_
- `VNG-G11` Data en dienstverlening onder EU-recht: _Handreiking Cloud, bijlage 10, G11_
- `VNG-G16` Niet-EU-leveranciers alleen als er geen alternatief is: _Handreiking Cloud, bijlage 10, G16_
- `VNG-G26` Continuïteit en incidentafhandeling met responstijden: _Handreiking Cloud, bijlage 10, G26_
- `VNG-G32` Inzicht in back-up en herstel: _Handreiking Cloud, bijlage 10, G32_
- `VNG-G35` Herstel aantoonbaar getest: _Handreiking Cloud, bijlage 10, G35_
- `VNG-G29` Geo-redundantie: _Handreiking Cloud, bijlage 10, G29_
- `GIBIT-39` Continuïteit bij faillissement van de leverancier: _GIBIT (Gemeentelijke Inkoopvoorwaarden bij IT), GIBIT 2025, art. 39 (Waarborgen continuïteit); vgl. VNG bijlage 10, S10 (escrow)_
- `VNG-S04` Toegang van de leverancier beperkt, gecontroleerd en gelogd: _Handreiking Cloud, bijlage 10, S04_
- `SVB-O2` Privileged access tot infrastructuurbeheer (PAM/PIM): _Checklists soevereiniteit Profiel A, B en C (SVB, concept), checklist profiel B, O2 Privileged access tot infrastructuurbeheer (PAM/PIM)_
- `EMVI-2` Gunningscriterium: portabiliteit en lock-in: _Handreiking Cloud, bijlage 11, EMVI2_
- `VNG-P01` Infrastructure as Code: _Handreiking Cloud, bijlage 10, P01_

## Verwerkt de dienst persoonsgegevens? Denk ook aan gebruikersaccounts, dossiers, notities en logbestanden.

`persoonsgegevens` · ja_nee

Bij persoonsgegevens is de leverancier verwerker. De AVG verplicht dan een verwerkersovereenkomst.

- `WET-AVG-01` Verwerkersovereenkomst: _Algemene verordening gegevensbescherming (AVG / GDPR), art. 28 lid 3_
- `WET-AVG-02` Subverwerkers alleen met toestemming: _Algemene verordening gegevensbescherming (AVG / GDPR), art. 28 lid 2_

## Worden met deze dienst basisregistraties bijgehouden? Kies alles wat van toepassing is.

`wettelijke_registratie` · meerkeuze: geen, bag, brp, woz, bgt

Voor een basisregistratie schrijft de wet voor hoe en hoe snel gegevens naar de landelijke voorziening gaan.

- `WET-BAG-01` Koppeling met de landelijke voorziening BAG: _Wet basisregistratie adressen en gebouwen (Wet BAG), art. 31 lid 2 jo. art. 17 lid 2 onder b_
- `WET-BAG-02` Wijzigingen binnen een werkdag doorgeven: _Wet basisregistratie adressen en gebouwen (Wet BAG), art. 31 lid 1_

## Wat doet de partij die je contracteert: levert en draait zij de dienst, maakt zij de software, of verkoopt zij alleen door (reseller)?

`rol_leverancier` · keuze: dienstverlener, softwaremaker, reseller

Een reseller draait niets. Eisen over data, locatie en continuïteit moet je dan bij de softwaremaker of de hoster neerleggen.

- `RES-01` Bij een reseller liggen de eisen bij de softwaremaker en de hoster: _Proportioneel Leveranciers- en Contractmanagement (PLC), IBD, Classificatieproces PLC, §2.2 Ketenpositie_

## Gaat het om gevoelige persoonsgegevens: medische gegevens, strafrechtelijke gegevens, of andere bijzondere categorieën?

`bijzondere_persoonsgegevens` · ja_nee

Bij grootschalige verwerking daarvan is een DPIA verplicht, en vraag je de leverancier daaraan mee te werken.

- `WET-AVG-03` DPIA vóór contractering, met medewerking van de leverancier: _Algemene verordening gegevensbescherming (AVG / GDPR), art. 35 lid 3 onder b (DPIA bij grootschalige verwerking van bijzondere categorieën); art. 28 lid 3 onder f (bijstand van de verwerker)_

## Krijgt de leverancier beheertoegang tot systemen of gegevens (bijvoorbeeld voor hosting, technisch beheer of support)?

`beheertoegang_leverancier` · ja_nee

Wie beheertoegang heeft, kan bij de gegevens. Die toegang moet beperkt, gecontroleerd en gelogd zijn.

- `VNG-S04` Toegang van de leverancier beperkt, gecontroleerd en gelogd: _Handreiking Cloud, bijlage 10, S04_
- `SVB-O2` Privileged access tot infrastructuurbeheer (PAM/PIM): _Checklists soevereiniteit Profiel A, B en C (SVB, concept), checklist profiel B, O2 Privileged access tot infrastructuurbeheer (PAM/PIM)_

## Sluit je een raamovereenkomst waaronder later losse opdrachten (nadere overeenkomsten) worden geplaatst?

`raamovereenkomst` · ja_nee

Bij een raamovereenkomst reken je de grens voor een omzeteis anders uit.

- Omzetgrens bij een raamovereenkomst: _Aanbestedingswet 2012 and Aanbestedingsbesluit, art. 2.90 lid 5 onder c en d_

## Koop je samen met andere organisaties in (bijvoorbeeld andere gemeenten of GGD's)?

`gezamenlijke_inkoop` · ja_nee

De gegevens van elke deelnemer moeten dan gescheiden blijven, en elke deelnemer moet zelfstandig kunnen uitstappen.

- `GEZ-01` Gegevens per deelnemer gescheiden en apart over te dragen: _Handreiking Cloud, bijlage 10, S01 en G07 (toegepast per deelnemer)_
- Motiveren waarom niet in percelen wordt opgedeeld: _Aanbestedingswet 2012 and Aanbestedingsbesluit, art. 1.5 lid 2 en lid 3_

## Neem je de GIBIT 2025 op als inkoopvoorwaarden?

`gibit` · ja_nee

Veel contractafspraken (exit, verwerkersovereenkomst, SBOM, overname) staan al in de GIBIT. Die hoef je niet opnieuw als eis te schrijven, alleen te activeren.

- `WET-AVG-01` Verwerkersovereenkomst (activeren via GIBIT): _GIBIT (Gemeentelijke Inkoopvoorwaarden bij IT), art. 31 (Verwerkersrelatie)_
- `WET-AVG-02` Subverwerkers alleen met toestemming (activeren via GIBIT): _GIBIT (Gemeentelijke Inkoopvoorwaarden bij IT), art. 31 (Verwerkersrelatie, via de verwerkersovereenkomst)_
- `VNG-G09` Exitplan vooraf geregeld (activeren via GIBIT): _GIBIT (Gemeentelijke Inkoopvoorwaarden bij IT), art. 29 (Exit-plan, overstap, beperkte voortzetting)_
- `GIBIT-39` Continuïteit bij faillissement van de leverancier (activeren via GIBIT): _GIBIT (Gemeentelijke Inkoopvoorwaarden bij IT), art. 39 (Waarborgen continuïteit)_
- `GIBIT-25` Software Bill of Materials (SBOM) (activeren via GIBIT): _GIBIT (Gemeentelijke Inkoopvoorwaarden bij IT), art. 25 (Software Bill of Materials)_
- `GIBIT-26` Overname van de leverancier (activeren via GIBIT): _GIBIT (Gemeentelijke Inkoopvoorwaarden bij IT), art. 26 (Overname van onderneming)_

## Hoe erg is het als de dienst een werkdag niet werkt?

`continuiteit` · keuze: laag, midden, hoog

Bepaalt of je uitwijk en geo-redundantie vraagt, of dat back-up en herstel volstaan.

- `VNG-G35` Herstel aantoonbaar getest: _Handreiking Cloud, bijlage 10, G35_
- `VNG-G29` Geo-redundantie: _Handreiking Cloud, bijlage 10, G29_
- `EMVI-6` Gunningscriterium: continuïteit en herstel: _Handreiking Cloud, bijlage 11, EMVI6_

## Zit er AI in de dienst (bijvoorbeeld een taalmodel of automatische classificatie)?

`ai` · ja_nee

Bij AI vraag je naar training op jouw gegevens, de plek waar de AI draait, en de AI-verordening.

- `AI-01` Geen training op gegevens van de gemeente: _Handreiking Maatregelen- en bewijsvoering Digitale Soevereiniteit (SVB, hackathonversie), §4.6 profiel B; checklist profiel B, D1.5_

## Draait de leverancier de dienst in een eigen datacenter, of bij een ander bedrijf (bijvoorbeeld een grote cloudaanbieder)?

`hosting_door_derde` · ja_nee

Een eis aan 'de leverancier' raakt de hoster niet vanzelf. Je moet dan ook naar de keten vragen.

- `KETEN-01` Eisen gelden ook voor de hoster: _Proportioneel Leveranciers- en Contractmanagement (PLC), IBD, Classificatieproces PLC, §2.2 Ketenpositie_

## Wat is de geraamde opdrachtwaarde in euro's, exclusief btw, over de hele looptijd?

`opdrachtwaarde` · getal

Bepaalt wat je van een inschrijver mag vragen. Een omzeteis mag bijvoorbeeld niet hoger zijn dan driemaal de opdrachtwaarde.

- Omzeteis ten hoogste driemaal de opdrachtwaarde: _Aanbestedingswet 2012 and Aanbestedingsbesluit, art. 2.90 lid 3 en lid 5_
- Referentie ten hoogste 60% van de opdrachtwaarde: _Gids Proportionaliteit, 3e herziening, voorschrift 3.5 G_

