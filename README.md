# Sauberlux – Demo der neuen Website

Demo einer neuen, hochwertigen Website für die **Sauberlux GmbH** (Reinigung & Facility Management, Zürich).
Es handelt sich ausschliesslich um einen **Entwurf**: Die echte Website sauberlux.ch, die Domain und Webflow wurden nicht verändert.

- 4 Sprachen: Deutsch (Standard, Schweizer Rechtschreibung mit «ss»), Französisch, Italienisch, Englisch
- 14 Seiten pro Sprache (58 HTML-Seiten insgesamt)
- Online: https://landy75pt.github.io/sauberlux-demo-/ (GitHub Pages)
- Alle Seiten mit `noindex, nofollow` und einem dezenten «Demo»-Hinweis im Footer

## Starten

```bash
node src/build.mjs          # erzeugt dist/
npx serve dist              # lokal ansehen (beliebiger statischer Server)
node scripts/check-i18n.mjs # prüft, ob alle Sprachen vollständig sind
node scripts/check-links.mjs # prüft alle internen Links und Bilder
```

Keine Abhängigkeiten: nur Node.js ≥ 18. Für GitHub Pages: `BASE=/sauberlux-demo-/ SITE=https://landy75pt.github.io/sauberlux-demo- node src/build.mjs`.

## Aufbau

| Pfad | Inhalt |
| --- | --- |
| `src/content/de.mjs` (fr, it, en) | Alle Texte pro Sprache, gleiche Struktur |
| `src/content/legal.mjs` | Impressum & Datenschutz (Deutsch, massgebende Fassung) |
| `src/build.mjs` | Statischer Generator: Seiten, SEO, hreflang, schema.org, Sitemap |
| `src/assets/css/main.css` | Designsystem |
| `src/assets/js/main.js` | Animationen, Menü, Buchungs-Maquette, Formulare |
| `src/assets/img/` | Optimierte Bilder (WebP, mehrere Grössen) |
| `render.yaml` | Render Blueprint (statische Seite, gratis) |
| `.github/workflows/pages.yml` | Alternative: Veröffentlichung über GitHub Pages |

## Seiten

Home · Dienstleistungen · Unterhaltsreinigung · Reinigungsdienst (Umzugs-, Grund-, Eventreinigung) · Facility Management · Unternehmen · Team · Offene Stellen · Kontakt · **Online buchen** (Maquette) · **Shop DEIA** (bald) · **App My Sauberlux** (bald) · Impressum · Datenschutz.

## Probleme der aktuellen Website (sauberlux.ch)

Gefunden beim Durchgehen aller Seiten (Stand 2. Dezember 2026):

