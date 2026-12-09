# Wensen voor later

GitHub-issues staan uit op deze repository; daarom staan de wensen hier.

## Meerdere betrokkenen beantwoorden elk hun eigen vragen

### Wens

Bij een aanbesteding zijn vaak meerdere mensen betrokken, elk voor een ander deel van de vragen. Nu gaat de tool uit van één persoon die alles beantwoordt. Voorbeelden:
- **Inkoop:** wat je inkoopt, via een reseller, de markt en alternatieven, samen inkopen;
- **Juridische zaken en privacy:** persoonsgegevens, bijzondere persoonsgegevens, verwerkersovereenkomst, recht van buiten de EU;
- **CISO en informatiebeveiliging:** kritiek proces, gerubriceerde informatie, gevolgen van uitval, het SEAL-niveau;
- **Proceseigenaar of applicatiebeheer:** inrichting en maatwerk, apparaten, basisregistratie.

### Idee (pilot 2)
- Per vraag in `vragen.yaml` een veld `wie` met de rol die het antwoord meestal weet. Dat is het centrale bestand, net als de begrippen.
- In de UI een vraag kunnen doorzetten naar een collega, als link of export. Die collega ziet alleen zijn eigen vragen, en de antwoorden komen samen in één advies.
- "Weet ik niet" kan dan "Ligt bij juridische zaken" worden. Het open punt in het advies noemt de rol die het oppakt.
- De actiepunten vóór publicatie hebben al een veld "wie"; die kunnen dezelfde rollen gebruiken.
- Per antwoord bijhouden wie het gaf, in de verantwoording ("Je antwoorden en bronnen") en het dossier.

### Stand (9 december 2026)
Een eerste versie staat in `pilot2/server/`, als demo: het veld `wie` per vraag, toewijzen aan een rol, alleen je eigen vragen zien, per antwoord wie het gaf, en een logboek. Zie de README van pilot 2, "Omgeving per organisatie". Nog open: echte inlog, meldingen bij een toegewezen vraag, en rollen beheren per organisatie.

### Te bedenken
- Samenwerken zonder server (de UI werkt nu offline vanuit één bestand). Opties: een link met de antwoorden erin, een exportbestand, of later een gedeelde opslag.
- Wat te doen als twee mensen een vraag verschillend beantwoorden.
- Rollen verschillen per organisatie: een kleine gemeente heeft geen aparte CISO.

Aanleiding: feedback tijdens de hackathon (9 december 2026).


## Vertrouwensankers: inlog, sleutels en cloud niet ongemerkt bij één partij

### Wens

Liggen de inlog (identiteitsvoorziening), het sleutelbeheer, de beheertoegang en de gegevens allemaal bij één partij, dan raakt één storing, één bevel of één geblokkeerd account alles tegelijk, ook je exit. Nu regelt `B-SLEUTELS` alleen waar de sleutels liggen, en `B-SPREIDING` gaat over spreiding van leveranciers in het algemeen. Dat inlog, sleutels en beheer samenvallen met de dienst die je inkoopt, komt nergens in het advies.

### Bronnen

- SVB C-OS-17: kritieke afhankelijkheden in beheerketen, support, monitoring, logging, identity, privileged access en herstel vallen niet zonder expliciet besluit volledig samen bij één onbeheersbare leverancier, jurisdictie, platform of beheerketen.
- SVB C-OS-16 en C-TS-10: uitvalscenario's en noodvoorzieningen voor trust anchors, waaronder verstoring van identity en toegang.
- SVB C-DS-09: cryptografische behendigheid voor trust anchors.
- VNG position paper Digitale autonomie: identiteits- en toegangsbeheer is een van de drie urgente afhankelijkheden; veel SaaS-leveranciers zitten bij dezelfde hyperscaler.
- Rijksbrede handreiking IT-sourcing C-2.7: voorkom of mitigeer concentratierisico.

### Idee (pilot 2)

Een bouwsteen "Inloggen, sleutels en beheer loskoppelbaar" (V1 en V5). Bundelen verbieden we niet, want dat sluit leveranciers uit zonder proportionele grond. We eisen dat je kunt loskoppelen, en dat bundelen een bewust besluit is.

