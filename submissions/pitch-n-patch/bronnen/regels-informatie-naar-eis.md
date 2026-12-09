# Van informatie naar eis: de toetsvragen

**Wat dit is:** een voorstel (10 dec 2026) voor de regels waarmee je bepaalt of een passage uit een bron voor déze aanbesteding een eis, wens, gunningscriterium, contractbepaling of niets wordt. Het bouwt voort op [`soevereiniteitsrelevantie.md`](soevereiniteitsrelevantie.md): dat zegt *welke* informatie telt, dit zegt *wanneer* ze een eis oplevert.

> **Status.** Alle regels zijn een eigen voorstel van het team. Geen ervan komt als zodanig uit een bron; de bronnen leveren de aanleiding en de grenzen. Waar een regel op een bron rust, staat die erbij. De juridische toetsen (vooral poort 7) moeten door een jurist of de challenge-owners worden bevestigd. Zie [open vragen](#open-vragen).

## Uitgangspunt

Een passage wordt pas een eis nadat ze **acht poorten** door is. Bij elke poort is er één vraag, en elk antwoord heeft een uitkomst: doorgaan, omzetten naar iets anders (wens, gunningscriterium, contractbepaling, aandachtspunt) of afvoeren **met een reden**. Zo kan de tool bij elke weggelaten passage uitleggen waarom, en dat is wat een inkoper in het dossier nodig heeft (Aw 1.10 lid 4: pas toe of motiveer).

Twee regels gelden altijd:

1. **"Onbekend" is een geldig antwoord** op elke vraag aan de inkoper. De poort blijft dan open en de tool maakt er een open vraag van, zoals de pilot nu al doet. Een passage valt nooit stilzwijgend weg door een onbeantwoorde vraag.
2. **Een afgevoerde passage krijgt altijd een reden** uit een vaste lijst (zie [vastleggen per passage](#vastleggen-per-passage)). Zonder reden is het een fout in de kwaliteitscheck.

```
passage uit bron
   │
   1 Is het een norm voor deze inkoop, of context?      → context: alleen uitleg · eigen werk: zelf regelen
   2 Wie moet er iets doen?                              → de gemeente zelf: geen eis · leverancier: door
   3 Hoe bindend is de bron voor deze organisatie?       → bepaalt de `basis` en of weglaten moet worden gemotiveerd
   4 Geldt het voor wat je koopt?                        → nee: buiten scope · onbekend: open vraag
   5 Hoe zwaar moet het zijn?                            → eis · wens · gunningscriterium · aandachtspunt
   6 Is het al geregeld?                                 → ja: activeren in plaats van opnieuw eisen
   7 Mag je het zo vragen?                               → nee: herformuleren of omzetten
   8 Kun je het toetsen, en in welk stuk hoort het?      → PvE · selectie · gunning · overeenkomst
   │
eis / wens / criterium / bepaling, met bron, locator en reden
```

---

## De acht poorten

### Poort 1. Is het een norm voor deze inkoop, of context?

*Zoek in de bron:* staat er "moet", "dient", "is verplicht", een eisnummer of een niveau, of beschrijft de tekst een dreiging, doel of definitie?

| Antwoord | Uitkomst |
|---|---|
| Verplichting, eistekst, of een niveau op een schaal | Door naar poort 2 |
| Een beoordeling of procedure die de **inkoper zelf** moet doen (BIA, DPIA, risicoanalyse, exitplan opstellen, melden, register bijhouden) | **Afvoeren als eis.** Opnemen onder "vóór publicatie zelf regelen" |
| Dreigingsbeeld, doel, definitie, motivering | **Afvoeren als eis.** Bewaren als `uitleg` bij een eis die uit een andere passage komt |
| Gaat het over **geen van de vijf soevereiniteitsvragen** (V1 wie kan erbij, V2 recht en zeggenschap, V3 locatie, V4 weggaan, V5 doordraaien) | **Afvoeren uit deze set** (reden: *geen soevereiniteit*). Het kan elders wel een eis zijn (BIO2, AVG) |

*Voorbeeld:* rijksbeleid §3.3 (melding aan CISO Rijk) is EIGEN en Rijk-specifiek: afvoeren. §3.2 (exitplan) heeft twee kanten: het plan opstellen is EIGEN, "in de overeenkomst is opgenomen hoe data, metadata en applicaties worden overgedragen" is een eis.

### Poort 2. Wie moet er iets doen?

*Zoek in de bron:* het onderwerp van de zin. Wie voert de maatregel uit?

| Antwoord | Uitkomst |
|---|---|
| De gemeente (inrichten van beheer, kennis, regie, budget) | Geen eis aan de leverancier. Naar "zelf regelen" |
| De leverancier die de dienst levert en draait (`dienstverlener`) | Eis, adressaat `dienstverlener` |
| De softwaremaker, of de hoster achter de leverancier | Eis met een ander adressaat. Bij `hosting_door_derde = ja`: ook doorleggen in de keten (KETEN-01) |
| Een reseller | Eis hoort bij de producent of de hoster, niet bij de reseller (RES-01) |

**Regel P2a: een maatregel die niets van de leverancier vraagt, is geen eis.** Omgekeerd, uit rijksbeleid §3.1: *mitigerende maatregelen die mede afhangen van wat de leverancier doet of laat, moeten in de overeenkomst.* Elke risicomitigatie in de bron wordt dus getoetst op: hangt ze af van de leverancier? Ja: overeenkomst. Nee: zelf regelen.

### Poort 3. Hoe bindend is de bron voor deze organisatie?

Het antwoord bepaalt het veld `basis` en de strengheid van het weglaten. Voor een **gemeente**:

| Bron is… | `basis` | Als de passage normatief is | Weglaten |
|---|---|---|---|
| **Wet** voor deze organisatie (AVG, Data Act, Cbw, Aw) | `wet` | Eis. Valt **nooit** weg door het SEAL-niveau | Alleen als de wet niet van toepassing is |
| **Verplicht richtsnoer** (Gids) | `wet`-achtig, als grens | Toepassen als grens (poort 7) | Mag, mits gemotiveerd (Aw 1.10 lid 4) |
| **Gemeentelijk kader** (VNG-handreiking, GIBIT, IBD PLC) | `baseline` | Standaard erin | Mag, met een reden. De VNG zegt "verplicht toe te passen", maar dat bindt gemeenten niet juridisch |
| **Rijkskader** (rijksbeleid, IT-sourcing, DICTU, ABRO) | `referentie` | Alleen als **wens**, gunningscriterium of wanneer-regel, tenzij een scope-feit het zwaarder maakt (gerubriceerd, kritieke entiteit) | Vrij, reden: *geldt niet voor gemeenten* |
| **Beoordelingskader of procedurebijlage** (ECSF) | n.v.t. | Geen eis. Gunningscriterium of minimumniveau | n.v.t. |
| **Voorstel, nog geen recht** (CADA) | `referentie` | **Aandachtspunt**, geen eis | Vrij |
| **Belangenorganisatie** (Eurostack) | n.v.t. | Alleen motivering of gunningscriterium | Vrij |
| **Concept** (SVB) | `verzwarend` of `referentie` | Wens of verzwarende eis bij een hoger niveau, met de vermelding dat de bron een concept is | Vrij |

**Regel P3a: "bij voorkeur" en "afgeraden" zijn geen "moet".** Rijksbeleid §4.6 (sleutelbeheer *bij voorkeur* bij de klant) en §4.3 (jurisdictie buiten de EU *afgeraden* voor kritieke processen) geven een richting, geen ondergrens. Wie ze als knock-out opneemt, gaat verder dan de bron.

### Poort 4. Geldt het voor wat je koopt?

*Zoek in de bron:* de voorwaarde waaronder de tekst geldt ("bij SaaS", "bij vitale diensten", "als beheer door de leverancier", "bij BBN2"). Zet die om in een voorwaarde op een scope-feit (`als:`).

| Situatie | Uitkomst |
|---|---|
| De voorwaarde is een bekend scope-feit en komt overeen | Door |
| De voorwaarde is een bekend scope-feit en komt niet overeen | **Afvoeren** met reden: *buiten scope*, en welk feit |
| Het feit is er nog niet of het antwoord is "onbekend" | **Open vraag.** Bij een nieuw feit: voeg het toe (zie [nieuwe scope-feiten](#nieuwe-scope-feiten-die-uit-de-analyse-volgen)) |
| De passage heeft geen voorwaarde | Alleen toegestaan voor `basis: wet` of `baseline`. Anders is het een kwaliteitsfout: een eis zonder `als:` geldt voor **elke** inkoop |

**Regel P4a: de eerste vraag is altijd "wat koop je?"** (`dienstmodel`, `rol_leverancier`). Een eis over een control plane of Infrastructure as Code is zinloos bij een licentie of SaaS; een eis over een exitplan bij alleen een on-premise licentie ook. De bronnen zeggen dat zelf bijna nooit (DICTU: "alle criteria gelden voor elke clouddienst"), dus deze voorwaarde moet het team toevoegen.

### Poort 5. Hoe zwaar moet het zijn?

*Zoek in de bron:* de taal en de vorm.

| De bron zegt… | Wordt… |
|---|---|
| Verplicht, een eis (G/S/P "vereist"), een wettelijke norm | **Eis** (knock-out) |
| Een wens, "gewenst", "bij voorkeur" | **Wens**, of **gunningscriterium** als je het wilt belonen |
| Een niveau op een schaal (DICTU 1–5, SEAL, PLC hoog/midden/laag) | **Gunningscriterium** met de schaal. Het minimumniveau wordt een eis, maar alleen als het niveau al volgt uit het SEAL-niveau of een scope-feit (poort 3 en 4) |
| "Afgeraden", "overweeg", "zou moeten" | **Aandachtspunt** met een motivering, geen eis |
| Een eis die alleen bij een hoger profiel of niveau hoort | Eis als het gegeven SEAL-niveau of profiel dat haalt; anders wens of weglaten met reden *niveau* |

**Regel P5a: de zwakste schakel telt.** Uit het ECSF (één materiële zwakte verlaagt het hele doel) en de SVB (de zwakste relevante dimensie bepaalt de ondergrens) volgt: kies per soevereiniteitsvraag (V1–V5) het niveau op basis van de **zwaarste** relevante scope-feit, niet het gemiddelde. Een sterke datalocatie compenseert geen beheertoegang vanuit een derde land.

**Regel P5b: weeg per proces.** Uit de toezichthouders: niet elk proces vraagt hetzelfde niveau. Het niveau komt uit de classificatie en de scope-feiten (continuïteit, gevoeligheid, kritieke entiteit), niet uit de ambitie van de bron.

### Poort 6. Is het al geregeld?

*Zoek in:* de wet, de GIBIT, een andere eis in de bibliotheek, of de partij die het echt moet leveren.

| Antwoord | Uitkomst |
|---|---|
| GIBIT regelt het en de inkoper past de GIBIT toe (`gibit = ja`) | **Activeren** in plaats van opnieuw eisen. Verwijs naar het artikel |
| GIBIT regelt het niet volledig | De aanvulling wordt een eis. Voorbeelden: exit (GIBIT 29) dekt de Data Act-minima niet; **datalocatie en MFA staan niet standaard in de GIBIT** (IBD PLC) |
| De wet regelt het al en de eis herhaalt alleen | Eis met `basis: wet`; geen tweede eis voor hetzelfde |
| Dezelfde eis staat al uit een andere bron | **Samenvoegen**: één eis, de andere bronnen als verwijzing |
| De reseller kan het niet leveren | Naar de producent of hoster (poort 2) |

**Regel P6a: een recht dat in de GIBIT staat, geldt niet vanzelf.** IBD PLC: SBOM, controlerecht, exitplan en derdenverklaring moeten worden *geclaimd*. "Geregeld in de GIBIT" is dus een uitkomst met een actie (artikel van toepassing verklaren, template versturen), geen reden om niets te doen.

### Poort 7. Mag je het zo vragen?

De proportionaliteitspoort. Pas de regels van de Gids toe op de eis zoals ze nu geformuleerd is.

| Controle | Regel | Bron | Bij een treffer |
|---|---|---|---|
| Vraagt de eis om **herkomst** (EU-leverancier, EU-personeel, vestiging, "NL als voorkeur")? | P5 | Gids; Aw 2.76 e.v. | **Herformuleren**, zie [de herkomstladder](#de-herkomstladder) |
| Vraagt de eis om een **certificaat** (ISO 27001, SOC 2)? | P4 | Aw 2.78a/b | Voeg "of gelijkwaardig" toe en accepteer ander bewijs |
| Is het een **geschiktheidseis** (omzet, referentie, bedrijfsgrootte)? | P1, P2, P3 | Aw 2.90; Gids 3.5 B en G | Alleen bij een benoemd risico; omzet ≤ 3× de waarde; referentie ≤ 60% |
| Legt het een **risico bij een partij** die het niet kan beheersen? | P7 | Gids 3.9 A | Verleg naar wie het best beheerst; of omzetten naar wens |
| Wijkt het af van de **modelvoorwaarden** (GIBIT)? | P8 | Gids 3.9 C | Motiveer de afwijking |
| Is het **disproportioneel** voor de opdrachtwaarde of de leverancier? | P9 | Gids 3.5 C, 3.5 B | Lichter bewijs: eigen verklaring plus auditrecht, of gunningscriterium |
| Voegt het **opdrachten samen** of sluit het MKB uit? | P6 | Aw 1.5 | Motiveer; overweeg percelen |

**Regel P7a: een eis die in een scope-feit al "zwaar" is (grote opdrachtwaarde, hoog niveau), mag zwaarder bewijs vragen.** Bij een kleine opdracht en een kleine leverancier is het bewijs lichter: een verklaring en een auditrecht in plaats van een certificaat en een jaarlijkse derdenverklaring. De eis blijft, het bewijs schaalt.

### Poort 8. Kun je het toetsen, en in welk stuk hoort het?

*Vraag:* kan een inschrijver het aantonen en kun jij het beoordelen? En wanneer geldt het?

| Antwoord | Uitkomst |
|---|---|
| Aantoonbaar bij de inschrijving (document, certificaat, ontwerp) | **PvE**, met `bewijs` |
| Geldt pas vanaf de start van het contract, of vraagt gedrag (melden, meewerken, overdragen) | **Overeenkomst** (`onderdeel: overeenkomst`) |
| Niet aantoonbaar vooraf, maar wel te onderscheiden op kwaliteit (schaal) | **Gunningscriterium** |
| Een grens aan wat je van een inschrijver mag vragen (omzet, referenties) | **Selectieleidraad** |
| Niet toetsbaar of niet af te dwingen ("streeft naar", "zal zich inspannen") | **Aandachtspunt**, geen eis. Een eis die je niet kunt toetsen, is een eis die je niet kunt handhaven |

---

## De herkomstladder

Herkomst is het punt waar de bronnen het meest botsen met het aanbestedingsrecht. De bronnen vragen om vestiging in de EU (VNG G16, DICTU 5.1.1), zeggenschap (DICTU 5.1.2), EU-personeel (DICTU 5.4.2), "NL als voorkeur" (SVB C-DS-01) en "geen niet-EU-leverancier" (Eurostack). De Gids waarschuwt voor herkomst in technische specificaties (P5), de toezichthouders zeggen juist dat er ruimte is binnen de Aanbestedingswet. Of een herkomsteis als knock-out mag, is **niet beantwoord in deze bronnen**.

Daarom een vaste volgorde. Ga naar de volgende trede pas als de vorige de bedoeling niet haalt:

| Trede | Wat je doet | Voorbeeld | Risico |
|---|---|---|---|
| **1. Functioneel en dienstgericht** | Beschrijf het gewenste *effect* in plaats van de herkomst | "Toegang tot de gegevens op verzoek van een autoriteit buiten de EER is technisch en contractueel uitgesloten" in plaats van "EU-leverancier" | Laag. Werkt ongeacht wie de leverancier is |
| **2. Verplichting in de overeenkomst** | Leg een plicht op die elke leverancier moet kunnen dragen | Verplichting om verzoeken uit derde landen te melden en aan te vechten (DICTU 5.2.3, VNG G14, SVB C-DS-04); AVG art. 48 en Data Act art. 32 geven daar een wettelijke basis voor | Laag-midden |
| **3. Gunningscriterium** | Laat herkomst en zeggenschap meetellen als kwaliteit | DICTU 5.1.1 en 5.1.2 als schaal; ECSF-score | Midden. Moet objectief en toetsbaar zijn |
| **4. Eis aan de onderneming** | Alleen met een gemotiveerde grond | Bij gerubriceerde scope (ABRO) of bij een kritieke entiteit (Wwke, Cbw essentieel) | **Hoog. Niet zonder juridisch advies.** De tool geeft hier een waarschuwing en een motiveringsplek, geen kant-en-klare eis |

**Regel P7b:** de tool genereert nooit zelf een eis op trede 4. Ze markeert de passage met `gevoelig: true`, biedt de trede 1–3 formuleringen aan en meldt dat een jurist moet beoordelen.

---

## Regels per soevereiniteitsthema

Per thema: welke vraag stel je de inkoper, wat volgt eruit, en waar pas je op. De kolom *Bronnen* noemt waar de passages zitten (zie [`kruistabel.md`](kruistabel.md) voor de volledige koppeling). "Nieuw" betekent een scope-feit dat de pilot nog niet kent.

| Thema | Vraag aan de inkoper (scope-feit) | Dan | Let op | Bronnen |
|---|---|---|---|---|
| **Exit en overstappen** (V4) | Koop je een dienst waarbij de leverancier gegevens of beheer heeft? (`dienstmodel`, `rol_leverancier`) | Eis: exit-ondersteuning en dataoverdracht; Data Act-minima als wet. Getest exitplan pas bij hoog niveau of lage vervangbaarheid (nieuw) | Bij alleen een on-premise licentie vervalt het. GIBIT 29 dekt de Data Act-minima niet | Data Act H VI; GIBIT 29; IT-sourcing B-3.4; rijksbeleid §3.2; PLC niveau 3; VNG G09, G17, G20 |
| **Data-export en open standaarden** (V4) | Altijd (ook licenties en maatwerk) | Eis: export in open, machineleesbaar formaat; interoperabiliteit | Pas-toe-of-leg-uit-lijst van het Forum Standaardisatie ontbreekt nog in de bronnen | VNG G06–G08; DICTU 5.3.1; SVB A-TS-06; PLC portabiliteit |
| **Datalocatie** (V3) | Staan of worden gegevens verwerkt bij de leverancier? | Eis: opslag en verwerking in de EER, **inclusief back-ups, metadata, telemetrie en logs** | AVG verbiedt opslag buiten de EU niet; formuleer als locatie, niet als herkomst. "Nederland" is strenger dan de bronnen voor gemeenten vragen | PLC basisset; VNG G11; DICTU 5.2.1; rijksbeleid §4.6; CADA bijlage II niveau 1; SVB A-DS-03 |
| **Sleutelbeheer** (V1) | Hoge vertrouwelijkheid? (`bijzondere_persoonsgegevens`; nieuw: `gerubriceerd`) en data bij de leverancier? | Gunningscriterium met de DICTU-schaal (BYOK, HSM, HYOK), ook bij bijzondere persoonsgegevens; eis alleen bij `gerubriceerd` | Rijksbeleid zegt "bij voorkeur"; ABRO 5.4.1 is alleen voor Bijzondere Opdrachten | DICTU 5.2.2; rijksbeleid §4.6; ABRO 5.4.1; SVB B-DS-02, C-DS-02 |
| **Verzoeken van derde landen** (V1, V2) | Valt een deel van de keten onder recht buiten de EU/EER? (nieuw: `jurisdictie_keten`) | Overeenkomst: meld- en betwistplicht. Bij `ja`: ook de SVB-voorvraag J (vier uitkomsten) | Formuleer voor **alle** leveranciers (trede 2 van de herkomstladder) | AVG 48; Data Act 32; DICTU 5.2.3; VNG G14; SVB voorvraag J, C-DS-04; ECSF SOV-2 |
| **Zeggenschap en change of control** (V2) | Altijd de meldplicht; eisen aan eigendom alleen via trede 3 of 4 | Overeenkomst: melden van overname, wijziging van zeggenschap en vervolgens recht op beëindiging of exit | "EU-eigendom" als eis is herkomst: poort 7 | GIBIT 26; IT-sourcing B-6.2; VNG G12; DICTU 5.1.2; ECSF SOV-1; ABRO 1.3 (alleen gerubriceerd) |
| **Subverwerkers en keten** (V1) | Data bij de leverancier? `hosting_door_derde`? | Eis: lijst van subverwerkers en cloudketens, melden van wijzigingen, doorleggen van eisen | Voor een hoster bij een derde (`ja`): de eisen moeten door in de keten | AVG 28; Cbw 21 lid 3 d; BIO2 5.21; PLC basisset; GIBIT 7, 25; VNG G03 |
| **Beheertoegang en personeel** (V1) | Krijgt de leverancier beheertoegang? (`beheertoegang_leverancier`) | Eis: beperkte, gelogde, geautoriseerde toegang; MFA; VOG. Beheertoegang maakt de ketenpositie kritiek (PLC) | "Uitsluitend EU-burgers" is herkomst: herformuleer naar "beheer vanuit de EER, onder EU-recht, zonder doorzettingsmacht van derde landen" | PLC basisset; VNG S04; DICTU 5.4.2, 5.5.1; SVB O2 |
| **Control plane en supportlocatie** (V3) | PaaS, IaaS of hosting? (`dienstmodel`) | Eis: control plane en support in de EER | Bij SaaS impliciet in de dienst: niet apart vragen | VNG P03; DICTU 5.4.1; ECSF SOV-4 |
| **Continuïteit en uitwijk** (V5) | Hoe erg is een werkdag uitval? (`continuiteit`); nieuw: vitaal proces | Eis op hersteltijd en back-up buiten de leverancier; bij vitaal: een Europese fall-back | Wet BAG legt een bovengrens van ongeveer een werkdag. Geo-redundantie alleen bij midden of hoog | Cbw 21 lid 3 c; rijksbeleid §3.2 (disruptief); toezichthouders; VNG G26–G31; Wet BAG 31 |
| **Concentratie en multi-vendor** (V4) | Samen inkopen of grote opdracht? (`gezamenlijke_inkoop`, `opdrachtwaarde`) | Aandachtspunt of gunning; motiveer percelen (Aw 1.5) | Bij kleine opdrachten disproportioneel | IT-sourcing C-2.7, C-2.13; VNG G01–G05; Aw 1.5 |
| **Escrow, broncode en open source** (V4, V5) | Rol softwaremaker of SaaS van een kleine leverancier; lage vervangbaarheid (nieuw)? | Eis of gunning: escrow of broncode-overdracht bij faillissement; alternatief voor een omzeteis | Een omzeteis mag maximaal 3× (Aw 2.90): escrow is het mildere middel (Gids P1) | GIBIT 39, 41–43; VNG S10; DICTU 5.3.2, 5.3.3; PLC niveau 3 |
| **Certificering en audit** (V1) | Altijd het auditrecht; certificaat bij hoger niveau | Eis: auditrecht; bewijs via certificaat **of gelijkwaardig** | Poort 7: "of gelijkwaardig" verplicht | GIBIT 28, 38; PLC niveau 2 en 3; ECSF SOV-7; VNG G22, G24 |
| **AI** (V1, V3) | Zit er AI in de dienst? (`ai`) | Eis: geen training op jouw gegevens; plaats van inferentie; transparantie | Alleen bij `ai = ja` | SVB B-DS-07, C-DS-06; GIBIT 13, 14; ECSF SOV-3; AI Act |
| **Basisregistratie** (V3) | Houd je een basisregistratie bij? (`wettelijke_registratie`) | Aandachtspunt: niet (alleen) in een publieke cloud; brondata niet in een publieke cloud | Rijksbeleid, dus referentie voor gemeenten | Rijksbeleid §5.4; Wet BAG |

---

## Nieuwe scope-feiten die uit de analyse volgen

De pilot vraagt nu naar `dienstmodel`, `persoonsgegevens`, `bijzondere_persoonsgegevens`, `wettelijke_registratie`, `rol_leverancier`, `beheertoegang_leverancier`, `hosting_door_derde`, `ai`, `continuiteit`, `raamovereenkomst`, `gezamenlijke_inkoop`, `gibit` en `opdrachtwaarde`. Uit de analyse volgen zes feiten die ontbreken. Elk heeft een bron (anders mag de vraag volgens de kwaliteitscheck niet bestaan):

| Nieuw feit | Vraag aan de inkoper | Waarom het ertoe doet | Bron |
|---|---|---|---|
| `kritieke_entiteit` | Is de organisatie of dit proces als vitaal of kritiek aangemerkt (Cbw essentieel, Wwke, vitaal proces)? | Maakt de jurisdictie-eisen zwaarder en trede 4 van de herkomstladder mogelijk | Cbw, Wwke, rijksbeleid §4.3, IT-sourcing §5.3 vraag 1 |
| `gerubriceerd` | Gaat het om gerubriceerde of nationale-veiligheidsinformatie? | Zet de ABRO-referentie-eisen en een eis op sleutelbeheer aan | ABRO, rijksbeleid §5.2 |
| `jurisdictie_keten` | Valt de leverancier, zijn moeder, een onderaannemer, de control plane of het support onder recht buiten de EU/EER? | Voorvraag J van de SVB: bepaalt of maatregelen volstaan | SVB checklists, ECSF SOV-2, CADA |
| `vervangbaarheid` en `portabiliteit` | Bestaat er een reëel alternatief, en zijn data en configuratie meeneembaar? | De PLC-dimensie digitale autonomie: bepaalt escrow, getest exitplan en niveau | IBD PLC H9, tabel 6–8 |
| `bbn` (BBN; eerder `vertrouwelijkheid`) | Welke BBN-klasse (1–3) heeft het proces? | De VNG-matrix maakt eisen vereist of gewenst op basis van BBN; het SEAL-niveau is niet hetzelfde | VNG handreiking H4 en bijlage 7 |
| `verbonden_apparaten` | Bevat de scope apparaten of sensoren die gegevens genereren? | Zet de Data Act hoofdstuk II–IV aan; de ECSF en DICTU dekken dit niet | VNG position paper, Data Act |

Een zevende is **afleidbaar** en hoeft niet gevraagd: `gegevens_bij_leverancier` volgt uit `dienstmodel` en `rol_leverancier` (SaaS, PaaS, IaaS en hosting: ja; licentie on-premise: nee). Veel eisen in de kruistabel staan op "alleen als de leverancier gegevens heeft".

---

## Vier voorbeelden

**A. Rijksbeleid §4.6: sleutelbeheer bij de klant.** Stel: SaaS, persoonsgegevens, geen bijzondere persoonsgegevens, SEAL-3.
Poort 1 norm · 2 leverancier moet het ondersteunen · 3 rijkskader en "bij voorkeur": `referentie` en geen "moet" (P3a) · 4 data staat bij de leverancier: geldt · 5 niet verplicht: **wens of gunningscriterium** · 6 niet in GIBIT · 7 geen herkomst, wel een functie (BYOK): toegestaan · 8 toetsbaar op ontwerp.
*Uitkomst:* gunningscriterium met de DICTU-schaal 5.2.2 (BYOK = 3), ook bij `bijzondere_persoonsgegevens = ja`: de bron blijft "bij voorkeur". Alleen bij `gerubriceerd = ja` komt er een eis (ABRO 5.4.1).

**B. DICTU 5.4.2: uitsluitend Europees personeel.**
Poort 1–2 norm voor de leverancier · 3 rijkskader · 4 geldt bij `beheertoegang_leverancier = ja` · 5 niveau 3–4 is 100%: dat is een zwaar niveau · 6 niet geregeld · **7 treft herkomst (P5)** → naar de herkomstladder.
*Uitkomst:* trede 1: "beheerwerkzaamheden vanuit de EER, onder EU-recht, waarbij derde landen de leverancier niet kunnen dwingen toegang te verlenen"; trede 3: DICTU-niveau als gunningscriterium. Geen eis "EU-burgers".

**C. ABRO 5.1.4: gegevens in Nederland.**
Poort 3: rijkskader, en alleen van toepassing op Bijzondere Opdrachten. Poort 4: voorwaarde `gerubriceerd` is niet vervuld.
*Uitkomst:* **afvoeren**, reden *buiten scope: ABRO geldt voor gerubriceerde opdrachten van het Rijk*. De passage blijft beschikbaar als referentie als `gerubriceerd = ja`.

**D. IBD PLC basisset: locatie van de gegevensverwerking in de EER.**
Poort 1 norm · 2 dienstverlener · 3 gemeentelijk kader: `baseline` · 4 data bij de leverancier: geldt · 5 basisset geldt altijd: **eis** · 6 **GIBIT regelt dit niet** (de PLC zegt dat zelf): de eis blijft · 7 locatie, geen herkomst · 8 aantoonbaar: PvE plus overeenkomst.
*Uitkomst:* eis `basis: baseline`, in het PvE met bewijs bij inschrijving en in de overeenkomst voor de looptijd, met de aantekening dat de GIBIT dit niet dekt.

---

## Vastleggen per passage

Om de regels te kunnen controleren, en om "waarom niet" te kunnen tonen, kan elke beoordeelde passage in een eigen registratie worden vastgelegd. Een voorstel voor het formaat (nog niet in de repo):

```yaml
- bron: toezichthouders-digitale-autonomie
  locator: "p. 11, aanbevelingen aanbesteden"
  soort: CONTEXT                     # NORM | EIS | BEOORD | WANNEER | EIGEN | CONTEXT | GRENS
  vragen: [V4]                       # welke soevereiniteitsvragen raakt het
  poort: 1                           # waar de passage is gestopt of afgeslagen
  uitkomst: uitleg                   # eis | wens | gunning | aandachtspunt | overeenkomst | zelf-regelen | uitleg | afgevoerd
  reden: context                     # context | eigen-organisatie | niet-bindend | buiten-scope | al-geregeld |
                                     # disproportioneel | niet-toetsbaar | geen-soevereiniteit | herformuleerd
  wordt: [VNG-G07]                   # bibliotheek-id's die eruit voortkomen, of leeg
```

De kwaliteitscheck zou dan kunnen controleren dat: (1) elke afgevoerde passage een reden heeft; (2) een eis met `basis: referentie` geen `type: eis` is zonder `als:` (poort 3 en 4); (3) elke eis met `gevoelig: true` een herformulering op trede 1–3 heeft; (4) elke bron uit het manifest minimaal één geregistreerde passage heeft of expliciet als *niet relevant* is afgevoerd.

---

## Open vragen

Voor de challenge-owners of een jurist. Ze bepalen of de poorten hierboven juridisch standhouden:

1. **Mag herkomst een knock-out zijn?** Kan een gemeente onder de Aanbestedingswet een eis stellen aan vestiging of zeggenschap (trede 4), en op welke grond (essentiële veiligheidsbelangen, kritieke entiteit)? PIANOo "derde landen" (Kolin, Qingdao) is gelezen via een agent, niet door ons.
2. **Is de GIBIT "paritair opgesteld"** in de zin van Gids 3.9 C? Dat bepaalt of afwijken ervan gemotiveerd moet worden.
3. **Is `baseline` voor een VNG-kader houdbaar?** De VNG noemt haar eisen "verplicht toe te passen"; voor gemeenten is dat een claim van de VNG zelf. Poort 3 behandelt het als baseline met een motiveerbare afwijking.
4. **Welk SEAL-niveau hoort bij welke eis** (poort 5)? De bronnen geven geen drempel per factor (ECSF, DICTU). De koppeling in de bibliotheek (`levels`) is een inschatting van het team.
5. **Hoe behandelen we CADA?** Als aandachtspunt (voorstel) en niet als eis. Wanneer het voorstel wet wordt, verandert `basis` en komt art. 30 (minimaal niveau 1) in de wettelijke ondergrens.
6. **Aw art. 2.76–2.78b**: de tekst staat in `cache/txt/` maar is niet gericht gelezen op de vraag wat een technische specificatie mag zeggen over herkomst of locatie.

## Volgende stap

Gedaan (zie het CHANGELOG):

1. De vier voorbeelden zijn tests op de pilot: `pilot/tests/test_bronregels.py`.
2. De zes scope-feiten staan in `pilot/feiten.yaml` (plus `verbonden_apparaten`), elk met eisen in de bibliotheek die ervan afhangen. De kwaliteitscheck weigert een vraag zonder bron.

Nog te doen:

3. Maak van de [thematabel](#regels-per-soevereiniteitsthema) een `regels.yaml` met `als:` per thema, naast de bibliotheek.
4. Registreer de passages per bron volgens het [formaat hierboven](#vastleggen-per-passage), te beginnen met de bronnen die nog geen eis hebben opgeleverd: rijksbeleid (deels gedaan: KRIT-01), toezichthouders, CADA.
5. Leg de nieuwe items voor aan een jurist (open vragen 1, 3 en 4) voordat ze buiten het team worden gebruikt.