1. **Doppelte Inhalte auf «Reinigungsdienst»**: Umzugsreinigung, Grundreinigung und Eventreinigung erscheinen zweimal (einmal als H1, einmal als H3), mit leicht unterschiedlichen Texten.
2. **Falscher Kontakt-Link**: «Kontakt» im Menü führt auf `sauberlux-fm.webflow.io/homepage#kontakt` (Webflow-Testdomain) statt auf sauberlux.ch.
3. **Keine eigene Kontaktseite**: `/kontakt` liefert einen Fehler 404 (englische Fehlerseite).
4. **Verirrter Textblock**: Auf «Reinigungsdienst» steht unten ein Block «Unterhaltsreinigung – Ihr Partner für professionelle Reinigungslösungen», der zur falschen Seite gehört.
5. **Mehrere H1 pro Seite** (SEO): «Reinigungsdienst» hat 4 H1, «Unterhaltsreinigung» 2 (der Jobs-Block ist als H1 ausgezeichnet).
6. **Viermal derselbe Kundenkommentar** auf der Startseite, mit vier verschiedenen Namen – wirkt unglaubwürdig.
7. **Rechtschreibung**: «ß» in Bildbeschreibungen («weißem», «großen») statt Schweizer «ss»; «ür elektronische Zahlungen» (fehlendes F) in der Datenschutzerklärung; «eine rote Ava-T-Shirt».
8. **Uneinheitlicher Markenname**: abwechselnd «Sauberlux FM», «Sauberlux GmbH» und «Sauberlux» – auch in den Seitentiteln.
9. **Datenschutzerklärung veraltet**: erwähnt Gutscheine und Stripe-Zahlungen, die es auf der Website nicht gibt.
10. **Sitemap** enthält die interne Seite `/im-aufbau`.
11. **SEO-Lücken**: keine `canonical`-Links, kein `og:image`, keine hreflang-Angaben, Meta-Beschreibung des Impressums lautet nur «Impressum».
12. **Leere Bildbeschreibungen** (`alt=""`) bei vielen inhaltlichen Bildern; Logos ohne Namen.
13. **Fotos möglicherweise vertauscht**: Das Bild `Cristina_C.webp` ist bei «Cristina B.» eingebunden und umgekehrt. In der Demo ist die Zuordnung der aktuellen Website übernommen – bitte prüfen.
14. **Daniela** hat nur einen Platzhalter (Silhouette) – Foto fehlt.
15. **Uneinheitlicher Slug**: `/offene-stelle` (Einzahl) für eine Seite mit mehreren Stellen. Die Demo nutzt `/offene-stellen` und leitet die alte Adresse weiter.
16. **Langsame Technik**: 6 verschiedene Schriftfamilien im CSS, Webflow-Bibliotheken, Google-Fonts-Einbindung (Datenschutz).

## Was neu ist / verbessert wurde (und warum)

- **Kinoreife Startseite**: Vollbild-Foto mit langsamem Zoom, Überschrift Zeile für Zeile, Postleitzahl-Feld direkt im Hero → Besucher kommen in einem Klick zur Buchung.
- **Eigenes Designsystem**: Instrument Serif (Titel) + Manrope (Text), viel Weissraum, CI-Blau #0971b5 / #2ba8e0 mit tiefem Navy. Nur 2 Schriften, lokal gehostet (schneller, keine Daten an Google).
- **Bewegung mit Stil**: Wort-für-Wort-Einblendungen, Zähler, sanfte Seitenübergänge (View Transitions), Mikrointeraktionen auf Buttons und Karten. Alles ohne Bibliotheken, respektiert «Bewegung reduzieren».
- **Texte neu geschrieben**: kurz, sicher, warm, auf den Nutzen fokussiert (Zeit, Ruhe, makellose Räume, vertrautes Team). Duplikate entfernt.
- **Team im Mittelpunkt**: Einheitliche Porträts (gleicher Hintergrund, gleicher Bildausschnitt), Fotostreifen auf der Startseite, Filter nach Bereich auf der Teamseite.
- **Ein Wort vom Inhaber** auf der Unternehmensseite (Entwurf, bitte freigeben).
- **Keine Kundenkommentare und keine Kundenfotos** (auf Wunsch des Inhabers). Referenzen nur als Logos (Laufband auf der Startseite, Raster auf «Unternehmen»), mit Link zur Website der Kundschaft.
- **Keine Zahlen zur Teamgrösse** auf der Startseite (auf Wunsch des Inhabers).
- **Online-Buchung (Maquette)**: PLZ-Prüfung (Kanton Zürich), mind. 2 Stunden, Zeitblöcke, Preis live (CHF 38/h als Beispielwert), keine echte Zahlung.
- **DEIA Shop**: Produkte freigestellt (Hintergrund entfernt), Preise CHF 7.90 / 8.90, Knopf deaktiviert «Bald erhältlich», Benachrichtigung per E-Mail (Demo: nur lokal gespeichert).
- **App My Sauberlux**: Smartphone-Mock-up mit Plan für 2 Monate, Extrawünschen, Assistentin Elsa (Text/Sprache), Erinnerung am Vortag, Karte/TWINT; Store-Abzeichen «bald verfügbar».
- **Empfehlungsprogramm**: CHF 50 Rabatt auf einen Einsatz pro erfolgreicher Empfehlung; Formular mit Feld «Wer hat Sie empfohlen?».
- **Haftpflicht**: «Die Sauberlux ist haftpflichtversichert» – ohne Deckungssumme.
- **FAQ** auf jeder Leistungsseite (mit schema.org FAQPage).
- **SEO lokal Zürich**: eindeutige Titel und Beschreibungen in 4 Sprachen, `LocalBusiness`-Daten, `Service`, `JobPosting`, `Product`, hreflang, canonical, Sitemap mit Sprachvarianten.
- **Barrierefreiheit**: eine H1 pro Seite, «Zum Inhalt springen», Fokus-Stile, Bildbeschreibungen, Tastaturbedienung, ausreichende Kontraste.
- **Kontaktformular ohne Server**: öffnet das E-Mail-Programm mit vorausgefüllter Nachricht (Thema per Link vorauswählbar).
- **Datenschutzerklärung** neu für die tatsächlich eingesetzte Technik (keine Cookies, kein Tracking).

