# Eisenwijzer: pitch van team Pitch-n-Patch

OneGov #3 · Challenge 2 · Van beleid naar inkooptafel · 10 december 2026

> Dit is de pitch als tekst: 9 dia's in 3 minuten, plus een appendix voor vragen van de jury (telt niet mee voor het maximum).
> Per dia staat wat erop staat, en daaronder de sprekersnotities.
> De opgemaakte versie is [`pitchdeck.pdf`](pitchdeck.pdf). Op dia 4, 5 en 7 komt in de presentatie een gif; in de PDF staat daar een stilstaand beeld.

---

## Dia 1. Eisenwijzer

*OneGov hackathon #3 · Van beleid naar inkooptafel · Team Pitch-n-Patch*

- Weet wat je vraagt over soevereiniteit, en houd zelf de regie.

**Sprekersnotities**

*0:00 tot 0:10*
- Wij zijn team Pitch-n-Patch, challenge 2.
- Dit is de Eisenwijzer.
- In één zin: een handvol vragen, en je weet welke soevereiniteitseisen in je aanbesteding horen, en waarom.
- We laten vooral het product zien.

---

## Dia 2. Beleid genoeg. Maar wat zet je in déze aanbesteding?

*Het probleem*


**66 bronnen, 370 passages**
- Wetten, kaders en handreikingen. Vaak dubbel, soms tegenstrijdig, nooit geschreven voor één opdracht.

**Weinig tijd, kennis en/of geld**
- Veel van deze eisen zijn voor inkopers nieuw. Ze kopiëren nu passages uit oude bestekken.

**Te veel of te weinig**
- Inkopers krijgen heel veel eisen, waarvan maar een paar relevant zijn. Te veel jaagt leveranciers weg, te weinig maakt je afhankelijk.

**Sprekersnotities**

*0:10 tot 0:20 (kort houden)*
- Beleid over soevereiniteit is er genoeg, maar het vertaalt zich niet naar het bestek.
- Wij telden 66 bronnen met 370 passages. Vaak dubbel, soms tegenstrijdig.
- Inkopers hebben weinig tijd, kennis of geld, en deze eisen zijn nieuw.
- Ze krijgen heel veel eisen, en maar een paar zijn relevant.
- Door naar het product.

---

## Dia 3. Een handvol vragen, en je weet welke teksten erin horen en waarom

*Onze aanpak: deterministisch*


**Bronnen werden regels**
- 44 bouwstenen, zoals datalocatie, exitplan en escrow. Elk met een beslistabel in YAML, leesbaar en aan te passen.

**AI hielp lezen**
- Een LLM hielp de bronnen lezen. Een module zoekt voorbeelden in echte aanbestedingen op TenderNed.

**Deterministisch: regels beslissen, mens kiest**
- Bij het invullen komt geen AI kijken. Dezelfde antwoorden geven altijd hetzelfde advies, en dat bewijzen de tests.

**Sprekersnotities**

*0:20 tot 0:35*
- We hebben de bronnen vertaald naar regels: 44 bouwstenen, elk met een beslistabel.
- Van 370 passages gaan er 299 over soevereiniteit; die bundelden we in 44 bouwstenen, daaruit volgen 20 vragen.
- Een LLM hielp de bronnen lezen. Een module zoekt voorbeelden in echte aanbestedingen op TenderNed.
- Bij het invullen beslist geen AI. De regels beslissen, de mens kiest.
- Kernzin: het model is deterministisch. Dezelfde antwoorden geven altijd hetzelfde advies.
- Daardoor is het uitlegbaar en toetsbaar: elke tekst heeft een regel en een bron, en tests leggen de uitkomst per casus vast.

---

## Dia 4. Van vragen naar advies

*Scenario 1 · Gemeente Purmerend, BAG*

- Start met een eerdere BAG-aanbesteding als voorbeeld.
- Vragen staan als voorstel klaar. Sanne (inkoper) bevestigt ze één voor één.
- SEAL-2 vastleggen.
- Advies met genummerde artikelen. Elk artikel: de regel in de beslistabel en de bron met vindplaats.
- *Beeld:* Vraagscherm van de Eisenwijzer: voor wat voor organisatie koop je in, met een voorstel uit de eerdere BAG-aanbesteding

**Sprekersnotities**

