# Pilot: BAG-casus Purmerend

Een eerste, bewust eenvoudige pilot om onze ideeën te valideren (zie [`../docs/uitwerking.md`](../docs/uitwerking.md)). Geen product: scope-feiten erin, een passende en herleidbare eisenset eruit.

## Demo (UI)

Open **[`ui/index.html`](ui/index.html)** in een browser. Dubbelklikken volstaat: geen server, geen installatie, en het werkt offline.

De UI begeleidt je in drie stappen:

1. **Start:** kies een voorbeeldcasus of "Nieuwe inkoop", en het SEAL-niveau. Dat niveau komt uit de classificatie en staat vooraf vast.
2. **Vragen:** één vraag tegelijk, per thema ("Wat koop je?", "Welke gegevens?", "Wie kan erbij?", "Wat als het stopt?", "Hoe contracteer je?"). Elk thema zegt waarom het voor soevereiniteit telt, en elke vraag waarom hij gesteld wordt en welke eisen en bronnen ervan afhangen. Na elk antwoord zie je meteen het effect ("+2 eisen: Verwerkersovereenkomst; …"). Vragen die bij je antwoorden niets meer uitmaken, slaat de UI over. Een antwoord uit de casus vraagt om bevestiging ("Klopt, volgende"). Rechts groeit de tussenstand mee.
3. **Wat neem je op in de aanbesteding?** Het advies is ingedeeld naar de aanbestedingsstukken:
   1. *Vóór publicatie: zelf regelen*: open vragen, aandachtspunten en de motivering bij percelen.
   2. *Selectieleidraad*: grenzen voor omzet- en referentie-eisen, in euro's.
   3. *Programma van Eisen*: bestektekst plus het bewijs bij inschrijving.
   4. *Gunningscriteria*.
   5. *Overeenkomst*: contractbepalingen, en welke GIBIT-artikelen je van toepassing verklaart.
   6. *Verantwoording voor het dossier*: wat je bewust niet vraagt, en waarom.

   Met "Kopieer als tekst" neem je het over in je stukken. Onderaan staan de antwoorden waarop het advies rust, elk te wijzigen.

Demoscript van 3 minuten: kies de BAG-casus → loop de vragen door met "Klopt, volgende" → zet persoonsgegevens op "Weet ik niet" en daarna op "Ja" (de AVG-eisen komen erbij) → kies "Ja" bij de GIBIT (4 eisen gaan naar de GIBIT) → open in het advies WET-BAG-01 (Wet BAG art. 31, met link). Doe daarna "Nieuwe inkoop" met "Alleen licenties" en "Reseller": de helft van de vragen vervalt en er blijft 1 eis over.

De UI gebruikt dezelfde YAML. `ui/build.py` zet die om naar `ui/data.js`, en een test controleert dat `ui/engine.js` exact dezelfde selectie maakt als `pilot.py`. Er is één bron van waarheid, en er draait geen LLM.

## Commandoregel

```bash
pip install pyyaml pytest
python pilot.py casussen/bag-purmerend.yaml                         # zoals aangekondigd (3 open vragen)
python pilot.py casussen/bag-purmerend.yaml --antwoord persoonsgegevens=ja --antwoord gibit=ja --antwoord hosting_door_derde=ja
python pilot.py casussen/bag-purmerend.yaml --seal SEAL-3            # zelfde scope, hoger niveau
python pilot.py --check                                              # kwaliteitscheck op de bibliotheek
pytest tests
```

De uitvoer van deze drie runs staat in [`voorbeelden/`](voorbeelden/).

## Opbouw