## Entscheidungen

| Thema | Entscheidung | Grund |
| --- | --- | --- |
| Technik | Eigener statischer Generator (Node, ohne Abhängigkeiten) | Maximal schnell, nichts zu installieren, einfach zu hosten |
| Sprachen | Gleiche URL-Struktur, Deutsch ohne Präfix (`/fr/…`, `/it/…`, `/en/…`) | Kurze deutsche Adressen, klare hreflang-Zuordnung |
| Rechtstexte | Nur auf Deutsch, in allen Sprachen mit Hinweis | Übliche Praxis, eine massgebende Fassung |
| DEIA-Preise | CHF 7.90 (Allzweck, Glas) / 8.90 (Fettlöser, Bad) beibehalten | Markenprodukte 1 L liegen in der Schweiz bei ca. CHF 5–15 pro Liter (z. B. Ajax Bad ca. CHF 9.20/l, Held Badreiniger ca. CHF 13.60/l); Diskonter ab CHF 1/l. Passt für «Premium, aber zugänglich». |
| Empfehlung | CHF 50 statt 50 % | Vorgabe des Inhabers |
| Kundenstimmen | Keine | Vorgabe des Inhabers |
| Hosting | Render (static) oder GitHub Pages | Beide gratis; Konfiguration für beide liegt bei |

## Vor dem echten Livegang

- [ ] Texte, insbesondere «Ein Wort vom Inhaber», freigeben
- [ ] UID-Nummer und Handelsregister-Angaben ins Impressum
- [ ] Datenschutzerklärung juristisch prüfen lassen (Hosting-Anbieter nennen)
- [ ] Foto von Daniela; Zuordnung Cristina B. / Cristina C. prüfen
- [ ] Echtes Kontaktformular (z. B. Formspree oder eigenes Backend) statt mailto
- [ ] Echte Online-Buchung (Kalender, Preise, Bestätigung per E-Mail/SMS) und Zahlung (Karte/TWINT)
- [ ] DEIA-Shop mit Zahlungsanbieter verbinden, sobald die Produkte verfügbar sind
- [ ] `noindex` entfernen, Demo-Hinweis entfernen, Domain sauberlux.ch umstellen, Weiterleitungen alter URLs einrichten
- [ ] Google Business Profile verknüpfen, Search Console einrichten

## Elsa – Begrüssungsvideo einsetzen

Elsa begrüsst die Kundschaft mit ihrem Porträt und dem Text. Ein echtes Video (z. B. mit HeyGen oder D-ID erstellt) wird automatisch verwendet, sobald es hier liegt:

- `src/assets/video/elsa-intro-de.mp4` (und `-fr`, `-it`, `-en`), oder eine Datei für alle Sprachen: `src/assets/video/elsa-intro.mp4`
- Format: MP4 (H.264 + AAC), quadratisch (z. B. 720×720), Gesicht mittig, max. ca. 5 MB, 15–25 Sekunden

Das Video spielt beim Öffnen von Elsa, mit Ton (Lautsprecher-Knopf zum Stummschalten), der Text läuft synchron darunter.