- **Eis, zodra de leverancier je gegevens heeft:** inloggen via de eigen identiteitsvoorziening van opdrachtgever of een voorziening naar keuze, via open standaarden (SAML of OIDC, SCIM); noodtoegang en export werken ook als de inlog van de leverancier uitvalt.
- **Gunningscriterium bij hoog risico:** in hoeverre staan identiteit, sleutelbeheer en logging los van de dienst. Sluit aan op de schaal van `B-SLEUTELS` (BYOK, HSM, HYOK).
- **Vóór publicatie, bij een werkplek of kantoorsuite, een platform, of SEAL-4:** leg vast of je accepteert dat inlog, sleutels en gegevens bij één partij liggen, en waarom. Dat is het expliciete besluit van C-OS-17, als actiepunt met wie en wanneer.
- **Uitleg:** het begrip "vertrouwensanker" in `begrippen.yaml`, en in de kantlijn de zin hierboven over één storing, één bevel of één geblokkeerd account.

### Te bedenken

- Een eigen vraag ("levert deze dienst zelf inlog, sleutels of beheertoegang voor andere systemen?") is preciezer dan afleiden uit bestaande antwoorden, maar maakt de vragenlijst langer.
- Het SEAL-voorstel bewust niet zwaarder maken: dat valt nu al vaak hoger uit dan verwacht.

Aanleiding: feedback tijdens de hackathon (9 december 2026).

## Een register van ingevulde BIV-classificaties, om te hergebruiken

### Wens

Processen worden vaak één keer in kaart gebracht met de classificatietoets (proceskritikaliteit, B, I en V per kritiek gegeven). Bij de volgende aanbesteding voor hetzelfde proces begin je nu weer bij nul. Een register van ingevulde classificaties maakt de tweede keer sneller: de tool stelt de antwoorden voor uit het register, en de inkoper bevestigt of past aan, net zoals een casus nu antwoorden voorstelt.

### Idee

- Per proces één bestand (YAML, in het formaat van `data/toets.yaml`): proces en proceseigenaar, proceskritikaliteit, B, I en V met de antwoorden per vraag, de kritieke gegevens, de datum en wie het vaststelde.
- Bij een nieuwe inkoop kies je het proces; de tool zet het om naar voorgestelde antwoorden (persoonsgegevens, kritiek proces, gevolgen van uitval, gerubriceerd) met "uit de classificatie van <datum>" als herkomst.
- Een classificatie heeft een geldigheid: ouder dan bijvoorbeeld twee jaar, of het proces is gewijzigd, dan vraagt de tool om opnieuw te bevestigen.
- Gedeeld tussen organisaties, voor veelvoorkomende toepassingsfamilies (BAG, zaaksysteem, werkplek), sluit het aan op bonuspunt C3 (gezamenlijke classificatie, samen inkopen). Samen met de SEAL-besluiten en restrisico's per aanbesteding is het een begin van C6 ("record once, account many times").

### Te bedenken

- Waar het register staat: in een eigen repository per organisatie, of gedeeld via VNG. Ingevulde classificaties kunnen gevoelig zijn (welke processen kritiek zijn), dus niet zomaar openbaar.
- Hoe de mapping van de toets naar de vragen van pilot 2 expliciet en testbaar wordt (zie ook de review: integriteit en de vier waarden van proceskritikaliteit).

Aanleiding: feedback tijdens de hackathon (9 december 2026).

## GreenPT als kritische reviewer van de pilot

### Wens

Een taalmodel via GreenPT (Europese infrastructuur) loopt de pilot kritisch door aan de hand van de challenge briefing (`CHALLENGE.md`, `docs/judging-criteria.md`) en geeft een lijst met tekortkomingen: past een bouwsteen bij de bron, is een regel proportioneel, mist er iets uit de briefing, is een uitleg begrijpelijk voor een inkoper.

### Grenzen

