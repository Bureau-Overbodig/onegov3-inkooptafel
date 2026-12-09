# Uitwerking challenge 2: Van beleid naar inkooptafel

Werkdocument ter voorbereiding, bijgewerkt op 9 december 2026 met de definitieve brief (v1.0) en het SVB-materiaal. Dit is geen code: de techscan telt alleen code die tussen 9 dec 09:00 en 10 dec 14:00 geschreven is.

> **In één zin:** het winnende antwoord is niet de slimste filter, maar de tool waarmee een inkoper van een kleine gemeente in vijf minuten een bestekhoofdstuk heeft dat proportioneel is, waarvan elke eis een bron heeft, en dat ze tegenover een jurist of leverancier kan verdedigen.
>
> **Pitchzin:** *"Eén keer juridisch goed, honderd keer toegepast."*

---

## 1. Mijn kijk op de opdracht

Een relevante opdracht, en moeilijker dan hij lijkt. Technisch is het klein: een filter op een lijst, met redenen. Inhoudelijk is het groot. Wanneer geldt een eis, hoe verdedig je een weglating juridisch, en hoe voorkom je dat soevereiniteitseisen kleine partijen uitsluiten? Daar zit de waarde, en daar vallen de meeste teams waarschijnlijk door de mand.

De echte klant is **DACC**. Hun eigen eisenbibliotheek is geheim, dus ze hebben niet zozeer onze eisen nodig, maar **het mechanisme** dat zij op hun bibliotheek kunnen loslaten:
- welke **feiten** over een aanbesteding ertoe doen (de vragen aan de inkoper);
- hoe je per eis vastlegt **wanneer die geldt** (de selectieregels);
- hoe je een **weglating uitlegt** zodat een inkoper die kan verdedigen.

Daarom moeten bibliotheek, feiten en regels los van elkaar staan.

## 2. Wat er gevraagd wordt, en wat niet

**Wel:**
- Een werkende tool (webapp, CLI of vergelijkbaar): **SEAL-niveau (gegeven) + scope → gerichte eisenset**.
- Elke gekozen eis herleidbaar naar een openbare bron.
- Bij elke weggelaten eis een reden.
- Bibliotheek en selectieregels als losse, leesbare configuratie, met testgevallen.
- Minstens twee casussen van verschillende omvang uitgewerkt.
- Open source, een pitch van 3 minuten en een deck van maximaal 10 slides.

**Niet:**
- Een nieuwe classificatie of een nieuw niveau. **Stap 01 en 02 bestaan al; het SEAL-niveau is invoer.**
- Een LLM die niveau, classificatie of selectie bepaalt. Een LLM mag alleen helpen eisen te vinden.
- Weer alle eisen tonen en de inkoper laten wegstrepen.
- Alles als hoog risico labelen ("autonomy washing"), of claims van leveranciers ongetoetst overnemen.
- Eisen die leveranciers zonder proportionele onderbouwing uitsluiten.

**Jury:**
- Musts zijn blokkerend.
- De zwaarste Should is **Dekking**: de jury legt onze set per casus naast de geheime DACC-bibliotheek. Zijn de relevante eisen gevonden en de niet-relevante weggelaten?
- Verder: ±5 minuten bruikbaar zonder technische achtergrond, werkt voor verschillende soorten inkoop, sluit aan op GIBIT, de VNG-handreiking en ECSF plus wettelijke minima, en is los van de interface te onderhouden.

## 3. Hoe het samenhangt

```
  Systeem / proces
        │  STAP 01 · classificeren        (bestaat al, kort houden)
        │    • classificatietoets  → proceskritikaliteit + B / I / V
        │    • DACC-matrix         → kritikaliteit K1–K4 × data D1–D4
        │    • ATLAS (SVB)         → 6 stelknoppen × 4 standen
        ▼  STAP 02 · niveau                (bestaat al, GEGEVEN)
  SEAL-niveau (bv. SEAL-3)   ≈ SVB-profiel A/B/C = SEAL-2/3/4
        ▼  STAP 03 · DE OPDRACHT
  Bibliotheek gefilterd op niveau → 72 eisen (SVB, SEAL-3)
        +  Scope: wat koop je, van wie, welke data, AI, cloud, samen, opdrachtwaarde?
        ▼
  Eisen · gunningscriteria · weggelaten + reden · open vragen — elk met bron
```

