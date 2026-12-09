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