| Bestand | Wat |
|---|---|
| [`feiten.yaml`](feiten.yaml) | 9 scope-vragen in gewone taal, elk met een "waarom". "onbekend" is altijd een geldig antwoord |
| [`bibliotheek.yaml`](bibliotheek.yaml) | 26 handgekozen items: wet (Wet BAG, AVG, Data Act), VNG-handreiking cloud, GIBIT 2025, IBD PLC, SVB. Elk item heeft een bron uit `data/sources.yaml`, een vindplaats en de markering "nagelezen" |
| [`casussen/bag-purmerend.yaml`](casussen/bag-purmerend.yaml) | De casus: alleen wat in de openbare aankondiging staat, de rest is "onbekend" |
| [`pilot.py`](pilot.py) | Selectie, open vragen, GIBIT, proportionaliteit, kwaliteitscheck, Markdown-uitvoer (alleen PyYAML) |
| [`ui/`](ui/) | De demo: `index.html` + `engine.js` (dezelfde logica in JavaScript) + `data.js` (gegenereerd door `build.py`) |
| [`bibliotheek/`](bibliotheek/) | Kandidaat-eisen uit alle bronnen (VNG, SVB, IBD, DICTU, wetten), nog na te lezen; `importeer.py` maakt de VNG-, SVB- en DICTU-bestanden opnieuw |
| [`bronnen.yaml`](bronnen.yaml) | Per bron wat de tool ermee doet (ook als hij geen eisen oplevert) |
| [`tests/`](tests/) | 93 tests: de ideeën, de kwaliteitscheck, en of de UI en Python precies hetzelfde uitkomen |

## Wat de pilot laat zien (BAG, SEAL-2)

| | Zoals aangekondigd | Vragen beantwoord |
|---|---|---|
| Items op SEAL-2 als je de scope negeert | 21 | 21 |
| Eisen | 13 | 12 |
| Geregeld via GIBIT (activeren) | — | 4 |
| Gunningscriteria | 1 | 1 |
| Weggelaten, elk met een reden | 13 | 13 |
| Open vragen | 3 | 0 |

1. **De scope snijdt, en zegt waarom.** Geen AI, dus geen AI-eis. SaaS, dus geen Infrastructure as Code. Continuïteit is "midden", dus geen geo-redundantie. Elke weggelaten eis staat in de lijst met een reden.
2. **"Weet ik niet" werkt als ontwerpkeuze.** De aankondiging zegt niets over persoonsgegevens, de GIBIT of de hoster. Daar maakt de tool drie vragen van, met per vraag de eisen die ervan afhangen. Dat helpt de inkoper meer dan 72 eisen om weg te strepen.
3. **De wettelijke ondergrens maakt de casus concreet.** Wet BAG art. 31 (wijzigingen binnen een werkdag, via het voorgeschreven koppelvlak) is de echte kern van deze inkoop. Die eis valt op geen enkel niveau weg. De wet maakt ook "continuïteit = midden" verdedigbaar: dat is geen gevoel, het volgt uit de termijn van een werkdag.
4. **Gezamenlijke inkoop levert een eigen eis op:** gegevens per gemeente gescheiden en apart over te dragen. Daarnaast een proportionaliteitsregel: motiveer waarom je niet in percelen opdeelt (Aw art. 1.5).
5. **Proportionaliteit in bedragen.** Een omzeteis in beginsel niet, en anders hoogstens € 600.000. Een referentie hoogstens € 120.000. Een certificaat met "of gelijkwaardig" en ander bewijs toegestaan.
6. **Herkomst is geen knock-out.** VNG-G16 komt op SEAL-3 als *aandachtspunt*, met een verwijzing naar PIANOo. De kwaliteitscheck blokkeert het als harde eis.

## Wat we ervan leren (dit is het eigenlijke resultaat)

- ⚠️ **"Geregeld in de GIBIT" moet je per bepaling controleren.** Eerst stond de overstapeis uit de Data Act op "via GIBIT art. 29". Bij het nalezen bleek dat art. 29 het exitplan en de overstap regelt, maar de termijnen uit Data Act art. 25 niet noemt (opzegtermijn hoogstens 2 maanden, minstens 30 dagen om gegevens op te vragen). → De bibliotheek heeft een veld **`gibit_dekking: volledig | deels`** nodig, en "deels" moet altijd als eis blijven staan.
- ⚠️ **Contractafspraak of bewijs bij inschrijving: dat zijn twee dingen.** Informatiebeveiliging staat in de GIBIT (art. 32 en 38) als verplichting tijdens het contract. Het bewijs dat je bij de inschrijving vraagt (ISO 27001 of gelijkwaardig) hoort in het bestek. → De bibliotheek heeft een veld **`moment: inschrijving | contract | uitvoering`** nodig.
- ⚠️ **De SEAL-niveaus per eis zijn nu een inschatting van ons team. Dat is de zwakste plek.** Bruikbare bronnen: de BBN-matrix van de VNG (vereist of gewenst per BBN, apart voor SaaS en PaaS/IaaS) en de SEAL-definities van de ECSF. Hoe BBN zich tot SEAL verhoudt, moeten we aan de challenge-owners vragen.
- **Feiten kun je afleiden uit de wet.** Als `wettelijke_registratie = bag`, dan is continuïteit minstens "midden", vanwege Wet BAG art. 31. Zo'n afleidingsregel met bron is beter dan de inkoper ernaar te laten raden.
- **Eis of wens hangt af van het niveau.** De VNG maakt een eis op een lager BBN tot een wens, in plaats van hem weg te laten. De pilot kent dat onderscheid nog niet.
- **Nog niet gebouwd:**
  - een motiveringstekst per weggelaten eis voor het aanbestedingsdossier;
  - uitvoer naar een bestekformaat.