| Begrip | Betekent | Toelichting |
|---|---|---|
| **SOV-doelen** (ECSF) | *Waarover* gaat soevereiniteit | 8 onderwerpen: strategisch, juridisch, data/AI, operationeel, toeleveringsketen, technologie, beveiliging, duurzaamheid. De SVB groepeert dit in 3 dimensies; uit de bronlabels: data ≈ SOV-3, technologisch ≈ SOV-6, operationeel ≈ SOV-1/2/4/5/7 |
| **SEAL** | *Hoeveel* soevereiniteit | SEAL-0 tot SEAL-4. Het ECSF stelt een minimum per doel; de DACC-tool geeft één indicatief niveau, en dat is onze invoer. SVB-profielen A/B/C liggen op dezelfde as |
| **Eis / maatregel** | *Wat* je concreet vraagt | Hoort bij een doel en geldt vanaf een niveau. Niveaus stapelen: SVB A (28) geldt op SEAL-2/3/4, B (44) op SEAL-3/4, C (41) alleen op SEAL-4. Op SEAL-3 dus 28 + 44 = **72** (zelf nagedraaid) |
| **Bron** | *Waarom* het mag of moet | Wet, kader of handreiking, met vindplaats |
| **Scope** | *Wat koop je eigenlijk?* | De ontbrekende as. Bepaalt welke eisen er überhaupt over gaan |
| **Eis vs gunningscriterium** | Knock-out of punten | Het minimum is een eis, verder gaan kan punten opleveren. Alle 113 SVB-maatregelen staan als `eis`; de tool moet ook dat onderscheid maken |

## 4. Het probleem concreet

Een SEAL-niveau zegt hoe zwaar, maar niet welke eisen bij deze aanbesteding horen. Vandaag krijgen alle vier de casussen op SEAL-3 dezelfde 72 maatregelen. Hieronder per situatie wat er zou moeten gebeuren (onze inschatting):

| Situatie (alle op SEAL-3) | Wat de scope verandert |
|---|---|
| **Licenties via reseller** (GGD HN, € 14 mln) | Er wordt geen dienst gekocht. *SOC 2 Type II* (B-OS-02), *sleutelbeheer* (B-DS-02) en *service delivery chain vanuit EU* (B-OS-12) vallen weg of horen bij de softwaremaker. Reden: "geldt voor wie de dienst levert; hier wordt alleen een licentie ingekocht." |
| **BAG-module Purmerend** (€ 200k, vooral openbare data, 4 gemeenten) | Dataeisen als *klantdata exclusief EU, technisch verifieerbaar* (B-DS-08) zijn disproportioneel. Wat blijft: exit (A-TS-04, 4 gemeenten), standaarden en koppelingen (A-TS-06), continuïteit (wettelijke registratie) |
| **GGD forensisch** (bijzondere persoonsgegevens, celcomplex) | Zware dataeisen blijven: EER inclusief metadata (B-DS-01), sleutelbeheer (B-DS-02), PAM (B-OS-03). Er ontbreekt een eis in elke bibliotheek: **offline werken en later synchroniseren** |
| **HenT Amsterdam** (hosting 126 apps, € 153 mln) | De hostinglaag krijgt exit/retransitie (B-TS-02) en een alternatief landingspad (B-TS-06). Die ontbraken in het origineel. De AI-maatregel (B-DS-07) alleen als er AI in de scope zit |
| **Sanne weet het niet** (zaaksysteem) | "Beheert de leverancier de gegevens?" niet ingevuld → de starter laat de eis stil vallen. Moet worden: een **open vraag** met wie het weet |
| **Verstopt in de bibliotheek** | Een deel is geen eis aan een leverancier maar een eigen maatregel: *BIA en PIA* (A-DS-07), *dreigingsinformatie beoordelen* (A-OS-10). Die horen niet in een bestek |

## 5. De inkoper centraal

Inkopers, zeker bij kleine gemeenten, hebben weinig juridische kennis. Sanne: *"Ik wil niet weten wat autonomie is. Ik wil weten wat ik mag eisen."* **De inkoper beantwoordt alleen feitelijke vragen over haar inkoop; de tool draagt de juridische kennis.**