- **Het model reviewt, het beslist niet.** De selectie, het SEAL-voorstel en de beslistabellen blijven vaste regels in YAML (M4, X1). Een bevinding wordt pas een wijziging als een mens die overneemt en een test erbij komt.
- Alleen openbare stukken gaan naar de API: de repo zelf, de briefing en de bronnen. Geen aanbestedingsstukken of gegevens van een organisatie.
- Reproduceerbaar: vast model en vaste prompt in de repo, en de uitvoer opgeslagen bij de commit die is gereviewd.

### Idee

- Een script (bijvoorbeeld `pilot2/review.py`) dat per onderdeel (bouwsteen, vraag, stelknop, gouden advies) de relevante YAML en briefingtekst naar GreenPT stuurt met een vaste vraag, en de bevindingen als Markdown wegschrijft.
- Draaien als handmatige stap of in CI op een pull request, als commentaar en nooit als blokkerende check.
- Zichtbaar in de README: waar en waarom het taalmodel wordt gebruikt, zoals `docs/integrations/greenpt-api.md` vraagt. Dit kan ook meedingen naar de bonusprijs van GreenPT.

Aanleiding: feedback tijdens de hackathon (9 december 2026).

## Verantwoording die klopt: wie, welke herkomst, en hoe het SEAL-niveau ontstond

### Wens

Het tabblad "Je antwoorden" en de afdruk moeten het dossier kunnen dragen. Nu gaan er drie dingen mis:
- na het vastleggen van het SEAL-niveau staan gegeven antwoorden onder "Niet gevraagd, want maakt niets uit", juist die het niveau droegen (burgerimpact, bijzondere persoonsgegevens);
- "Voorstel uit ..., door jou bevestigd" wordt achteraf afgeleid uit de waarde, ook als het antwoord eerder werd gegeven dan het voorstel bestond;
- een toegewezen vraag telt overal als "weet ik niet" van de verantwoordelijke (SEAL-stap, sessielijst, logboek).

### Idee

- Elk gegeven antwoord tonen, met "gebruikt voor het SEAL-voorstel" waar het alleen daar meetelde. "Niet gevraagd" alleen voor vragen zonder antwoord.
- De herkomst opslaan op het moment van antwoorden (eigen antwoord, of voorstel uit toets of voorbeeld bevestigd), niet achteraf afleiden.
- "Ligt bij [rol]" in plaats van "weet ik niet" zolang een toegewezen vraag open is; geen logregel "weet ik niet" bij het toewijzen.
- De tabel met stelknoppen (stand en het antwoord dat de stand bepaalde) in "Je antwoorden", in de kopie en in de afdruk. In de kantlijn "voorgesteld uit je antwoorden" in plaats van "vooraf bepaald" als het niveau niet vooraf vastlag.
- Bij een opgeslagen advies vastleggen met welke versie van de regels het is berekend (commit of hash van de YAML).

Aanleiding: persona-review met AI-agents (9 december 2026); gezien in vier runs en nagekeken in `ui/app.js` (`antwoordenHTML`, `bepaaldDoor`).

## Een gelijkwaardig scherm voor toegewezen rollen

### Wens

Wie een vraag toegewezen krijgt, ziet in "Vragen voor mij" een uitgeklede versie: geen "Weet ik niet", geen begrippen, geen "Waarom vragen we dit?", en op een telefoon loopt het scherm uit beeld. Een "weet ik niet" van de toegewezen rol sluit de vraag niet af (`db.open_voor_rol` telt "onbekend" als open). Klikt een niet-verantwoordelijke in het gewone vragenscherm, dan verandert het scherm wel, maar wordt er stil niets bewaard.

### Idee

- Dezelfde vraagkaart als in de wizard, met "Weet ik niet", begrippen en uitleg; bij de vraag over kritieke processen een link naar de IBD-lijst.
- "Weet ik niet" van de toegewezen rol vastleggen als afgehandeld, met naam en tijd, zodat de verantwoordelijke ziet dat de vraag terug is.
- Een melding als een wijziging niet wordt bewaard, of het gewone vragenscherm alleen-lezen maken voor wie niet verantwoordelijk is.
- Antwoordknoppen laten afbreken op smalle schermen.