## Grenzen

- Het is een kleine bibliotheek van 26 items, handgekozen voor deze casus. De getallen hierboven zeggen iets over het mechanisme, niet over de omvang.
- De bestekteksten zijn eigen formuleringen op basis van de bronnen, en geen juridisch advies.
- De aannames uit de casus (SEAL-2, continuïteit "midden") staan in [`casussen/bag-purmerend.yaml`](casussen/bag-purmerend.yaml).

## Herhaalbaar, zonder LLM

Dezelfde antwoorden geven altijd dezelfde eisen, met dezelfde redenen. De selectie is pure regelgeving uit YAML (`als`-voorwaarden, niveaus, basis), en er draait geen taalmodel. Dat is bewust: de challenge vraagt dat beslissingen leesbaar en testbaar zijn ("no decision hidden in a prompt"), en een inkoper moet een uitkomst kunnen verdedigen.

Een LLM heeft alleen geholpen bij het **opstellen** van de bibliotheek: bronnen samenvatten en eisteksten formuleren (Claude, via Claude Code). Elke eis is daarna nagelezen in de brontekst (`verified: true`, met vindplaats). Een LLM zou later kunnen helpen bij het voorstellen van nieuwe eisen of het invullen van scope-vragen uit een aankondiging, maar altijd als voorstel dat een mens controleert, nooit bij de selectie zelf.

## Niet op één casus ingericht

De motor kent geen casus. Een casus is alleen een YAML-bestand met een SEAL-niveau en antwoorden op de vragen uit `feiten.yaml`, en alles wat je niet weet laat je op `onbekend`. Wat niet vaststaat, wordt een vraag; er wordt niets aangenomen.

Getest op alle vier de casussen uit `cases/`, die heel verschillend zijn:

| Casus | Wat de pilot laat zien |
|---|---|
| BAG Purmerend (SaaS) | wettelijke koppeling (Wet BAG), gezamenlijke inkoop, AVG |
| GGD forensisch (kort beschreven) | 7 open vragen, met het dienstmodel als eerste. De DPIA-plicht volgt al uit "bijzondere persoonsgegevens" |
| Reseller standaardsoftware | bijna niets geldt voor een reseller: 1 eis, plus een aandachtspunt om de eisen bij de producent neer te leggen, en een andere omzetregel voor een raamovereenkomst |
| HenT Amsterdam (hosting) | geen SaaS-eisen, wel privileged access (PAM), IaC, geo-redundantie en exit |

`tests/test_casussen.py` controleert eigenschappen in plaats van vaste aantallen:
- elke casus is geldig;
- elk item krijgt een plek (eis, weggelaten of open vraag);
- bij een lege scope wordt niets aangenomen;
- een reseller krijgt geen dienst-eisen;
- een fout in een casus wordt gemeld.

Een **nieuwe casus** voeg je zo toe:
- kopieer een YAML uit `casussen/` en vul in wat je weet (`python pilot.py jouw-casus.yaml` meldt fouten);
- draai `python ui/build.py`, dan staat hij in de keuzelijst;
- of kies in de UI "Lege scope" en beantwoord de vragen live.

**Wat het beperkt** is de bibliotheek (30 eisen), niet de motor. Een nieuw soort inkoop vraagt om nieuwe eisen en soms een nieuwe vraag in `feiten.yaml`, zoals nu `rol_leverancier` en `beheertoegang_leverancier`.

