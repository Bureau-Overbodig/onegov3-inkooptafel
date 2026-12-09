# Kruistabel: thema's over de bronnen heen

**Wat dit is:** een eigen koppeling, opgesteld op 9 dec 2026 op basis van de samenvattingen in deze map. De bronnen leggen deze verbanden niet zelf. Gebruik het als startpunt voor de eisenbibliotheek: één thema wordt één of meer eisen, en elke eis krijgt een primaire bron en verwijzingen naar de andere bronnen.

**Legenda:**
- **ECSF**: het SOV-doel en de factor (`ecsf.md`)
- **VNG**: het eis-id uit bijlage 10 (`vng-handreiking-cloud.md`). Tussen haakjes staat het nummer volgens H3/H6, als dat anders is.
- **DICTU**: het criteriumnummer (`dictu-toetsingsinstrument.md`)
- **IT-sourcing**: B- of C-nummer (`rijksbrede-handreiking-it-sourcing.md`)
- **SVB**: maatregel-id ([`data/svb-maatregelen.yaml`](../../../data/svb-maatregelen.yaml))
- **Wettelijk**: een mogelijke wettelijke ondergrens. *Niet zelf gelezen; de wettekst moet nog worden nagekeken.*

| Thema | ECSF | VNG | DICTU | IT-sourcing | SVB | Wettelijk (na te kijken) | Voor welke scope (onze inschatting) |
|---|---|---|---|---|---|---|---|
| **Exit en migratieplan** | SOV-4 (migreren zonder lock-in) | G09, G17, G20; S05 (S07), S06 (S08) | 5.3.4 | B-3.4, B-6.1, B-6.3; C-3.4, C-6.1 | A-TS-01, A-TS-04, A-TS-07, B-TS-02, B-TS-09, C-TS-01, C-TS-02, C-TS-07 | Data Act: overstappen tussen dataverwerkingsdiensten (hoofdstuk VI) | Elke dienst waarbij de leverancier data of beheer heeft. **Niet** bij alleen een licentie voor on-premise. |
| **Data-export en portabiliteit** | SOV-4, SOV-6 | G07, G08; S01, S02, S08 (S03) | 5.3.1 | C-2.6, C-4.1, C-4.2 | A-DS-05, B-TS-09, C-TS-03 | Data Act (hoofdstuk VI); AVG art. 20 (alleen voor betrokkenen) | SaaS en hosting; bij PaaS/IaaS ook P01, P02, P09 (IaC en config) |
| **Open standaarden en interoperabiliteit** | SOV-6 | G06, G10 | 5.3.1 | B-2.2, C-4.1 | A-TS-06, B-TS-07 | Pas-toe-of-leg-uitlijst van het Forum Standaardisatie *(nog niet in onze bronnen)* | Alles, inclusief licenties en maatwerk |
| **Datalocatie EU/EER** | SOV-3 (geen terugval naar derde landen) | G11 | 5.2.1 | — | A-DS-03, B-DS-01, B-DS-08, C-DS-01, C-DS-07 | AVG art. 44–49 (doorgifte); geen algemene verplichting tot opslag in de EU | Alleen als de leverancier data opslaat of verwerkt. ⚠️ "NL als voorkeur" (C-DS-01) is gevoelig voor proportionaliteit en herkomst. |
| **Sleutelbeheer bij de klant** | SOV-3 (alleen de klant heeft cryptografische controle) | — (GEMMA S2: "sleutels onder gemeentelijke controle") | 5.2.2 | — | B-DS-02, B-DS-04, C-DS-02 | — | Hoge vertrouwelijkheid (bijzondere persoonsgegevens, S2/S1), en alleen als data bij de leverancier staat |
| **Datavorderingen betwisten en melden** | SOV-2 (kanalen voor toegang door buitenlandse autoriteiten) | G14 | 5.2.3 | — | C-DS-04 | — | Elke dienst met data bij de leverancier |
| **Data-eigendom bij de gemeente** | SOV-3 | G13 | — | — | — | AVG art. 28 (verwerker handelt alleen in opdracht) | Elke dienst met data bij de leverancier |
| **Eigendom, zeggenschap, change of control** | SOV-1 | G12 | 5.1.1, 5.1.2 | B-6.2; C-5.3 | A-OS-06, B-OS-10, B-TS-05, C-OS-04, C-OS-07, C-OS-12 | Wet Vifo (genoemd in IT-sourcing, bijlage A) | Melden van wijzigingen: breed toepasbaar. ⚠️ Eisen aan vestiging of herkomst: zie de Gids, regel P5. |
| **Subverwerkers en keten** | SOV-5 (zicht op de keten, auditrecht) | G03; S03 (S04), S09 (S06) | 5.4.3 | C-3.5 | B-OS-05, B-OS-09, B-OS-17, C-DS-08, C-OS-03 | AVG art. 28 lid 2 en 4 (subverwerkers) | Elke dienst met data bij de leverancier |
| **Control plane in de EU** | SOV-4 | P03 (P04); G25 | 5.4.1 | — | B-OS-12 (service delivery chain) | — | PaaS/IaaS en hosting. Bij SaaS impliciet. |
| **Privileged access en personeel** | SOV-4 (support vanuit de EU), SOV-7 | S04 (S05) | 5.4.2, 5.5.1 | — | A-DS-06, B-OS-03, B-OS-07, C-OS-02, C-OS-05, C-TS-11 | BIO2 | Als de leverancier beheer met toegang tot data doet. ⚠️ "EU-burgers" (DICTU 5.4.2) is gevoelig voor herkomst. |
| **Logging en monitoring voor de klant** | SOV-7 (klant ziet logs zelf) | G23; P04 (P06) | — | — | A-DS-02, B-DS-03, B-OS-04 | BIO2 8.15 | Hosting, PaaS/IaaS en SaaS |
| **Auditrecht** | SOV-5, SOV-7 | G22, G24 | 5.4.1/5.4.2 (niveau 5 = geaudit) | C-3.5 | A-OS-01, B-OS-06 | AVG art. 28 lid 3 sub h | Breed. De zwaarte hangt af van de opdrachtwaarde (Gids 3.5 B). |
| **Certificering (ISO 27001, SOC 2)** | SOV-7 | — | 5.5.1 | B-3.3 (accreditaties volgens de BIO) | B-OS-02 | — | ⚠️ Altijd met "of gelijkwaardig" (Gids, regel P4). Bij kleine opdrachten: als gunningscriterium, of een eigen verklaring plus auditrecht. |
| **Continuïteit en incidentrespons** | SOV-1 (doordraaien bij een stopverzoek) | G26, G28, G31 | 5.4.3 | B-4.1 | A-OS-02, A-OS-04, B-OS-20, B-OS-21, B-OS-22, C-OS-16, C-OS-18 | Cbw (zorgplicht en meldplicht), Wwke (alleen kritieke entiteiten) | Hangt af van de kritikaliteit (BBN). Alles met een SLA. |
| **Geo-redundantie en uitwijk** | — | G27, G29, G30; P05 (P07), P11 | — | — | B-TS-06, B-TS-12, C-TS-04, C-TS-12 | — | BBN2 en hoger; vooral hosting en PaaS/IaaS |
| **Back-up en onafhankelijk herstel** | — | G32–G38; P06 (P08), P10 (P09) | — | — | A-TS-02, C-TS-13 | BIO2 8.13 | BBN1+ verplicht volgens de VNG (G32–G38) |
| **Escrow en continuïteit bij faillissement** | SOV-4 (broncode, know-how) | S10 | 5.3.3 | — | — | — | SaaS en licenties van kleinere leveranciers. Een alternatief voor omzeteisen (Gids, regel P1). |
| **Open source en broncode** | SOV-6 (open licenties) | — | 5.3.2, 5.3.3 | — | B-TS-07 | — | Maatwerk en licenties. Als gunningscriterium. |
| **Multi-vendor en concentratie** | SOV-5 | G01, G02, G04, G05; P08 (P10, wens) | — | C-2.7, C-2.9, C-2.13, C-3.3 | B-OS-14, B-TS-08, C-OS-17 | Aw art. 1.5 (percelen) | Grote opdrachten (HenT). Bij kleine opdrachten disproportioneel. |
| **Financiële gezondheid leverancier** | SOV-1 (EU-financiering) | — | — | B-3.3, B-5.1; C-3.3 | A-OS-08, B-OS-14 | ⚠️ Aw art. 2.90: een omzeteis in beginsel niet, en maximaal 3× | Als contractmonitoring, niet als selectie-eis bij kleine opdrachten |
| **AI: datagebruik en modellen** | SOV-3 (AI-factoren) | — | 5.2.1 (training), 5.3.3 (uitlegbaarheid) | — | B-DS-07, C-DS-06 | AI Act *(niet gelezen)* | **Alleen als er AI in de scope zit** |
| **Lifecycle en roadmap** | — | S07 (S09, wens) | — | — | — | — | SaaS, als gunningscriterium |
| **Eigen organisatie (geen eis aan de leverancier)** | — | — | — | B-1.3 (BIA/PIA), B-5.2 | A-DS-07, A-DS-08, A-OS-10, B-OS-15 … | — | **Hoort niet in het bestek.** Dit is een checklist voor de gemeente zelf. |
| **Duurzaamheid** | SOV-8 | — | — | C-2.11, C-5.5 | — | — | Gunningscriterium |