Aanleiding: persona-review met AI-agents (9 december 2026); gezien door jurist, privacy officer, proceseigenaar en architect.

## Teksten plakklaar voor PvE en overeenkomst

### Wens

De teksten zijn nu een goede checklist, maar nog geen plaktekst. Gunningscriteria hebben geen weging, geen beoordelingsschaal (alleen sleutelbeheer heeft er een) en niet wat de inschrijver indient. Eisen zeggen niet met welk bewijs een inschrijver voldoet. Plaatshouders voor termijnen en lijsten ontbreken. "Kopieer alle teksten" zet de interne "Waarom:"-regels tussen de eisen en laat "Niet nodig" weg.

### Idee

- Per variant in `bouwstenen.yaml` een veld `bewijs` (verklaring, locatieoverzicht, subverwerkerslijst, ISAE 3402 of SOC 2, testverslag), getoond in de kantlijn en bij kopiëren.
- Per gunningscriterium drie vaste regels met plaatshouders: wat de inschrijver levert, een schaal met maatregelen (zoals bij `B-SLEUTELS`), en `[weging]`.
- Twee kopieerknoppen: "voor PvE en overeenkomst" (alleen teksten, vaste nummers) en "voor het dossier" (met waarom, niet nodig en antwoorden).
- Altijd één regel bovenaan het advies: alleen soevereiniteit; gewone informatiebeveiliging (BIO2, MFA, ISO 27001) en privacy zonder doorgifte vallen erbuiten. Bij persoonsgegevens een actiepunt "stem met de privacy officer af of een DPIA nodig is".
- Laat een inkoper en een jurist de contractteksten nalezen. De persona's vonden onder meer: de Data Act-termijnen in `B-OVERSTAP-DATAACT` (overgangsperiode is een maximum, de ophaalperiode ontbreekt, overstapkosten zijn vanaf 12 januari 2027 verboden), de overnamemelding "vooraf" (onuitvoerbaar bij geheimhouding en beursregels), en het toestemmingsmodel voor subverwerkers dat in PvE en verwerkersovereenkomst verschilt.

Aanleiding: persona-review met AI-agents (9 december 2026); inkoop, jurist, leverancier en jury.

## Reseller en raamovereenkomst als eigen route

### Wens

Bij een reseller landen nu verplichtingen bij de partij die er niets aan kan doen. B-VERWERKER en B-KETEN kijken niet naar `via_reseller`, zodat de reseller de verwerkersovereenkomst en de ketengarantie krijgt; de tool linkt zelf naar ECLI:NL:RBDHA:2025:241, die dat disproportioneel noemde. "Geen uitschakeling op afstand (bijvoorbeeld via licentiecontrole)" wordt bij licenties en hoog risico een knock-out die vrijwel geen standaardsoftware haalt. B-SCHEIDING en B-AFBAKENING kijken niet naar het dienstmodel. Een raamovereenkomst met nadere overeenkomsten voor verschillende productcategorieën past niet in één dienstmodel.

### Idee

- Varianten voor `via_reseller: true` bij B-VERWERKER en B-KETEN: de maker of aanbieder sluit de verwerkersovereenkomst; de reseller zorgt dat die er is.
- B-OP-AFSTAND voor licenties als informatie-eis ("beschrijft welke functies op afstand bestaan, inclusief licentiecontrole, en hoe opdrachtgever ze kan blokkeren") of als gunningscriterium; als eis alleen bij SaaS of apparaten.
- De voorwaarde dienstmodel `[saas, platform, beheer]` bij B-SCHEIDING.
- Een melding bij `via_reseller` met open punten: leg de eisen per productcategorie vóór publicatie vast.
- Gouden testcases: reseller met processen van verschillende zwaarte, en een kantoorsuite als SaaS via een reseller.

Aanleiding: persona-review met AI-agents (9 december 2026); leverancier, jurist en jury.

## Een SEAL-voorstel dat proportioneel en stabiel is

### Wens