## Elke vraag heeft een bron

Er staat geen vraag in de lijst "omdat het handig is". Een vraag bestaat alleen als het antwoord een eis aan- of uitzet (`als` in `bibliotheek.yaml`) of een regel stuurt (`regels` in `feiten.yaml`, zoals de omzetgrens uit de Aanbestedingswet). Die eisen en regels hebben elk een bron en een vindplaats.

- De herkomst wordt **afgeleid**, niet met de hand bijgehouden: `pilot.herkomst()`. Komt er een eis bij, dan groeit de herkomst van de vraag mee.
- Een vraag zonder bron is een **FOUT** in `python pilot.py --check`.
- `python pilot.py --vragen` geeft de hele vragenlijst met herkomst: [`voorbeelden/vragenlijst.md`](voorbeelden/vragenlijst.md).
- In de UI staat onder elke vraag "Bepaalt 2 eisen · AVG". Klik erop voor de eisen, de artikelen en de links.

Zo loopt de keten van vraag naar antwoord, naar eis, naar bron, en elke schakel is te controleren.

## Alle bronnen, niet alleen een handvol

De bibliotheek bestaat uit twee lagen:
- **De kern** (`bibliotheek.yaml`, 30 items): met de hand gekozen en nagelezen tegen de bron.
- **Kandidaten** (`bibliotheek/*.yaml`, ~200 items) uit alle bronnen:

  | Bestand | Bron | Hoe |
  |---|---|---|
  | `vng-bijlage10.yaml` | VNG Handreiking cloud, bijlage 10 | Geïmporteerd uit onze samenvatting, met de BBN-selectie: *vereist* op een niveau wordt een eis, *gewenst* een wens (gunningscriterium) |
  | `svb-maatregelen.yaml` | SVB-maatregelenbibliotheek | Geïmporteerd uit `data/svb-maatregelen.yaml` (profiel A/B/C ≈ SEAL-2/3/4, volgens de SVB) |
  | `dictu.yaml` | DICTU-toetsingsinstrument | Functionele criteria als eis op SEAL-4 en als wens daaronder; herkomstcriteria alleen als gunningscriterium |
  | `ibd-plc.yaml` | IBD Contracteisen PLC | Met de hand uit §4.1 en §6: de basisset op elk niveau, borgingsniveau 2 en 3 gekoppeld aan continuïteit (aanname) |
  | `wetten.yaml` | Data Act, AVG, Cbw, Archiefwet | Artikeltekst gelezen; de vertaling naar een eis is van het team |

Een kandidaat heeft `kandidaat: true` en `verified: false`. In het advies staan de kern-eisen volledig; de kandidaten staan per thema eronder, als "nog niet nagelezen". Na het nalezen verhuist een kandidaat naar de kern.

**Welke bronnen zijn gebruikt?** Elk advies eindigt met "Bronnen van dit advies": welke bronnen het dragen en hoeveel (nagelezen, kandidaat, via GIBIT, onderliggend). Daarna volgt wat wel geraadpleegd is maar hier niets opleverde, en wat niet gebruikt is, met de reden. `python pilot.py --bronnen` geeft het overzicht over alle bronnen: [`voorbeelden/bronnen.md`](voorbeelden/bronnen.md). De kwaliteitscheck faalt als een bron uit `data/sources.yaml` daar ontbreekt.

**Aannames bij de import** (na te lopen):
- BBN1/2/3 ≈ SEAL-1/2/3 (en SEAL-4 = BBN3);
- IBD-borgingsniveau 2/3 ≈ continuïteit midden/hoog;
- het onderdeel (Programma van Eisen of overeenkomst) is afgeleid uit het gevraagde bewijs;
- de scope (SaaS of hosting) is afgeleid uit trefwoorden.

## BBN en SEAL

Het SEAL-niveau ligt vooraf vast. De VNG Handreiking cloud kiest haar eisen echter per basisbeveiligingsniveau (BBN1–3, uit de BIV-classificatie). Elke VNG-eis draagt daarom zijn eigen BBN-selectie (`bbn: {eis: [...], wens: [...]}`). Is de vraag naar het BBN beantwoord, dan volgt de eis de VNG-matrix. Zo niet, dan geldt de aanname BBN1/2/3 ≈ SEAL-1/2/3.
