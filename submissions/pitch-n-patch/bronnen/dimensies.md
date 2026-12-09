# Dimensies: wat koop je, en hoe zwaar weegt het?

Een inkoop is te typeren langs twee assen:

1. **Wat koop je?** Het type dienst, de leveringsvorm, de workloadfamilie en de rol van de leverancier. Het type bepaalt **welke eisen überhaupt relevant zijn** (`applies_when`).
2. **Hoe zwaar weegt het?** Gevoeligheid, volume, continuïteit, burgerimpact, afhankelijkheid, exit, jurisdictie en opdrachtwaarde. Het gewicht bepaalt **hoe streng** een eis is: het niveau, of de eis vereist of gewenst is, en welk bewijs je vraagt.

De bronnen hebben elk hun eigen ladder (SEAL 0–4, SVB-profiel A/B/C, VNG BBN1–3 en GEMMA S1–S4, IBD-borgingsniveau 1–3). In de challenge is het SEAL-niveau al gegeven, maar daarmee weet je nog niet welk **type** het is. Twee inkopen op SEAL-3 (een SaaS-zaaksysteem en IaaS-hosting) hebben totaal andere eisen nodig. Daarom geeft de SVB-bibliotheek op SEAL-3 altijd 72 maatregelen.

---

## A. Wat koop je? Typeringen in de bronnen

### A1. Dienstmodel (VNG-handreiking cloud)
| Type | VNG-eisen |
|---|---|
| Algemeen (elke clouddienst) | G01–G38 |
| **SaaS** | S01–S10 |
| **PaaS / IaaS** | P01–P11 |
| On-premise cloud | Valt binnen de reikwijdte (§1), maar heeft geen aparte eisenset |

Dit is de meest praktische indeling voor een gemeentelijke inkoper. De BBN-matrix in de VNG-handreiking maakt al onderscheid tussen SaaS en PaaS/IaaS.

### A2. Leveringsvorm (Rijksbrede handreiking IT-sourcing §5.1)
| Categorie | Leveringsvorm |
|---|---|
| Zelf doen | 1. Eigen organisatie · 2. Overheidsdienstverlener (inbesteden) · 3. Inhuur |
| Samenwerken | 4. Co-sourcing · 5. Gezamenlijke onderneming |
| Uitbesteden | 6. Managed services / resultaatverplichting · 7. **Cloud / as a service** · 8. Uitbesteding van taken of producten |

Relevant voor de vraag "gezamenlijk inkopen": een overheidsdienstverlener (bijvoorbeeld een gemeenschappelijke regeling) komt niet voor in de VNG-handreiking.

### A3. Workloadfamilie (SVB Handreiking Soevereiniteitsprofielen §6.3)
Per familie geeft de SVB een **indicatief vertrekprofiel**:

| Workloadfamilie / diensttype | Profiel |
|---|---|
| Ontwikkel-, test- en experimenteeromgevingen zonder productiegegevens | A |
| Laag-bedrijfskritische interne tooling | A |
| Generieke kantoor- en productiviteitsdiensten | A of B |
| Generieke SaaS voor ondersteunende bedrijfsvoering | A of B |
| Primaire procesapplicaties | B |
| Bedrijfskritieke primaire procesfuncties | B of C |
| Burgerportalen en klantinteractiekanalen | B |
| Bedrijfskritieke burgerinteractie rond rechten en plichten | B of C |
| Gegevensdiensten en registraties | B |
| Bedrijfskritieke gegevensregistraties of datasets | B of C |
| Integratie-, API- en berichtenvoorzieningen | B |
| Bedrijfskritieke integratie- of ketenvoorzieningen | B of C |
| Identity, access, privileged access en sleutelbeheer | C |
| Logging, audittrail en bewijsvoorzieningen | B of C |
| Platformdiensten en landing zones | B |
| Bedrijfskritieke platform-control-planes | C |
| Data-analyse, BI, AI en algoritmische voorzieningen | A, B of C |
| Back-up, herstel, uitwijk en crisisdoorstart | B of C |
| Managed services met beheer- of supporttoegang | B |
| Managed services voor bedrijfskritieke voorzieningen | B of C |

De families gaan over **wat de voorziening doet**, niet over het dienstmodel. Een burgerportaal kan SaaS of PaaS zijn. Voor de selectie van eisen heb je beide nodig.

### A4. Rol van de leverancier in de keten
- **IBD PLC, ketenpositie:** toegang, afhankelijkheden, subverwerkers, single points of failure. *"Beheeraccess tot productieomgeving verhoogt de ketenpositie automatisch naar Kritiek, ongeacht de omvang van de leverancier."*
- **Adressaat** (ons eigen begrip: aan wie een eis gericht is): dienstverlener, softwaremaker, reseller, hoster of de eigen organisatie. Een eis aan "de leverancier" is zinloos als de reseller de data niet zelf host.

