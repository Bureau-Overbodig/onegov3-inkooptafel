# Van classificatietoets naar SEAL-niveau en advies

Dit stuk beantwoordt één vraag: **is er al logica om van de uitkomst van de classificatietoets (kritikaliteit en BIV,
hierna K+BIV) naar een SEAL-niveau en een advies te komen?** En: hoe houd je die logica laagdrempelig, als regels die
een inkoper of CISO kan lezen en aanpassen?

Dezelfde uitleg staat in Eisenwijzer onder "Zo werkt het", deel 4. Daar komen de tabellen rechtstreeks uit de
regelbestanden; dit stuk legt de opzet uit.

## Het korte antwoord

Ja, de logica is er, maar niet als één regel "BIV zoveel geeft SEAL zoveel". Dat is bewust. De classificatietoets zegt
zelf dat het SEAL-niveau niet automatisch uit de BIV-score volgt (`docs/classification-model.md`). De toets werkt
daarom in drie stappen door. Elke stap is een tabel in een eigen bestand, en na elke stap bevestigt een mens.

| Stap | Wat gebeurt er | Regels in | Wie bevestigt |
|---|---|---|---|
| 1 | Toets per proces: kritikaliteit (kritiek, kern, ondersteunend), B en I van 1 tot 5, V openbaar, vertrouwelijk of geheim | `data/toets.yaml` (van de challenge) | proceseigenaar |
| 2 | De uitslag stelt een antwoord voor bij zeven vragen van Eisenwijzer | `pilot2/toets-naar-vragen.yaml` | wie de vraag beantwoordt |
| 3 | De antwoorden zetten zes stelknoppen van de SVB op een stand; daaruit volgt een voorstel voor het SEAL-niveau | `pilot2/seal-afleiding.yaml` | de verantwoordelijke legt het niveau vast |
| 4 | Per bouwsteen beslist een beslistabel of de tekst in het advies komt, en in welke variant | `pilot2/bouwstenen.yaml` | inkoper neemt de tekst over of niet |

## Stap 2: van K+BIV naar antwoorden

| Uitkomst van de toets | Voorstel bij de vraag |
|---|---|
| Proceskritikaliteit kritiek / kern of ondersteunend | Kritiek proces: ja / nee |
| B (hoogste score) 4 of 5 / 3 / 1 of 2 | Gevolgen van een dag uitval: hoog / midden / laag |
| B3 (dienstverlening aan inwoners) 4 of 5 / 3 / 1 of 2 | Gevolgen voor inwoners: direct / merkbaar / nauwelijks |
| V5 ja | Persoonsgegevens: ja (bij V openbaar geen voorstel: openbare gegevens kunnen persoonsgegevens zijn) |
| V3 ja | Bijzondere persoonsgegevens: ja |
| V openbaar | Gerubriceerde informatie: nee |
| Stap 2 van de toets: gebruikt data uit basisregistraties ja / nee | Basisregistratie: ja / nee |

Bij meerdere processen telt per vraag het zwaarste antwoord. Verschillen de processen, dan stelt de tool ook voor dat
de processen van verschillende zwaarte zijn; het advies werkt dat dan per proces uit.

## Stap 3: van antwoorden naar een SEAL-voorstel

De SVB (Handreiking Soevereiniteitsprofielen, §2.3 en §2.4) kent zes stelknoppen met elk vier standen. Welke stand bij
welk antwoord hoort, staat in `seal-afleiding.yaml`. Vier van de zes stelknoppen krijgen hun antwoorden als voorstel
uit de toets:

| Stelknop | Hangt aan | Uit de toets? |
|---|---|---|
| Gegevensgevoeligheid en toegangsrisico | gerubriceerd, bijzondere persoonsgegevens, persoonsgegevens | ja (V, V3, V5) |
| Maatschappelijke en continuïteitsimpact | kritiek proces, gevolgen van uitval | ja (K, B) |
| Directe burgerimpact | gevolgen voor inwoners | ja (B3) |
| Bedrijfskritikaliteit | kritiek proces, basisregistratie | ja (K, stap 2) |
| Leveranciers- en platformafhankelijkheid | gegevens bij de leverancier, inrichting, alternatieven | nee |
| Exit, uitwijk en doorstart | alternatieven, kritiek proces | deels (K) |