### De flow van vijf minuten
```
1. SEAL-niveau (uit DACC-tool)              ─ 1 veld
2. Wat koop je? dienst/SaaS · licenties · hosting/beheer · maatwerk   ─ grootste filter
3. 6–8 vragen  ja / nee / weet ik niet      ─ teller loopt mee: 72 → 41 → 23
4. Resultaat:  Eisen │ Gunningscriteria │ Weggelaten + reden │ Open vragen
5. Exporteer → bestekhoofdstuk (.docx) + verantwoordingsbijlage
```

- **Vragen in haar taal**, met korte uitleg en een voorbeeld. Bij "weet ik niet" komt er een open vraag met wie het weet: informatiemanager, privacy officer of CISO.
- **Direct zichtbaar wat een antwoord doet.** Dat bouwt vertrouwen op, en ze snapt haar eigen bestek.
- **Waarschuwen, niet beslissen:** bij te hoge marktimpact, bij een merk of land in een eis, of bij een eis die niet toetsbaar is.
- **Een LLM mag hooguit voorstellen** om antwoorden in te vullen uit een conceptbestek of TenderNed-aankondiging. Sanne bevestigt. Feiten en selectie blijven expliciet.

### Output in haar vorm
1. **Bestekhoofdstuk:** gecontroleerde eisteksten, eisen en gunningscriteria apart (met voorstel voor de weging), per eis wat de leverancier moet aantonen, en de bron.
2. **Verantwoordingsbijlage:** per eis waarom wel, per weglating waarom niet, met bron. Haar munitie richting juristen, bestuur en leveranciers.
3. **Nog te checken:** open vragen en rode vlaggen, met wie kan helpen.

### Dezelfde data later in het traject (laten zien als "volgende stap")
| Moment | Wat de tool levert |
|---|---|
| Marktverkenning | Vragen aan de markt, uit de open vragen en de eisen met hoge marktimpact |
| **Bestek** | **PvE-tekst plus verantwoording (bouwen)** |
| Nota van inlichtingen | Antwoorden uit de redenen en bronnen |
| Beoordeling | Een checklist met het bewijs per eis, in de stijl van de SVB-checklists |
| Contract | Verwijzing naar GIBIT-clausules (exit, gegevens teruggeven) |

## 6. Juridisch correct en herleidbaar

### Principes
1. **De tool stelt samen, hij schrijft niet.** De bibliotheek bevat vooraf gecontroleerde eisteksten: één keer nagekeken, door elke gemeente hergebruikt. Geen LLM die eisteksten schrijft of herformuleert.
2. **Elke eis draagt zijn eigen verdediging mee:** tekst, uitleg, motivering, bron, status en bewijsvorm (zie §10).
3. **Vangrails ingebouwd:**
   - geen merk, product of land (of met "of gelijkwaardig");
   - de wettelijke ondergrens valt nooit weg;
   - waarschuwen bij hoge marktimpact;
   - rode vlag naar de jurist bij uitzonderingen of afwijken van het niveau.
4. **Eerlijk over de juridische status:**
   - **wettelijk verplicht**, **gangbaar kader** (GIBIT, BIO2, de VNG-handreiking) of **aanscherping/aanbeveling**;
   - de SVB-maatregelen zijn **concept**, en een deel van hun bronverwijzingen is niet geverifieerd;
   - de tool geeft **advies, geen juridisch oordeel**.
5. **Sluit aan op wat gemeenten al gebruiken:** GIBIT en de VNG-modellen.
6. **Laat zien hoe de controle geborgd is**, met `status`, `verified` en een reviewroute. Claim niet dat alles klopt: dat kunnen we in twee dagen niet waarmaken.

### Herleidbaarheidsketen
`eis → bron (id) → vindplaats (artikel/paragraaf) → versie/datum`, plus een eventuele tussenbron (`via`).

