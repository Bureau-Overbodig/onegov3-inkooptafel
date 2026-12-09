# GIBIT 2025: artikelen en toelichting

| | |
|---|---|
| **Titel** | GIBIT 2025, Artikelen en GIBIT 2025, Toelichting per artikel |
| **Uitgever** | VNG Realisatie |
| **Versie** | 12 februari 2026 (op vng.nl geplaatst in maart 2026) |
| **Omvang** | 40 p. (artikelen, 46 artikelen in 4 delen) en 45 p. (toelichting) |
| **Status** | Model-inkoopvoorwaarden. Gelden alleen als de gemeente ze van toepassing verklaart; elk artikel is in de overeenkomst af te wijken. |
| **Bron** | vng.nl/sites/default/files/2026-03/gibit-2025-artikelen.pdf en ...-toelichting-per-artikel.pdf |
| **Hash** | Beide gelijk aan `manifest.yaml` (opgehaald 9 dec 2026 via de browser, omdat vng.nl automatische downloads weigert) |
| **Gelezen** | Gericht: art. 7, 8, 22 t/m 39, plus zoektermen over EU, locatie, escrow, overname en opzegging. Toelichting bij 22, 25, 26, 29, 30, 38, 39. |

## Structuur

I Algemeen deel (art. 1 t/m 30), II Privacy, beveiliging en archivering (31 t/m 33), III Dienstverlening op Afstand (34 t/m 39, alleen SaaS/cloud), IV Open Source (40 t/m 46). Citeer als "GIBIT 2025, art. 29.5".

## Wat de GIBIT voor soevereiniteit al regelt

