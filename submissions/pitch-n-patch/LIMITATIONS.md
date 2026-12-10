# Beperkingen

Wat de Eisenwijzer niet is, en waar je op moet letten als je het advies gebruikt. De beperkingen per onderdeel staan ook in [`pilot2/README.md`](pilot2/README.md#beperkingen-eerlijk).

## De regels: opgesteld met een taalmodel, niet door juristen

- **Wij zijn geen inkoopjuristen.** De beslisregels zijn opgesteld met een taalmodel (Claude), op basis van de bronnen in [`bronnen/`](bronnen/). Geen inkoopjurist heeft ze beoordeeld.
- **De regels zijn wel inzichtelijk, uitlegbaar en aanpasbaar.** Er zit geen taalmodel in de beslissing zelf. Elke regel staat als beslistabel in gewone tekst ([`pilot2/bouwstenen.yaml`](pilot2/bouwstenen.yaml)), met de bron en de reden erbij. Het advies laat bij elke tekst zien welke antwoorden die tekst opleverden. Een expert kan een regel aanpassen zonder code te schrijven; de tool rekent daarna met de nieuwe regel.
- **De tests zijn niet onafhankelijk.** De gouden adviezen waartegen we testen ([`pilot2/gouden/`](pilot2/gouden/)), zijn met hetzelfde taalmodel geschreven als de regels.

## De voorwaardendatabank: echte aanbestedingen, nog niet door een inkoper gekeurd

- **30 aanbestedingen opgehaald van TenderNed, 14 gescand, 11 met minstens één voorwaarde over soevereiniteit.** Daaruit komen 68 voorwaarden; samen met 20 uit de modelvoorwaarden ARBIT-2022 en ARVODI-2025 staan er 88 in de databank ([`data/voorwaarden.yaml`](../../data/voorwaarden.yaml)).
- **Geen voorwaarde is gekeurd door een inkoper.** Claude maakte de selectie; bij elke voorwaarde staat dat een inkoper die nog moet bevestigen.
- **De module zelf werkt:** zoeken, ophalen, scannen op kandidaatpassages en keuren ([`tooling/inkooptafel/voorwaarden.py`](../../tooling/inkooptafel/voorwaarden.py)). Een inkoper kan de keuring dus overdoen of uitbreiden.
- **De voorwaarden zijn voorbeelden, geen norm.** Ze staan bij een tekst in het advies om te laten zien hoe andere overheden het vragen; het advies zelf rust er niet op.

## Bronnen die we niet mogen verspreiden

- **Sommige bronnen mogen we niet in de repository zetten**, bijvoorbeeld de VNG-handreiking cloud, de GIBIT, de BIO2 (bevat ISO-tekst) en de Gids Proportionaliteit. Die hebben we lokaal geanalyseerd en in eigen woorden samengevat; de samenvattingen staan in [`bronnen/`](bronnen/). Het [manifest](bronnen/manifest.yaml) geeft per document de URL en een controlegetal (sha256), zodat je het origineel zelf kunt ophalen met [`fetch.py`](bronnen/fetch.py) en kunt nagaan of het nog dezelfde versie is.
- **Ook de classificatietoets staat er niet als origineel in.** Het Word-document van de challenge-eigenaren verspreiden we niet; [`data/toets.yaml`](../../data/toets.yaml) is een machineleesbare versie, met toestemming van de auteur.

## GEMMA en de classificatietoets gebruiken andere schalen

- **GEMMA** geeft per referentiecomponent een score voor elk van de drie BIV-criteria: 1 (laag), 2 (midden) of 3 (hoog).
- **De classificatietoets** (in gebruik in een pilot van de gemeente Amsterdam) werkt anders:
  - B en I krijgen per vraag een score van 1 tot 5. De eindscore is de hoogste score; je telt de scores nooit op en middelt ze nooit.
  - V heeft drie niveaus: openbaar, vertrouwelijk en geheim. Die volgen uit beslisregels, niet uit een score.
- **Wie de BIV uit GEMMA overneemt, heeft dus een omrekening nodig, en die is een keuze van het team** ([`pilot2/gemma-biv.yaml`](pilot2/gemma-biv.yaml)). B en I: 1 wordt 2, 2 wordt 3, 3 wordt 4; de uitersten 1 en 5 geven we niet op grond van een standaardwaarde. V: 2 wordt vertrouwelijk, 3 wordt geheim, en 1 wordt bewust "onbekend", omdat een lage standaardwaarde niet zegt dat de gegevens openbaar zijn. GEMMA en de toets leggen deze omrekening niet vast, en niemand buiten het team heeft haar beoordeeld.
- **Met de BIV uit GEMMA mis je vragen.** B3 (dienstverlening aan inwoners), V3 en V5 (persoonsgegevens) zijn dan niet beantwoord, en de voorstellen die daaruit volgen komen er niet. De kritikaliteit (K) geeft GEMMA niet; die toets je altijd zelf.
