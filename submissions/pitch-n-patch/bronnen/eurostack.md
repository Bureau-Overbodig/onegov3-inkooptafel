# EuroStack: "Buy European" (twee stukken)

| | |
|---|---|
| **Titel** | *A Proposed Framework for a "Buy European" Regulation of Strategic Digital Procurement* (briefing, 6 p.) en *Buy European: a framework for strategic procurement* (18 p.) |
| **Uitgever** | EuroStack Industry Initiative |
| **Versie** | 29 september 2025 |
| **Status** | **Lobbystuk van de industrie**, geen overheid en geen norm. Bruikbaar als bron van criteria, niet als grondslag. |
| **Hash** | Beide gelijk aan `manifest.yaml` (opgehaald met `fetch.py`) |
| **Gelezen** | Briefing volledig; het lange stuk gericht (criteria, beoordeling, juridische route) |

## Kern

- Voorstel voor een **EU-verordening** die bij strategische digitale inkoop (cloud, AI) voorkeur geeft aan een "Sovereign European Technology Provider".
- **Vijf dimensies:** (I) jurisdictie en zeggenschap, verplicht: het uiteindelijke moederbedrijf is gevestigd in de EU, EER of EFTA, en er is geen beslissende niet-EU-invloed, ook niet de facto (geen blokkerende minderheid); (II) technisch: open standaarden en overwegend open source; (III) operationeel: de hele keten, inclusief control plane en beheerders met privileges, in Europa; (IV) data: alle klantdata inclusief metadata en back-ups in de EU, en technisch onmogelijk voor de aanbieder om onversleutelde data te lezen; (V) economisch: meerderheid van de R&D in Europa.
- **Toepassing in twee stappen:** dimensie I als selectiecriterium (pass/fail, met UBO-verklaring en registeruittreksels); de andere dimensies als technische minimumeisen en gunningscriteria met niveaus (bijv. "Level 2, High Assurance").
- **Juridische grondslag:** de uitzondering voor wezenlijke veiligheidsbelangen (GPA art. III, VWEU art. 346).
- Waarschuwt tegen **"sovereign prisons"**: data in de EU, maar vast in gesloten, buitenlandse technologie.

## Inzichten voor de tool

1. **Zeggenschap toetsen kan met bestaande bewijsstukken:** UBO-verklaring, uittreksel, groepsstructuur. Dat maakt een eis over zeggenschap toetsbaar, ook als de gemeente hem alleen als gunningscriterium gebruikt.
2. **"Data in de EU" is te smal.** Het onderscheid locatie, beheer (control plane en beheerders) en technische toegang (sleutels) is scherper dan wat de bibliotheek nu doet. Dit sluit aan op DICTU en ECSF SOV-3/SOV-4. Voorstel: de locatie-eis splitsen in drie eisen of drie niveaus.
3. **Als knock-out voor gemeenten niet bruikbaar.** De pass/fail-stap leunt op de veiligheidsuitzondering, en die is voor een gewone gemeentelijke SaaS-inkoop zelden te verdedigen (zie ook PIANOo: de VS is partij bij de GPA). In de tool blijft herkomst daarom een aandachtspunt of gunningscriterium, zoals nu.
4. **Bronstatus vastleggen.** In `bronnen.yaml` hoort bij EuroStack de markering "belangenorganisatie, alleen als inspiratie voor criteria", zodat geen eis zich er als enige bron op beroept.
