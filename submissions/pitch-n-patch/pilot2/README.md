# Pilot 2: van een handvol vragen naar soevereiniteit in je aanbesteding

**Doel:** alleen met de antwoorden op de vragen krijgt de inkoper een volledig en juist advies over wat hij op het gebied van soevereiniteit in de aanbesteding opneemt.

Alles hieronder is aan dat doel getoetst. Een casus of een bestaand aanbestedingsstuk is niets meer dan een bron van voorgestelde antwoorden, precies zoals een AI-voorstel later zou werken. Een mens bevestigt elk antwoord.

**De UI heet Eisenwijzer.** Open [`ui/index.html`](ui/index.html) met een dubbelklik (werkt offline). Met `python server/app.py` krijg je er een [omgeving per organisatie](#omgeving-per-organisatie-server) bij: sessies, rollen, toewijzen, een logboek en de toets op procesniveau. Je krijgt alleen de vragen die bij jouw inkoop iets uitmaken. Ligt het SEAL-niveau nog niet vast, dan stelt de tool het daarna voor op basis van je antwoorden; jij legt het vast. Dan volgt het advies. Een casus kan antwoorden voorstellen.

```bash
python advies.py -i                                    # nieuwe inkoop: vraag voor vraag, SEAL-niveau voorgesteld aan het eind
python advies.py -i --seal SEAL-2                      # nieuwe inkoop met een vooraf vastgesteld SEAL-niveau
python advies.py casussen/bag-purmerend.yaml -i        # met de casus als voorstel per vraag
python advies.py gouden/hent-amsterdam.yaml            # het advies bij een volledige set antwoorden
python advies.py --vragen                              # elke vraag en wat ervan afhangt
python advies.py --check                               # volledigheid tegen alle bronnen
pytest -q tests                                        # het doel als tests
```

## Hoe het werkt, in drie plaatjes

De diagrammen worden gegenereerd uit het model (`python ui/build.py`), dus de aantallen kloppen altijd.

**1. Hoe we aan de vragen kwamen**

![Van bronnen naar vragen](ui/diagrammen/vragen.svg)

**2. Hoe antwoorden tot advies leiden**

![Van antwoorden naar advies](ui/diagrammen/advies.svg)

**3. Eén beslissing uitgewerkt: het exitplan bij de BAG-casus**

![Voorbeeld van een beslistabel](ui/diagrammen/voorbeeld.svg)

## Waarom opnieuw (ten opzichte van `../pilot`)

Pilot 1 begon bij de bronnen: alle eisen importeren en hopen dat de vragen eruit filteren. Dat leverde 246 items op, dubbelingen, en 159 items waar geen enkele vraag iets aan veranderde. Ook kon niemand aantonen dat het advies compleet was.

Pilot 2 begint bij het advies:

1. **Bouwstenen** ([`bouwstenen.yaml`](bouwstenen.yaml)): 44 dingen die een aanbesteding over soevereiniteit kan bevatten, zoals datalocatie, de meld- en betwistplicht bij buitenlandse vorderingen, het exitplan en escrow. Per bouwsteen:
   - varianten (bijvoorbeeld exitplan "basis" of "getest");
   - een vorm: eis, gunningscriterium, contract of voorbereiding;
   - een concepttekst;
   - een **beslistabel**.

   De bronnen zijn onderbouwing: elke bouwsteen verwijst naar de passages die hij afdekt.
2. **Vragen** ([`vragen.yaml`](vragen.yaml)): 20 stuks, afgeleid uit de beslistabellen. Een vraag bestaat alleen als hij ergens de uitkomst verandert. Elke vraag is vóór de aanbesteding te beantwoorden, zonder de leverancier te kennen.
3. **Alleen soevereiniteit** ([`soevereiniteit.yaml`](soevereiniteit.yaml)): elke bouwsteen beantwoordt een van vijf vragen. Gewone informatiebeveiliging (MFA, patchen, ISO 27001, SOC), privacy zonder doorgifte en eigen organisatie vallen er bewust buiten.

   | | Vraag |
   |---|---|
   | V1 | Wie kan erbij? |
   | V2 | Onder welk recht, en bij wie ligt de zeggenschap? |
   | V3 | Waar staan de gegevens en de controle? |
   | V4 | Kun je weg? |
   | V5 | Kun je doordraaien? |

## Wat inkopers in de praktijk vragen ([`praktijk.yaml`](praktijk.yaml))

De voorwaardendatabank (`data/voorwaarden.yaml`: 88 voorwaarden uit 11 echte aanbestedingen en uit ARBIT-2022 en ARVODI-2025) is ook uitvoer. Bij elke bouwsteen die in het advies komt, staat "Zo vragen anderen het": hoe anderen het hebben geformuleerd, met opdrachtgever, document, artikel en link.

- **Een voorbeeld, geen bron.** De beslistabellen en vragen veranderen er niet door. Je ziet wat er in de markt gebeurt en neemt over wat past.
- **Let op bij afwijkingen.** Vraagt een voorbeeld iets wat dit model niet adviseert, dan staat dat erbij met de reden. Voorbeeld: Montfoort eist een hostingpartij zonder vestiging in de VS. Dat is een herkomsteis; het advies vraagt de afscherming functioneel.
- **Niets valt tussen wal en schip.** 87 van de 88 voorwaarden hangen aan een bouwsteen. De ene die dat niet doet (de hele applicatie als open source eisen) staat in `praktijk.yaml` met de reden. Een test faalt als er een voorwaarde bij komt die niet is gekoppeld.
- **Wat het zegt over de vragen.** De praktijk levert geen nieuwe vraag op die iets beslist: alles wat inkopers vragen valt onder een bestaande bouwsteen. Wat de voorbeelden wel laten zien, is hoe vaak de termijn voor het exitplan verschilt (acht weken, drie maanden, een vaste datum).

## Alle bronnen verwerkt ([`bronnen.yaml`](bronnen.yaml))

Elke bron uit `data/sources.yaml` (66) staat in het register, met hoe hij is verwerkt:

- **passages**: de bron levert passages aan de bibliotheek. Bronnen die pilot 1 nog niet had, staan in [`aanvullingen/`](aanvullingen/) (115 passages: ECSF, CADA, CRA, Woo, AI Act, GEMMA S1-S4, VNG EMVI1-5, BIO2, NORA, DORA, rijksbeleid, Model DPIA, EuroStack, toezichthouders, VNG position paper). Elke passage krijgt een label in [`soevereiniteit.yaml`](soevereiniteit.yaml) en valt onder een bouwsteen, of staat met reden buiten soevereiniteit (bijvoorbeeld economische criteria, duurzaamheid, certificering).
- **regels**: de bron bepaalt hoe het model beslist, met een verwijzing naar de plek (SEAL, een vraag, een toets).
- **via**: de inhoud komt via een andere bron binnen (NIS2 via de Cbw, het VNG-bestek is hetzelfde document als de handreiking).
- **casus** en **niet** (met de reden: niet openbaar, achter een login, of niet van toepassing).

De 19 bronnen die met de voorwaardendatabank (`tooling/`) zijn toegevoegd, zijn vooral zoekdiensten en echte aanbestedingen: voorbeelden van wat inkopers nu vragen, geen norm. Vijf daarvan zijn casussen (BAG Purmerend, GGD Hollands Noorden, en met alleen de antwoorden die hun voorwaarden dragen: Montfoort, Den Helder en BsGW). Die laatste drie hebben nog geen gouden advies en geven dus veel "nog uit te zoeken": het stuk noemt bijvoorbeeld geen persoonsgegevens of kritiek proces. De ARBIT en ARVODI noemt het advies bij de rijksdienst in plaats van de GIBIT.

De verwerking leverde drie nieuwe bouwstenen op: **softwarestuklijst (SBOM)** (ECSF SOV-5, CRA, CADA), **ondersteuningstermijn voor beveiligingsupdates** (CRA art. 13 lid 8, VNG EMVI4) en **geen uitschakeling op afstand** (ECSF SOV-1, CADA bijlage II). Bestaande teksten zijn aangevuld, bijvoorbeeld melding vooraf van een wijziging van locatie (DORA art. 30) en uitsluiting van de algemene voorwaarden van de leverancier (BIO2 5.20.02). De UI toont het register onder "Hoe werkt het?".

## Het doel als tests ([`tests/test_doel.py`](tests/test_doel.py))

| Onderdeel van het doel | Test |
|---|---|
| **Alleen de vragen** | `advies()` krijgt alleen antwoorden. Een casus bevat alleen antwoorden, elk met de plek in de casusbeschrijving waar het vandaan komt. |
| **Volledig** | Elke bronpassage die soevereiniteit raakt, valt onder een bouwsteen: die van pilot 1 (VNG, SVB, IBD, DICTU, GIBIT, wetten) en de aanvullingen van pilot 2 (ECSF, CADA, CRA, Woo, GEMMA, BIO2, NORA, DORA, rijksbeleid, toezichthouders, EuroStack, ...). Elke passage heeft een label: V1–V5, of bewust erbuiten met de reden. |
| **Alle bronnen** | Elke bron uit `data/sources.yaml` staat in [`bronnen.yaml`](bronnen.yaml) met wat ermee is gedaan, en elke verwijzing daar klopt ([`tests/test_bronnen.py`](tests/test_bronnen.py)). |
| **Beslist** | Voor elke combinatie van antwoorden heeft elke bouwsteen precies één uitkomst. "Open" bestaat alleen bij "weet ik niet". |
| **Nodig** | Elke vraag verandert voor minstens één combinatie de uitkomst. Vraag-voor-vraag stelt de wizard alleen wat nog nodig is, en geeft hetzelfde advies als alles invullen. |
| **Juist** | De gouden adviezen ([`gouden/`](gouden/)) komen exact uit. |
| **Netjes** | Herkomst is nooit een eis. Elke regel heeft een reden, en elke bouwsteen een reden om hem weg te laten. |

## Resultaat op de casussen

| Casus | Vragen gesteld | Opnemen | Niet nodig |
|---|---|---|---|
| BAG Purmerend (SEAL-2) | 17 | 22 | 22 |
| GGD forensisch (SEAL-3) | 16 | 28 | 16 |
| HenT Amsterdam (SEAL-3) | 16 | 33 | 11 |
| Reseller, licenties (SEAL-2) | 12 | 9 | 35 |
| Dezelfde reseller, met processen van verschillende zwaarte (SEAL-2) | 12 | 12 | 32 |
| Reseller, maar een kantoorsuite als SaaS (SEAL-2) | 17 | 27 | 17 |
| Dezelfde kantoorsuite, maar voor een ministerie (SEAL-2) | 18 | 30 | 14 |

Stand van 9 december 2026, met het vooraf vastgelegde niveau uit de casus en de aannames uit `gouden/`: 44 bouwstenen, 20 vragen. Opnieuw maken: `python advies.py gouden/<casus>.yaml` (de kopregel geeft de aantallen).

Het aantal vragen hangt af van de antwoorden: bij licenties zonder toegang tot gegevens vervallen de meeste. De volledige adviezen staan in [`voorbeelden/`](voorbeelden/).

## Redenering bij de keuzes

- **Het SEAL-niveau stellen we voor; de inkoper legt het vast.** Ligt het niveau al vast (bijvoorbeeld uit de DACC-tool), dan vul je het vooraf in. Zo niet, dan volgt het voorstel uit de antwoorden via de zes stelknoppen van de SVB (`seal-afleiding.yaml`; Handreiking Soevereiniteitsprofielen §2.3–2.4.1): de hoogste stand bepaalt het profiel, profiel A past bij SEAL-2, B bij SEAL-3, C bij SEAL-4. Keuzes van het team (niet van de bron) staan in dat bestand: welke antwoorden welke stand geven, de drempel voor samenloop (drie stelknoppen op stand 2), en dat SEAL-1 nooit wordt voorgesteld. Een vraag erbij: de gevolgen voor inwoners, alleen gesteld zonder vooraf bepaald niveau. Wijk je af van het voorstel, dan noteer je waarom; dat komt in de verantwoording. `tests/test_seal_voorstel.py` legt per profiel een casus vast.
- **Workloads (pilot, lichte versie).** De SVB duidt workloads afzonderlijk (Handreiking Soevereiniteitsprofielen §2.3). Eén vraag: gebruiken processen van duidelijk verschillende zwaarte deze dienst? Zo ja, dan beantwoord je de procesvragen (`niveau: proces` in `vragen.yaml`) voor het zwaarste proces, en legt "Vóór publicatie" de keuze voor: zwaar voor alles, alleen voor het zware deel, of een apart perceel (`B-DIFFERENTIATIE`). `tests/test_workloads.py`. Het verschil komt ook in de aanbestedingsstukken: een afbakening in het Programma van Eisen (welke processen, met hun classificatie; eisen die een proces noemen gelden alleen daar), scheiding van het zware proces (eis bij SEAL-4, anders een gunningscriterium), en herclassificatie in de overeenkomst (wordt het gebruik zwaarder, dan gaan die eisen gelden; gedeelde functies volgen het zwaarste proces). De plaatshouders `[processen]` en `[het zwaarste proces]` vult de UI in uit de classificatietoets.
- **Classificatietoets als bron van voorstellen (pilot).** Wie de classificatietoets (`data/toets.yaml`) al deed, vult per proces de uitslag in: proceskritikaliteit, B, B3, V, V3, V5 en basisregistraties. `toets-naar-vragen.yaml` vertaalt dat naar voorgestelde antwoorden op de procesvragen; bij meerdere processen het zwaarste, en "verschillende zwaarte" als ze verschillen. Het SEAL-voorstel toont dan ook het niveau per proces. Keuzes van het team staan in dat bestand; "Geheim" in de toets is bewust niet hetzelfde als gerubriceerd. Voorbeeld (fictief): `python advies.py --toets toets/voorbeeld-zaaksysteem.yaml -i`. `tests/test_toets.py` toetst de tabel tegen de toets zelf; de pariteitstest vergelijkt Python en JavaScript.
- **SEAL-niveau per proces (pilot, stap 1 van het volledige model).** Zijn er via de classificatietoets twee of meer processen ingevuld, dan legt de inkoper in de SEAL-stap per proces een niveau vast (voorstel per proces: de gedeelde antwoorden plus de eigen procesantwoorden). Het advies toont "Verschilt per proces": per tekst de uitkomst per proces, alleen waar die verschilt (`advies_per_proces` in `advies.py`, gespiegeld in `engine.js`). De teksten zelf volgen nog het zwaarste proces; de afbakening en de scheiding beperken ze tot dat proces. Nog niet: afgebakende teksten per proces in het advies en bij kopiëren (stap 2), en lichtere processen nemen voor vragen buiten de toets (zoals gerubriceerd) het antwoord van de dienst over.
- **SEAL-4 is strenger dan SEAL-3.** Uit de profiel-C-maatregelen van de SVB: sleutelbeheer bij de organisatie als eis (C-DS-02), uitwijk naar een tweede locatie (C-TS-04, C-TS-12), back-up onafhankelijk van de leverancier (C-TS-13), en vooraf afwegen hoe je afhankelijkheden spreidt (C-OS-17).
- **Hoog risico** is een afgeleid feit: SEAL-3 of hoger, een kritiek proces, bijzondere persoonsgegevens of gerubriceerde gegevens. Alleen dan gelden de zware varianten: beheer vanuit de EER als eis, sleutels en jurisdictie als gunningscriterium, een getest exitplan. Zo blijft het advies proportioneel.
- **Herkomst** (vestiging, nationaliteit, eigendom) is nooit een eis. De motor vraagt functionele maatregelen: de meld- en betwistplicht voor elke leverancier, beheer vanuit de EER onder EU-recht, en een gunningscriterium op afscherming. Zijn er aanbieders onder niet-EU-recht in de markt, dan legt de inkoper vóór publicatie vast welk restrisico hij accepteert. Gebaseerd op de herkomstladder in `../bronnen/regels-informatie-naar-eis.md` en PIANOo.
- **"Bij voorkeur" in de bron wordt een gunningscriterium**, zoals sleutels bij de klant volgens het rijksbeleid. Alleen bij gerubriceerde gegevens wordt het een eis (ABRO).
- **De wet geldt altijd waar hij van toepassing is:**
  - AVG art. 28 bij persoonsgegevens bij de leverancier;
  - Data Act art. 25 en 32 bij clouddiensten;
  - Data Act art. 3 bij apparaten.
- **Het soort organisatie is een vraag.** Het rijksbrede cloudbeleid en de ABRO zijn verplicht voor de rijksdienst ("geldt alleen voor organisaties die tot de rijksdienst behoren") en referentie voor decentrale overheden. Voor de rijksdienst geeft dat een ander advies op drie plekken:
  - basisregistratie: de brongegevens niet in een publieke cloud, als eis (§5.4) in plaats van een afweging;
  - e-mail en documenten: alleen onder drie voorwaarden in de publieke cloud (§4.5, bouwsteen B-WERKPLEK, met de vervolgvraag "e-mail of documenten?" die alleen de rijksdienst krijgt);
  - kritiek proces met aanbieders onder niet-EU-recht: afwijken van het beleid, vooraf melden aan CIO Rijk (§2.1, §4.3).

  De grootte van een organisatie is bewust geen vraag: hoe zwaar de eisen zijn, hangt af van gegevens, proces en SEAL, niet van de omvang. Capaciteit vangt het model op met gunningscriteria in plaats van eisen voor de zware varianten, en met de vraag naar samen inkopen.
- **GIBIT:** waar een artikel de bouwsteen deels regelt, noemt het advies dat artikel ("verklaar van toepassing en vul aan"). De GIBIT is van de VNG, voor gemeenten; bij de rijksdienst staat het artikel er alleen ter vergelijking, en neem je de tekst op in de eigen inkoopvoorwaarden.
- **Vraagvolgorde:** de wizard vraagt de eerste vraag in [`vragen.yaml`](vragen.yaml) die nog een onbesliste bouwsteen verandert. Inrichting staat vóór vervangbaarheid: zo vervalt de vraag naar vervangbaarheid vaker (gevonden met de test "vraag voor vraag").

## Omgeving per organisatie ([`server/`](server/))

De losse pagina onthoudt alles in één browser. Om hem aan gemeenten en andere overheden aan te bieden is er een kleine server onder gezet. **Dit is een demo**: de inlog is een keuzelijst zonder wachtwoord, de gebruikers zijn verzonnen en de server luistert alleen op je eigen computer.

De server heeft de Python-omgeving van de tooling nodig (voor `yaml` en de classificatietoets). Zet die één keer op zoals in [`tooling/README.md`](../../../tooling/README.md) en activeer hem in elke nieuwe terminal. Vanuit deze map (`pilot2`):

```bash
source ../../../tooling/.venv/bin/activate     # Windows: ..\..\..\tooling\.venv\Scripts\Activate.ps1
python server/gemma_bouw.py     # één keer: haalt het GEMMA-model op en maakt server/data/gemma.json
python server/app.py            # http://127.0.0.1:8770
```

Krijg je `ModuleNotFoundError: No module named 'yaml'`, dan is de omgeving niet geactiveerd. Met `python server/app.py --leeg` begin je opnieuw met alleen de demo-gegevens (alle sessies weg).

Zonder server werkt `ui/index.html` precies zoals voorheen. Onder de server komt erbij:

- **Een eigen omgeving per organisatie.** Demo-organisaties ([`server/demo.yaml`](server/demo.yaml)): de vier grote gemeenten en de organisaties uit de casussen. Een organisatie ziet nooit een sessie van een andere; de database vraagt altijd op organisatie ([`server/db.py`](server/db.py)).
- **Rollen** ([`rollen.yaml`](rollen.yaml)): inkoop, privacy officer, CISO, proceseigenaar, architect, jurist. Elke vraag in `vragen.yaml` heeft een veld `wie`: de rol bij wie het antwoord meestal ligt.
- **Eén verantwoordelijke, die vragen toewijst.** Wie de sessie start, is verantwoordelijk en wijst een vraag met één klik toe aan een andere rol (elke rol is een knop; de rol die de vraag meestal beantwoordt, staat voorop). Voor hem telt die vraag voorlopig als "weet ik niet": hij kan door, en het advies toont het open punt met "ligt bij ...". De toegewezen rol ziet alleen zijn eigen vragen. Maakt zijn antwoord nieuwe vragen nodig, dan ziet hij welke en dat ze bij de verantwoordelijke komen; die krijgt er een melding van. De server dwingt af wie wat mag ([`server/rechten.py`](server/rechten.py)).
- **Sessies bewaren en terugzien.** Elk antwoord wordt meteen bewaard, met wie het gaf en wanneer; onder de vraag staat dat het is bewaard, met de tijd (onder de server pas als de server het heeft). Het startscherm ("Sessies") toont bovenaan een nieuwe sessie en daaronder de lopende. De verantwoordelijke kan er een sessie verwijderen of opnieuw beginnen. Opnieuw beginnen wist de antwoorden, de toewijzingen en het SEAL-niveau; de processen met hun toets blijven. Een verwijderde sessie verdwijnt uit het overzicht; de gegevens en het logboek blijven in de database.
- **Instellingen van de organisatie** ("Organisatie"): naam en soort organisatie, de mensen met hun rol en e-mailadres, iemand toevoegen, en wat er aan de instellingen is gewijzigd. De e-mailadressen zijn verzonnen (`.example`); er wordt geen mail verstuurd.
- **Archief van de eigen organisatie.** Eerdere aanbestedingen staan in het menu onder "Archief", elk als document: een voorblad, en per onderwerp de passage uit het stuk met in de kantlijn het antwoord dat we eruit voorstellen. Je ziet alleen de aanbestedingen van je eigen organisatie. In de wizard kies je er een bij de uitgangspunten; organisaties met een leeg archief beantwoorden alles zelf.
- **Een zijbalk en een wizardbalk.** De zijbalk heeft de werkruimte (sessies, archief, organisatie), wat bij de open sessie hoort (vragen voor mij, logboek), de uitleg (zo werkt het, bronnen, begrippen) en onderaan wie je bent. De aanbesteding zelf is één doorlopende wizard in een balk boven het werk, van links naar rechts: Uitgangspunten, Processen, Vragen, Advies, elk met de stand en een voortgangsbalk. "Vorige" en "Volgende" lopen over de onderdelen heen. Het merk linksboven brengt je naar het begin.
- **Een logboek** per sessie: wie, wanneer, wat, de oude en de nieuwe waarde. Het wordt alleen aangevuld.

### Toets op procesniveau

Een aanbesteding gaat over een toepassing die een of meer processen ondersteunt. Onder "Processen" zoek je die processen, zie je per proces welke scores al bekend zijn, en doe je voor wat open staat de classificatietoets (kritikaliteit en BIV, `data/toets.yaml`). De berekening is de bestaande `tooling/inkooptafel/toets.py`; die is niet nagebouwd.

- **Eén scherm, met een breed zoekveld bovenaan.** Wat je vindt, staat in een lijst aan het zoekveld, niet in de pagina; een klik (of pijltjes en Enter) voegt het proces toe. Naast het zoekveld staat "Nieuw proces" voor een proces dat in geen register staat.
- **GEMMA bovenaan.** Het zoekveld zoekt in GEMMA en in het verwerkingsregister van je organisatie. Wat in GEMMA staat komt bovenaan (zoek je op BAG, dan is "BAG Beheer" de eerste treffer), omdat GEMMA een standaard-BIV meegeeft; daaronder het verwerkingsregister. Binnen GEMMA gaat een naam die met de zoektekst begint voor op een naam die hem alleen bevat ([`server/registers.py`](server/registers.py), `zoek`). GEMMA staat lokaal bij de server en antwoordt terwijl je typt; het verwerkingsregister is een externe bron en wordt pas bevraagd als je even stopt met typen. Valt één van de twee uit, dan werkt de andere door.
- **Scores meteen, waar ze bekend zijn.** Bij het toevoegen van een proces uit GEMMA neemt de server de standaard-BIV over (omgerekend met `gemma-biv.yaml`). Een gekozen proces staat ingeklapt op één regel: de naam, de vier scores als blokjes (K, B, I, V), de knop voor de toets, een icoon om de toets aan een rol toe te wijzen en verwijderen. Een score die nog open staat is een oker blokje met een vraagteken, en de knop zegt dan "Toets uitvoeren". Een klik op de naam klapt de kaart uit, met de herkomst en de scores als meters. De kritikaliteit geeft GEMMA nooit. Een proces uit het verwerkingsregister of een eigen proces heeft nog geen scores.
- **GEMMA.** Een "GEMMA procesregister" onder die naam bestaat niet. Het GEMMA-ArchiMate-model van VNG Realisatie koppelt referentiecomponenten via applicatieservices aan bedrijfsfuncties. Je zoekt het soort toepassing (bijvoorbeeld de BAG-beheercomponent) en krijgt de bedrijfsfuncties erbij (BAG Beheer), met de standaard-BIV uit GEMMA als referentie naast je eigen toets.
- **Verwerkingsregister.** Waar een organisatie een openbaar register heeft, zoek je daarin: Purmerend, Amsterdam en Utrecht op registervanverwerkingen.nl, Den Haag via eigen open data. Voor Rotterdam, de GGD's, BsGW, Den Helder en Montfoort is geen openbaar register gevonden.
- **De toets stelt gewone vragen.** "Is het proces formeel als kritiek aangewezen?" met Ja, Nee of Weet ik niet. De antwoorden zijn knoppen naast de vraag: alles is in één blik te zien en kost één klik; er zijn geen keuzelijsten meer. Een schaal van 1 tot 5 is een rij van vijf knoppen met de betekenis erboven; een keuze die uitleg nodig heeft (het oordeel van de proceseigenaar, GEMMA of zelf toetsen) staat als kaarten met een regel uitleg. Een tweede klik haalt een antwoord weer weg. Is het proces formeel kritiek, dan vervallen de vervolgvragen. De toets loopt in stappen (kritikaliteit, dan de BIV), met een voortgangsbalk.
- **BIV overnemen uit GEMMA** ([`gemma-biv.yaml`](gemma-biv.yaml)). Heeft GEMMA een standaard-BIV voor het soort toepassing, dan is die al overgenomen en staat "Overnemen uit GEMMA" als eerste keuze aan; kies je "Zelf toetsen", dan komen de vragen over B, I en V erbij. GEMMA scoort van 1 tot 3 en de toets van 1 tot 5; de omrekening staat in dat bestand en is een keuze van het team. Wat GEMMA niet geeft, blijft een vraag van de toets: bij een lage standaardwaarde voor de vertrouwelijkheid (V1 wordt "onbekend") beantwoord je de vragen over de vertrouwelijkheid zelf. Voor wat uit GEMMA komt, mis je de voorstellen die uit de losse vragen volgen (burgerimpact uit B3, persoonsgegevens uit V3 en V5).
- **Voorstellen staan bij de vragen.** Het aparte overzicht "Voorstellen bij de vragen" is vervallen: een voorstel uit de toets verschijnt bij de vraag zelf, met de herkomst. Een antwoord dat al gegeven is, blijft staan.
- **Van toets naar vragen** ([`toets-naar-vragen.yaml`](toets-naar-vragen.yaml)). De server heeft geen eigen regels: hij zet de uitslag per proces om naar de velden van dat bestand, en `advies.toets_voorstel` (in de pagina `engine.js`) stelt de antwoorden voor, zoals bij een uitslag die je met de hand invult op de losse pagina. Dat geeft voorstellen bij onder meer kritiek proces, gevolgen van uitval, gevolgen voor inwoners, persoonsgegevens en basisregistratie. Het voorstel verschijnt bij de vraag met de herkomst (het proces en de regel); de gebruiker bevestigt of wijzigt het. De toets beantwoordt nooit zelf een vraag. Onder de server is het handmatige invulblok voor de toets op de startpagina verborgen: de uitslag komt uit "Processen".

### Wat dit nog niet is

- **Geen beheerdersrol.** Iedereen in de organisatie mag de instellingen wijzigen en iemand een andere rol geven. Een gebruiker verwijderen kan niet.
- **Geen echte inlog en niet veilig voor echte gegevens.** Vóór gebruik door een gemeente: inlog via de inlogdienst van de organisatie, een databaseserver met back-ups, HTTPS en hosting, en afspraken over de persoonsgegevens die de app dan bewaart (namen en handelingen van medewerkers).
- **De regels van toets naar SEAL en advies zijn niet beoordeeld.** Hoe de toets doorwerkt, en wat hij nog niet doet (de I-score telt nergens mee), staat in [`../docs/van-toets-naar-advies.md`](../docs/van-toets-naar-advies.md) en in de UI onder "Zo werkt het", deel 4.
- **Een bedrijfsfunctie is geen proces.** GEMMA koppelt componenten aan bedrijfsfuncties en bijna nooit aan processen. Of de toets op dat niveau zinvol is, is niet afgestemd met de auteur van de toets.
- **De rol per vraag is een keuze van het team**, net als de koppelregels in `toets-naar-vragen.yaml`. Ze zijn niet door een inkoper of CISO beoordeeld.
- **registervanverwerkingen.nl is geen officiële bron** (een initiatief van een bedrijf, zonder licentie, met een ongedocumenteerde zoek-URL). Valt het weg, dan werkt de rest door. Een verwerking noemt geen applicatie: de koppeling met de aanbesteding legt de gebruiker.
- **Het GEMMA-uittreksel staat niet in de repository.** Het model is EUPL; de repository vraagt CC BY of CC0 voor gegevens. Je bouwt het lokaal.
- **Gelijktijdig werken:** opslaan gaat per antwoord en de laatste wint; beide wijzigingen staan in het logboek. De pagina haalt de sessie opnieuw op als je terugkomt op het tabblad.

## Beperkingen (eerlijk)

- **Getest door AI-agents, niet door gebruikers.** Op 9 december 2026 liepen AI-agents in negen rollen (onder meer inkoper, jurist, CISO, privacy officer, architect, kleine gemeente, leverancier en jury) de tool door. Dat is geen gebruikerstest: geen inkoper heeft de tool in een echte aanbesteding gebruikt. De fouten die zij vonden en die we konden herstellen, zijn hersteld. Wat nog open staat:
  - de teksten zijn nog niet plakklaar: er staat geen bewijsmiddel bij, en gunningscriteria hebben geen schaal en geen weging;
  - de reseller-route is niet af: raamovereenkomsten met nadere overeenkomsten zitten niet in het model;
  - twee vragen zijn vóór de aanbesteding vaak niet te beantwoorden: of de dienst bij een derde draait (keten) en of er AI in zit;
  - de tool kijkt naar één aanbesteding: geen overzicht van het hele applicatielandschap en geen verwerking van meerdere inkopen tegelijk.
- **De gouden adviezen zijn voorlopig.** Claude (AI) schreef ze, en ook de regels. De toets is dus niet onafhankelijk. Eén keer week het gouden advies af (escrow bij de GGD), en daarop is een regel aangepast. Laat een inkoper ze nalopen; zie [`gouden/README.md`](gouden/README.md).
- **De bouwsteenteksten zijn concepten**, gebaseerd op de nagelezen kern van pilot 1. De passages die als "nog niet nagelezen" in het advies staan, komen uit de kandidaten.
- **De BIV-classificatie zit er niet in.** Het SEAL-voorstel gebruikt de vragen van dit model, niet de volledige classificatietoets.
- **Niet uitgewerkt:** de lijst open standaarden van het Forum Standaardisatie (alleen genoemd). Zeven bronnen zijn niet te verwerken (niet openbaar, achter een login, of geen eisen); zie het register.
- **Rijksdienst: niet alles uit het cloudbeleid zit erin.** De melding van materieel cloudgebruik aan CISO Rijk (§3.3) en de uitsluiting via de C2000-criteria (§4.2) zijn geen bouwsteen: het eerste is een interne stap na de gunning, het tweede is een herkomsteis, en die neemt dit model niet op. De rijksvoorwaarden (ARBIT-2022, ARVODI-2025) worden genoemd, maar hun artikelen zijn nog niet per bouwsteen gekoppeld zoals bij de GIBIT.
- **De aanvullingen zijn samenvattingen door het team**, nog niet nagelezen door een inkoper. Waar we bewust van een bron afwijken (EuroStack en CADA willen herkomst als knock-out; GEMMA S3 wil spreiding verplicht), staat dat met reden in [`bronnen.yaml`](bronnen.yaml).

## De UI: alles navolgbaar

| Bestand | Rol |
|---|---|
| `ui/index.html` | De vaste opbouw van de pagina |
| `ui/style.css` | De opmaak |
| `ui/app.js` | Weergave en navigatie; geen inhoud en geen beslisregels |
| `ui/engine.js` | De beslismotor, regel voor regel gelijk aan `advies.py`. `tests/test_ui_pilot2.py` vergelijkt beide op de gouden casussen en 400 willekeurige antwoordsets |
| `ui/data.js` | Gegenereerd door `python ui/build.py` uit de YAML. Een test faalt als hij niet actueel is |

Uitgangspunt: **rust**. Per scherm staat één ding voorop (de vraag, of de tekst voor je aanbesteding); alle verantwoording zit één klik verder. Er gaat niets verloren: alles wat hieronder staat, is er nog.

| Bestand | Rol |
|---|---|
| `ui/fonts/` | Atkinson Hyperlegible (interface) en Source Serif 4 (de teksten voor je aanbesteding), beide SIL Open Font License, meegeleverd zodat de UI offline werkt |

Wat de gebruiker ziet:
- **Uitgangspunten:** twee stappen, beide optioneel. Stap 1: is er aanvullende documentatie (uploaden; de tool bewaart alleen de naam en leest de inhoud niet), of baseer je het op een eerdere aanbesteding uit het archief? Stap 2: is het SEAL-niveau al bepaald? Nee (de eerste keuze), of SEAL-1 tot SEAL-4.
- **Processen:** één scherm. Zoek een proces (GEMMA staat bovenaan) en klik het aan, of voeg zelf een nieuw proces toe; de scores die bekend zijn staan er meteen bij, en voor wat open staat doe je de toets met gewone vragen (eerst de BIV overnemen uit GEMMA, dan pas zelf toetsen). Zonder server vul je de uitslag van de toets per proces in.
- **SEAL-voorstel (laatste stap):** het voorgestelde niveau, per stelknop de stand en welk antwoord die bepaalde, een waarschuwing als "weet ik niet" het hoger kan maken, en een schaal om het niveau vast te leggen. Wijk je af van het voorstel, dan is één verantwoording verplicht, voor de hele aanbesteding (niet per proces); zonder kun je het niveau niet vastleggen. Met meer processen gaat de uitleg over het zwaarste proces. Wacht het voorstel op een collega, dan zie je wat er ontbreekt, bij wie het ligt en welke stelknop het hoger kan zetten; het advies tot nu toe kun je alvast bekijken. In het advies staat bij het niveau waar het vandaan komt, met een link om het te wijzigen, en met meer processen een tabel "Waarom elk proces op zijn niveau uitkomt" (per proces de toets, de zes stelknoppen en de reden; verschillen zijn gemarkeerd).
- **Per vraag:** alleen de vraag en de antwoorden, plus "Weet ik niet". Een antwoord brengt je meteen naar de volgende vraag. Verandert een antwoord het advies, dan staat bovenaan de volgende vraag wat erbij kwam of niet meer nodig is ("Erbij in het advies: Keten"); bij meer dan drie wijzigingen alleen de aantallen. Wat open komt te staan omdat er een vervolgvraag nodig is, telt niet als weg. Onder **Waarom vragen we dit?**: waar je het antwoord vindt, waarom we het vragen en over welke onderdelen het mee beslist. Bij een voorstel uit een casus staat de zin waarop het rust. Je antwoorden (met "wijzig") en de tussenstand staan onderaan.
- **Het advies als document:** per stuk een tab (Vóór publicatie, Programma van Eisen, Gunningscriteria, Overeenkomst, Nog uitzoeken, Niet nodig). De teksten staan als genummerde artikelen, gezet als contracttekst. Klik op een artikel en de **kantlijn** toont:
  - de soort en de soevereiniteitsvraag (V1–V5);
  - **waarom**;
  - **bepaald door**: welke antwoorden de doorslag gaven, met een link om ze te wijzigen;
  - de GIBIT (of voor de rijksdienst de ARBIT/ARVODI);
  - de **bronpassages**, met vindplaats en of ze nagelezen zijn;
  - voorbeelden uit echte aanbestedingen;
  - de hele **beslistabel**, met de regel die bij jou gold gemarkeerd.
- **Wat anderen vragen:** bovenaan het advies hoeveel van je teksten andere overheden ook vragen ("11 van 21"), alleen geteld over echte aanbestedingen. De voorbeelden openen vanuit de kantlijn in een eigen venster: jouw tekst bovenaan, daaronder per opdrachtgever één regel om open te klikken.
- **Vóór publicatie als actiepunten:** afvinken, wie en uiterlijk wanneer invullen; met een voorstel voor wie en het moment uit `bouwstenen.yaml` (`wie`, `wanneer`).
- **Rechtspraak:** per tekst de uitspraken over soortgelijke eisen uit `rechtspraak.yaml` (kern en wat het voor jou betekent, met de link), en een zoekopdracht op uitspraken.rechtspraak.nl voor wat er sindsdien bij kwam. Niet zelf nagelezen uitspraken zijn als zodanig gemarkeerd, met het commentaar waarlangs ze zijn samengevat.
- **Niet nodig en Nog uitzoeken:** elk onderdeel op één regel; klap het open voor de reden en de beslistabel. Bij afdrukken staan ze allemaal open, voor je dossier.
- **Je antwoorden en bronnen:** per antwoord of het van jou komt of een bevestigd voorstel is, welke vragen niet gesteld zijn, en op welke bronnen het advies rust.
- **Begrippen:** elk woord uit `begrippen.yaml` (de enige plek met uitleg) krijgt in vragen en toelichting een stippellijn; wijzen, tabben of klikken geeft de uitleg met bron. In de kantlijn staan de begrippen uit de gekozen tekst, in Hulp de hele lijst. `tests/test_begrippen.py` eist een uitleg, bestaande bronnen, één begrip per schrijfwijze, en dat elk begrip echt ergens voorkomt.
- **Een antwoord wijzigen:** komen er daardoor vervolgvragen bij, dan ga je daar direct heen ("Nieuwe vraag door je wijziging", met hoeveel er nog komen) en daarna terug naar het advies. Antwoorden die er niet meer toe doen, worden genoemd.
- **Hulp:** elk label (SEAL, V1–V5, soort tekst, nagelezen, open punt, afgeleid feit, GIBIT) opent de uitleg op de juiste plek; vandaar ook naar "Hoe werkt het?" met de diagrammen en het bronnenregister.
- **Overig:**
  - sneltoetsen (1–4 en ?), voor schermlezers aangekondigd;
  - kopiëren per tekst of alles;
  - afdrukken geeft alle stukken achter elkaar, zonder kantlijn;
  - werkt tot op een telefoonscherm; je antwoorden blijven bewaard in je browser.
