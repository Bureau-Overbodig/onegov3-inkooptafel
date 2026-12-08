# SVB material: ATLAS, profiles, measures and checklists

Contributed by the Sociale Verzekeringsbank (SVB) for OneGov #3. These are **concept documents**, made generic for the hackathon. They are **not adopted SVB policy**. Part of the source references in the checklists, including the SEAL anchors, has not yet been checked against the original source. Treat everything here as working material, not as a norm.

You do not need to read all of it before you start. Think of it as data sources behind the ATLAS form.

## What is here

| File | What it is |
|---|---|
| [`ATLAS_v0.7.html`](ATLAS_v0.7.html) | ATLAS (Assessment Tool voor Leveranciers, Autonomie en Soevereiniteit). A functional mock-up that determines the minimum sovereignty profile of a workload via six stelknoppen, then shows the matching measures and evidence. Open it in a browser; it runs offline. Used in internal pilots, not a production product. |
| [`Handreiking_Soevereiniteitsprofielen.pdf`](Handreiking_Soevereiniteitsprofielen.pdf) | How to get from the six stelknoppen (four positions each) to profile A, B or C. The logic behind the questions in ATLAS. Includes indicative workload families (chapter 6) and helper questions per stelknop (annex A). |
| [`Handreiking_Maatregelen_en_bewijsvoering.pdf`](Handreiking_Maatregelen_en_bewijsvoering.pdf) | The measures library: measures per profile and per dimension (data, operational, technological), each with a source label (BIO2, Cbw/Cbb, ABRO, EU Cloud Sovereignty Framework/SEAL, Rijksbrede Handreiking IT-sourcing, Wwke/CER, EuroStack), plus evidence per profile. The largest data source. |
| [`Checklist_Profiel_A.pdf`](Checklist_Profiel_A.pdf), [`B`](Checklist_Profiel_B.pdf), [`C`](Checklist_Profiel_C.pdf) | The measures made testable. Fifteen criteria plus a jurisdiction pre-question, each with checkpoints marked *kern* (counts for the profile), *verdieping* (helps prove a kern point) or *signaal* (record it, does not count), the evidence you want to see and the source. An example of what ATLAS could produce as output. |

**Not here:** the *Kadernota bestuurlijke bandbreedtes digitale voorzieningenplaatsing*, the governance frame behind the profiles. It is shared with participants on [Alkemio](https://alkem.io/onegov-hackathon) only. Do not put it in your repository. The *Plaatsingskader Digitale Voorzieningen* and the *praktisch scoringskader* referred to in these documents are not shared.

## How it fits together

1. ATLAS determines the **minimum profile** via the stelknoppen (Handreiking Soevereiniteitsprofielen).
2. It then shows the **measures and evidence** for that profile (Maatregelenbibliotheek and checklists).
3. The Kadernota sets the norm (on Alkemio).

The SVB links the profiles indicatively to SEAL: **profile A ~ SEAL-2, B ~ SEAL-3, C selectively towards SEAL-4.** Profiles stack: B includes the relevant A measures, C the relevant A and B measures.

For this challenge that gives a second route to a level, next to the classificatietoets and the DACC matrix. Either route ends at a SEAL level; step 03 then has to turn that level into the requirements this specific procurement needs.

## Machine-readable

The measures are available in the requirements format of this repository: [`data/svb-maatregelen.yaml`](../../data/svb-maatregelen.yaml), 113 measures, taken from the dataset inside ATLAS v0.7. Each has a profile, dimension, SEAL levels, title, text, evidence, the original source label and its normative status. `applies_when` is empty on purpose: deciding when a measure applies to a given procurement scope is the challenge.

```bash
cd tooling
python -m inkooptafel.selectie examples/scope-example.yaml --library ../data/svb-maatregelen.yaml
```

On SEAL-3 this selects 72 measures, whatever the scope. That is the problem to solve.

The checklists are only available as PDF. Turning them into a structured format is a reasonable task for a team.

## Suggested reading order

Start with the management summaries of the two handreikingen, then the checklists. Use the measures library as a reference. Summarising with an LLM is fine; note in your README where and how.

## Stretch goals suggested by the SVB

- **Link to the landing-zone landscape.** The SVB series includes a *Plaatsingskader Digitale Voorzieningen* (not shared) with the decision route *Toestaan, Landen, Leveren*: may the service exist, where can it land, and how is it delivered and accounted for. A next step is to link the ATLAS profile to an overview of landing zones and the profile each landing zone can demonstrably support. The SVB contact can explain the frame to teams that pick this up.
- **Reporting to obligations.** Profile decisions, measures, exceptions and accepted residual risks together form a register that can feed several accountability lines: portfolio reporting to the board (dependencies, exit readiness, open exceptions) and obligations under the Cbw/NIS2, the Wwke, the cloud policy of central government (exit strategies) and the AVG. Record once, account many times.

## Use and licence

Shared with the consent of the SVB for use in and after OneGov #3. You may cite the SVB as the source. The repository licences (`LICENSE`, `LICENSE-DATA`) do not automatically apply to these documents; the terms for reuse outside this challenge are still being confirmed with the SVB.
