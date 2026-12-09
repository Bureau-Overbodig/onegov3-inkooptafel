# PIANOo (derde landen, sector ICT) en NORA-architectuurprincipes

| | |
|---|---|
| **Titel** | PIANOo: *Aanbesteden en derde landen* en *Sector ICT*; NORA: *Alle Architectuurprincipes* |
| **Uitgever** | PIANOo (Expertisecentrum Aanbesteden, ministerie van EZ); NORA (ICTU, namens BZK) |
| **Status** | Webpagina's, levend (geen hash). PIANOo is uitleg van de regels, geen regel. NORA is een referentiearchitectuur (pas toe of leg uit binnen de overheid). |
| **Hash** | Niet van toepassing; opgehaald met `fetch.py` op 9 dec 2026 |
| **Gelezen** | *Derde landen* volledig; *Sector ICT* en NORA kort |

## PIANOo: aanbesteden en derde landen

- **Derde land** = elk land buiten de EU. Ondernemingen uit landen die partij zijn bij de **GPA** of een EU-handelsakkoord (zoals de EER-landen) hebben **gelijke toegang**.
- Ondernemingen uit derde landen **zonder** GPA of akkoord hebben geen recht op toegang (HvJEU *Kolin*, 22 okt 2024, en *Qingdao*, 13 mrt 2025). Je mag ze per aanbesteding uitsluiten of minder gunstig behandelen, na een risico-evaluatie (oneerlijke concurrentie, nationale veiligheid, afhankelijkheid, normen). Leg de keuze vast in het dossier en noem haar in de aanbestedingsstukken.
- **Sancties** kunnen gunning verbieden, ook aan GPA-landen; check via Access2Markets.
- **Herkomst van een onderneming** bepaal je met de regels uit de anti-dwangverordening: plaats van oprichting en daadwerkelijke band met de lidstaat; zonder die band telt de nationaliteit van wie meer dan 50% bezit of de meerderheid van de bestuurders benoemt.

## Inzichten voor de tool

1. **De VS is partij bij de GPA.** Een Amerikaanse cloudaanbieder uitsluiten omdat hij uit een derde land komt, kan dus niet via deze route. Dat onderbouwt waarom de tool herkomst niet als knock-out gebruikt (VNG-G16 en de kwaliteitscheck). Leveranciers uit landen zonder GPA of akkoord (bijvoorbeeld China) mag je wel uitsluiten.
2. **Nieuwe, toetsbare scope-vraag:** "Laat je ondernemingen uit derde landen zonder GPA of handelsakkoord toe?" met de keuze vast te leggen in het dossier. Dit is een beslissing van de gemeente die de tool nu niet vraagt, en die in sectie 1 (*Vóór publicatie: zelf regelen*) en sectie 6 (*Verantwoording*) hoort.
3. **De 50%-regel voor herkomst** is een concrete toets voor een eis of gunningscriterium over zeggenschap, en sluit aan op de UBO-aanpak van EuroStack.

## PIANOo sector ICT en NORA

- *Sector ICT* is een overzichtspagina met verwijzingen (GIBIT, cloud, open standaarden). Geen eigen eisen; nuttig als ingang voor inkopers.
- NORA heeft 17 architectuurprincipes (AP01 t/m AP17). Voor soevereiniteit relevant: **AP06** hergebruik vóór kopen vóór maken, **AP08** standaardiseer waar mogelijk (open standaarden), **AP10** gegevens als fundament, **AP12** informeer bij de bron, **AP13** beheers risico's voortdurend. Ze leveren geen eisen aan een leverancier, wel de motivering voor eisen over open standaarden en hergebruik. Geschikt als `basis: beleid`.