De BAG-casus, die het team zelf als klein en sober (SEAL-2) beschrijft, krijgt met de aannames van het eigen gouden advies SEAL-3: vier stelknoppen op stand 2 geven via `samenloop: 3` profiel B, en dus hoog risico. Ook een gewoon financieel systeem van een kleine gemeente kwam op SEAL-3. Persoonsgegevens tellen dubbel: in de stelknop gegevens en via de optie "of hun gegevens zitten erin" bij burgerimpact. Daarnaast:
- de verkapte herkomsteis in de eis-variant van B-BEHEER-EER ("zonder doorzettingsmacht van partijen van buiten de EU"), die bij hoog risico geldt en die `test_herkomst_is_nooit_een_eis` niet vangt;
- "EU" en "EER" door elkaar in vragen, eisen en begrippen;
- in een gedeelde sessie staat het voorstel eerst op SEAL-2 met "reguliere borging is toereikend", zolang de zware vragen nog bij collega's liggen;
- "Het kan hoger uitkomen" verschijnt ook als dat niet kan, zelfs bij SEAL-4;
- "wijzig" bij het SEAL-niveau wist het vastgelegde niveau meteen, ook als je alleen kijkt;
- één CISO-antwoord (kritiek proces) maakt van de GGD SEAL-3 of SEAL-4;
- de vraag over aanbieders onder niet-EU-recht heeft een scheef risico: een te snel "nee" laat waarborgen stil vervallen.

### Idee

- Een test die voor de gouden BAG-aannames SEAL-2 eist; daarna `samenloop` of de telling van de stelknop gegevens bijstellen, en "of hun gegevens zitten erin" uit `burgerimpact.midden` halen.
- B-BEHEER-EER functioneel maken ("zo ingericht dat partijen van buiten de EER zonder medewerking van opdrachtgever geen toegang tot gegevens kunnen afdwingen"), en "doorzettingsmacht" en "zeggenschap" in de woordenlijst van de herkomsttest.
- Overal "buiten de EER" waar het om recht en beheer gaat.
- Geen voorstel tonen (en niet laten vastleggen) zolang een stelknop afhangt van een toegewezen, open vraag.
- In `stelknop()` een open regel alleen als onzeker tellen als hij een hogere stand kan geven dan de geldende, en het profiel kan veranderen.
- Bij het voorstel één zin over de gevoeligheid ("dit niveau hangt af van: kritiek proces = ja; met nee wordt het SEAL-3").
- Bij SEAL-4, of hoog risico met weinig alternatieven, een actiepunt marktconsultatie vóór publicatie.
- In `toets-naar-vragen.yaml` de regel `{v: openbaar} → false` bij persoonsgegevens en bijzondere persoonsgegevens schrappen: openbare persoonsgegevens vallen ook onder de AVG, en accounts en logbestanden zijn er altijd.

Aanleiding: persona-review met AI-agents (9 december 2026); de BAG-uitkomst is nagerekend met `advies.seal_voorstel`.

## Van één aanbesteding naar een landschap

### Wens

Een informatiemanager wil dit herhalen voor veel systemen (scenario 5). Nu kan dat niet: geen upload of batch, geen uitvoer als data, geen SEAL-kolom in het sessieoverzicht. Twee vragen (keten bij een derde, AI) zijn vóór de aanbesteding niet te beantwoorden, waardoor B-KETEN en B-AI altijd open blijven. "Nog uitzoeken" zegt niet hoe je een open punt uitzoekt.

### Idee

- `advies.py --json` voor advies en SEAL-voorstel, en een lus over een map met antwoordbestanden; een SEAL-kolom (en "afwijkend van voorstel") in de sessietabel.
- B-KETEN en B-AI opnemen bij `gegevens_bij_leverancier`, met een voorwaarde in de tekst ("voor zover de dienst deels bij een derde draait", "als de dienst AI bevat"), of er een beleidsvraag van maken ("sta je toe dat ...").
- Per vraag een veld `uitzoeken` (één zin, met een link of een knop naar Processen), getoond onder elk open punt.
- Een bouwsteen voor identiteit en vertrouwensankers (zie de wens hierboven) en offline werken als continuïteitsvraag (GGD, cellencomplex).

Aanleiding: persona-review met AI-agents (9 december 2026); architect, proceseigenaar en kleine gemeente.