**Hoe goed het nu is:**
- `sources.yaml` (36 bronnen) heeft id, naam en URL, maar **geen versie of vindplaats**. Bij drie bruikbare bronnen ontbreekt de URL: DPIA-kader, handreiking exit, BZK-referentiekader.
- De SVB-maatregelen verwijzen allemaal naar `svb-maatregelenbibliotheek` (concept). De primaire bron staat in vrije tekst (`BIO2 | 8.15.01 t/m 8.15.04`) en is deels ongecontroleerd.
- **ABRO** (15 maatregelen) en **EuroStack** (8) staan niet in `sources.yaml`.
- Verdeling van de SVB-bronlabels: EU-kader 24, BIO2 17, IT-sourcing 15, Cbw 16, ABRO 15, Wwke 10, EuroStack 8, en 8 interne of DigiD-specifieke aanscherpingen.

**Aanpak:**
- SVB-labels ontleden in `source` plus `locator`.
- ABRO en EuroStack toevoegen met `origin: team`.
- **Toevoegen voor proportionaliteit:** de **Aanbestedingswet 2012** (proportionaliteit, art. 1.10) en de **Gids Proportionaliteit**. *Artikelen nog zelf nakijken.*
- Een steekproef controleren (`verified: true`). Liever 30 nagekeken eisen dan 113 ongecontroleerde.
- Aanvullen uit de **VNG-handreiking cloud** en het **ECSF**, die het dichtst bij bestektekst liggen, en het **DICTU-toetsingsinstrument**.

### Bronnen om eisen uit te halen
De samenvattingen staan in [`../bronnen/`](../bronnen/). Begin bij `README.md` en `kruistabel.md`.

| Bron | Wat erin staat | Gelezen? |
|---|---|---|
| ⭐ VNG-handreiking cloud (`vng-bestek-cloud`) | **59 genummerde eisen** (G01–G38, S01–S10, P01–P11) met bewijs; **selectieregels per BBN × SaaS of PaaS/IaaS**; EMVI-criteria met scores 1/3/5 | Ja, volledig |
| EU Cloud Sovereignty Framework (`ecsf`) | 8 doelen met beoordelingsfactoren, SEAL-definities, wegingen. **Geen eisteksten.** | Ja, volledig |
| DICTU-toetsingsinstrument | 15 criteria met een schaal van 1 tot 5 (sleutels, residency, personeel, open source) | Ja, volledig |
| Rijksbrede handreiking IT-sourcing | Randvoorwaarden (bijlage B) en principes (bijlage C); de SVB-verwijzingen "3.4" enz. slaan daarop | Ja, volledig |
| ⭐ Gids Proportionaliteit + Aw art. 1.5, 1.10, 2.90 | Omzet ≤ 3×, referentie ≤ 60%, pas toe of leg uit | Ja, gericht |
| GIBIT | Contractvoorwaarden | Nee: de site was niet bereikbaar |
| BIO2 | Genummerde maatregelen | Via de SVB-labels |
| Wetten: AVG, Cbw, Data Act, AI Act, Wwke | Wettelijke ondergrens | Nee: EUR-Lex en wetten.overheid.nl blokkeerden toegang |
| PIANOo | Certificaten, "of gelijkwaardig", geen herkomst of merk | Deels, via een agent |
| **SVB-maatregelen** (`data/svb-maatregelen.yaml`) | 113 maatregelen met tekst, bewijs, bronlabel en status | Ja, geanalyseerd |

## 7. Proportionaliteit: kleine leverancier versus groot bedrijf

Proportionaliteit gaat over de verhouding tussen een eis en de **opdracht**, niet tot de leverancier. Andere eisen voor een startup dan voor een groot bedrijf zou ongelijke behandeling zijn. Maar zware eisen sluiten kleine partijen in de praktijk wél uit.

**Juridisch op hoofdlijnen** (nog verifiëren):
- het proportionaliteitsbeginsel (Aw 2012 art. 1.10, de Gids Proportionaliteit);
- geschiktheidseisen zoals omzet zijn begrensd ten opzichte van de opdrachtwaarde (exacte norm nakijken);
- bij certificaten in de regel ook gelijkwaardig bewijs accepteren;
- opdrachten niet onnodig samenvoegen, en in percelen opdelen voor het MKB.

**De paradox:** slecht gedoseerde soevereiniteitseisen werken tegen autonomie. Europese, kleinere en open-source leveranciers leveren autonomie, maar *SOC 2 Type II*, een SOC die 24/7 draait of zware PAM kunnen vooral grote, vaak niet-Europese spelers aantonen.

