# IBD PLC: GIBIT-activeringstemplates en register leveranciersclassificatie

| | |
|---|---|
| **Titel** | BIO2 GIBIT Activeringstemplates PLC (v1.0) en Register Leveranciersclassificatie PLC (v1.0) |
| **Uitgever** | Informatiebeveiligingsdienst (IBD) van de VNG |
| **Versie** | 1.0, september 2026 |
| **Omvang** | .docx met 4 voorbeeldbrieven; .xlsx met 3 tabbladen (register, dashboard, legenda) |
| **Status** | Hulpmiddel bij Proportioneel Leveranciers- en Contractbeheer (PLC). Geen licentievermelding, dus niet in de repo. |
| **Hash** | Beide gelijk aan `manifest.yaml` (opgehaald via de browser, de IBD-site weigert automatische downloads) |
| **Gelezen** | Volledig |

## Wat erin staat

**Vier brieven om GIBIT-rechten te claimen**, met het moment van verzenden:

| | Brief | Grondslag | Wanneer |
|---|---|---|---|
| A | SBOM-verzoek | GIBIT art. 25 | Direct na contractsluiting, bij majeure releases en bij een incident |
| B | Exitplan activeren | GIBIT art. 29 | Direct na contractsluiting, daarna jaarlijks in de leveranciersreview; testen op borgingsniveau 3 |
| C | TPM-verzoek | GIBIT art. 38 | Jaarlijks, alleen bij SaaS/cloud |
| D | Controlerecht bevestigen | GIBIT art. 28 + eigen clausule | Eenmalig bij borgingsniveau 2 en 3: periodieke audit zonder "gegronde twijfel" (jaarlijks op niveau 2, per kwartaal op niveau 3) |

**Het register** classificeert elke leverancier op drie dimensies (H/M/L) en leidt daaruit een borgingsniveau af:
- *Dienstkritiek*: H = wettelijk verplicht met directe burgerimpact (BRP, uitkeringen, verkiezingen); M = proceskritiek (vergunningen, subsidies, HRM); L = ondersteunend.
- *Ketenpositie*: H = directe toegang tot bronsystemen of BSN, of single point of failure; M = kernonderdeel zonder brontoegang; L = faciliterend.
- *Digitale autonomie*: H = data overdraagbaar, reëel alternatief, gemeente bepaalt proceslogica; L = propriëtaire formaten, geen alternatief.
- *Borgingsniveau 1*: basisset, review elke twee jaar. *2*: ISO 27001, jaarlijkse review, exitplan, TPM (SaaS), auditrecht. *3*: daarbovenop ISAE/SOC 2, **RTO 4 uur, datalocatie in de EER, data-escrow**; het college bekrachtigt.
- Het register volgt per leverancier ook of de GIBIT actief is, de SBOM binnen is, het exitplan actief is en de TPM beschikbaar is, en of het een nieuw contract is (route 1: classificeren vóór de aanbesteding) of een bestaand (route 2).

## Inzichten voor de tool

1. **De GIBIT werkt alleen als je hem activeert.** De IBD maakt er een stap van na contractsluiting. Voor de tool betekent dit: een eis met `gibit: art. X` is niet klaar met "opnemen". Het advies kan per GIBIT-eis het moment noemen (onboarding, jaarlijks, bij incident) en verwijzen naar brief A tot D. Dat past in sectie 5 (*Overeenkomst*) van het advies.
2. **Borgingsniveau 3 noemt EER-datalocatie en data-escrow.** Dat is een tweede, onafhankelijke bron (naast de Contracteisen PLC) voor de eisen over locatie en escrow op SEAL-3/4. De bibliotheek kan de locator bij die eisen aanvullen.
3. **De drie dimensies passen op de scope-vragen van pilot 1.** "Digitale autonomie H/M/L" is bijna letterlijk de vraag naar vervangbaarheid (`vervangbaarheid` en `portabiliteit`), "dienstkritiek" past op de vraag of het proces kritiek is (`kritieke_entiteit`, eis `KRIT-01`). Ketenpositie zit er maar half in: `wettelijke_registratie` dekt de basisregistratie, maar directe toegang tot het BSN of een single point of failure niet. Voorstel: die vraag toevoegen, zodat "ja" het niveau van de eisen verhoogt. **Verwerkt: scope-vraag `bronsysteem_toegang`; bij "ja" komt `AUDIT-02` (audit per kwartaal) erbij.**
4. **Twee kleine fouten in de templates.** Brief A vraagt componenten, kwetsbaarheden en relaties, maar laat de datalocaties en data-ontvangers weg die GIBIT 25.1 onder v en vi wel noemt; juist die zijn voor soevereiniteit het nuttigst. Brief C noemt "artikel 38 lid 2" voor de termijn van 5 werkdagen; die staat in lid 1. Het is goed om dit bij de IBD te melden.
5. **Route 2 is een kans voor de tool.** Het register onderscheidt nieuwe en bestaande contracten. De tool kan ook voor een bestaand contract zeggen welke GIBIT-rechten je alsnog kunt inroepen, zonder nieuwe aanbesteding.
