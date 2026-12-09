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

