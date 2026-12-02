/* Elsa – Wissensbasis (Reinigungstipps + Sauberlux-Infos).
   Jedes Thema: id, Schlüsselwörter pro Sprache (Kleinbuchstaben, Wortanfänge genügen),
   Antwort pro Sprache, passende Folgefragen (ids), optionale Links (Seiten-Schlüssel aus elsa.js).
   Wird von elsa.js geladen (window.ELSA_KB). */
window.ELSA_KB = {
  // Startfragen, die beim Öffnen gezeigt werden (ids)
  start: ['fenster', 'bio', 'kalk', 'schimmel', 'backofen', 'preis', 'team', 'umzug'],
  topics: [
    {
      id: 'fenster', links: ['book'], next: ['mikrofaser', 'fruehjahr', 'bio'],
      k: { de: ['fenster', 'scheibe', 'glas', 'streifen', 'storen', 'rahmen'] },
      q: { de: 'Wann putzt man Fenster am besten?' },
      a: { de: 'Am besten an einem bedeckten, trockenen Tag – nicht bei direkter Sonne. Sonst trocknet das Wasser zu schnell und es bleiben Streifen. Ideal ist es zweimal im Jahr: im Frühling, wenn die Pollen vorbei sind, und im Herbst vor dem Winter. Tipp: zuerst Rahmen und Fensterbank reinigen, dann das Glas mit lauwarmem Wasser, einem Spritzer Spülmittel und einem Abzieher – von oben nach unten, danach mit einem trockenen Mikrofasertuch nachpolieren.' },
    },
    {
      id: 'bio', links: ['shop'], next: ['essig', 'allergie', 'kalk'],
      k: { de: ['bio', 'öko', 'oeko', 'natürlich', 'natur', 'umwelt', 'chemie', 'nachhaltig', 'giftig'] },
      q: { de: 'Was bringen biologische Reinigungsmittel?' },
      a: { de: 'Biologische Reinigungsmittel sind leichter abbaubar, belasten Gewässer weniger und reizen Haut und Atemwege seltener – ein Vorteil für Familien mit Kindern, Haustieren oder Allergien. Für den Alltag reichen oft wenige Mittel: ein milder Allzweckreiniger, ein Kalklöser auf Zitronensäurebasis und Mikrofasertücher. Wichtig ist die richtige Dosierung: mehr Mittel reinigt nicht besser, sondern hinterlässt Rückstände. Unsere Teams setzen umweltschonende Produkte und ressourcensparende Abläufe als Standard ein.' },
    },
    {
      id: 'essig', links: [], next: ['kalk', 'parkett', 'bio'],
      k: { de: ['essig', 'zitrone', 'zitronensäure', 'natron', 'soda', 'hausmittel', 'backpulver'] },
      q: { de: 'Essig, Natron, Zitronensäure – was eignet sich wofür?' },
      a: { de: 'Zitronensäure löst Kalk zuverlässig und riecht neutral – ideal für Bad, Armaturen und Wasserkocher. Essig wirkt ähnlich, greift aber Gummidichtungen, Naturstein (Marmor, Granit), Fugen und Aluminium an. Natron bzw. Backpulver ist ein mildes Scheuermittel gegen Fett und Gerüche, z. B. im Backofen oder Kühlschrank. Nie Essig oder Zitronensäure mit Chlorreinigern mischen – dabei entstehen giftige Gase.' },
    },
    {
      id: 'kalk', links: [], next: ['essig', 'schimmel', 'bio'],
      k: { de: ['kalk', 'bad', 'dusche', 'armatur', 'wasserhahn', 'fliese', 'wc', 'toilette', 'glaswand', 'duschwand'] },
      q: { de: 'Wie bekomme ich Kalk im Bad in den Griff?' },
      a: { de: 'In der Region Zürich ist das Wasser eher hart, darum bildet sich schnell Kalk. Der beste Trick ist Vorbeugen: Glaswand und Armaturen nach dem Duschen kurz mit einem Abzieher oder Tuch trocknen – das dauert 30 Sekunden und spart viel Schrubben. Vorhandenen Kalk mit einem Kalklöser auf Zitronensäurebasis einsprühen, einige Minuten einwirken lassen, mit einem weichen Schwamm reinigen und gut nachspülen. Keine Scheuerpulver auf Chrom oder Glas – das zerkratzt die Oberfläche.' },
    },
    {
      id: 'schimmel', links: [], next: ['kalk', 'allergie', 'haeufigkeit'],
      k: { de: ['schimmel', 'feucht', 'lüften', 'lueften', 'fugen', 'schwarz', 'kondens', 'beschlagen'] },
      q: { de: 'Wie vermeide ich Schimmel?' },
      a: { de: 'Schimmel entsteht durch Feuchtigkeit. Am wirksamsten ist Stosslüften: zwei- bis dreimal am Tag 5–10 Minuten Fenster ganz öffnen, statt sie dauernd zu kippen. Nach dem Duschen und Kochen sofort lüften und nasse Flächen trocknen. Möbel mit etwas Abstand zur Aussenwand stellen. Kleine Flecken auf glatten Flächen lassen sich mit 70-prozentigem Alkohol behandeln; grössere Flächen oder Schimmel in der Wand sollte die Verwaltung bzw. eine Fachperson prüfen.' },
    },
    {
      id: 'backofen', links: ['oneoff'], next: ['kochfeld', 'essig', 'kuehlschrank'],
      k: { de: ['backofen', 'ofen', 'eingebrannt', 'blech', 'grill'] },
      q: { de: 'Wie reinige ich den Backofen ohne scharfe Chemie?' },
      a: { de: 'Eine Paste aus Natron und etwas Wasser auf die verschmutzten Stellen streichen (nicht auf die Heizstäbe) und über Nacht einwirken lassen. Am nächsten Tag mit einem feuchten Tuch und einem Kunststoffschaber abtragen, Reste mit etwas Essigwasser nachwischen. Bleche und Gitter in heissem Wasser mit Spülmittel einweichen. Tipp: Eingebranntes regelmässig nach dem Abkühlen abwischen – dann wird es nie hartnäckig.' },
    },
    {
      id: 'kochfeld', links: [], next: ['backofen', 'chromstahl', 'mikrofaser'],
      k: { de: ['ceran', 'kochfeld', 'herd', 'induktion', 'glaskeramik'] },
      q: { de: 'Wie bleibt das Ceran-Kochfeld sauber?' },
      a: { de: 'Übergekochtes am besten sofort mit einem Glaskeramik-Schaber entfernen, solange es noch weich ist – vor allem Zucker, der sonst die Oberfläche beschädigen kann. Danach mit einem feuchten Mikrofasertuch und wenig Spülmittel wischen und trocken nachreiben. Für Kalkränder eignet sich ein spezieller Kochfeldreiniger oder etwas Zitronensäure. Keine kratzenden Schwämme verwenden.' },
    },
    {
      id: 'chromstahl', links: [], next: ['kochfeld', 'mikrofaser', 'kalk'],
      k: { de: ['chromstahl', 'edelstahl', 'inox', 'chrom', 'kühlschranktür', 'fingerabdr', 'dampfabzug'] },
      q: { de: 'Wie pflege ich Chromstahl ohne Streifen?' },
      a: { de: 'Chromstahl immer in Richtung des Schliffs wischen – mit einem feuchten Mikrofasertuch und einem Tropfen Spülmittel. Danach mit einem trockenen Tuch nachpolieren. Gegen Fingerabdrücke hilft ein Hauch Pflegeöl oder spezieller Edelstahlpfleger. Keine chlorhaltigen Mittel und keine Scheuerschwämme verwenden.' },
    },
    {
      id: 'mikrofaser', links: [], next: ['fenster', 'bio', 'parkett'],
      k: { de: ['mikrofaser', 'tuch', 'tücher', 'lappen', 'farbe', 'farbsystem', 'waschen'] },
      q: { de: 'Was ist das Geheimnis guter Putztücher?' },
      a: { de: 'Gute Mikrofasertücher reinigen viele Flächen schon mit Wasser allein. Profis arbeiten mit Farben, damit sich keine Keime verschleppen: zum Beispiel Rot für WC, Gelb für Bad und Lavabo, Blau für Möbel und Oberflächen, Grün für die Küche. Tücher bei 60 °C waschen, ohne Weichspüler – der verklebt die Fasern – und nicht im Tumbler bei hoher Temperatur trocknen.' },
    },
    {
      id: 'parkett', links: [], next: ['teppich', 'mikrofaser', 'haustiere'],
      k: { de: ['parkett', 'holzboden', 'boden', 'laminat', 'naturstein', 'marmor', 'platten', 'wischen'] },
      q: { de: 'Wie reinige ich Parkett und Naturstein richtig?' },
      a: { de: 'Parkett und Laminat nur nebelfeucht wischen, nie nass – stehendes Wasser lässt das Holz quellen. Ein pH-neutraler Bodenreiniger genügt; geöltes Parkett braucht gelegentlich ein Pflegeöl. Naturstein wie Marmor oder Kalkstein verträgt keine Säuren (kein Essig, keine Zitronensäure) – dafür gibt es milde Steinseife. Vorher immer saugen, damit Sand die Oberfläche nicht zerkratzt.' },
    },
    {
      id: 'teppich', links: [], next: ['parkett', 'haustiere', 'allergie'],
      k: { de: ['teppich', 'fleck', 'rotwein', 'kaffee', 'sofa', 'polster', 'textil'] },
      q: { de: 'Was tun bei Flecken auf Teppich oder Sofa?' },
      a: { de: 'Schnell handeln und tupfen, nicht reiben – sonst wird der Fleck grösser. Mit kaltem Wasser arbeiten (warmes Wasser fixiert Eiweiss- und Blutflecken), von aussen nach innen. Bei Rotwein oder Kaffee hilft oft Mineralwasser oder ein wenig mildes Spülmittel. Jedes Mittel zuerst an einer unauffälligen Stelle testen. Bei Seide, Wolle oder hartnäckigen Flecken lieber eine Fachreinigung beiziehen.' },
    },
    {
      id: 'allergie', links: [], next: ['matratze', 'haustiere', 'bio'],
      k: { de: ['allergie', 'staub', 'milben', 'pollen', 'asthma', 'heuschnupfen'] },
      q: { de: 'Tipps für Allergiker beim Putzen?' },
      a: { de: 'Staub feucht statt trocken wischen, damit er nicht aufgewirbelt wird. Ein Staubsauger mit HEPA-Filter hält auch feine Partikel zurück. Bettwäsche wöchentlich bei 60 °C waschen, Plüsch und Stoffe reduzieren und während der Pollensaison am besten früh morgens oder spät abends kurz lüften. Duftfreie, milde Reinigungsmittel reizen die Atemwege weniger.' },
    },
    {
      id: 'matratze', links: [], next: ['allergie', 'teppich', 'haeufigkeit'],
      k: { de: ['matratze', 'bett', 'kissen', 'duvet', 'decke'] },
      q: { de: 'Wie reinige ich eine Matratze?' },
      a: { de: 'Die Matratze alle paar Monate gründlich absaugen und dabei wenden bzw. drehen. Gegen Gerüche dünn Natron aufstreuen, einige Stunden einwirken lassen und wieder absaugen. Flecken nur tupfen und wenig Feuchtigkeit verwenden, damit nichts ins Innere zieht. Ein waschbarer Matratzenschoner erspart viel Arbeit.' },
    },
    {
      id: 'haustiere', links: [], next: ['allergie', 'teppich', 'parkett'],
      k: { de: ['haustier', 'hund', 'katze', 'tierhaar', 'haare', 'fell'] },
      q: { de: 'Was hilft gegen Tierhaare?' },
      a: { de: 'Auf Polstern und Kleidung wirkt ein leicht feuchter Gummihandschuh oder eine Fusselrolle Wunder. Beim Staubsaugen eine Turbobürste verwenden und lieber öfter kurz als selten lange saugen. Regelmässiges Bürsten des Tieres – am besten draussen – reduziert die Haare im Haus deutlich. Decken auf Sofa und Lieblingsplätzen lassen sich einfach waschen.' },
    },
    {
      id: 'kuehlschrank', links: [], next: ['backofen', 'essig', 'haeufigkeit'],
      k: { de: ['kühlschrank', 'kuehlschrank', 'geruch', 'gefrier', 'abtauen'] },
      q: { de: 'Wie bleibt der Kühlschrank frisch?' },
      a: { de: 'Einmal im Monat ausräumen, Abgelaufenes entsorgen und mit lauwarmem Wasser und etwas Spülmittel oder Essigwasser auswischen – auch die Dichtungen. Gegen Gerüche hilft eine offene Schale mit Natron. Das Gefrierfach abtauen, sobald sich mehr als einige Millimeter Eis gebildet haben; das spart auch Strom.' },
    },
    {
      id: 'fruehjahr', links: ['oneoff', 'book'], next: ['fenster', 'matratze', 'teppich'],
      k: { de: ['frühling', 'fruehling', 'frühjahr', 'frühjahrsputz', 'grundreinigung', 'grossputz', 'checkliste'] },
      q: { de: 'Was gehört zum Frühjahrsputz?' },
      a: { de: 'Eine bewährte Reihenfolge: von oben nach unten und von hinten nach vorne. Dazu gehören Fenster mit Rahmen und Storen, Lampen und Schalter, Schränke innen, Backofen und Kühlschrank, Heizkörper, Matratzen absaugen, Vorhänge waschen und zum Schluss die Böden. Am besten Raum für Raum vorgehen statt alles gleichzeitig. Wenn Ihnen die Zeit fehlt: Das ist genau unsere Grundreinigung.' },
    },
    {
      id: 'haeufigkeit', links: ['maintenance'], next: ['fruehjahr', 'team', 'preis'],
      k: { de: ['wie oft', 'häufig', 'haeufig', 'rhythmus', 'regelmässig', 'wöchentlich', 'plan', 'putzplan'] },
      q: { de: 'Wie oft sollte man was reinigen?' },
      a: { de: 'Eine gute Faustregel: Küche und Bad wöchentlich gründlich, Arbeitsflächen und Lavabos täglich kurz abwischen. Böden je nach Haushalt wöchentlich, mit Kindern oder Haustieren öfter. Bettwäsche alle ein bis zwei Wochen, Kühlschrank monatlich, Fenster zwei- bis viermal im Jahr, Backofen nach Bedarf. Mit einer regelmässigen Unterhaltsreinigung übernimmt Ihr festes Team diesen Rhythmus für Sie.' },
    },
    {
      id: 'umzug', links: ['oneoff', 'contact'], next: ['fenster', 'backofen', 'kalk'],
      k: { de: ['umzug', 'zügeln', 'zuegeln', 'auszug', 'abnahme', 'übergabe', 'wohnungsabgabe', 'endreinigung'] },
      q: { de: 'Was wird bei der Wohnungsabgabe geprüft?' },
      a: { de: 'Bei der Abnahme schaut die Verwaltung besonders auf: Backofen und Bleche, Dampfabzug und Filter, Kühlschrank, Kalk in Bad und Küche, Fenster mit Rahmen und Storen, Einbauschränke innen, Heizkörper, Lichtschalter und Steckdosen sowie Balkon und Keller. Planen Sie die Reinigung erst nach dem Auszug der Möbel ein. Unsere Umzugsreinigung ist übergabefertig nach den Abnahmestandards der Verwaltung – melden Sie sich, sobald Ihr Termin feststeht.' },
    },
    {
      id: 'desinfektion', links: [], next: ['bio', 'mikrofaser', 'allergie'],
      k: { de: ['desinfekt', 'keime', 'bakterien', 'viren', 'hygiene', 'chlor'] },
      q: { de: 'Braucht man im Haushalt Desinfektionsmittel?' },
      a: { de: 'In einem normalen Haushalt meistens nicht: Gründliches Reinigen mit Wasser, einem milden Reiniger und sauberen Tüchern entfernt die allermeisten Keime. Desinfektion ist sinnvoll bei Krankheit im Haushalt, für Praxen oder bei sehr empfindlichen Personen. Desinfektionsmittel nie mischen und nach Anleitung einwirken lassen. In Praxen arbeiten wir nach den dort geltenden Hygienevorgaben.' },
    },
    // ---- Sauberlux ----
    {
      id: 'preis', links: ['book', 'contact'], next: ['team', 'haeufigkeit', 'empfehlung'],
      k: { de: ['preis', 'kost', 'tarif', 'chf', 'franken', 'teuer', 'günstig', 'offerte', 'angebot'] },
      q: { de: 'Was kostet eine Reinigung?' },
      a: { de: 'Eine einmalige Reinigung planen Sie online ab 2 Stunden – als Beispielpreis rechnen wir mit CHF 38 pro Stunde, den genauen Preis sehen Sie sofort bei der Buchung. Für regelmässige Reinigung, Umzug oder Facility Management erstellen wir Ihnen gerne eine unverbindliche Offerte, die genau zu Ihren Räumen passt.' },
    },
    {
      id: 'team', links: ['team'], next: ['preis', 'versicherung', 'haeufigkeit'],
      k: { de: ['team', 'gleich', 'personal', 'mitarbeit', 'wer kommt', 'vertrauen', 'schlüssel'] },
      q: { de: 'Kommt immer das gleiche Team?' },
      a: { de: 'Ja – bei Sauberlux kommt immer Ihr festes Team, fest angestellt und eingespielt. Wir arbeiten in Zweierteams, und Sie haben eine feste Ansprechperson. So kennt das Team Ihre Räume, Ihre Wünsche und die kleinen Details.' },
    },
    {
      id: 'versicherung', links: [], next: ['team', 'preis', 'bio'],
      k: { de: ['versich', 'haftpflicht', 'schaden', 'kaputt'] },
      q: { de: 'Ist Sauberlux versichert?' },
      a: { de: 'Ja, die Sauberlux ist haftpflichtversichert. Sollte doch einmal etwas passieren, sind Sie geschützt.' },
    },
    {
      id: 'deia', links: ['shop'], next: ['bio', 'kalk', 'fenster'],
      k: { de: ['deia', 'shop', 'produkt', 'kaufen', 'spray'] },
      q: { de: 'Was ist DEIA?' },
      a: { de: 'DEIA ist unsere eigene, in der Schweiz eingetragene Marke: Allzweckreiniger und Glasreiniger (je CHF 7.90), Fettlöser und Badreiniger (je CHF 8.90), jeweils 1 Liter. Die Produkte sind bald erhältlich – im Shop können Sie sich benachrichtigen lassen.' },
    },
    {
      id: 'app', links: ['app'], next: ['team', 'preis', 'deia'],
      k: { de: ['app', 'handy', 'iphone', 'android', 'twint', 'erinnerung'] },
      q: { de: 'Was kann die App My Sauberlux?' },
      a: { de: 'Bald gibt es die App «My Sauberlux»: Ihr Reinigungsplan für 2 Monate, Extrawünsche per Nachricht, ich als Assistentin, eine Erinnerung am Vortag und Bezahlen mit Karte oder TWINT.' },
    },
    {
      id: 'empfehlung', links: ['contact'], next: ['preis', 'team', 'app'],
      k: { de: ['empfehl', 'freund', 'nachbar', 'rabatt', 'gutschein'] },
      q: { de: 'Gibt es einen Rabatt für Empfehlungen?' },
      a: { de: 'Ja: Wird eine Person, die Sie empfohlen haben, Kundin oder Kunde bei uns, erhalten Sie CHF 50 Rabatt auf einen Ihrer nächsten Einsätze. Die neue Kundschaft nennt bei der Anfrage einfach Ihren Namen.' },
    },
    {
      id: 'fm', links: ['fm', 'contact'], next: ['haeufigkeit', 'team', 'preis'],
      k: { de: ['facility', 'hauswart', 'treppenhaus', 'garten', 'winterdienst', 'schnee', 'liegenschaft', 'verwaltung'] },
      q: { de: 'Was umfasst Ihr Facility Management?' },
      a: { de: 'Wir übernehmen Hauswartung, Treppenhausreinigung, Kleinreparaturen sowie Garten und Winterdienst – alles über eine feste Ansprechperson, die Ihre Liegenschaft kennt.' },
    },
    {
      id: 'jobs', links: ['jobs'], next: ['team', 'app', 'deia'],
      k: { de: ['job', 'stelle', 'arbeit', 'bewerb', 'lohn', 'karriere'] },
      q: { de: 'Sucht Sauberlux Mitarbeitende?' },
      a: { de: 'Ja, wir suchen eine Hauswartin oder einen Hauswart sowie Reinigungskräfte für Privathaushalte und für Büros. Initiativbewerbungen sind jederzeit willkommen – alle Infos finden Sie unter «Offene Stellen».' },
    },
    {
      id: 'region', links: ['book'], next: ['preis', 'team', 'umzug'],
      k: { de: ['region', 'gebiet', 'zürich', 'zurich', 'plz', 'postleitzahl', 'kommen sie', 'winterthur', 'uster'] },
      q: { de: 'In welcher Region sind Sie tätig?' },
      a: { de: 'Wir sind in der Region Zürich unterwegs. Bei der Online-Buchung sehen Sie nach Eingabe Ihrer Postleitzahl sofort, ob wir zu Ihnen kommen.' },
    },
  ],
  fallback: {
    de: 'Dazu habe ich leider noch keine genaue Antwort. Fragen Sie mich gern zu Reinigungstipps – zum Beispiel Fenster, Kalk, Schimmel, Backofen, Parkett, Flecken oder biologische Mittel – oder zu unseren Leistungen. Für Ihr persönliches Anliegen ist unser Team unter 044 350 21 13 für Sie da.',
  },
  more: { de: 'Das könnte Sie auch interessieren:' },
};
