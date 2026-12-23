# BedrockDock website

Bedrijfswebsite van BedrockDock: statische pagina's, tweetalig. Engels staat in de hoofdmap, Nederlands in `nl/`.

| Pagina | Wat |
|---|---|
| `index.html` | Homepage |
| `harborlight.html` | Productpagina Harborlight |
| `bridgeview.html` | Productpagina Bridgeview, met vergelijking gratis/licentie, prijzen en het licentieformulier |
| `bridgeview-help.html` | Handleiding Bridgeview met veelgestelde vragen |
| `bridgeview-1password.html` | Handleiding: aanmelden met 1Password in Bridgeview |
| `bridgeview-privacy.html` | Privacyverklaring Bridgeview (de app linkt hiernaar) |
| `harborlight-help.html` | Handleiding Harborlight met veelgestelde vragen |
| `harborlight-privacy.html` | Privacyverklaring Harborlight |
| `support.html` | Support: per app de handleidingen, en de contactadressen |

## Werkwijze

- Werk altijd op de branch `test`.
- Klaar en gecontroleerd? Merge `test` naar `main`. De site publiceert vanaf `main`.

## Lokaal bekijken

Gebruik de Live Server-extensie in VS Code. Een los geopend bestand werkt ook, maar de taalknop springt dan naar een map in plaats van naar de pagina.

## Aanpassen

- Engels is de basistaal: de HTML in de hoofdmap is Engels.
- De Nederlandse teksten staan in het `<script>`-blok onderaan elke pagina: in `index.html` in de lijst `nl` (met de Engelse versie in `en`), in alle andere pagina's in de lijst `NL`.
- **Na elke wijziging:** draai `node tools/build-nl.js`. Dat maakt alle pagina's in `nl/` opnieuw, ook de links naar de Microsoft Store in het Nederlands (`hl=nl-NL&gl=NL`). Pas de bestanden in `nl/` nooit zelf aan.
- Een nieuwe tekst die vertaald moet worden krijgt een `data-i18n="sleutel"` en die sleutel in de NL-lijst. Het script meldt sleutels zonder vertaling.
- In een tekst tussen enkele aanhalingstekens in het script moet een apostrof als `\'` staan (bijvoorbeeld `don\'t`), anders werkt het hele script niet meer.
- Het mailadres van het contactformulier staat in dezelfde script-sectie (`TO`).
- **Menu, subbalk en footer** staan op één plek: `tools/partials.js`, in beide talen. Draai daarna `node tools/build-nl.js`; dat zet ze in alle pagina's tussen `<!-- HEADER -->` en `<!-- FOOTER -->`. Pas ze niet in de pagina's zelf aan.
- **Gedeelde stijl** (kleuren in `:root`, lettertypen, menu, knoppen, formulieren) staat in `css/site.css`. Het `<style>`-blok van een pagina bevat alleen wat bij die pagina hoort. Het menuscript staat in `js/site.js`.
- De lettertypen staan in `fonts/` op de eigen server, dus de site stuurt geen bezoekersgegevens naar Google Fonts.
- `harborlight.html` is de productpagina van Harborlight. Screenshots staan in `img/harborlight/`.
- `bridgeview.html` is de productpagina van Bridgeview, met onderaan het licentieformulier. Screenshots staan in `img/bridgeview/`. Het mailadres staat in het script als `TO`. Vul je `ENDPOINT` in (bijvoorbeeld een Formspree-adres), dan verstuurt het formulier de aanvraag echt in plaats van de mailapp te openen.
- `img/og-home.png` en `img/og-home-nl.png` zijn de afbeeldingen die je ziet als iemand de homepage deelt.
- **Prijzen van Bridgeview en Harborlight** zijn gelijk. Ze staan in `bridgeview.html` en `harborlight.html` op twee plekken (het blok "Prijzen", `id="pricing"`, en de JSON-LD bovenaan) en één keer in de rekenhulp `js/prijzen.js` (`BANDS`). Ze moeten gelijk blijven aan `Pricing.cs` in het licentiebeheer van beide app-repo's. Nu (23 dec 2026): € 32 per gebruiker per jaar, € 29 vanaf 6, € 26 vanaf 26, zonder btw; nooit meer dan een groter team; boven de 100 op aanvraag.
- **Handleiding bijwerken** als Bridgeview iets nieuws krijgt of een knop een andere naam: `bridgeview-help.html`, en bij 1Password ook `bridgeview-1password.html`. Plekken voor nieuwe screenshots markeer je met `<!-- SCREENSHOT LATER: ... -->`.
- **Handleiding van Harborlight** (`harborlight-help.html`): de knopnamen komen uit `Strings.resx` en `Strings.nl.resx` in de app-repo. De handleiding en de productpagina gebruiken dezelfde schermafbeeldingen. Daar zijn Ask en "Explain with AI" uit gehaald, want die zijn in de app nog verborgen (`Features.InAppAssistant`).
- **Licentie aanvragen** (`harborlight.html#license`): dit adres opent de app zelf, dus laat het bestaan. De knoppen openen het contactformulier met `?for=license` of `?for=trial`, dat een tekst klaarzet.
- Nieuwe pagina? Voeg hem toe aan `sitemap.xml` (met beide talen), aan `PAGES` in `tools/build-nl.js`, en zo nodig aan `support.html`.
- Openstaande taken staan in `TODO.md`.