### A5. Kenmerken die eisen aan- of uitzetten
| Kenmerk | Zet aan |
|---|---|
| AI-component | SVB D1.5 (geen training, inferentielocatie); AI Act |
| Persoonsgegevens | AVG art. 28 (verwerkersovereenkomst), privacy-ondergrens van PLC op elk niveau |
| Bijzondere persoonsgegevens / BSN / **grootschalig** | DPIA-afweging en advies van de FG vóór contractering (AVG art. 35; PLC stap 4) |
| Beheertoegang door de leverancier | Ketenpositie "kritiek" (PLC); SVB O2 (PAM) |
| Eigen sleutelbeheer gewenst | SVB D2; DICTU 5.4.1 |
| Gezamenlijke inkoop | Aw art. 1.5 (percelen); andere adressaat |

---

## B. Hoe zwaar weegt het? De gewichtsdimensies

| Dimensie | Waar in de bronnen | Schaal | Effect |
|---|---|---|---|
| **Gegevensgevoeligheid** | SVB stelknop 1; BIO2 via de VNG-BBN; AVG (bijzondere gegevens, BSN) | SVB 1–4; BBN1–3 | Datalocatie, sleutelbeheer, versleuteling |
| **Volume / schaal** | AVG art. 35 ("grootschalig" → DPIA); SVB §6.3 ("omvang, datagravity" bij registraties); Cbw (omvang entiteit) | Ja/nee | Extra waarborgen, DPIA; hoger risico bij een datalek |
| **Continuïteitsimpact** | SVB stelknop 2; VNG-BBN (rebuild / snelle activatie / ...); IBD-lijst kritieke processen (RTO/RPO); Cbw, Wwke | SVB 1–4; RTO/RPO | Uitwijk, herstel, exit-test |
| **Burgerimpact** | SVB stelknop 3; PLC-dienstkritiek (H/M/L) | 1–4; H/M/L | Uitlegbaarheid, transparantie |
| **Bedrijfskritikaliteit** | SVB stelknop 4 (weegt zwaarder: op niveau 3 is A te licht) | 1–4 | Zwaarder profiel |
| **Afhankelijkheid van leverancier of platform** | SVB stelknop 5; PLC-ketenpositie en digitale autonomie (portabiliteit, vervangbaarheid, functionele afhankelijkheid) | 1–4; H/M/L | Lock-in, second source |
| **Exit- en doorstartvermogen** | SVB stelknop 6; IT-sourcing B-3.4 en B-6.3 | 1–4 | Exitplan, test |
| **Jurisdictie** | SVB **voorvraag J**: het mitigatieplafond; ECSF SOV-2 | 4 uitkomsten | Kan een profiel onhaalbaar maken, ongeacht de maatregelen |
| **Opdrachtwaarde** | Gids Proportionaliteit; Aw art. 2.90 | € | Wat je mag vragen (omzet ≤ 3× de waarde, referenties) |
| **Wettelijke status organisatie** | Cbw (essentieel/belangrijk), Wwke (aangewezen kritieke entiteit) | Ja/nee | Wettelijke ondergrens |

### De ladders naast elkaar
| Bron | Invoer | Ladder | Uitkomst |
|---|---|---|---|
| ECSF | 8 SOV-doelen | SEAL 0–4 | Minimum per doel (knock-out) en een score |
| SVB | 6 stelknoppen × 4 standen | Profiel A/B/C (~SEAL-2/3/4) | 113 maatregelen, checklist |
| VNG cloud | BIA → BBN | BBN1–3, plus GEMMA S1–S4 | 59 eisen vereist of gewenst, EMVI |
| IBD PLC | Dienstkritiek × ketenpositie × digitale autonomie | Borgingsniveau 1–3 | Contracteisen (basisset plus extra per niveau), bewijsniveau (CYRA-IT) |
| DICTU | — | Niveau 1–5 per criterium | 15 criteria |

**Voor ons:** het SEAL-niveau is gegeven. De dimensies uit A, en een paar uit B (volume, AI, persoonsgegevens, opdrachtwaarde, jurisdictie), zijn de **scope-feiten** die de tool moet uitvragen.

---

## C. De SVB-checklist: hoe die "smart" is opgebouwd

Bron: `Checklist_Profiel_{A,B,C}.pdf` (concept v0.4, 10 nov 2026). Tekst in `cache/txt/svb-Checklist_Profiel_*.txt`.

### Structuur
- **Voorvraag J, jurisdictie en zeggenschap (mitigatieplafond).** Per onderdeel van de keten (leverancier, moeder, kritieke onderaannemer, control plane, support, sleutelbeheer, technologie) stel je vast of het onder rechtsmacht buiten de EU/EER valt. De uitkomst is er één van vier: *maatregelen volstaan* / *uitzondering met acceptatie van restrisico* / *herplaatsing, scheiding of alternatief* / *niet passend voor het profiel*.
- **15 criteria**, verdeeld over 3 dimensies:

