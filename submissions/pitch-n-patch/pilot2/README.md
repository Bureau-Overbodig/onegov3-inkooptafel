# Pilot 2: van een handvol vragen naar soevereiniteit in je aanbesteding

**Doel:** alleen met de antwoorden op de vragen krijgt de inkoper een volledig en juist advies over wat hij op het gebied van soevereiniteit in de aanbesteding opneemt.

Alles hieronder is aan dat doel getoetst. Een casus of een bestaand aanbestedingsstuk is niets meer dan een bron van voorgestelde antwoorden, precies zoals een AI-voorstel later zou werken. Een mens bevestigt elk antwoord.

**De UI:** open [`ui/index.html`](ui/index.html) met een dubbelklik (werkt offline). Je kiest het SEAL-niveau en eventueel een casus voor voorgestelde antwoorden. Daarna krijg je alleen de vragen die bij jouw inkoop iets uitmaken, en dan het advies.

```bash
python advies.py -i --seal SEAL-2                      # nieuwe inkoop: vraag voor vraag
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

1. **Bouwstenen** ([`bouwstenen.yaml`](bouwstenen.yaml)): 35 dingen die een aanbesteding over soevereiniteit kan bevatten, zoals datalocatie, de meld- en betwistplicht bij buitenlandse vorderingen, het exitplan en escrow. Per bouwsteen:
   - varianten (bijvoorbeeld exitplan "basis" of "getest");
   - een vorm: eis, gunningscriterium, contract of voorbereiding;
   - een concepttekst;
   - een **beslistabel**.

   De bronnen zijn onderbouwing: elke bouwsteen verwijst naar de passages die hij afdekt.
2. **Vragen** ([`vragen.yaml`](vragen.yaml)): 16 stuks, afgeleid uit de beslistabellen. Een vraag bestaat alleen als hij ergens de uitkomst verandert. Elke vraag is vóór de aanbesteding te beantwoorden, zonder de leverancier te kennen.
3. **Alleen soevereiniteit** ([`soevereiniteit.yaml`](soevereiniteit.yaml)): elke bouwsteen beantwoordt een van vijf vragen. Gewone informatiebeveiliging (MFA, patchen, ISO 27001, SOC), privacy zonder doorgifte en eigen organisatie vallen er bewust buiten.

   | | Vraag |
   |---|---|
   | V1 | Wie kan erbij? |
   | V2 | Onder welk recht, en bij wie ligt de zeggenschap? |
   | V3 | Waar staan de gegevens en de controle? |
   | V4 | Kun je weg? |
   | V5 | Kun je doordraaien? |

## Het doel als tests ([`tests/test_doel.py`](tests/test_doel.py))

| Onderdeel van het doel | Test |
|---|---|
| **Alleen de vragen** | `advies()` krijgt alleen antwoorden. Een casus bevat alleen antwoorden, elk met de plek in de casusbeschrijving waar het vandaan komt. |
| **Volledig** | Elke bronpassage uit pilot 1 die soevereiniteit raakt (kern en kandidaten uit VNG, SVB, IBD, DICTU, GIBIT en wetten) valt onder een bouwsteen. Elke passage heeft een label: V1–V5 of bewust erbuiten. |
| **Beslist** | Voor elke combinatie van antwoorden heeft elke bouwsteen precies één uitkomst. "Open" bestaat alleen bij "weet ik niet". |
| **Nodig** | Elke vraag verandert voor minstens één combinatie de uitkomst. Vraag-voor-vraag stelt de wizard alleen wat nog nodig is, en geeft hetzelfde advies als alles invullen. |
| **Juist** | De gouden adviezen ([`gouden/`](gouden/)) komen exact uit. |
| **Netjes** | Herkomst is nooit een eis. Elke regel heeft een reden, en elke bouwsteen een reden om hem weg te laten. |

## Resultaat op de casussen

| Casus | Vragen gesteld | Opnemen | Niet nodig |
|---|---|---|---|
| BAG Purmerend (SEAL-2) | 15 | 21 | 14 |
| GGD forensisch (SEAL-3) | 14 | 26 | 9 |
| HenT Amsterdam (SEAL-3) | 14 | 31 | 4 |
| Reseller, licenties (SEAL-2) | 8 | 5 | 30 |
| Reseller, maar een kantoorsuite als SaaS (SEAL-2) | 15 | 25 | 10 |

Het aantal vragen hangt af van de antwoorden: bij licenties zonder toegang tot gegevens vervallen de meeste. De volledige adviezen staan in [`voorbeelden/`](voorbeelden/).

## Redenering bij de keuzes

- **Het SEAL-niveau is invoer, geen vraag.** Het ligt vooraf vast (stap 02).
- **Hoog risico** is een afgeleid feit: SEAL-3 of hoger, een kritiek proces, bijzondere persoonsgegevens of gerubriceerde gegevens. Alleen dan gelden de zware varianten: beheer vanuit de EER als eis, sleutels en jurisdictie als gunningscriterium, een getest exitplan. Zo blijft het advies proportioneel.
- **Herkomst** (vestiging, nationaliteit, eigendom) is nooit een eis. De motor vraagt functionele maatregelen: de meld- en betwistplicht voor elke leverancier, beheer vanuit de EER onder EU-recht, en een gunningscriterium op afscherming. Zijn er aanbieders onder niet-EU-recht in de markt, dan legt de inkoper vóór publicatie vast welk restrisico hij accepteert. Gebaseerd op de herkomstladder in `../bronnen/regels-informatie-naar-eis.md` en PIANOo.
- **"Bij voorkeur" in de bron wordt een gunningscriterium**, zoals sleutels bij de klant volgens het rijksbeleid. Alleen bij gerubriceerde gegevens wordt het een eis (ABRO).
- **De wet geldt altijd waar hij van toepassing is:**
  - AVG art. 28 bij persoonsgegevens bij de leverancier;
  - Data Act art. 25 en 32 bij clouddiensten;
  - Data Act art. 3 bij apparaten.
- **Een rijkskader is referentie voor gemeenten.** Rijksbeleid en ABRO leiden tot een afweging of een gunningscriterium, niet automatisch tot een eis.
- **GIBIT:** waar een artikel de bouwsteen deels regelt, noemt het advies dat artikel ("verklaar van toepassing en vul aan"). Of je de GIBIT gebruikt, verandert niet *wat* erin hoort, dus is het geen vraag.
- **Vraagvolgorde:** de wizard vraagt de eerste vraag in [`vragen.yaml`](vragen.yaml) die nog een onbesliste bouwsteen verandert. Inrichting staat vóór vervangbaarheid: zo vervalt de vraag naar vervangbaarheid vaker (gevonden met de test "vraag voor vraag").

## Beperkingen (eerlijk)

- **De gouden adviezen zijn voorlopig.** Claude (AI) schreef ze, en ook de regels. De toets is dus niet onafhankelijk. Eén keer week het gouden advies af (escrow bij de GGD), en daarop is een regel aangepast. Laat een inkoper ze nalopen; zie [`gouden/README.md`](gouden/README.md).
- **De bouwsteenteksten zijn concepten**, gebaseerd op de nagelezen kern van pilot 1. De passages die als "nog niet nagelezen" in het advies staan, komen uit de kandidaten.
- **De BIV-classificatie en het SEAL-niveau zitten er niet in.** Die zijn invoer.
- **Niet uitgewerkt:** AI Act, CRA en Woo, en de lijst open standaarden van het Forum Standaardisatie (alleen genoemd).

## De UI: alles navolgbaar

| Bestand | Rol |
|---|---|
| `ui/index.html` | De vaste opbouw van de pagina |
| `ui/style.css` | De opmaak |
| `ui/app.js` | Weergave en navigatie; geen inhoud en geen beslisregels |
| `ui/engine.js` | De beslismotor, regel voor regel gelijk aan `advies.py`. `tests/test_ui_pilot2.py` vergelijkt beide op de gouden casussen en 400 willekeurige antwoordsets |
| `ui/data.js` | Gegenereerd door `python ui/build.py` uit de YAML. Een test faalt als hij niet actueel is |

Wat de gebruiker ziet:
- **Per vraag:**
  - waar je het antwoord vindt;
  - waarom we het vragen;
  - over welke onderdelen het mee beslist;
  - bij een voorstel uit een casus: de zin waarop het voorstel rust.

  Na elk antwoord zie je wat er in het advies verandert.
- **Per tekst in het advies:**
  - de soort (eis, gunningscriterium, overeenkomst, vóór publicatie);
  - de soevereiniteitsvraag (V1–V5);
  - **waarom**;
  - **bepaald door**: welke antwoorden de doorslag gaven, met een link om ze te wijzigen;
  - de hele **beslistabel**, met de regel die bij jou gold gemarkeerd;
  - de **bronpassages**, met vindplaats en of ze nagelezen zijn.
- **Overwogen en niet nodig:** elk onderdeel met de reden, voor je dossier.
- **Je antwoorden:** per antwoord of het van jou komt of een bevestigd voorstel is. Ook staat erbij welke vragen niet gesteld zijn, en waarom.
- **"Wat betekent wat?":** elk label (SEAL, V1–V5, soort tekst, nagelezen, open punt, afgeleid feit, GIBIT) opent de uitleg op de juiste plek.
- **Overig:**
  - sneltoetsen (1–4, ? en Enter);
  - kopiëren per tekst of alles;
  - afdrukken;
  - je antwoorden blijven bewaard in je browser.
