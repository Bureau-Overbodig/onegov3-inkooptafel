# EU Cloud Sovereignty Framework (ECSF)

| | |
|---|---|
| **Titel** | Cloud Sovereignty Framework |
| **Uitgever** | Europese Commissie, DG for Digital Services (DIGIT), Luxemburg |
| **Versie** | 1.2.1, oktober 2025 |
| **Omvang** | 6 pagina's, 5 hoofdstukken |
| **Status** | Een **bijlage bij een aanbestedingsprocedure** van de Commissie zelf, geen wet of algemene norm. Het document spreekt over "this procedure" en "the tender specifications". Elders hergebruiken is mogelijk, maar het is geen bindend kader voor gemeenten. |
| **Bron** | https://commission.europa.eu/document/download/09579818-64a6-4dd5-9577-446ab6219113_en?filename=Cloud-Sovereignty-Framework.pdf |
| **Lokaal** | `cache/ecsf-1.2.1.pdf`, `cache/txt/ecsf-1.2.1.txt` |
| **Gelezen** | Volledig (9 dec 2026) |

## Structuur

1. Introduction
2. Sovereignty Objectives (SOV-1 t/m 8)
3. Sovereignty Effective Assurance Levels (SEAL-0 t/m 4)
4. Assessment of Sovereignty Effectiveness (contributing factors per SOV)
5. Computation of Sovereignty Score (wegingen en formule)

Er zijn geen paragraafnummers onder het hoofdstukniveau. Citeer daarom met "ECSF 1.2.1, §4, SOV-3" en eventueel de genoemde factor.

## Hoe het werkt (§1)

Het framework beoordeelt op twee manieren:

1. **SEAL als minimum (knock-out).** In het bestek staat per SOV een minimum-SEAL. Een inschrijving die dat minimum niet op **alle** doelen haalt, wordt afgewezen.
2. **De Sovereignty Score als gunningscriterium.** Die score sorteert de inschrijvingen die door zijn, en telt mee in de kwaliteitsscore.

De beoordeling gebeurt met open of gesloten vragen aan inschrijvers, bewijsstukken en openbare documentatie. Elke vraag is gelabeld met de SOV waaraan hij bijdraagt. De uitkomst mag tijdens het contract ook gebruikt worden om te bepalen welke systemen bij een aanbieder mogen draaien ("different risk profiles requiring different assurance levels").

## De SEAL-niveaus (§3)

| Niveau | Naam | Kern (eigen woorden) |
|---|---|---|
| SEAL-0 | No Sovereignty | Volledig onder controle van niet-EU-partijen en niet-EU-recht |
| SEAL-1 | Jurisdictional Sovereignty | EU-recht geldt formeel, maar is in de praktijk beperkt af te dwingen; de controle ligt nog volledig buiten de EU |
| SEAL-2 | Data Sovereignty | EU-recht geldt en is af te dwingen; er zijn nog wezenlijke niet-EU-afhankelijkheden (indirecte controle) |
| SEAL-3 | Digital Resilience | EU-recht af te dwingbaar; EU-partijen hebben betekenisvolle maar geen volledige invloed (marginale niet-EU-controle) |
| SEAL-4 | Full Digital Sovereignty | Technologie en operatie volledig onder EU-controle, alleen EU-recht, geen kritieke niet-EU-afhankelijkheden |

## De doelen en hun "contributing factors" (§2 en §4)

