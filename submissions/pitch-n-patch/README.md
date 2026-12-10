# Team Pitch-n-Patch: challenge 2 "Van beleid naar inkooptafel"

Werk in uitvoering tijdens OneGov #3 (9-10 december 2026).

## De inzending in het kort

**De inzending is pilot 2: de tool Eisenwijzer** ([`pilot2/`](pilot2/)). Pilot 1 staat erbij als voorstudie, met de lessen die tot pilot 2 leidden.

- **Draaien:** open [`pilot2/ui/index.html`](pilot2/ui/index.html) met een dubbelklik. Het werkt offline, zonder installatie. De tests: `pytest -q tests` in `pilot2`, in de Python-omgeving uit [`tooling/README.md`](../../tooling/README.md).
- **Aanpak:** we begonnen bij het advies. Er zijn 44 bouwstenen (57 teksten), elk met een beslistabel; daaruit volgen 20 vragen. Het SEAL-niveau stelt de tool voor uit de antwoorden, de inkoper legt het vast. Er zit geen taalmodel in de beslissing: de regels staan in YAML, en Python en de browser geven hetzelfde advies.
- **Aannames:** welke antwoorden welke stand van een stelknop geven, is een keuze van het team. "Bij voorkeur" in een bron wordt een gunningscriterium. Herkomst van de leverancier is nooit een eis. Rijkskaders zijn verplicht voor de rijksdienst en een referentie voor decentrale overheden.
- **Beperkingen:** geen inkoper heeft de tool in een echte aanbesteding gebruikt. De regels en de gouden adviezen zijn door hetzelfde team geschreven, met AI. De teksten zijn concepten. Van de 370 bronpassages zijn er 64 nagelezen. Alles op een rij in [`LIMITATIONS.md`](LIMITATIONS.md); per onderdeel in [`pilot2/README.md`](pilot2/README.md#beperkingen-eerlijk).
- **Gesimuleerd:** de omgeving per organisatie ([`pilot2/server/`](pilot2/server/)) is een demo: inlog zonder wachtwoord, verzonnen gebruikers, alleen op de eigen computer. Bij de uitgewerkte casussen zijn de antwoorden die niet in de casus staan, aannames van het team ([`pilot2/gouden/`](pilot2/gouden/)).

## Wat staat hier

| Map | Inhoud |
|---|---|
| [`docs/uitwerking.md`](docs/uitwerking.md) | Onze lezing van de opdracht: wat gevraagd is, de inkoper centraal, herleidbaarheid, proportionaliteit, het datamodel per eis, de scope voor 2 dagen |
| [`pilot/`](pilot/) | Eerste pilot op de BAG-casus: scope-feiten → passende, herleidbare eisen, open vragen, proportionaliteit, kwaliteitscheck. Met [lessen](pilot/README.md#wat-we-ervan-leren-dit-is-het-eigenlijke-resultaat) |
| [`pilot2/`](pilot2/) | Tweede pilot, opnieuw opgezet vanuit het doel: alleen met de antwoorden op een handvol vragen een volledig en juist advies over soevereiniteit in de aanbesteding. Bouwstenen met beslistabellen, het doel als tests |
| [`presentatie/`](presentatie/index.html) | Korte presentatie (10 dia's) vóór de demo: het probleem, het doel, hoe de tool werkt (met de diagrammen uit pilot 2) en hoe je hem gebruikt. Open `presentatie/index.html` in een browser; pijltjes om te bladeren, F voor volledig scherm. De pitch van 3 minuten staat als tekst in [`presentatie/pitchdeck.md`](presentatie/pitchdeck.md), met de spreektekst per dia |
| [`bronnen/`](bronnen/) | Samenvattingen van de bronnen, een [kruistabel](bronnen/kruistabel.md) van 25 thema's over alle bronnen heen, de [dimensies](bronnen/dimensies.md) (wat koop je, hoe zwaar weegt het), een [manifest](bronnen/manifest.yaml) en een [`fetch.py`](bronnen/fetch.py) die de documenten zelf ophaalt |

## Afspraken

- **Alleen documenten van derden die we zeker mogen verspreiden.** Wetten, EU-documenten, rijksdocumenten zonder voorbehoud en IBD-documenten onder CC BY-NC-SA staan in `bronnen/documenten/`, met de grondslag per document in [`bronnen/README.md`](bronnen/README.md). De rest staat in het [manifest](bronnen/manifest.yaml) met URL en sha256, en `fetch.py` haalt die op naar `bronnen/cache/` (gitignored).
- **Geen Alkemio-materiaal** (kadernota, DACC-demo) in de repo, in prompts of in het deck.
- De samenvattingen zijn in eigen woorden geschreven, met korte citaten en verwijzingen. Waar een LLM heeft geholpen met samenvatten (Claude, via Claude Code), is het resultaat nagelezen tegen de brontekst. Eigen inschattingen staan erbij als zodanig.
- De documentatie is in het Nederlands, omdat de bronnen en de doelgroep (inkopers) Nederlands zijn.

## Licentie

Volgt de repo: code Apache-2.0, documentatie en data CC BY 4.0. Bronnen van derden houden hun eigen voorwaarden.
