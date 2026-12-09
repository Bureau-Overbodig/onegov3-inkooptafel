# Gouden adviezen (voorlopig)

Een gouden advies is wat een deskundige inkoper bij deze antwoorden in de aanbesteding zou opnemen. De motor moet dat exact opleveren (`tests/test_doel.py::test_gouden`).

**Status: voorlopig, opgesteld door Claude (AI), nog niet beoordeeld door een inkoper.** Het team heeft gevraagd dit nu naar eigen inzicht in te vullen. Dat heeft een zwakte: dezelfde auteur schreef de beslisregels en dit advies, dus de toets is niet onafhankelijk. Laat het daarom zo snel mogelijk nalopen door iemand met inkoopervaring. Elke afwijking is een bevinding: ofwel een regel is fout, ofwel het gouden advies.

Per bestand:
- `casus`: de voorgestelde antwoorden uit de casusbeschrijving;
- `aannames`: de antwoorden die de beschrijving niet geeft, elk met een reden. Samen met de casus is dat een volledige set antwoorden;
- `verwacht`: per bouwsteen de variant die erin hoort, of `niet`;
- `redenering`: waarom, vanuit de inkoper geredeneerd en niet vanuit de regels.

Werkwijze: eerst het gouden advies schrijven, dan de motor draaien. Bij de eerste vergelijking week de GGD-casus af op escrow (zie de redenering daar); de regel is daarop aangepast.
