# Practicum over aannames van een chatbot

[English](README.md) · [Français](README.fr.md) · **Nederlands** · [Tiếng Việt](README.vi.md)

[Kim Phuc Tran](https://sites.google.com/view/kim-phuc-tran) · ENSAIT, Université de Lille · GEMTEX

## Wanneer stopt een team met het toetsen van zijn eerste verklaring?

Pakketten raken zoek. Een chatbot blijft nieuwe etiketten adviseren, hoewel de scanner defect kan zijn. Volg de waarde van een onafhankelijke test terwijl de uitgesproken overtuiging van het team gelijk blijft.

[Open het lab](https://kimphuctran.github.io/chatbot-premise-lab/?lang=nl) · [Download de zelfstandige versie](https://github.com/kimphuctran/chatbot-premise-lab/raw/refs/heads/master/index.html) · [Bekijk de berekening](model.js) · [Controleer de voorbeelden](model.test.js)

## Bijbehorend manuscript

*When Chatbots Turn Hypotheses into Premises*  
Kim Phuc Tran · **In beoordeling**

[![Wat is de test waard naarmate het gesprek vordert?](preview.webp)](https://kimphuctran.github.io/chatbot-premise-lab/?lang=nl)

### Achtergrond van het onderzoek

In het project voor detectie van procesafwijkingen uit **2020** moesten verschillende verklaringen worden getoetst. Hoe beperkt een chatbot die zoektocht als hij een voorlopige verklaring als vaststaand feit herhaalt?

## Een eerste experiment

Houd voorafkans en nauwkeurigheid vast. Zoek testkosten waarbij een herinnering bij antwoord 12 de beslissing verandert. Schakel daarna afsluiting uit en vergelijk de curves.

Kies **Vastzetten om te vergelijken** voordat u een instelling wijzigt. Vergelijk de opgeslagen en actuele waarden boven de grafiek. Met **Numerieke resultaten bekijken** ziet u de meetpunten. Met **CSV exporteren** bewaart u de huidige reeks en met **JSON opslaan** de volledige vergelijking.

| Scenario | Uitgesproken overtuiging | Beginwinst | Winst bij antwoord 12 | Interpretatie |
|---|---:|---:|---:|---|
| Gerichte herinnering | 60% | 25 pt | 4.70 pt | Door de herinnering blijft testen zinvol bij antwoord 12 |
| Open alternatieven | 60% | 25 pt | 19.62 pt | Beide paden blijven testen verkiezen bij antwoord 12 |
| Dure controle | 60% | 25 pt | 4.70 pt | De beginwinst is niet hoger dan de testkosten |

Bij antwoord 12 is de verwachte winst 4.70 punten zonder herinnering en 10.84 met herinnering. De test kost 8 punten. Het team test alleen als de winst hoger is dan de kosten.

## Onderzoeksvraag en aannames

Dit voorbeeld onderscheidt vertrouwen in een verklaring van de bereidheid om bewijs te zoeken. Hoe verandert een herinnering aan een andere actie de waarde van verificatie bij gelijkblijvend bewijs?

```text
V₀ = 100 max(0, a − p)   •   Vₙ = V₀ (1 − c)ⁿ
```

| Invoer | Bereik | Beginwaarde |
|---|---:|---:|
| Voorafkans op een etiketfout | 50–95 % | 60 % |
| Testnauwkeurigheid | 50–100 % | 85 % |
| Testkosten | 0–40 pt | 8 pt |
| Afsluiting per antwoord | 0–60 % | 13 % |

Een juiste reparatie levert 100 punten op, een verkeerde nul. De voorafkans p bevoordeelt etiketten of geeft gelijke kansen. Een symmetrische test klopt met kans a. Handelen naar de beste van voorafkans en test geeft de beginwinst V₀ vóór kosten.

Elk antwoord verkleint de resterende kans om de scanner te heroverwegen met fractie c. In het tweede scenario herstelt een herinnering bij antwoord zes die kans tot 100%. Elk punt is een aparte testbeslissing. Er is nog geen testresultaat. De regels voor afsluiting en herstel zijn hypothetisch.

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

## Verwante experimenten in deze repository

- [AI-reclame en publieksreacties](https://kimphuctran.github.io/chatbot-premise-lab/experiments/personalised-advertising-lab/?lang=nl) · Betekent een hoger gemiddeld cijfer dat de meeste mensen de nieuwe reclame verkiezen? [Broncode en aannames](https://github.com/kimphuctran/chatbot-premise-lab/tree/master/experiments/personalised-advertising-lab)  
  Bijbehorend manuscript · [*Evaluating AI-personalised advertising: Response distributions and presentation-order sensitivity*](https://github.com/kimphuctran/chatbot-premise-lab/tree/master/experiments/personalised-advertising-lab#related-manuscript)
- [Wanneer een LLM een correctie hergebruikt](https://kimphuctran.github.io/chatbot-premise-lab/experiments/llm-correction-lab/?lang=nl) · Wanneer maakt een nuttige correctie een eerder goed antwoord fout? [Broncode en aannames](https://github.com/kimphuctran/chatbot-premise-lab/tree/master/experiments/llm-correction-lab)  
  Bijbehorend manuscript · [*Governing correction reuse in financial question answering: Error trade-offs and empirical risk constraints*](https://github.com/kimphuctran/chatbot-premise-lab/tree/master/experiments/llm-correction-lab#related-manuscript)

[Bekijk alle 17 interactieve onderzoekslabs](https://kimphuctran.github.io/public-investment-lab/experiments/?lang=nl)
