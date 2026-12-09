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