| | BAG Purmerend (€ 200k) | HenT Amsterdam (€ 153 mln) |
|---|---|---|
| SOC 2 Type II als knock-out | Disproportioneel | Proportioneel |
| Alternatief | ISO 27001 *of gelijkwaardig*, een eigen verklaring plus auditrecht (A-OS-01), of een gunningscriterium | Als eis laten staan |

**In de tool:**
- per eis **drempel**, **alternatief bewijs**, **kan ook als gunningscriterium** en een **ingroeitermijn**;
- **opdrachtwaarde en looptijd als scope-feit**, met een waarschuwing bij een hoge cumulatieve drempel;
- **richting de uitkomst, niet het middel**;
- **het risico van een kleine leverancier ondervangen** met exit, escrow, toegang tot de broncode en open standaarden, niet met omzeteisen;
- in de motivering een verwijzing naar de Gids Proportionaliteit.

**Pitch:** *"Onze tool maakt aanbestedingen soevereiner, en houdt ze open voor de Europese en kleinere partijen die die soevereiniteit kunnen leveren."*

## 8. De vijf richtinggevende vragen uit de brief, en ons antwoord

| # | Vraag | Ons antwoord |
|---|---|---|
| 1 | Welke feiten bepalen of een eis van toepassing is? | ±10 scope-feiten. Het belangrijkste: **wat koop je** (dienst, licentie, hosting/beheer, maatwerk), dat de **adressaat** bepaalt. Verder persoonsgegevens, bijzondere persoonsgegevens, hooggerubriceerd, wie beheert, cloud/on-prem, AI, leveranciersafhankelijkheid, exit/doorstart, gezamenlijke inkoop, offline, **opdrachtwaarde en looptijd**. Elk feit kan ja, nee of **onbekend** zijn, en onbekend wordt een open vraag |
| 2 | Hoe bouw je een herleidbare bibliotheek uit openbare bronnen? | Start met de 113 SVB-maatregelen en ontleed hun labels. Vul aan uit de VNG-handreiking cloud, ECSF en DICTU. Per eis: bron, vindplaats, versie, `via`, `verified` |
| 3 | Welke wettelijke minima vormen altijd de ondergrens? | Eisen met wettelijke basis vallen nooit weg op scope, alleen als de wet zelf niet van toepassing is. SVB `normative_status: wettelijk` (16 stuks) is het startpunt |
| 4 | Hoe leg je uit waarom een eis afvalt? | Een gestructureerde reden met het feit en de bron, plus een verantwoordingsbijlage in de export |
| 5 | Hoe houd je eisen en regels los van de tool? | YAML-data met versies, gekoppeld aan bronversies. Een kwaliteitscheck op de data, en een diff per casus bij een beleidswijziging (scenario 6) |

## 9. De starter-repository

**Wat er is:**
- docs (11 onderwerpen);
- `toets.yaml`, `sources.yaml` (36), 6 schema's, `svb-maatregelen.yaml` (113);
- vier casussen;
- tooling met toets, advies, selectie en catalog: 33 tests groen, CI met ruff;
- SVB-materiaal in `resources/svb/`: ATLAS v0.7, twee handreikingen, checklists A/B/C.

**Waar de starter bewust te simpel is:**
- `selectie.py`: een ontbrekend scope-feit leidt tot **stil weglaten**. Het moet een open vraag worden.
- Alleen AND op ja/nee-flags. Geen adressaat, geen wettelijke ondergrens, geen bewijsvorm, geen marktimpact.
- Een bron is alleen een id: geen vindplaats, geen versie.
- Elke SVB-maatregel heeft een **lege `applies_when`**. Dat invullen is de opdracht.
- Alle voorbeeldinhoud is gemarkeerd als VOORBEELD.

**Lokaal draaien:** `mise.toml` in de hackathon-map (Python 3.15.2 + `.venv`). Dan in `tooling/`: `uv pip install -e '.[dev]'`, `pytest`, en
`python -m inkooptafel.selectie examples/scope-example.yaml --library ../data/svb-maatregelen.yaml`.

## 10. Datamodel per eis (voorstel)

