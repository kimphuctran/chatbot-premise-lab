# AI-reclame en publieksreacties

[English](README.md) · [Français](README.fr.md) · **Nederlands** · [Tiếng Việt](README.vi.md)

[Kim Phuc Tran](https://sites.google.com/view/kim-phuc-tran) · ENSAIT, Université de Lille · GEMTEX

## Betekent een hoger gemiddeld cijfer dat de meeste mensen de nieuwe reclame verkiezen?

Een team test een algemene en een door AI gepersonaliseerde reclame voor dezelfde reistas. Twee vergelijkbare panels zien de reclames in omgekeerde volgorde. Vergelijk de eerste indrukken met de beoordelingen nadat beide reclames zijn vertoond.

[Open het lab](https://kimphuctran.github.io/chatbot-premise-lab/experiments/personalised-advertising-lab/?lang=nl) · [Download de zelfstandige versie](https://github.com/kimphuctran/chatbot-premise-lab/raw/refs/heads/master/experiments/personalised-advertising-lab/index.html) · [Bekijk de berekening](model.js) · [Controleer de voorbeelden](model.test.js)

## Bijbehorend manuscript

*Evaluating AI-personalised advertising: Response distributions and presentation-order sensitivity*  
Kim Phuc Tran · **In beoordeling**

[![Hoe de testopzet het scoreverschil beïnvloedt](preview.webp)](https://kimphuctran.github.io/chatbot-premise-lab/experiments/personalised-advertising-lab/?lang=nl)

### Achtergrond van het onderzoek

Het programma voor AI en datawetenschap in de mode begon in **2019**. Spreekt de campagne een breed publiek aan of stijgt de gemiddelde score dankzij een kleine groep die sterk reageert?

## Een eerste experiment

Verlaag bij de omgekeerde volgorde het aandeel dat de algemene reclame eerst ziet van 80% naar 20%. Welk verschil verandert van teken? Haal nu de bonus voor de tweede reclame weg.

Kies **Vastzetten om te vergelijken** voordat u een instelling wijzigt. Vergelijk de opgeslagen en actuele waarden boven de grafiek. Met **Numerieke resultaten bekijken** ziet u de meetpunten. Met **CSV exporteren** bewaart u de huidige reeks en met **JSON opslaan** de volledige vergelijking.

| Scenario | Gemiddeld gepaard verschil | Voorkeur voor gepersonaliseerd | Volgorde-effect | Interpretatie |
|---|---:|---:|---:|---|
| Enthousiaste minderheid | +0.400 | 40% | 0.50 pt | Hoger gemiddelde zonder meerderheid voor de gepersonaliseerde reclame |
| Brede aantrekkingskracht | +0.500 | 75% | 0.50 pt | De meerderheid verkiest de gepersonaliseerde reclame |
| Omgekeerde volgorde | +0.400 | 40% | 2.00 pt | Het gecombineerde verschil en dat bij eerste vertoning hebben tegengestelde tekens |

Het gemiddelde verschil is +0.650 als de algemene reclame eerst komt en +0.150 bij de omgekeerde volgorde. Alleen de eerste indrukken geven +0.400. Na weging verkiest 60% de algemene reclame en geeft 0% gelijke scores.

## Onderzoeksvraag en aannames

Beoordeling van door AI gepersonaliseerde reclame. De oefening onderscheidt de grootte van de scoreverandering, het aandeel mensen dat een boodschap verkiest en de gevoeligheid van de vergelijking voor de presentatievolgorde.

```text
First exposure Δ = r × gain − (0.8 − r)   •   Paired mean = Δ + (2g − 1) × bonus
```

| Invoer | Bereik | Beginwaarde |
|---|---:|---:|
| Ontvankelijk publiek | 0–80 % | 30 % |
| Winst voor ontvankelijke groep | 0.5–4 pt | 3 pt |
| Bonus voor tweede reclame | 0–1.5 pt | 0.25 pt |
| Algemene reclame eerst | 0–100 % | 50 % |

Elk gesimuleerd panel heeft dezelfde samenstelling. Bij de eerste vertoning geeft iedereen de algemene reclame 4 op 10. Voor de gepersonaliseerde reclame geeft een fractie r het opgegeven aantal punten extra, blijft 20% neutraal en geeft de rest één punt minder. Beide reclames krijgen dezelfde bonus als ze als tweede verschijnen.

Fractie g weegt het panel dat de algemene reclame eerst ziet. Voorkeur betekent een strikt hogere score binnen een paar. Gelijke scores blijven in de noemer. Ook aan de uitersten gebruikt de vergelijking van eerste indrukken twee aparte panels. Beoordelingen alleen bewijzen geen aankopen of omzet.

De cijfers komen uit gesimuleerde scenario’s die een onderzoeksvraag illustreren. Ze zijn geen empirische schattingen en tonen de effectiviteit in de praktijk niet aan.

## Uitvoeren en controleren

Sla `index.html` op en open het bestand in een browser. Alle berekeningen en exports gebeuren lokaal. Na het downloaden zijn geen installatie, account, internetverbinding of gegevensupload nodig.

Gebruik Node.js 18 of hoger om het model, de drie voorbeeldscenario’s en de 81 parametercombinaties te controleren.

```bash
node model.test.js
node scenarios.test.js
```

De zelfstandige pagina bevat dezelfde berekening als `model.js`. Voer na een wijziging in het model `node sync.js` uit om de ingesloten versie bij te werken. De tabel en de schermafbeelding in de README tonen de oorspronkelijke instellingen.

[Bekijk de onderzoekssoftware](https://sites.google.com/view/kim-phuc-tran#h.sgnovtza0enc)

[Bekijk alle 17 interactieve onderzoekslabs](https://kimphuctran.github.io/public-investment-lab/experiments/?lang=nl)
