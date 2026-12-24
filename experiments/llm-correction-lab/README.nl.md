# Wanneer een LLM een correctie hergebruikt

[English](README.md) · [Français](README.fr.md) · **Nederlands** · [Tiếng Việt](README.vi.md)

[Kim Phuc Tran](https://sites.google.com/view/kim-phuc-tran) · ENSAIT, Université de Lille · GEMTEX

## Wanneer maakt een nuttige correctie een eerder goed antwoord fout?

Een assistent leest fictieve jaarrekeningen. Een hint om groei als percentage uit te drukken kan een antwoord op een vraag naar een verandering in punten bederven. Test hoe vaak de assistent opgeslagen hints moet hergebruiken bij vergelijkbare vragen.

[Open het lab](https://kimphuctran.github.io/chatbot-premise-lab/experiments/llm-correction-lab/?lang=nl) · [Download de zelfstandige versie](https://github.com/kimphuctran/chatbot-premise-lab/raw/refs/heads/master/experiments/llm-correction-lab/index.html) · [Bekijk de berekening](model.js) · [Controleer de voorbeelden](model.test.js)

## Bijbehorend manuscript

*Governing correction reuse in financial question answering: Error trade-offs and empirical risk constraints*  
Kim Phuc Tran · **In beoordeling**

[![Goede antwoorden bij meer toegelaten hints](preview.webp)](https://kimphuctran.github.io/chatbot-premise-lab/experiments/llm-correction-lab/?lang=nl)

### Achtergrond van het onderzoek

Het onderzoek naar onlinedetectie van industriële afwijkingen begon in **2020**. Hier volgen we welke antwoorden een taalmodel door hergebruik van feedback verbetert en welke juiste antwoorden het daardoor juist fout maakt.

## Een eerste experiment

Vergelijk bindende grenzen en mislukte overdracht. Houd de kalibratieregels gelijk. Hoeveel veranderde groepen verdraagt de gekozen regel voordat een van de grenzen wordt overschreden?

Kies **Vastzetten om te vergelijken** voordat u een instelling wijzigt. Vergelijk de opgeslagen en actuele waarden boven de grafiek. Met **Numerieke resultaten bekijken** ziet u de meetpunten. Met **CSV exporteren** bewaart u de huidige reeks en met **JSON opslaan** de volledige vergelijking.

| Scenario | Toegelaten hints | Verbeterde antwoorden | Nieuwe fouten | Interpretatie |
|---|---:|---:|---:|---|
| Niet-bindende grenzen | 60 | 14 | 6 | De grenzen veranderen de gekozen regel niet |
| Bindende grenzen | 50 | 14 | 3 | De grenzen beperken hergebruik en worden ook op nieuwe rapporten nageleefd |
| Mislukte overdracht | 50 | 9 | 10 | De gekozen regel overschrijdt een grens op nieuwe rapporten |

Zonder grenzen laat de regel 60 hints toe. Met grenzen zijn dat er 60. Op nieuwe rapporten zijn 68 antwoorden juist. Nieuwe fouten treffen 6% van alle vragen en 10% van de eenheidsvragen.

## Onderzoeksvraag en aannames

Hergebruik van correcties bij financiële vragen. Deze op HCLM gebaseerde oefening vergelijkt twee regels met dezelfde beloning en straf. Slechts één regel stelt ook empirische grenzen aan nieuw veroorzaakte fouten.

```text
Score = fixes − penalty × new errors   •   Correct = 60 + fixes − new errors
```

| Invoer | Bereik | Beginwaarde |
|---|---:|---:|
| Straf per nieuwe fout | 1–5 × | 1.5 × |
| Algemene foutgrens | 0–25 % | 10 % |
| Grens voor eenheidsfouten | 0–50 % | 20 % |
| Veranderde vraaggroepen | 0–10 van 10 | 1 van 10 |

Elke gesimuleerde set heeft tien groepen van tien vragen, gerangschikt naar gelijkenis met de hint. Elke groep begint met zes goede antwoorden, waaronder twee van de vier vragen over eenheden. Maximaliseer de kalibratiescore om te bepalen hoeveel groepen bovenaan hints krijgen. Kies bij gelijke scores voor minder hints. De begrensde regel beperkt ook de nieuwe fouten per 100 vragen en per 40 eenheidsvragen.

Pas de gekozen regel ongewijzigd toe op nieuwe rapporten. In elke veranderde groep, te beginnen met de meest vergelijkbare, verbeteren de hergebruikte hints geen enkel antwoord over eenheden en maken ze beide eerder juiste antwoorden over eenheden fout. Alle overige uitkomsten blijven gelijk. De gepaarde aantallen zijn fictief. Kalibratiegrenzen garanderen geen prestaties op nieuwe rapporten.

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