```yaml
- id: EXIT-01
  type: eis                      # eis | gunningscriterium
  adressaat: dienstverlener      # dienstverlener | softwaremaker | reseller | hoster | eigen_organisatie
  levels: [SEAL-2, SEAL-3, SEAL-4]
  sov: [SOV-6]
  tekst: "De opdrachtnemer levert bij beëindiging alle gegevens terug in een open, gedocumenteerd formaat, binnen een vooraf afgesproken termijn."
  uitleg: "Zo kun je later overstappen zonder je gegevens kwijt te raken."
  motivering: "Opgenomen omdat de leverancier de gegevens beheert{{ en de opdracht {looptijd} maanden loopt}}."
  applies_when: { leverancier_beheert_gegevens: true }
  basis: kader                   # wet | kader | aanbeveling
  source: handreikingen-ict-sourcing
  locator: "3.4"
  source_version: "2026-02"
  via: svb-maatregelenbibliotheek   # SVB-A-TS-07
  verified: false
  bewijs: "Exitplan, contractclausule"
  drempel: laag                  # laag | middel | hoog
  alternatief_bewijs: null
  kan_gunningscriterium: false
```

Bibliotheek, feiten (`feiten.yaml`, met de vraagtekst in gewone taal en wie het weet) en bronnen (`bronnen.yaml`, met versies) staan los van de engine.

## 11. Kwaliteitscheck op de bibliotheek

Dit is het idee van kwaliteitscontroles op templates, toegepast op eisen. Een bevinding kun je negeren met een reden; die reden wordt vastgelegd.

| Regel | Ernst |
|---|---|
| Eis zonder primaire bron, of met een onbekende bron (`via` telt niet) | Fout |
| `basis: wet` zonder artikel of vindplaats | Fout |
| Noemt merk, product, leverancier of land (zonder "of gelijkwaardig") | Fout |
| `applies_when` gebruikt een feit dat niet in `feiten.yaml` staat | Fout |
| Vage taal: "zoveel mogelijk", "adequaat", "passend", "waar mogelijk" | Waarschuwing |
| Knock-out-eis zonder bewijsvorm | Waarschuwing |
| Gunningscriterium geformuleerd als "moet", of andersom | Waarschuwing |
| Twee (bijna) gelijke eisen | Waarschuwing |
| `drempel: hoog` zonder alternatief bewijs of motivering | Waarschuwing |
| `verified: false` | Info |

Dezelfde check op de **output-set**: een waarschuwing bij een hoge cumulatieve drempel ten opzichte van de opdrachtwaarde.

Pitch-argument: DACC kan dit op de eigen, geheime bibliotheek draaien zonder die te delen.

## 12. Scope voor twee dagen

**Wel bouwen:**
1. "Wat koop je?" plus 6–8 feitelijke vragen met "weet ik niet".
2. Een bibliotheek van **30–40 eisen goed**: bron nagekeken, `applies_when`, status, proportionaliteitsvelden. Start vanuit de SVB-maatregelen.
3. Een engine met adressaat, wettelijke ondergrens, open vragen en gestructureerde redenen.
4. De kwaliteitscheck.
5. Export: bestekhoofdstuk plus verantwoording (.md, .docx via pandoc).
6. De vier casussen als scope-bestanden en tests.

**Laten liggen:**
- SEAL per doel (de invoer is één niveau);
- een uitgebreide UI;
- alle 113 maatregelen van regels voorzien;
- de meeste bonussen.

Optioneel als er tijd is: levensvatbaarheid van open source, gezamenlijke inkoop.

## 13. Demoverhaal (3 minuten)

1. **Probleem (30 s):** "Een BAG-module van € 200k en een forensische app met medische gegevens krijgen op SEAL-3 vandaag dezelfde 72 eisen."
2. **Sanne doorloopt de vragen (45 s):** de teller loopt mee van 72 naar 23.
3. **Vier casussen naast elkaar (45 s):** hetzelfde niveau, duidelijk andere sets. Reseller: bijna alles valt weg, mét reden.
4. **Proportionaliteit (30 s):** SOC 2 bij € 200k geeft een waarschuwing en een voorstel voor een alternatief.
5. **Kwaliteitscheck (15 s):** "Leverancier moet Europees zijn, waar mogelijk" wordt gevangen op land, vage taal en ontbrekende bron.
6. **Export (15 s):** een bestekhoofdstuk plus verantwoording, klaar voor Word.

