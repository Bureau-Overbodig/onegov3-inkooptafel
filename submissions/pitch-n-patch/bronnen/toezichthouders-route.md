# Toezichthouders: De route naar digitale autonomie

| | |
|---|---|
| **Titel** | *De route naar digitale autonomie. Meer grip op digitale afhankelijkheden* |
| **Uitgever** | ACM, AFM, AP, DNB en RDI gezamenlijk |
| **Versie** | Juni 2026 |
| **Omvang** | 15 p. |
| **Status** | Position paper. Bevat uitdrukkelijk geen nieuwe regels, maar zegt hoe vijf toezichthouders de bestaande regels lezen. |
| **Hash** | Gelijk aan `manifest.yaml` (opgehaald met `fetch.py`) |
| **Gelezen** | Kernboodschappen, aanbevelingen, hoofdstuk "Digitale autonomie" volledig; de rest gericht |

## Kernboodschappen

- Digitale autonomie is keuzevrijheid en eigen regie, met als doel weerbaarheid. Het is geen absoluut doel: **niet elk proces vraagt hetzelfde niveau**. Maak per categorie processen expliciet welk niveau nodig is.
- Voor **vitale processen** zou een **Europese fallback** een basisvoorwaarde moeten zijn; de toezichthouders vragen de wetgever dit wettelijk te regelen.
- Voor niet-vitale processen kan autonomie ook binnen het aanbod van niet-Europese leveranciers, als de risico's bewust zijn afgewogen: optionaliteit, portabiliteit, geen lock-in.
- **Korte termijn:** zelf de encryptiesleutels beheren, en onafhankelijke back-ups bij voorkeur on-premise of in de EU.
- **Aanbesteden:** digitale autonomie meenemen kan binnen de huidige regels, door het te vertalen naar toetsbare eisen en gunningscriteria (datalocatie, open standaarden, interoperabiliteit, exit, minder lock-in) en door functioneel te specificeren in plaats van productspecifiek. Gebruik de Data Act voor portabiliteit. Bij nationale veiligheid biedt de wet ruimte om aanbieders uit te sluiten op grond van soevereiniteitsrisico's.
- **Samen inkopen** mag: de Mededingingswet laat ruimte voor inkoopcollectieven en gezamenlijke eisen.

## Inzichten voor de tool

1. **Het "per proces een niveau" is precies het model van de tool.** Het SEAL-niveau dat vooraf vastligt, plus de scope-vragen, is wat de toezichthouders aanbevelen. Dit is een sterke externe onderbouwing voor de pitch.
2. **Nieuwe kandidaat-eis voor vitale processen: Europese fallback.** Nu nog een aanbeveling, geen wet. In de tool hoort dit als *aandachtspunt* bij `kritieke_entiteit = ja` op SEAL-3/4, met de toezichthouders als bron, niet als harde eis.
3. **Sleutelbeheer en onafhankelijke back-up als lichte maatregelen.** Beide zijn ook bij een niet-Europese leverancier haalbaar. Ze passen als eis op SEAL-2 en hoger bij persoonsgegevens, en als gunningscriterium daaronder.
4. **Functioneel specificeren** is een proportionaliteitsregel die de kwaliteitscheck kan toetsen: een eis die een merk of product noemt is een FOUT (de Aanbestedingswet staat merknamen in specificaties al alleen toe met "of gelijkwaardig").
5. **Uitsluiten op soevereiniteitsrisico** kan alleen bij nationale veiligheid. Voor een gewone gemeentelijke inkoop blijft herkomst dus een aandachtspunt of gunningscriterium, wat aansluit op de bestaande regel "herkomst is geen knock-out" (VNG-G16).