*0:35 tot 1:05 (GIF loopt 30 s)*
- Sanne, inkoper bij Purmerend, koopt namens vier gemeenten een BAG-applicatie in.
- Ze start met een eerdere aanbesteding als voorbeeld; de antwoorden staan als voorstel klaar.
- Ze bevestigt ze één voor één. Ze houdt de regie.
- Het SEAL-niveau: SEAL-2, en ze legt het vast. (Staat het vooraf vast, zeg dan: het niveau ligt al vast uit de classificatie.)
- Het advies: genummerde artikelen per aanbestedingsstuk.
- Klik op een artikel: je ziet welke regel besliste en de bron met vindplaats. Zo kan ze het verdedigen.

---

## Dia 5. Andere scope, ander advies

*Scenario 2 · GGD Hollands Noorden, licenties via een reseller*

- Advies · Standaardprogrammatuur via een reseller · SEAL-2
- 9opnemen
- 0nog uit te zoeken
- 35niet nodig, met reden
- Datalocatie in de EER De leverancier heeft geen gegevens in handen.
- Verwerkersovereenkomst Geen persoonsgegevens bij de leverancier.
- Exitplan Bij licenties zonder toegang heb je de gegevens zelf; de export volstaat.
- Escrow Geen maatwerk dat verloren gaat, genoeg alternatieven.
- Weinig teksten: de software draait bij de GGD zelf.
- Programma van Eisen: maar een paar artikelen.
- Niet nodig: elk weggelaten onderdeel met een reden, voor het dossier.

**Sprekersnotities**

*1:05 tot 1:25 (GIF loopt 20 s)*
- Zelfde tool, heel andere inkoop: licenties via een reseller.
- De software draait bij de GGD, dus geen datalocatie of exit bij de leverancier.
- Het advies is kort: maar een paar artikelen.
- Het tabblad Niet nodig: wat we bewust weglaten, en waarom. Dat is proportioneel, en verdedigbaar.
- In de PDF staan de echte cijfers uit de tool: 9 opnemen, 35 niet nodig, elk met een reden.

---

## Dia 6. Twee echte inkoopvragen beantwoord

*Wat het oplevert*

- 22
- adviespunten na 17 vragen

**BAG-software als SaaS**
- Vier gemeenten, openbare gegevens. Locatie in de EER, keten, exit. Geen sleutels bij de gemeente, geen escrow. 0 punten open.
- 28
- adviespunten na 16 vragen

**GGD forensische zorg**
- Bijzondere persoonsgegevens, nichemarkt. Beheer vanuit de EER als eis, getest exitplan, escrow, SBOM.
- BAG met het niveau vooraf vastgezet op SEAL-2. Zonder vast niveau stelt de tool SEAL-3 voor (appendix C).

**Sprekersnotities**

*1:25 tot 1:40 (realisatiekracht)*
- Twee echte inkopen volledig beantwoord.
- BAG: 22 punten na 17 vragen, sober: EER, keten, exit, geen escrow.
- GGD forensisch: 28 punten na 16 vragen, zwaarder: beheer vanuit de EER, getest exitplan, escrow.
- Zelfde tool, ander advies: proportioneel.
- Als het SEAL-niveau ter sprake komt: zonder vast niveau stelt de tool voor de BAG SEAL-3 voor (appendix C).

---

## Dia 7. Geen tool voor één persoon

*Scenario 3 · Gemeente Amsterdam*

- Sanne, Inkoop
- Weet niet welke processen kritiek zijn. Wijst de vraag toe: "ligt bij CISO".
- Karim, CISO
- Ziet "Vragen voor CISO" en beantwoordt de vraag.
- Sanne, Inkoop
- Het open punt is weg, het advies is bijgewerkt.
- Logboek
- Wie, wanneer, oud antwoord en nieuw antwoord.
- Sanne, Inkoop wijst de vraag over kritieke processen met één klik toe aan de CISO.
- Karim, CISO ziet "Vragen voor CISO" en beantwoordt hem.
- Terug bij Sanne: het open punt is weg, het advies is bijgewerkt.
- Logboek: wie, wanneer, oud en nieuw.

**Sprekersnotities**

*1:40 tot 2:05 (GIF loopt 25 s)*
- Ons belangrijkste inzicht: dit is geen tool voor één persoon.
- Inkoper, CISO, informatiemanager en jurist weten en beslissen elk iets anders.
- Sanne weet niet welke processen kritiek zijn, dus ze wijst die vraag toe aan de CISO.
- Karim beantwoordt hem; bij Sanne is het open punt weg en het advies bijgewerkt.
- Het logboek laat zien wie wat besliste: dat is je verantwoording.
- Let op: de omgeving per organisatie is een demo, met fictieve medewerkers.

---

## Dia 8. Wat nog niet af is, en wat we als eerste doen

*Eerlijk over de grenzen*