## 14. Risico's

| Risico | Maatregel |
|---|---|
| Wanneer een eis geldt, is een inhoudelijke afweging | Iemand met inkoop- of juridische ervaring in het team, of de challenge owners en mentors actief benutten |
| "Juridisch correct" is in twee dagen niet waar te maken | De borging laten zien (status, `verified`, reviewroute), niet claimen |
| Dekking tegen een bibliotheek die we niet zien | Bij de check-in vragen naar de omvang en het soort eisen |
| Alkemio-materiaal (kadernota, DACC-demo) | Niet in de repo, prompts of pitch. De kadernota staat alleen lokaal, buiten deze repo |
| Licentie SVB-teksten (LICENSE-DATA geldt niet automatisch) | Eisen in eigen woorden, met verwijzing naar de primaire bron |

## 15. Team en planning

**Rollen:**
- **Bibliotheek en regels:** inkoop- of juridisch profiel
- **Engine en tests:** developer
- **Kwaliteitscheck, versiebeheerde bibliotheek, export:** ik
- **Vragenflow en pitch:** designer of inkoper

**Dag 1 (woensdag):**
- **09:40** repo `onegov3-inkooptafel-<team>` onder github.com/govtechnl met README en LICENSE; schema uitbreiden (§10)
- **10:30** engine en kwaliteitscheck parallel; eerste 15 eisen
- **13:30** check-in: vragen aan de owners (§16); het demoverhaal staat
- **14:00** de vier casussen als fixtures, een eerste run van begin tot eind
- **Avond** bibliotheek naar 30+

**Dag 2 (donderdag):**
- **08:30** export, vragenflow, proportionaliteitswaarschuwingen
- **11:00** Hack Safari: demo klaar
- **12:00** pitchdeck en uitgewerkte casussen in `submissions/<team>/`
- **13:30** alles pushen, inzenden op Alkemio. **Deadline 14:00.**

**Techscan:**
- README en LICENSE vanaf het begin;
- commits tussen 9 dec 09:00 en 10 dec 14:00;
- GreenPT alleen zichtbaar als de API vanuit de code wordt aangeroepen;
- een LLM-gebruik vermelden in de README.

## 16. Vragen voor de challenge owners (check-in 13:30)

1. Hoe groot is de DACC-bibliotheek ongeveer, en wat voor soort eisen staat erin (contract, techniek, organisatie)? Dat bepaalt waar de jury op dekking let.
2. Wat is een goed antwoord bij **licenties via een reseller**: eisen doorschuiven naar de softwaremaker, of weglaten?
3. Hoe wegen zij **proportionaliteit** richting kleine of Europese leveranciers? Mag de tool eisen omzetten naar gunningscriteria?
4. Wie zou zo'n bibliotheek na de hackathon **juridisch beheren**? Is het reviewmodel (status, `verified`) voor hen bruikbaar?
5. Mogen we de SVB-maatregelen als basis gebruiken, gezien de concept-status en de licentie?
6. Mogen we een (anonieme) bevinding van onze kwaliteitscheck op hun bibliotheek laten zien?

## 17. Valkuilen

- Te veel tijd in stap 01 en 02.
- Een LLM die selecteert of eisteksten schrijft.
- De 113 SVB-maatregelen herverpakken met een paar filters, zonder proportionaliteit en redenen.
- Een technische demo zonder de inkoper erin.
- Merknamen in onze eigen voorbeelden.
- Alkemio-materiaal in de repo, prompts of het deck.
- Epistola en bloei.me in de demo of pitch.

---

*Bronnen voor dit document:*
- de brief v1.0 ([`resources/OneGov3_Challenge_Brief_Van_beleid_naar_inkooptafel.pdf`](../../../resources/OneGov3_Challenge_Brief_Van_beleid_naar_inkooptafel.pdf));
- de starter-repo (stand 9 dec);
- het SVB-materiaal in `resources/svb/`.

*Juridische uitspraken (Aanbestedingswet, Gids Proportionaliteit, omzetgrenzen, gelijkwaardigheid) zijn nog niet tegen de originele teksten gecontroleerd.*