Daarna: één stelknop op stand 4 geeft SEAL-4; één op stand 3, of drie of meer op stand 2, geeft SEAL-3; anders SEAL-2.
SEAL-1 stelt de tool nooit voor.

## Wat er nog niet in zit

- **De I-score (integriteit) wordt nergens gebruikt.** Geen regel kijkt ernaar.
- **V "vertrouwelijk" of "geheim" geeft geen voorstel.** Alleen V "openbaar" (gerubriceerd: nee) en de losse vragen V3 en V5 (persoonsgegevens: ja) doen dat.
- **De stelknoppen over de leverancier en de markt komen niet uit de toets.** Die vragen beantwoordt de inkoper.
- **De BIV overnemen uit GEMMA is een omrekening.** GEMMA scoort van 1 tot 3, de toets van 1 tot 5. De omrekening
  staat in `pilot2/gemma-biv.yaml` (1 wordt 2, 2 wordt 3, 3 wordt 4; V1 wordt "onbekend"). De vragen B3, V3 en V5
  zijn dan niet beantwoord, dus de voorstellen voor burgerimpact en persoonsgegevens vervallen.
- **Alle regels zijn keuzes van het team.** De bronnen leggen ze niet vast. Geen inkoper, CISO of de auteur van de
  toets heeft ze beoordeeld.

## Laagdrempelig opzetten met business rules

Wat er nu al staat, en wat we aanraden om zo te houden:

1. **Eén regel is één regel tekst.** Bijvoorbeeld in `toets-naar-vragen.yaml`:

   ```yaml
   continuiteit:
     - {als: {b: [4, 5]}, dan: hoog, waarom: "B-score 4 of 5: uitval is kritiek"}
   ```

   `als` is wat de toets zegt, `dan` het voorgestelde antwoord, `waarom` de zin die de gebruiker erbij ziet.
2. **Kleine stappen in plaats van één grote tabel.** Een tabel "K+BIV naar SEAL" zou 3 × 5 × 5 × 3 = 225 combinaties
   hebben en niemand kan die nalopen. Nu zijn het 13 regels van toets naar antwoorden en 15 van antwoorden naar
   stelknoppen. Elke regel is los te lezen en te betwisten.
3. **Altijd een voorstel, nooit een besluit.** Elke regel levert een voorstel met herkomst. Een antwoord dat al is
   gegeven, wordt niet overschreven; de tool laat zien waar het afwijkt.
4. **De uitleg is de regel.** "Zo werkt het" tekent de tabellen uit dezelfde bestanden als waarmee de tool rekent.
   Er is dus geen aparte documentatie die kan achterlopen.
5. **Tests bewaken de regels.** Ze controleren dat elke regel naar een bestaande vraag en een geldig antwoord wijst,
   dat de velden bestaan in `data/toets.yaml`, en dat Python en de pagina hetzelfde uitrekenen.

### Een regel toevoegen: integriteit laten meetellen

Stel dat de CISO wil dat een hoge I-score meetelt.

1. Voeg in `toets-naar-vragen.yaml` onder `velden` een veld `i` toe (de hoogste I-score), en onder `regels` een regel
   bij de vraag waar het in moet doorwerken.
2. Laat de server het veld meegeven: één regel in `server/koppeling.py` (`"i": pr["I"]`).
3. Draai `python ui/build.py` en `pytest -q tests`.
4. Open "Zo werkt het": de nieuwe regel staat in de tabel.

Wil je dat het rechtstreeks het SEAL-voorstel raakt, dan hoort er een regel bij een stelknop in `seal-afleiding.yaml`.

## Wat we zouden voorleggen aan een inkoper, CISO en de auteur van de toets

- Kloppen de grenzen (B 4 of 5 is "hoog", B 3 is "midden")?
- Moet I meetellen, en bij welke stelknop?
- Moet V "geheim" iets voorstellen, bijvoorbeeld bij gerubriceerde informatie?
- Is de omrekening van de GEMMA-schaal verdedigbaar, of moet overnemen uit GEMMA alleen als referentie dienen?
- Is een bedrijfsfunctie uit GEMMA het juiste niveau om de toets op te doen?