| | Data (D) | Operationeel (O) | Technologisch (T) |
|---|---|---|---|
| 1 | Datalocatie en afhankelijkheid van buiten de EU/EER | Control plane: locatie en regie | Exitvermogen |
| 2 | Sleutelbeheer | *PAM/PIM ¹* | Portabiliteit en lock-in |
| 3 | Meldplicht bij overheidstoegang uit derde landen | Leveranciers- en ketentransparantie | Weerbaarheid van de toeleveringsketen |
| 4 | *Classificatie en IAM ¹* | Continuïteit, herstel, uitwijk en doorstart | Alternatief landingspad of second source |
| 5 | Exporteerbaarheid | *Monitoring, logging en SOC ¹* | *Interoperabiliteit, applicatielaag ²* |

¹ Aansluitverplichting: geldt voor het hele landschap en weegt niet mee. ² Applicatielaag: valt buiten de infrastructuurscope en weegt niet mee. **Er wegen dus 11 criteria mee. De andere 4 "gaan als aansluitverplichting naar het bestek".**

### Drie soorten toetspunten
| Soort | Betekenis | Aantal A / B / C |
|---|---|---|
| **Kern** | Volgt rechtstreeks uit het scoringskader of de maatregelenbibliotheek. Telt mee. | 54 / 62 / 53 |
| **Verdieping** | Concrete invulling of een gangbaar bewijsmiddel. Helpt een kernpunt aan te tonen. | 18 / 19 / 20 |
| **Signaal** | Voorbode van het volgende profiel, of een externe norm die verder gaat. Vastleggen, telt niet mee. | 13 / 11 / 1 |

Per toetspunt staan erbij: het **bewijs dat je wilt zien** en een **bronlijn** (bijv. "MB §4.6 [ABRO 5.1.4]", "CSF-rekenhulp SOV-3.1 (SEAL-3)", "BIO2 8.24.01").

### Beslisregel
- Een criterium is gehaald als **alle kernpunten Ja zijn (of gemotiveerd niet van toepassing)** én er **per kernpunt bewijs** is. Geen bewijs telt als Nee.
- **Er wordt niets opgeteld of gemiddeld. De zwakste schakel bepaalt het profiel.**
- Profielen stapelen: B toetst alleen wat B bovenop A vraagt.
- ⭐ **"Is er nog geen leverancier, dan betekent Ja: gangbaar leverbaar in de markt én als eis in het bestek op te nemen. Noteer dan 'te eisen'."** Dat is precies stap 03. Een kernpunt dat "te eisen" is, wordt een **eis**. Een verdieping wordt **bewijs** of een **gunningscriterium**. Een signaal wordt een **wens**, of hoort bij een hoger profiel.

### Wat het voor ons datamodel betekent
```yaml
id: SVB-B-D1.2
criterium: D1            # groepering
soort: kern              # kern | verdieping | signaal  → eis | bewijs/gunning | wens
weegt_mee: true          # false = aansluitverplichting → altijd naar bestek
bewijs: "Contractbepaling en technische afdwinging..."
bron: "MB §4.6 [ABRO 5.1.4]"
```

---

## D. De bronnenlijst van de SVB (Maatregelenbibliotheek §2)

De SVB maakt per bron onderscheid in **functie**. Dat sluit direct aan op ons veld `basis`.

| Functie | Bronnen | Hoe toegepast |
|---|---|---|
| 1. **Wettelijke lijn** | Cbw/Cbb (*anticiperend*), Wwke/CER (*anticiperend*, alleen na aanwijzing) | Ondergrens; daar mag geen profiel onder zakken |
| 2. **Normatieve baseline** | BIO2 | Brede basismaatregelen; blijft ook in hogere profielen gelden |
| 3. **Referentie- en ordeningskader** | EU CSF/SEAL; CADA (*anticiperend*, nog geen maatregelen) | Duidt de mate van borging; geen volledige maatregelenset |
| 4. **Selectieve aanvullende bron** | ABRO (nationale veiligheid); DigiD/change-of-control; Rijksbrede handreiking IT-sourcing (regie, exit) | Alleen bij een specifieke context |
| — Strategisch verzwarend | EuroStack / Buy European | Niet als basislijn; alleen voor zwaardere profielen |
| 5. **Organisatiespecifieke aanscherping** | "SVB-specifieke aanscherping" | Eigen normlaag |

Anticiperende maatregelen staan in de bibliotheek *cursief*.

> ⚠️ **Bevinding:** de SVB noemt Cbw/Cbb en Wwke "anticiperend". Volgens de BWB (wetten.overheid.nl, open data) zijn de **Cyberbeveiligingswet (BWBR0052872), het Cyberbeveiligingsbesluit (BWBR0052875), de Wet weerbaarheid kritieke entiteiten (BWBR0052871) en het Besluit (BWBR0052874) sinds 15 augustus 2026 van kracht**. In onze bibliotheek is dat dus `basis: wet`, niet meer anticiperend. Een goed voorbeeld voor de kwaliteitscheck: "bronstatus verouderd". De wetteksten staan in `wet/`.

Voorstel voor ons veld `basis`: `wet` · `wet-anticiperend` · `baseline` · `referentie` · `selectief` · `verzwarend` · `organisatie`.