**Beperkingen**
- Wij zijn geen inkoopjuristen. De regels zijn opgesteld met een taalmodel; geen jurist heeft ze beoordeeld.
- De tests zijn niet onafhankelijk: de gouden adviezen schreef hetzelfde team, met AI.
- Het SEAL-voorstel valt bij de BAG een niveau hoger uit dan de casus. De drempels zijn een eerste keuze van het team.

**Wat we vragen**
1. Een inkoper die de adviezen naloopt.
2. De SVB over de drempels van de stelknoppen.
3. Een jurist bij de regels en de uitspraken.

**Sprekersnotities**

*2:05 tot 2:35 (stuurt de vragen van de jury)*
- Wij zijn geen inkoopjuristen. De regels zijn met een taalmodel opgesteld en nog door geen jurist beoordeeld.
- Ze zijn wel inzichtelijk en aanpasbaar: elke regel is een beslistabel met bron, een expert past hem aan zonder code.
- De tests zijn niet onafhankelijk: de gouden adviezen schreef hetzelfde team met AI.
- Bij de BAG valt het SEAL-voorstel een niveau hoger uit dan de casus. De drempels zijn een eerste keuze.
- Daarom vragen we: een inkoper die de adviezen naloopt, de SVB bij de drempels, een jurist bij de regels en uitspraken.
- Alles op een rij in LIMITATIONS.md.

---

## Dia 9. Nieuwe eisen zijn nieuwe regels, geen nieuwe tool.

*Breder dan vandaag*

- Gisteren en vandaag was het soevereiniteit. Morgen misschien AI-cyberaanvallen of quantum. Eén overheid, één manier van vragen: van strategie op papier naar een eis in het bestek.

**Sprekersnotities**

*2:35 tot 3:00*
- Hoe langer we bouwden, hoe algemener het platform werd.
- Vandaag soevereiniteit, morgen misschien AI-cyberaanvallen of quantum.
- Nieuwe eisen zijn nieuwe regels, geen nieuwe tool.
- Open source, Apache-2.0, iedereen kan het hergebruiken.
- Slot: samen inkopen, samen sterker. Dank je wel.

---

## Appendix. Achtergrond voor de vragen

- Hoe het advies ontstaat · het SEAL-voorstel · cijfers en tests · draaien en hergebruik

**Sprekersnotities**

- Niet tonen in de pitch. Alleen voor vragen van de jury.
- Deze dia's tellen niet mee voor het maximum van 10.

---

## Appendix A. Elke tekst heeft een reden en een bron

- Precies deze tabel staat in het advies bij de tekst, onder "Wanneer komt dit erin?".
- *Beeld:* Beslistabel voor het exitplan bij de BAG-casus: de derde regel klopt, dus een exitplan komt in de overeenkomst, met als reden VNG G09

**Sprekersnotities**

*Vraag: hoe beslist de tool over één tekst?*
- Voorbeeld: het exitplan bij de BAG.
- De regels worden van boven naar beneden bekeken; de eerste die klopt, beslist.
- Hier: de leverancier heeft je gegevens, dus een exitplan in de overeenkomst, met reden en bron (VNG G09).
- Dit is wat je in scenario 1 in de kantlijn ziet.

---

## Appendix B. Hoe het advies ontstaat

- *Beeld:* Stroomschema: antwoorden gaan door een beslistabel per bouwsteen en leiden tot opnemen, open of niet nodig met reden

**Sprekersnotities**

*Vraag: hoe komt het advies tot stand?*
- Antwoorden gaan door een beslistabel per bouwsteen.
- Drie uitkomsten: opnemen, open (antwoord ontbreekt) of niet nodig met reden.
- Zolang er iets open is, volgt de vraag die het beslist.
- Geen vraag meer die iets beslist? Dan is het advies compleet.

---

## Appendix C. Het SEAL-niveau: voorstel, geen besluit

| Stap | Hoe | Van wie |
|---|---|---|
| Zes stelknoppen, vier standen | Stand 3 geeft profiel B, stand 4 profiel C | SVB, Handreiking Soevereiniteitsprofielen §2.3-2.4 |
| Samenloop | Drie of meer stelknoppen op stand 2 geven ook profiel B | Teamkeuze: de drempel van 3 |
| Profiel naar SEAL | A is SEAL-2, B is SEAL-3, C is SEAL-4 | SVB |
| Vastleggen | De inkoper legt het niveau vast; afwijken met reden | De inkoper |
- BAG Purmerend: vier stelknoppen op stand 2, dus de tool stelt SEAL-3 voor. Het team schatte SEAL-2 in. Die spanning hoort bij de drempel; bijstellen staat in docs/wensen.md.

