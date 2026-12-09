# VNG over digitale autonomie: position paper en twee webpagina's

| | |
|---|---|
| **Titel** | *Digitale autonomie. Position paper* (okt 2025); *Digitale autonomie: wat kunnen gemeenten nu al doen?* (artikel, bijgewerkt 8 juli 2026); *Nieuw model geeft gemeenten meer grip op digitale autonomie* (nieuws, 16 juni 2026) |
| **Uitgever** | VNG |
| **Omvang** | 11 p. en twee korte pagina's |
| **Status** | Standpunt en beleidsrichting van de vereniging. Niet bindend, wel richtinggevend voor wat gemeenten "collectief" willen. |
| **Hash** | Position paper gelijk aan `manifest.yaml`. De pagina's zijn levend (geen hash) en zijn gelezen in de browser. |
| **Gelezen** | Volledig |

## Kern van het position paper

- **Definities** komen uit de overheidsbrede *Visie digitale autonomie en soevereiniteit* (OBDO, juni 2025). *Autonomie* is handelingsvrijheid: keuzevrijheid zonder lock-in, kennisautonomie en bewust beheerste afhankelijkheden. *Soevereiniteit* is zeggenschap: juridische controle (alleen Nederlandse of Europese rechtsmacht), datasoevereiniteit (locatie, verwerking, toegang) en bestuurlijke zeggenschap. Soeverein impliceert autonoom, niet andersom.
- **Drie risico's:** (1) dienstverlening kan onder geopolitieke druk stilvallen (voorbeeld: de mail van de hoofdaanklager van het Internationaal Strafhof); (2) gemeenten kunnen niet zelf kiezen, bijvoorbeeld als ongevraagd generatieve AI wordt uitgerold; (3) gegevens zijn onvoldoende beschermd door extraterritoriale wetgeving.
- **Drie urgente afhankelijkheden:** werkpleksoftware, identiteits- en toegangsbeheer, en **platformhosting door leveranciers van gemeentespecifieke software**: gemeenten zien vaak niet bij welke cloud de SaaS-leverancier host, terwijl veel leveranciers bij dezelfde hyperscaler zitten.
- **Markt:** bij IaaS en PaaS zijn niet-Europese partijen dominant, maar IaaS is homogeen en overstappen dus relatief makkelijk; bij SaaS van gemeentelijke leveranciers is de afhankelijkheid deels wederzijds en is collectieve onderhandeling kansrijk.
- **"Europees" is geen oplossing op zich:** ook een Europese partij kan door machtsconcentratie een ongewenste afhankelijkheid worden.
- **Stappen** (via collectivisering onder de NDS), onder meer: data en applicaties classificeren waar soevereiniteit vereist is, met gezamenlijke criteria; kritieke processen in kaart brengen; inkoopvoorwaarden ontwikkelen zodat gemeentelijke data bij Europese platforms wordt gehost en onder Europese zeggenschap blijft; een wettelijke grondslag om bij aanbestedingen op digitale autonomie te mogen kiezen.

## De twee pagina's

- **Nu al doen:** breng afhankelijkheden in beeld met de IBD-lijst van kritieke processen en het Volwassenheidsmodel Digitale Autonomie; werk samen; gebruik de GIBIT 2025; **wees terughoudend met lange looptijden**. In ontwikkeling: een tenderkalender, een bestek voor cloudinkoop (de handreiking cloud, al samengevat), een handreiking voor kavels (Q3 2026), een referentiekader van BZK, en de quick scan van Venlo.
- **Volwassenheidsmodel (DACC):** een gratis online vragenlijst per primair proces, ongeveer 2 uur, met scores op strategie en bedrijfsvoering, technologie en leveranciersmanagement. Bedoeld voor onder meer inkopers.

## Inzichten voor de tool

1. **De belangrijkste soevereiniteitsvraag bij SaaS is de hoster.** Het position paper noemt dit als een van de drie urgente afhankelijkheden. Pilot 1 stelt die vraag al (`hosting_door_derde`, eis `KETEN-01`). Dit is de bron die onderbouwt waarom die vraag er hoort te staan.
2. **Looptijd is een autonomie-instrument.** "Terughoudend met lange looptijden" is een concrete proportionaliteitsregel die nog niet in de tool zit. Voorstel: bij lage vervangbaarheid een aandachtspunt over korte looptijd plus opties tot verlenging. **Verwerkt: `LOOP-01`.**
3. **Kavels zijn een autonomie-instrument, niet alleen MKB-beleid.** Dat versterkt de bestaande regel over percelen (Aw art. 1.5) met een tweede reden.
4. **Ongevraagde functies** (zoals AI die zonder keuze wordt aangezet) zijn een risico dat de VNG expliciet noemt. Een eis "nieuwe functies die data naar nieuwe verwerkers sturen staan standaard uit en vragen toestemming" past onder het thema AI en sluit aan op GIBIT art. 14. **Verwerkt: `FUNC-01` (bij SaaS, SEAL-2 t/m 4).**
5. **Positie in de bronnenhiërarchie:** beleid, geen norm. Geschikt als `basis: beleid` en als motivering in het dossier, niet als harde eis.