| Thema | Artikel | Wat er staat (eigen woorden) |
|---|---|---|
| Toegang tot eigen data | 22.1 t/m 22.7 | Leverancier meldt welke data de dienst genereert, geeft kosteloos toegang en export in een leesbaar formaat, mét beschrijving van het datamodel. Geldt ook voor niet-persoonsgegevens en IoT (stoplichten, camera's). |
| Data na einde contract | 22.8 | Leverancier gebruikt data alleen voor het contract; vernietigt pas na twee schriftelijke kansen om te downloaden, met minstens 30 dagen ertussen. |
| Keten zichtbaar | 25.1 (SBOM) | Kosteloze SBOM met eigen, derden- en toegeleverde programmatuur, de toeleveringsketen, **de ontvangers van de data en de fysieke locaties van de data**. ISO/IEC 5230 telt als bewijs (25.2). |
| Overname | 26.1, 27 | Na overname blijft de leverancier aan alle eisen voldoen. Bij een ingrijpende wijziging in zeggenschap mag de gemeente ontbinden (art. 27). |
| Controle | 28 | Audit door een onafhankelijke derde, maar pas na een informatieverzoek en bij "gerede twijfel" of een gerechtvaardigd belang (28.3). Controle door de IBD als CSIRT mag zonder die drempel (28.7). |
| Exit | 29 | Exitplan op verzoek, jaarlijks bijwerken, mag getest worden (29.3). Overstap zonder belemmeringen, maar **zonder afgifte van broncode** (29.5). Kosteloos alleen bij toerekenbaar tekortschieten (29.7). Beperkte voortzetting om data te raadplegen (29.8). |
| Recht en rechter | 30 | Uitsluitend Nederlands recht, de rechter in het arrondissement van de gemeente; bewust geen arbitrage (openbaarheid). |
| Beveiliging | 32 | Leverancier staat in voor de normen uit art. 8.1. Standaard RPO 28 uur en RTO 16 werkuren in 85% van de gevallen (32.5). |
| Beschikbaarheid | 37.2 | Zonder afspraak: 98% per maand, alleen werkdagen 9 tot 17 uur. |
| Derdenverklaring | 38 | Jaarlijkse TPM of ISO-certificaat bij generieke SaaS; binnen 3 maanden een verbeterplan bij kritieke bevindingen. |
| Continuïteit | 39 | Op verzoek aanvullende afspraken: **data-escrow**, borgstelling door een derde, of een tripartiete regeling zodat een derde het werk kan overnemen. Tegen redelijke vergoeding. |

## Inzichten voor de tool

1. **De GIBIT zegt niets over jurisdictie.** Er staat geen enkele bepaling in over de EU of EER, buitenlandse autoriteiten, CLOUD Act-verzoeken, datalocatie binnen de EU of de herkomst van de leverancier. Alles over juridische soevereiniteit (SOV-1 en SOV-2 in ECSF-termen) moet dus als eigen eis in het bestek. Dit bevestigt de keuze in `pilot/bibliotheek.yaml` om JUR- en locatie-eisen niet naar de GIBIT te verwijzen; de uitleg bij `LOC-01` zegt dat al.
2. **De SBOM is een bruikbaar haakje voor datalocatie.** Art. 25.1 onder v en vi verplicht de leverancier om de ontvangers en de fysieke locaties van de data te melden. Dat is transparantie, geen eis: de gemeente weet waar data staat, maar mag het niet afdwingen. Voorstel: een locatie-eis in het bestek plus de SBOM als bewijs tijdens het contract.
3. **Art. 39 gaat over data-escrow, niet over broncode.** De bibliotheek zei eerst "GIBIT art. 39 dekt de broncode". Dat klopte niet: art. 39 noemt data-escrow, borgstelling en een overnemende derde. Art. 29.5 sluit afgifte van broncode juist uit. Broncode-escrow moet dus altijd als eigen eis. **Verwerkt in `pilot/bibliotheek.yaml` (GIBIT-39 en AUT-02).** Kanttekening: de overnemende derde uit art. 39.2 onder iii krijgt "alle benodigde gegevens", en daar kun je broncode onder laten vallen; maar dan moet je het wel zo afspreken.
4. **De opzegtermijn kan botsen met de Data Act.** Art. 27.2: bij een contract voor onbepaalde tijd heeft de gemeente een opzegtermijn van 3 maanden (de leverancier 18). De Data Act (art. 25, zoals in eis WET-DA-01 van de bibliotheek) staat hoogstens 2 maanden toe om een overstap te starten. Opzegging en overstap zijn niet hetzelfde begrip, dus dit moet een jurist nog bevestigen. De tool kan het in elk geval melden bij `gibit = ja` en dienstmodel SaaS. Dit bevestigt de bestaande les "`gibit_dekking: deels`".
5. **Het auditrecht heeft een drempel.** Zonder aanvullende clausule geen periodieke audit (28.3). De IBD lost dit op met een eigen clausule (zie `ibd-plc-templates-en-register.md`). Op borgingsniveau 2 en 3 moet de tool die clausule voorstellen. **Verwerkt: `AUDIT-01` en `AUDIT-02`.**
6. **De beveiligingsnorm is niet meer vanzelf van toepassing.** De toelichting bij art. 8 zegt dat de Gemeentelijke ICT-kwaliteitsnormen sinds 2025 alleen gelden als partijen ze expliciet kiezen. Art. 32.1 verwijst naar die normen. Zonder keuze in de overeenkomst is art. 32.1 dus hol. De tool moet bij `gibit = ja` de vraag "welke normen verklaar je van toepassing?" stellen. **Verwerkt: aandachtspunt `GIBIT-NORM`.**
7. **De standaardwaarden zijn laag voor kritieke processen.** 98% beschikbaarheid op kantooruren, RPO 28 uur en RTO 16 werkuren. Voor een BAG-koppeling met een termijn van één werkdag (Wet BAG art. 31) is dat krap. Bij continuïteit "midden" of "hoog" hoort een eigen SLA-eis.
8. **Een broker moet de GIBIT doorleggen** (23.7). Bij een reseller-casus is dat de juiste haak: de reseller moet de GIBIT laten gelden tegenover de producent, en mag alleen met toestemming afwijken. Dat past bij de reseller-casus in pilot 1.
9. **De SBOM is vertrouwelijk, en de toelichting vraagt om proportionaliteit.** Uitgebreid bij kritieke systemen (burgerzaken, financiën), lange looptijd, veel koppelingen; licht bij eenvoudige producten. Dat is een kant-en-klare proportionaliteitsregel.

## Niet gevonden

Geen bepalingen over: sleutelbeheer door de klant, beheer vanuit de EU, personeel met screening, onderaannemers (behalve via de SBOM), meldplicht bij verzoeken van buitenlandse overheden, of een Europese fallback.