**Sprekersnotities**

*Vraag: waarom SEAL-3 bij de BAG en niet SEAL-2?*
- Eén zin: vier stelknoppen staan op stand 2, en onze drempel voor samenloop is 3, dus profiel B, dus SEAL-3.
- Stand 3 of 4 en profiel naar SEAL komen van de SVB; de drempel van 3 is onze keuze.
- De inkoper legt het niveau altijd zelf vast, en kan met reden afwijken.
- In de demo is het BAG-niveau vooraf vastgezet op SEAL-2.

---

## Appendix D. Wat er staat

- 44
- bouwstenen, 57 teksten
- 20
- vragen
- 66
- bronnen in het register
- 268
- tests in pilot 2, alle geslaagd
- Model in YAML, motor in Python en JavaScript met een test op gelijke uitkomst. Pilot 1 was de voorstudie; pilot 2 is de inzending. Een module zoekt voorwaarden in echte aanbestedingen op TenderNed: 88 voorbeelden, nog niet door een inkoper gekeurd.

**Sprekersnotities**

*Vraag: hoeveel tests, en wat testen ze?*
- 268 tests in pilot 2, allemaal geslaagd.
- Ze toetsen het doel: alleen met de antwoorden een compleet en juist advies, per casus.
- Python en JavaScript geven gegarandeerd hetzelfde advies (pariteitstest).
- Pilot 1 was de voorstudie, pilot 2 is de inzending.
- De TenderNed-module: 30 aanbestedingen opgehaald, 11 met voorwaarden over soevereiniteit; 88 voorwaarden als voorbeeld, nog niet gekeurd door een inkoper.

---

## Appendix E. Draaien en hergebruiken

| Wat | Hoe |
|---|---|
| Tool openen | pilot2/ui/index.html, dubbelklik, werkt offline |
| Tests | pytest -q tests in pilot2 |
| Omgeving per organisatie | python server/app.py, alleen lokaal; fictieve medewerkers, geen echte inlog |
| Nieuwe eis of bron | Een regel in YAML aanpassen, geen code; de tests laten zien wat verandert |
| Licentie | Code Apache-2.0, data en documentatie CC BY 4.0, publieke repo |
| Gegevens naar buiten | Alleen openbare stukken gingen naar een LLM |

**Sprekersnotities**

*Vraag: hoe draai ik het, en kan mijn organisatie het hergebruiken?*
- Dubbelklik op pilot2/ui/index.html, werkt offline.
- Nieuwe eis: een regel in YAML, geen code; de tests laten zien wat verandert.
- Alleen openbare stukken gingen naar een LLM.
- Code Apache-2.0, data CC BY 4.0, publieke repo.

---

## Appendix F. Hoe de tool is opgebouwd

| Laag | Waar | Wat erin zit |
|---|---|---|
| Kennis | bronnen/, data/, pilot/bibliotheek/ | Bronnen: 66 wetten, kaders en handreikingen. Bibliotheek: 370 bronpassages met vindplaats. Voorwaardendatabank: 88 voorwaarden uit echte aanbestedingen. Onderbouwing, beslist niets |
| Regels in YAML | pilot2/*.yaml, de enige bron | Bouwstenen: 44, elk met een beslistabel. Vragen: 20, elk met een rol. SEAL-afleiding: 6 stelknoppen van de SVB. Toetskoppeling: kritikaliteit en BIV als voorstel |
| Beslismotor | zonder taalmodel | advies.py: Python, voor de terminal en de server. engine.js: dezelfde regels in de browser. Pariteitstest: 7 gouden casussen en 400 willekeurige antwoordsets. build.py maakt data.js uit de YAML |
| Eisenwijzer in gebruik | pilot2/ui/, pilot2/server/ | De pagina: wizard, werkt offline, bewaart in de browser. Optioneel een server (demo): sessies, rollen, toewijzen en een logboek, met SQLite per organisatie, de classificatietoets (toets.py uit de tooling) en de registers (GEMMA en het verwerkingsregister) |
- Python en de browser rekenen met dezelfde YAML en geven hetzelfde advies. De server heeft geen eigen beslisregels.

**Sprekersnotities**

*Vraag: hoe zit de tool technisch in elkaar?*
- Vier lagen: kennis, regels in YAML, de beslismotor en de tool in gebruik.
- De regels staan in YAML, niet in code. Dat is de enige bron.
- Twee motoren lezen dezelfde regels: Python en JavaScript. De pariteitstest bewaakt dat ze hetzelfde advies geven.
- De pagina werkt los en offline. De server is een demo voor samenwerken en heeft geen eigen beslisregels.