## Wat opvalt

1. **De VNG-handreiking (bijlage 10) dekt continuïteit, herstel, portabiliteit en governance het best.** Data en AI (sleutelbeheer, AI), personeel en certificering ontbreken daar. Die vullen de SVB, DICTU en ECSF aan.
2. **De SVB dekt het breedst** (113 maatregelen), maar haar verwijzingen zijn indirect en soms dubbelzinnig (zie de IT-sourcing-notitie).
3. **Een aantal thema's raakt de herkomst van de leverancier**: vestiging, zeggenschap, EU-personeel, "NL als voorkeur", "niet-EU-leveranciers alleen als …". Die zijn juridisch gevoelig (Gids, regel P5). Formuleer ze waar mogelijk **functioneel** en **op de dienst gericht** ("toegang door derden is technisch onmogelijk"), of maak er een gunningscriterium van. **Laat dit nakijken door een jurist of de owners.**
4. **Een aantal thema's is pas relevant bij een bepaalde scope:**
   - AI alleen bij AI;
   - control plane en IaC alleen bij PaaS/IaaS of hosting;
   - escrow vooral bij SaaS en licenties;
   - multi-vendor alleen bij grote opdrachten.

   Dat zijn precies de selectieregels die de tool nodig heeft.
5. **De wettelijke ondergrens** (AVG art. 28 en 44–49, de Data Act over overstappen, Cbw, Wwke) is nog **niet uit de wetstekst gehaald**. EUR-Lex en wetten.overheid.nl blokkeerden automatische toegang. Dit moet nog met de hand.