| SOV | Doel | Factoren (samengevat) | Weging (§5) |
|---|---|---|---|
| SOV-1 | Strategisch | Zeggenschap binnen de EU; waarborgen tegen change of control; EU-financiering; investering en banen in de EU; aansluiting bij EU-initiatieven; **doordraaien bij een verzoek tot staken of opschorten, of als de leverancier de support intrekt** | 15% |
| SOV-2 | Juridisch en jurisdictie | Recht dat geldt voor provider en contract; blootstelling aan niet-EU-wetten met extraterritoriale werking (de US CLOUD Act wordt als voorbeeld genoemd); kanalen waarlangs niet-EU-autoriteiten toegang kunnen afdwingen; internationale regimes zoals exportcontrole; plaats waar het IP ontstaat | 10% |
| SOV-3 | Data en AI | **Alleen de klant heeft effectieve controle over de cryptografische sleutels**; zicht op wie wanneer en waar data benadert, inclusief audit van AI-gebruik; aantoonbaar onomkeerbaar verwijderen; opslag en verwerking strikt in Europese jurisdicties, zonder terugval naar derde landen; AI-modellen en pipelines onder EU-controle | 10% |
| SOV-4 | Operationeel | Migreren of integreren met EU-alternatieven zonder lock-in; EU-operators kunnen beheren zonder niet-EU-leverancier; een EU-talentpool; support vanuit de EU en alleen onder EU-recht; volledige documentatie, broncode en know-how; locatie en zeggenschap van kritieke onderaannemers | 15% |
| SOV-5 | Toeleveringsketen | Herkomst van hardware; jurisdictie van firmware; herkomst van software, packaging en updates; afhankelijkheid van niet-EU-leveranciers; **zicht op de hele keten van (sub)leveranciers, inclusief auditrecht** | 20% |
| SOV-6 | Technologie | Gedocumenteerde, niet-propriëtaire API's en protocollen, open standaarden; **open licenties met recht op auditen, aanpassen en herdistribueren**; zicht op ontwerp, datastromen en afhankelijkheden; EU-onafhankelijkheid in HPC en chips | 15% |
| SOV-7 | Beveiliging en compliance | Certificeringen (voorbeelden in de tekst: ISO, ENISA-schema's); naleving van AVG, NIS2 en DORA; SOC's en responsteams alleen onder EU-jurisdictie; klant of EU-autoriteit kan logs en monitoring zelf inzien; meldingen van lekken en kwetsbaarheden volgens EU-regels; zelf kunnen patchen zonder niet-EU-leverancier; onafhankelijke audits met volledige toegang | 10% |
| SOV-8 | Milieu en duurzaamheid | Energie-efficiëntie (PUE) en verbeterdoelen; circulaire hardware; transparantie over CO₂ en water; hernieuwbare energie | 5% |

Bij §4 staat de regel: één **materiële zwakte** in een factor verlaagt het niveau voor het hele doel. Bij §5 staat de motivering voor de lage weging van SOV-2 en SOV-7: de procedure bevat op die domeinen al veel waarborgen.

**Formule (§5):** Sovereignty Score = Σ (score SOVₙ / max score SOVₙ) × weging SOVₙ.

## Wat dit betekent voor onze tool

- **Het ECSF geeft geen eisteksten.** Het geeft per doel *factoren* om te beoordelen. Een eis in onze bibliotheek kan wel naar een SOV en een factor verwijzen, maar de eis zelf moet uit een andere bron komen (VNG, DICTU, BIO, SVB).
- **Het model "minimum per doel plus gewogen score" sluit precies aan op eis versus gunningscriterium.** Het minimum is een eis, verder gaan levert punten op.
- **Het is ontworpen voor één grote aanbesteding van clouddiensten (IaaS/PaaS) door de Commissie.** Er staat niets in over SaaS, licenties, proportionaliteit of kleine opdrachten. Dat gat vullen wij.
- **Factoren die zich goed laten vertalen naar scope-feiten:**
  - "AI" → de AI-factoren van SOV-3;
  - "hardware of fysieke levering" → SOV-5;
  - "broncode of open source" → SOV-6;
  - "de leverancier beheert" → SOV-4 en SOV-7.

## Wat het niet zegt

- Geen drempelwaarden per factor. Wanneer een factor bijvoorbeeld "SEAL-3" scoort, wordt overgelaten aan de beoordelaar.
- Geen relatie met BIO, BBN of de Nederlandse classificaties.
- Het noemt "SOV-0" in §4 ("SOV-0 to SOV-8"), maar definieert die nergens. Vermoedelijk een typfout.
