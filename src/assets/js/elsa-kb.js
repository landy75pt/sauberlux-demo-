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
      k: {
        de: ['fenster', 'scheibe', 'glas', 'streifen', 'storen', 'rahmen'],
        fr: ['fenêtre', 'fenetre', 'vitre', 'carreau', 'vitrage', 'traces', 'store', 'cadre'],
        it: ['finestr', 'vetri', 'vetro', 'cristall', 'aloni', 'strisc', 'tapparell', 'telai'],
        en: ['window', 'glass', 'pane', 'streak', 'blinds', 'frame', 'glazing'],
      },
      q: {
        de: 'Wann putzt man Fenster am besten?',
        fr: 'Quand vaut-il mieux nettoyer les fenêtres ?',
        it: 'Quando è meglio pulire le finestre?',
        en: 'When is the best time to clean windows?',
      },
      a: {
        de: 'Am besten an einem bedeckten, trockenen Tag – nicht bei direkter Sonne. Sonst trocknet das Wasser zu schnell und es bleiben Streifen. Ideal ist es zweimal im Jahr: im Frühling, wenn die Pollen vorbei sind, und im Herbst vor dem Winter. Tipp: zuerst Rahmen und Fensterbank reinigen, dann das Glas mit lauwarmem Wasser, einem Spritzer Spülmittel und einem Abzieher – von oben nach unten, danach mit einem trockenen Mikrofasertuch nachpolieren.',
        fr: 'Idéalement par une journée couverte et sèche – pas en plein soleil. Sinon, l’eau sèche trop vite et laisse des traces. L’idéal, c’est deux fois par an : au printemps, une fois les pollens passés, et en automne avant l’hiver. Astuce : nettoyez d’abord les cadres et le rebord de fenêtre, puis la vitre avec de l’eau tiède, une goutte de liquide vaisselle et une raclette – de haut en bas – et lustrez ensuite avec un chiffon microfibre sec.',
        it: 'L’ideale è una giornata nuvolosa e asciutta – non con il sole diretto. Altrimenti l’acqua asciuga troppo in fretta e restano aloni. Meglio due volte all’anno: in primavera, quando i pollini sono passati, e in autunno prima dell’inverno. Consiglio: pulite prima telai e davanzale, poi il vetro con acqua tiepida, una goccia di detersivo per piatti e un tergivetro – dall’alto verso il basso – e infine lucidate con un panno in microfibra asciutto.',
        en: 'Ideally on an overcast, dry day – not in direct sunlight. Otherwise the water dries too quickly and leaves streaks. Twice a year is ideal: in spring, once the pollen season is over, and in autumn before winter. Tip: clean the frames and windowsill first, then the glass with lukewarm water, a drop of washing-up liquid and a squeegee – from top to bottom – and finish by polishing with a dry microfibre cloth.',
      },
    },
    {
      id: 'bio', links: ['shop'], next: ['essig', 'allergie', 'kalk'],
      k: {
        de: ['bio', 'öko', 'oeko', 'natürlich', 'natur', 'umwelt', 'chemie', 'nachhaltig', 'giftig'],
        fr: ['bio', 'écolo', 'ecolo', 'naturel', 'environnement', 'chimi', 'durable', 'toxique', 'respectueux'],
        it: ['bio', 'ecolog', 'natural', 'ambient', 'chimic', 'sostenibil', 'tossic', 'green'],
        en: ['bio', 'organic', 'eco-friendly', 'eco-', 'eco friendly', 'ecolog', 'natural', 'environment', 'chemical', 'sustainab', 'toxic', 'green'],
      },
      q: {
        de: 'Was bringen biologische Reinigungsmittel?',
        fr: 'Quels sont les avantages des produits de nettoyage bio ?',
        it: 'Cosa offrono i detergenti biologici?',
        en: 'What are the benefits of eco-friendly cleaning products?',
      },
      a: {
        de: 'Biologische Reinigungsmittel sind leichter abbaubar, belasten Gewässer weniger und reizen Haut und Atemwege seltener – ein Vorteil für Familien mit Kindern, Haustieren oder Allergien. Für den Alltag reichen oft wenige Mittel: ein milder Allzweckreiniger, ein Kalklöser auf Zitronensäurebasis und Mikrofasertücher. Wichtig ist die richtige Dosierung: mehr Mittel reinigt nicht besser, sondern hinterlässt Rückstände. Unsere Teams setzen umweltschonende Produkte und ressourcensparende Abläufe als Standard ein.',
        fr: 'Les produits de nettoyage biologiques se dégradent plus facilement, polluent moins les eaux et irritent plus rarement la peau et les voies respiratoires – un atout pour les familles avec enfants, animaux ou allergies. Au quotidien, quelques produits suffisent souvent : un nettoyant multi-usage doux, un détartrant à base d’acide citrique et des chiffons microfibre. Le bon dosage est essentiel : plus de produit ne nettoie pas mieux, mais laisse des résidus. Nos équipes utilisent par défaut des produits respectueux de l’environnement et des méthodes économes en ressources.',
        it: 'I detergenti biologici si degradano più facilmente, inquinano meno le acque e irritano più di rado pelle e vie respiratorie – un vantaggio per famiglie con bambini, animali o allergie. Nella vita di tutti i giorni bastano spesso pochi prodotti: un detergente multiuso delicato, un anticalcare a base di acido citrico e panni in microfibra. Importante è il giusto dosaggio: più prodotto non pulisce meglio, ma lascia residui. I nostri team utilizzano di regola prodotti ecologici e procedure che risparmiano risorse.',
        en: 'Organic cleaning products break down more easily, pollute water less and are less likely to irritate skin and airways – a plus for families with children, pets or allergies. For everyday use, a few products are often enough: a mild all-purpose cleaner, a citric-acid-based descaler and microfibre cloths. The right dose matters: more product doesn’t clean better, it just leaves residue. Our teams use eco-friendly products and resource-saving routines as standard.',
      },
    },
    {
      id: 'essig', links: [], next: ['kalk', 'parkett', 'bio'],
      k: {
        de: ['essig', 'zitrone', 'zitronensäure', 'natron', 'soda', 'hausmittel', 'backpulver'],
        fr: ['vinaigre', 'citron', 'acide citrique', 'bicarbonate', 'soude', 'grand-mère', 'grand-mere', 'levure chimique', 'remède', 'remede'],
        it: ['aceto', 'limone', 'acido citrico', 'bicarbonato', 'soda', 'rimedi', 'della nonna', 'lievito'],
        en: ['vinegar', 'lemon', 'citric', 'baking soda', 'bicarbonate', 'soda', 'home remed', 'baking powder', 'natural remed'],
      },
      q: {
        de: 'Essig, Natron, Zitronensäure – was eignet sich wofür?',
        fr: 'Vinaigre, bicarbonate, acide citrique – lequel pour quoi ?',
        it: 'Aceto, bicarbonato, acido citrico – cosa usare per cosa?',
        en: 'Vinegar, baking soda, citric acid – what works for what?',
      },
      a: {
        de: 'Zitronensäure löst Kalk zuverlässig und riecht neutral – ideal für Bad, Armaturen und Wasserkocher. Essig wirkt ähnlich, greift aber Gummidichtungen, Naturstein (Marmor, Granit), Fugen und Aluminium an. Natron bzw. Backpulver ist ein mildes Scheuermittel gegen Fett und Gerüche, z. B. im Backofen oder Kühlschrank. Nie Essig oder Zitronensäure mit Chlorreinigern mischen – dabei entstehen giftige Gase.',
        fr: 'L’acide citrique dissout le calcaire de façon fiable et n’a pas d’odeur – idéal pour la salle de bain, la robinetterie et la bouilloire. Le vinaigre agit de manière similaire, mais attaque les joints en caoutchouc, la pierre naturelle (marbre, granit), les joints de carrelage et l’aluminium. Le bicarbonate ou la levure chimique est un abrasif doux contre la graisse et les odeurs, par ex. dans le four ou le réfrigérateur. Ne mélangez jamais vinaigre ou acide citrique avec des produits chlorés – cela dégage des gaz toxiques.',
        it: 'L’acido citrico scioglie il calcare in modo affidabile e ha un odore neutro – ideale per bagno, rubinetteria e bollitore. L’aceto agisce in modo simile, ma intacca le guarnizioni in gomma, la pietra naturale (marmo, granito), le fughe e l’alluminio. Il bicarbonato o il lievito in polvere è un abrasivo delicato contro grasso e odori, ad es. nel forno o nel frigorifero. Non mescolate mai aceto o acido citrico con detergenti al cloro – si formano gas tossici.',
        en: 'Citric acid reliably dissolves limescale and has a neutral smell – ideal for the bathroom, taps and kettle. Vinegar works in a similar way but attacks rubber seals, natural stone (marble, granite), grout and aluminium. Baking soda or baking powder is a mild scouring agent against grease and odours, e.g. in the oven or fridge. Never mix vinegar or citric acid with chlorine-based cleaners – this releases toxic gases.',
      },
    },
    {
      id: 'kalk', links: [], next: ['essig', 'schimmel', 'bio'],
      k: {
        de: ['kalk', 'bad', 'dusche', 'armatur', 'wasserhahn', 'fliese', 'wc', 'toilette', 'glaswand', 'duschwand'],
        fr: ['calcaire', 'tartre', 'salle de bain', 'douche', 'robinet', 'carrelage', 'wc', 'toilette', 'paroi', 'détartr', 'detartr'],
        it: ['calcare', 'bagno', 'doccia', 'rubinett', 'piastrell', 'wc', 'gabinett', 'box doccia', 'parete', 'anticalcare'],
        en: ['limescale', 'scale', 'lime', 'bathroom', 'shower', 'tap', 'faucet', 'tile', 'toilet', 'hard water'],
      },
      q: {
        de: 'Wie bekomme ich Kalk im Bad in den Griff?',
        fr: 'Comment venir à bout du calcaire dans la salle de bain ?',
        it: 'Come tengo sotto controllo il calcare in bagno?',
        en: 'How do I deal with limescale in the bathroom?',
      },
      a: {
        de: 'In der Region Zürich ist das Wasser eher hart, darum bildet sich schnell Kalk. Der beste Trick ist Vorbeugen: Glaswand und Armaturen nach dem Duschen kurz mit einem Abzieher oder Tuch trocknen – das dauert 30 Sekunden und spart viel Schrubben. Vorhandenen Kalk mit einem Kalklöser auf Zitronensäurebasis einsprühen, einige Minuten einwirken lassen, mit einem weichen Schwamm reinigen und gut nachspülen. Keine Scheuerpulver auf Chrom oder Glas – das zerkratzt die Oberfläche.',
        fr: 'Dans la région de Zurich, l’eau est plutôt dure, c’est pourquoi le calcaire se forme vite. La meilleure astuce, c’est la prévention : après la douche, séchez rapidement la paroi vitrée et la robinetterie avec une raclette ou un chiffon – cela prend 30 secondes et évite de beaucoup frotter. Vaporisez le calcaire existant avec un détartrant à base d’acide citrique, laissez agir quelques minutes, nettoyez avec une éponge douce et rincez bien. Pas de poudre à récurer sur le chrome ou le verre – cela raye la surface.',
        it: 'Nella regione di Zurigo l’acqua è piuttosto dura, per questo il calcare si forma in fretta. Il trucco migliore è prevenire: dopo la doccia asciugate brevemente parete di vetro e rubinetteria con un tergivetro o un panno – ci vogliono 30 secondi e si risparmia molta fatica. Spruzzate il calcare esistente con un anticalcare a base di acido citrico, lasciate agire qualche minuto, pulite con una spugna morbida e risciacquate bene. Niente polveri abrasive su cromo o vetro – graffiano la superficie.',
        en: 'In the Zurich region the water is fairly hard, so limescale builds up quickly. The best trick is prevention: after showering, quickly dry the glass screen and taps with a squeegee or cloth – it takes 30 seconds and saves a lot of scrubbing. Spray existing limescale with a citric-acid-based descaler, leave it for a few minutes, clean with a soft sponge and rinse well. No scouring powder on chrome or glass – it scratches the surface.',
      },
    },
    {
      id: 'schimmel', links: [], next: ['kalk', 'allergie', 'haeufigkeit'],
      k: {
        de: ['schimmel', 'feucht', 'lüften', 'lueften', 'fugen', 'schwarz', 'kondens', 'beschlagen'],
        fr: ['moisi', 'humid', 'aérer', 'aerer', 'aération', 'aeration', 'joints noirs', 'condensation', 'buée', 'buee'],
        it: ['muffa', 'umid', 'arieggi', 'aerare', 'fughe', 'macchie nere', 'condensa', 'appannat'],
        en: ['mould', 'mold', 'damp', 'humid', 'ventilat', 'air out', 'airing', 'black spot', 'condensation', 'mildew'],
      },
      q: {
        de: 'Wie vermeide ich Schimmel?',
        fr: 'Comment éviter la moisissure ?',
        it: 'Come evito la muffa?',
        en: 'How do I prevent mould?',
      },
      a: {
        de: 'Schimmel entsteht durch Feuchtigkeit. Am wirksamsten ist Stosslüften: zwei- bis dreimal am Tag 5–10 Minuten Fenster ganz öffnen, statt sie dauernd zu kippen. Nach dem Duschen und Kochen sofort lüften und nasse Flächen trocknen. Möbel mit etwas Abstand zur Aussenwand stellen. Kleine Flecken auf glatten Flächen lassen sich mit 70-prozentigem Alkohol behandeln; grössere Flächen oder Schimmel in der Wand sollte die Verwaltung bzw. eine Fachperson prüfen.',
        fr: 'La moisissure est due à l’humidité. Le plus efficace est d’aérer en grand : deux à trois fois par jour, ouvrez entièrement les fenêtres pendant 5 à 10 minutes, plutôt que de les laisser en permanence en oscillo-battant. Aérez tout de suite après la douche et la cuisine, et séchez les surfaces mouillées. Placez les meubles un peu à distance des murs extérieurs. Les petites taches sur des surfaces lisses se traitent avec de l’alcool à 70 % ; les grandes surfaces ou la moisissure dans le mur doivent être contrôlées par la gérance ou un spécialiste.',
        it: 'La muffa nasce dall’umidità. La cosa più efficace è arieggiare a fondo: due o tre volte al giorno aprite completamente le finestre per 5–10 minuti, invece di tenerle sempre a ribalta. Arieggiate subito dopo la doccia e dopo aver cucinato e asciugate le superfici bagnate. Tenete i mobili un po’ distanti dalle pareti esterne. Le piccole macchie su superfici lisce si possono trattare con alcol al 70 %; superfici più grandi o muffa nel muro dovrebbero essere controllate dall’amministrazione o da uno specialista.',
        en: 'Mould is caused by moisture. The most effective remedy is airing thoroughly: open the windows fully for 5–10 minutes two or three times a day instead of leaving them tilted all the time. Air the room right after showering and cooking, and dry wet surfaces. Place furniture slightly away from exterior walls. Small spots on smooth surfaces can be treated with 70% alcohol; larger areas or mould inside the wall should be checked by the property management or a specialist.',
      },
    },
    {
      id: 'backofen', links: ['oneoff'], next: ['kochfeld', 'essig', 'kuehlschrank'],
      k: {
        de: ['backofen', 'ofen', 'eingebrannt', 'blech', 'grill'],
        fr: ['four', 'le four', 'du four', 'brûlé', 'brule', 'incrust', 'carbonis', 'tôle', 'grill'],
        it: ['forno', 'bruciat', 'incrostat', 'teglia', 'teglie', 'griglia', 'grill'],
        en: ['oven', 'the oven', 'burnt', 'baked-on', 'baked on', 'baking tray', 'oven rack', 'grill', 'grime'],
      },
      q: {
        de: 'Wie reinige ich den Backofen ohne scharfe Chemie?',
        fr: 'Comment nettoyer le four sans produits agressifs ?',
        it: 'Come pulisco il forno senza prodotti aggressivi?',
        en: 'How do I clean the oven without harsh chemicals?',
      },
      a: {
        de: 'Eine Paste aus Natron und etwas Wasser auf die verschmutzten Stellen streichen (nicht auf die Heizstäbe) und über Nacht einwirken lassen. Am nächsten Tag mit einem feuchten Tuch und einem Kunststoffschaber abtragen, Reste mit etwas Essigwasser nachwischen. Bleche und Gitter in heissem Wasser mit Spülmittel einweichen. Tipp: Eingebranntes regelmässig nach dem Abkühlen abwischen – dann wird es nie hartnäckig.',
        fr: 'Étalez une pâte de bicarbonate et d’un peu d’eau sur les zones sales (pas sur les résistances) et laissez agir toute la nuit. Le lendemain, retirez-la avec un chiffon humide et une spatule en plastique, puis essuyez les restes avec un peu d’eau vinaigrée. Faites tremper plaques et grilles dans de l’eau chaude avec du liquide vaisselle. Astuce : essuyez régulièrement les salissures cuites une fois le four refroidi – ainsi, elles ne s’incrustent jamais.',
        it: 'Stendete una pasta di bicarbonato e un po’ d’acqua sulle parti sporche (non sulle resistenze) e lasciate agire tutta la notte. Il giorno dopo rimuovetela con un panno umido e una spatola di plastica e ripassate i residui con un po’ d’acqua e aceto. Mettete in ammollo teglie e griglie in acqua calda con detersivo per piatti. Consiglio: togliete regolarmente lo sporco bruciato quando il forno si è raffreddato – così non diventa mai ostinato.',
        en: 'Spread a paste of baking soda and a little water on the dirty areas (not on the heating elements) and leave it overnight. The next day, remove it with a damp cloth and a plastic scraper, then wipe off any residue with a little diluted vinegar. Soak trays and racks in hot water with washing-up liquid. Tip: wipe away baked-on spills regularly once the oven has cooled – then they never become stubborn.',
      },
    },
    {
      id: 'kochfeld', links: [], next: ['backofen', 'chromstahl', 'mikrofaser'],
      k: {
        de: ['ceran', 'kochfeld', 'herd', 'induktion', 'glaskeramik'],
        fr: ['vitrocéram', 'vitroceram', 'plaque de cuisson', 'plaques de cuisson', 'table de cuisson', 'cuisinière', 'cuisiniere', 'induction', 'ceran'],
        it: ['vetroceram', 'piano cottura', 'piano di cottura', 'piano in vetro', 'fornell', 'induzione', 'ceran'],
        en: ['ceran', 'hob', 'cooktop', 'stovetop', 'stove', 'induction', 'glass ceramic', 'glass-ceramic', 'ceramic'],
      },
      q: {
        de: 'Wie bleibt das Ceran-Kochfeld sauber?',
        fr: 'Comment garder la plaque vitrocéramique propre ?',
        it: 'Come si mantiene pulito il piano in vetroceramica?',
        en: 'How do I keep a ceramic hob clean?',
      },
      a: {
        de: 'Übergekochtes am besten sofort mit einem Glaskeramik-Schaber entfernen, solange es noch weich ist – vor allem Zucker, der sonst die Oberfläche beschädigen kann. Danach mit einem feuchten Mikrofasertuch und wenig Spülmittel wischen und trocken nachreiben. Für Kalkränder eignet sich ein spezieller Kochfeldreiniger oder etwas Zitronensäure. Keine kratzenden Schwämme verwenden.',
        fr: 'Le mieux est d’enlever immédiatement ce qui a débordé avec un grattoir pour vitrocéramique, tant que c’est encore mou – surtout le sucre, qui peut sinon abîmer la surface. Essuyez ensuite avec un chiffon microfibre humide et un peu de liquide vaisselle, puis séchez. Pour les traces de calcaire, un nettoyant spécial pour plaques de cuisson ou un peu d’acide citrique convient. N’utilisez pas d’éponges qui rayent.',
        it: 'Quello che trabocca va tolto subito con un raschietto per vetroceramica, finché è ancora morbido – soprattutto lo zucchero, che altrimenti può danneggiare la superficie. Poi passate un panno in microfibra umido con poco detersivo per piatti e asciugate. Per gli aloni di calcare va bene un detergente specifico per piani cottura o un po’ di acido citrico. Non usate spugne abrasive.',
        en: 'Remove spills straight away with a ceramic hob scraper while they’re still soft – especially sugar, which can otherwise damage the surface. Then wipe with a damp microfibre cloth and a little washing-up liquid and dry it off. For limescale marks, use a special hob cleaner or a little citric acid. Don’t use scratchy sponges.',
      },
    },
    {
      id: 'chromstahl', links: [], next: ['kochfeld', 'mikrofaser', 'kalk'],
      k: {
        de: ['chromstahl', 'edelstahl', 'inox', 'chrom', 'kühlschranktür', 'fingerabdr', 'dampfabzug'],
        fr: ['inox', 'l’inox', 'l\'inox', 'acier', 'chrome', 'chromé', 'porte du frigo', 'empreinte', 'traces de doigts', 'trace de doigt', 'hotte'],
        it: ['acciaio', 'inox', 'cromo', 'cromat', 'impront', 'cappa', 'porta del frigo'],
        en: ['stainless', 'steel', 'chrome', 'inox', 'fingerprint', 'finger mark', 'extractor', 'cooker hood', 'range hood', 'fridge door'],
      },
      q: {
        de: 'Wie pflege ich Chromstahl ohne Streifen?',
        fr: 'Comment entretenir l’inox sans traces ?',
        it: 'Come curo l’acciaio inox senza aloni?',
        en: 'How do I clean stainless steel without streaks?',
      },
      a: {
        de: 'Chromstahl immer in Richtung des Schliffs wischen – mit einem feuchten Mikrofasertuch und einem Tropfen Spülmittel. Danach mit einem trockenen Tuch nachpolieren. Gegen Fingerabdrücke hilft ein Hauch Pflegeöl oder spezieller Edelstahlpfleger. Keine chlorhaltigen Mittel und keine Scheuerschwämme verwenden.',
        fr: 'Essuyez toujours l’inox dans le sens du brossage – avec un chiffon microfibre humide et une goutte de liquide vaisselle. Lustrez ensuite avec un chiffon sec. Contre les traces de doigts, un soupçon d’huile d’entretien ou un produit spécial pour inox aide. N’utilisez ni produits chlorés ni éponges à récurer.',
        it: 'Pulite l’acciaio inox sempre nel senso della satinatura – con un panno in microfibra umido e una goccia di detersivo per piatti. Poi lucidate con un panno asciutto. Contro le impronte aiuta un velo di olio protettivo o un prodotto specifico per acciaio inox. Non usate prodotti al cloro né spugne abrasive.',
        en: 'Always wipe stainless steel in the direction of the grain – with a damp microfibre cloth and a drop of washing-up liquid. Then polish with a dry cloth. A touch of care oil or a special stainless steel polish helps against fingerprints. Don’t use chlorine-based products or scouring pads.',
      },
    },
    {
      id: 'mikrofaser', links: [], next: ['fenster', 'bio', 'parkett'],
      k: {
        de: ['mikrofaser', 'tuch', 'tücher', 'lappen', 'farbe', 'farbsystem', 'waschen'],
        fr: ['microfibre', 'chiffon', 'torchon', 'lavette', 'couleur', 'code couleur', 'laver les chiffons'],
        it: ['microfibra', 'panno', 'panni', 'strofinacc', 'straccio', 'stracci', 'colore', 'colori'],
        en: ['microfib', 'microfiber', 'cloth', 'rags', 'duster', 'colour', 'color', 'wash cloths'],
      },
      q: {
        de: 'Was ist das Geheimnis guter Putztücher?',
        fr: 'Quel est le secret de bons chiffons de nettoyage ?',
        it: 'Qual è il segreto di buoni panni per pulire?',
        en: 'What’s the secret of good cleaning cloths?',
      },
      a: {
        de: 'Gute Mikrofasertücher reinigen viele Flächen schon mit Wasser allein. Profis arbeiten mit Farben, damit sich keine Keime verschleppen: zum Beispiel Rot für WC, Gelb für Bad und Lavabo, Blau für Möbel und Oberflächen, Grün für die Küche. Tücher bei 60 °C waschen, ohne Weichspüler – der verklebt die Fasern – und nicht im Tumbler bei hoher Temperatur trocknen.',
        fr: 'De bons chiffons microfibre nettoient de nombreuses surfaces avec de l’eau seule. Les pros travaillent avec des couleurs pour ne pas propager les germes : par exemple rouge pour les WC, jaune pour la salle de bain et le lavabo, bleu pour les meubles et surfaces, vert pour la cuisine. Lavez les chiffons à 60 °C, sans assouplissant – il colle les fibres – et ne les séchez pas au sèche-linge à haute température.',
        it: 'Buoni panni in microfibra puliscono molte superfici anche solo con acqua. I professionisti lavorano con i colori, per non trasportare germi: ad esempio rosso per il WC, giallo per bagno e lavabo, blu per mobili e superfici, verde per la cucina. Lavate i panni a 60 °C, senza ammorbidente – incolla le fibre – e non asciugateli nell’asciugatrice ad alta temperatura.',
        en: 'Good microfibre cloths clean many surfaces with water alone. Professionals work with colours so germs aren’t spread around: for example red for the toilet, yellow for the bathroom and washbasin, blue for furniture and surfaces, green for the kitchen. Wash cloths at 60 °C without fabric softener – it clogs the fibres – and don’t tumble-dry them on high heat.',
      },
    },
    {
      id: 'parkett', links: [], next: ['teppich', 'mikrofaser', 'haustiere'],
      k: {
        de: ['parkett', 'holzboden', 'boden', 'laminat', 'naturstein', 'marmor', 'platten', 'wischen'],
        fr: ['parquet', 'plancher', 'pierre', 'sols', 'le sol', 'stratifi', 'pierre naturelle', 'marbre', 'dalle', 'serpillière', 'serpilliere'],
        it: ['parquet', 'pietra', 'pavimento', 'pavimenti', 'laminato', 'pietra naturale', 'marmo', 'legno', 'mocio'],
        en: ['parquet', 'stone', 'wood floor', 'wooden floor', 'hardwood', 'floor', 'laminate', 'natural stone', 'marble', 'mopping', 'mop'],
      },
      q: {
        de: 'Wie reinige ich Parkett und Naturstein richtig?',
        fr: 'Comment bien nettoyer le parquet et la pierre naturelle ?',
        it: 'Come pulisco correttamente parquet e pietra naturale?',
        en: 'How should I clean parquet and natural stone?',
      },
      a: {
        de: 'Parkett und Laminat nur nebelfeucht wischen, nie nass – stehendes Wasser lässt das Holz quellen. Ein pH-neutraler Bodenreiniger genügt; geöltes Parkett braucht gelegentlich ein Pflegeöl. Naturstein wie Marmor oder Kalkstein verträgt keine Säuren (kein Essig, keine Zitronensäure) – dafür gibt es milde Steinseife. Vorher immer saugen, damit Sand die Oberfläche nicht zerkratzt.',
        fr: 'Le parquet et le stratifié se nettoient avec une serpillière à peine humide, jamais mouillée – l’eau stagnante fait gonfler le bois. Un nettoyant pour sols au pH neutre suffit ; le parquet huilé a besoin de temps en temps d’une huile d’entretien. La pierre naturelle comme le marbre ou la pierre calcaire ne supporte pas les acides (ni vinaigre, ni acide citrique) – il existe pour cela un savon doux pour pierre. Passez toujours l’aspirateur avant, pour que le sable ne raye pas la surface.',
        it: 'Parquet e laminato vanno puliti solo con un panno appena umido, mai bagnato – l’acqua stagnante fa gonfiare il legno. Basta un detergente per pavimenti a pH neutro; il parquet oliato ha bisogno ogni tanto di un olio protettivo. La pietra naturale come il marmo o la pietra calcarea non sopporta gli acidi (niente aceto, niente acido citrico) – per questo esiste un sapone delicato per pietra. Prima passate sempre l’aspirapolvere, così la sabbia non graffia la superficie.',
        en: 'Only wipe parquet and laminate with a barely damp mop, never wet – standing water makes wood swell. A pH-neutral floor cleaner is enough; oiled parquet occasionally needs a care oil. Natural stone such as marble or limestone can’t handle acids (no vinegar, no citric acid) – use a mild stone soap instead. Always vacuum first so sand doesn’t scratch the surface.',
      },
    },
    {
      id: 'teppich', links: [], next: ['parkett', 'haustiere', 'allergie'],
      k: {
        de: ['teppich', 'fleck', 'rotwein', 'kaffee', 'sofa', 'polster', 'textil'],
        fr: ['tapis', 'moquette', 'tache', 'vin rouge', 'café', 'cafe', 'canapé', 'canape', 'sofa', 'tissu', 'rembourr'],
        it: ['tappet', 'moquette', 'macchi', 'vino rosso', 'caffè', 'caffe', 'divano', 'sofà', 'imbottit', 'tessut'],
        en: ['carpet', 'rug', 'stain', 'red wine', 'coffee', 'sofa', 'couch', 'upholster', 'fabric'],
      },
      q: {
        de: 'Was tun bei Flecken auf Teppich oder Sofa?',
        fr: 'Que faire contre les taches sur le tapis ou le canapé ?',
        it: 'Cosa fare con le macchie su tappeto o divano?',
        en: 'What should I do about stains on a carpet or sofa?',
      },
      a: {
        de: 'Schnell handeln und tupfen, nicht reiben – sonst wird der Fleck grösser. Mit kaltem Wasser arbeiten (warmes Wasser fixiert Eiweiss- und Blutflecken), von aussen nach innen. Bei Rotwein oder Kaffee hilft oft Mineralwasser oder ein wenig mildes Spülmittel. Jedes Mittel zuerst an einer unauffälligen Stelle testen. Bei Seide, Wolle oder hartnäckigen Flecken lieber eine Fachreinigung beiziehen.',
        fr: 'Agissez vite et tamponnez, sans frotter – sinon la tache s’étend. Travaillez à l’eau froide (l’eau chaude fixe les taches de protéines et de sang), de l’extérieur vers l’intérieur. Pour le vin rouge ou le café, de l’eau minérale ou un peu de liquide vaisselle doux aide souvent. Testez chaque produit d’abord à un endroit peu visible. Pour la soie, la laine ou les taches tenaces, mieux vaut faire appel à un nettoyage spécialisé.',
        it: 'Agite in fretta e tamponate, senza strofinare – altrimenti la macchia si allarga. Usate acqua fredda (l’acqua calda fissa le macchie di proteine e di sangue), dall’esterno verso l’interno. Per vino rosso o caffè spesso aiuta l’acqua minerale o un po’ di detersivo delicato. Provate ogni prodotto prima in un punto poco visibile. Per seta, lana o macchie ostinate è meglio rivolgersi a una pulitura specializzata.',
        en: 'Act fast and blot, don’t rub – otherwise the stain spreads. Use cold water (warm water sets protein and blood stains) and work from the outside in. For red wine or coffee, mineral water or a little mild washing-up liquid often helps. Always test any product on an inconspicuous spot first. For silk, wool or stubborn stains, it’s better to call in a specialist cleaner.',
      },
    },
    {
      id: 'allergie', links: [], next: ['matratze', 'haustiere', 'bio'],
      k: {
        de: ['allergie', 'allergiker', 'staub', 'milben', 'pollen', 'asthma', 'heuschnupfen'],
        fr: ['allerg', 'poussière', 'poussiere', 'acarien', 'pollen', 'asthme', 'rhume des foins'],
        it: ['allerg', 'polvere', 'acari', 'pollin', 'asma', 'raffreddore da fieno', 'fieno'],
        en: ['allerg', 'dust', 'mites', 'pollen', 'asthma', 'hay fever', 'hayfever', 'sneez'],
      },
      q: {
        de: 'Tipps für Allergiker beim Putzen?',
        fr: 'Des conseils de ménage pour les personnes allergiques ?',
        it: 'Consigli per chi soffre di allergie?',
        en: 'Any cleaning tips for allergy sufferers?',
      },
      a: {
        de: 'Staub feucht statt trocken wischen, damit er nicht aufgewirbelt wird. Ein Staubsauger mit HEPA-Filter hält auch feine Partikel zurück. Bettwäsche wöchentlich bei 60 °C waschen, Plüsch und Stoffe reduzieren und während der Pollensaison am besten früh morgens oder spät abends kurz lüften. Duftfreie, milde Reinigungsmittel reizen die Atemwege weniger.',
        fr: 'Essuyez la poussière à l’humide plutôt qu’à sec, pour ne pas la soulever. Un aspirateur avec filtre HEPA retient aussi les particules fines. Lavez la literie chaque semaine à 60 °C, réduisez peluches et textiles et, pendant la saison des pollens, aérez brièvement, de préférence tôt le matin ou tard le soir. Les produits doux et sans parfum irritent moins les voies respiratoires.',
        it: 'Togliete la polvere con un panno umido invece che asciutto, così non si solleva. Un aspirapolvere con filtro HEPA trattiene anche le particelle fini. Lavate la biancheria da letto ogni settimana a 60 °C, riducete peluche e tessuti e durante la stagione dei pollini arieggiate brevemente, meglio al mattino presto o la sera tardi. I detergenti delicati e senza profumo irritano meno le vie respiratorie.',
        en: 'Dust with a damp cloth rather than a dry one so the dust isn’t stirred up. A vacuum cleaner with a HEPA filter also traps fine particles. Wash bedding weekly at 60 °C, cut down on plush toys and fabrics, and during pollen season air rooms briefly, ideally early in the morning or late in the evening. Mild, fragrance-free cleaners are gentler on the airways.',
      },
    },
    {
      id: 'matratze', links: [], next: ['allergie', 'teppich', 'haeufigkeit'],
      k: {
        de: ['matratze', 'bett', 'kissen', 'duvet', 'decke'],
        fr: ['matelas', 'literie', 'le lit', 'mon lit', 'oreiller', 'couette', 'duvet'],
        it: ['materass', 'letto', 'cuscin', 'piumon', 'piumino', 'coperta'],
        en: ['mattress', 'bed', 'pillow', 'duvet', 'blanket', 'quilt'],
      },
      q: {
        de: 'Wie reinige ich eine Matratze?',
        fr: 'Comment nettoyer un matelas ?',
        it: 'Come pulisco un materasso?',
        en: 'How do I clean a mattress?',
      },
      a: {
        de: 'Die Matratze alle paar Monate gründlich absaugen und dabei wenden bzw. drehen. Gegen Gerüche dünn Natron aufstreuen, einige Stunden einwirken lassen und wieder absaugen. Flecken nur tupfen und wenig Feuchtigkeit verwenden, damit nichts ins Innere zieht. Ein waschbarer Matratzenschoner erspart viel Arbeit.',
        fr: 'Tous les quelques mois, aspirez soigneusement le matelas et retournez-le ou tournez-le à cette occasion. Contre les odeurs, saupoudrez une fine couche de bicarbonate, laissez agir quelques heures puis aspirez. Tamponnez simplement les taches avec peu d’humidité, pour que rien ne pénètre à l’intérieur. Un protège-matelas lavable épargne beaucoup de travail.',
        it: 'Ogni qualche mese aspirate a fondo il materasso e giratelo o rivoltatelo. Contro gli odori cospargete un velo di bicarbonato, lasciate agire qualche ora e poi aspirate. Le macchie vanno solo tamponate con poca umidità, perché nulla penetri all’interno. Un coprimaterasso lavabile fa risparmiare molto lavoro.',
        en: 'Vacuum the mattress thoroughly every few months and flip or rotate it at the same time. Against odours, sprinkle a thin layer of baking soda, leave it for a few hours and vacuum it up again. Only blot stains and use little moisture so nothing soaks inside. A washable mattress protector saves a lot of work.',
      },
    },
    {
      id: 'haustiere', links: [], next: ['allergie', 'teppich', 'parkett'],
      k: {
        de: ['haustier', 'hund', 'katze', 'tierhaar', 'haare', 'fell'],
        fr: ['animaux', 'animal de compagnie', 'chien', 'chats', 'mon chat', 'le chat', 'poils', 'pelage'],
        it: ['animal', 'cane', 'cani', 'gatt', 'peli', 'pelo', 'pelliccia'],
        en: ['pets', 'my pet', 'pet hair', 'animal hair', 'dog', 'cats', 'my cat', 'shedding'],
      },
      q: {
        de: 'Was hilft gegen Tierhaare?',
        fr: 'Que faire contre les poils d’animaux ?',
        it: 'Cosa aiuta contro i peli degli animali?',
        en: 'What helps against pet hair?',
      },
      a: {
        de: 'Auf Polstern und Kleidung wirkt ein leicht feuchter Gummihandschuh oder eine Fusselrolle Wunder. Beim Staubsaugen eine Turbobürste verwenden und lieber öfter kurz als selten lange saugen. Regelmässiges Bürsten des Tieres – am besten draussen – reduziert die Haare im Haus deutlich. Decken auf Sofa und Lieblingsplätzen lassen sich einfach waschen.',
        fr: 'Sur les tissus d’ameublement et les vêtements, un gant en caoutchouc légèrement humide ou une brosse adhésive fait des merveilles. Pour l’aspirateur, utilisez une turbobrosse et passez-le plutôt souvent et brièvement que rarement et longtemps. Brosser régulièrement l’animal – idéalement dehors – réduit nettement les poils dans la maison. Des plaids sur le canapé et les endroits préférés se lavent facilement.',
        it: 'Su imbottiti e vestiti fanno miracoli un guanto di gomma leggermente umido o un rullo levapelucchi. Per l’aspirapolvere usate una turbospazzola e passatelo più spesso e brevemente invece che di rado e a lungo. Spazzolare regolarmente l’animale – meglio all’aperto – riduce sensibilmente i peli in casa. Le coperte sul divano e nei posti preferiti si lavano facilmente.',
        en: 'On upholstery and clothing, a slightly damp rubber glove or a lint roller works wonders. When vacuuming, use a turbo brush and vacuum briefly and often rather than rarely and for a long time. Brushing your pet regularly – ideally outdoors – noticeably reduces hair in the house. Throws on the sofa and favourite spots are easy to wash.',
      },
    },
    {
      id: 'kuehlschrank', links: [], next: ['backofen', 'essig', 'haeufigkeit'],
      k: {
        de: ['kühlschrank', 'kuehlschrank', 'geruch', 'gefrier', 'abtauen'],
        fr: ['frigo', 'réfrigérateur', 'refrigerateur', 'odeur', 'congél', 'congel', 'dégivr', 'degivr'],
        it: ['frigo', 'frigorifero', 'odor', 'puzza', 'congelator', 'freezer', 'sbrina'],
        en: ['fridge', 'refrigerator', 'smell', 'odour', 'odor', 'freezer', 'defrost'],
      },
      q: {
        de: 'Wie bleibt der Kühlschrank frisch?',
        fr: 'Comment garder le réfrigérateur frais ?',
        it: 'Come mantengo fresco il frigorifero?',
        en: 'How do I keep the fridge fresh?',
      },
      a: {
        de: 'Einmal im Monat ausräumen, Abgelaufenes entsorgen und mit lauwarmem Wasser und etwas Spülmittel oder Essigwasser auswischen – auch die Dichtungen. Gegen Gerüche hilft eine offene Schale mit Natron. Das Gefrierfach abtauen, sobald sich mehr als einige Millimeter Eis gebildet haben; das spart auch Strom.',
        fr: 'Une fois par mois, videz-le, jetez les produits périmés et nettoyez-le avec de l’eau tiède et un peu de liquide vaisselle ou d’eau vinaigrée – joints compris. Contre les odeurs, un bol ouvert de bicarbonate aide. Dégivrez le congélateur dès que plus de quelques millimètres de glace se sont formés ; cela économise aussi de l’électricité.',
        it: 'Una volta al mese svuotatelo, buttate ciò che è scaduto e pulitelo con acqua tiepida e un po’ di detersivo per piatti o acqua e aceto – guarnizioni comprese. Contro gli odori aiuta una ciotola aperta con bicarbonato. Sbrinate il congelatore appena si sono formati più di qualche millimetro di ghiaccio; si risparmia anche corrente.',
        en: 'Once a month, empty it, throw out anything past its date and wipe it with lukewarm water and a little washing-up liquid or diluted vinegar – seals included. An open bowl of baking soda helps against odours. Defrost the freezer as soon as more than a few millimetres of ice have formed; this also saves electricity.',
      },
    },
    {
      id: 'fruehjahr', links: ['oneoff', 'book'], next: ['fenster', 'matratze', 'teppich'],
      k: {
        de: ['frühling', 'fruehling', 'frühjahr', 'frühjahrsputz', 'grundreinigung', 'grossputz', 'checkliste'],
        fr: ['printemps', 'grand ménage', 'grand menage', 'nettoyage en profondeur', 'nettoyage de fond', 'check-list', 'checklist'],
        it: ['primavera', 'pulizie di primavera', 'pulizia a fondo', 'pulizie a fondo', 'grandi pulizie', 'pulizia generale', 'checklist'],
        en: ['spring', 'deep clean', 'thorough clean', 'big clean', 'checklist', 'check list'],
      },
      q: {
        de: 'Was gehört zum Frühjahrsputz?',
        fr: 'Que comprend le grand ménage de printemps ?',
        it: 'Cosa comprendono le pulizie di primavera?',
        en: 'What does a spring clean include?',
      },
      a: {
        de: 'Eine bewährte Reihenfolge: von oben nach unten und von hinten nach vorne. Dazu gehören Fenster mit Rahmen und Storen, Lampen und Schalter, Schränke innen, Backofen und Kühlschrank, Heizkörper, Matratzen absaugen, Vorhänge waschen und zum Schluss die Böden. Am besten Raum für Raum vorgehen statt alles gleichzeitig. Wenn Ihnen die Zeit fehlt: Das ist genau unsere Grundreinigung.',
        fr: 'Un ordre qui a fait ses preuves : de haut en bas et du fond vers l’avant. Cela comprend les fenêtres avec cadres et stores, les lampes et interrupteurs, l’intérieur des armoires, le four et le réfrigérateur, les radiateurs, l’aspiration des matelas, le lavage des rideaux et, pour finir, les sols. Le mieux est de procéder pièce par pièce plutôt que tout à la fois. Si vous manquez de temps : c’est exactement notre nettoyage en profondeur.',
        it: 'Un ordine collaudato: dall’alto verso il basso e dal fondo verso l’entrata. Ne fanno parte finestre con telai e tapparelle, lampade e interruttori, l’interno degli armadi, forno e frigorifero, radiatori, aspirare i materassi, lavare le tende e, per finire, i pavimenti. Meglio procedere stanza per stanza invece che tutto insieme. Se vi manca il tempo: è proprio la nostra pulizia a fondo.',
        en: 'A tried-and-tested order: from top to bottom and from back to front. It includes windows with frames and blinds, lamps and switches, the inside of cupboards, oven and fridge, radiators, vacuuming mattresses, washing curtains and, last of all, the floors. It’s best to go room by room rather than doing everything at once. If you’re short on time: that’s exactly what our deep cleaning is for.',
      },
    },
    {
      id: 'haeufigkeit', links: ['maintenance'], next: ['fruehjahr', 'team', 'preis'],
      k: {
        de: ['wie oft', 'häufig', 'haeufig', 'rhythmus', 'regelmässig', 'wöchentlich', 'plan', 'putzplan'],
        fr: ['quelle fréquence', 'quelle frequence', 'fréquence', 'frequence', 'combien de fois', 'régulièrement', 'regulierement', 'chaque semaine', 'planning', 'rythme'],
        it: ['quanto spesso', 'ogni quanto', 'frequenza', 'regolarmente', 'settimanal', 'ritmo', 'piano di pulizia'],
        en: ['how often', 'frequency', 'regularly', 'routine', 'schedule', 'weekly', 'cleaning plan'],
      },
      q: {
        de: 'Wie oft sollte man was reinigen?',
        fr: 'À quelle fréquence nettoyer quoi ?',
        it: 'Ogni quanto bisogna pulire cosa?',
        en: 'How often should I clean what?',
      },
      a: {
        de: 'Eine gute Faustregel: Küche und Bad wöchentlich gründlich, Arbeitsflächen und Lavabos täglich kurz abwischen. Böden je nach Haushalt wöchentlich, mit Kindern oder Haustieren öfter. Bettwäsche alle ein bis zwei Wochen, Kühlschrank monatlich, Fenster zwei- bis viermal im Jahr, Backofen nach Bedarf. Mit einer regelmässigen Unterhaltsreinigung übernimmt Ihr festes Team diesen Rhythmus für Sie.',
        fr: 'Une bonne règle de base : cuisine et salle de bain à fond chaque semaine, plans de travail et lavabos rapidement essuyés chaque jour. Les sols chaque semaine selon le ménage, plus souvent avec des enfants ou des animaux. La literie tous les huit à quinze jours, le réfrigérateur chaque mois, les fenêtres deux à quatre fois par an, le four selon les besoins. Avec un nettoyage d’entretien régulier, votre équipe attitrée assure ce rythme pour vous.',
        it: 'Una buona regola: cucina e bagno a fondo ogni settimana, piani di lavoro e lavabi una passata veloce ogni giorno. I pavimenti ogni settimana a seconda della casa, più spesso con bambini o animali. Biancheria da letto ogni una o due settimane, frigorifero ogni mese, finestre da due a quattro volte all’anno, forno quando serve. Con una pulizia di manutenzione regolare, il vostro team fisso si occupa di questo ritmo per voi.',
        en: 'A good rule of thumb: kitchen and bathroom thoroughly every week, worktops and washbasins wiped quickly every day. Floors weekly depending on the household, more often with children or pets. Bedding every one to two weeks, fridge monthly, windows two to four times a year, oven as needed. With regular maintenance cleaning, your dedicated team takes care of this routine for you.',
      },
    },
    {
      id: 'umzug', links: ['oneoff', 'contact'], next: ['fenster', 'backofen', 'kalk'],
      k: {
        de: ['umzug', 'zügeln', 'zuegeln', 'auszug', 'abnahme', 'übergabe', 'wohnungsabgabe', 'endreinigung'],
        fr: ['déménag', 'demenag', 'état des lieux', 'etat des lieux', 'restitution', 'fin de bail', 'nettoyage de fin', 'remise des clés', 'remise des cles'],
        it: ['trasloc', 'riconsegna', 'consegna dell', 'pulizia finale', 'pulizia di fine', 'fine locazione', 'collaudo'],
        en: ['move out', 'move-out', 'moving', 'relocat', 'handover', 'hand over', 'end of tenancy', 'end-of-tenancy', 'final clean', 'inspection'],
      },
      q: {
        de: 'Was wird bei der Wohnungsabgabe geprüft?',
        fr: 'Qu’est-ce qui est contrôlé lors de l’état des lieux ?',
        it: 'Cosa si controlla alla riconsegna dell’appartamento?',
        en: 'What gets checked at the move-out inspection?',
      },
      a: {
        de: 'Bei der Abnahme schaut die Verwaltung besonders auf: Backofen und Bleche, Dampfabzug und Filter, Kühlschrank, Kalk in Bad und Küche, Fenster mit Rahmen und Storen, Einbauschränke innen, Heizkörper, Lichtschalter und Steckdosen sowie Balkon und Keller. Planen Sie die Reinigung erst nach dem Auszug der Möbel ein. Unsere Umzugsreinigung ist übergabefertig nach den Abnahmestandards der Verwaltung – melden Sie sich, sobald Ihr Termin feststeht.',
        fr: 'Lors de l’état des lieux, la gérance examine tout particulièrement : le four et ses plaques, la hotte et ses filtres, le réfrigérateur, le calcaire dans la salle de bain et la cuisine, les fenêtres avec cadres et stores, l’intérieur des armoires encastrées, les radiateurs, les interrupteurs et prises ainsi que le balcon et la cave. Prévoyez le nettoyage seulement après le départ des meubles. Notre nettoyage de fin de bail est prêt pour la remise selon les standards de réception de la gérance – contactez-nous dès que votre date est fixée.',
        it: 'Alla riconsegna l’amministrazione controlla in particolare: forno e teglie, cappa e filtri, frigorifero, calcare in bagno e in cucina, finestre con telai e tapparelle, l’interno degli armadi a muro, radiatori, interruttori e prese, nonché balcone e cantina. Programmate la pulizia solo dopo aver portato via i mobili. La nostra pulizia di trasloco è pronta per la riconsegna secondo gli standard di collaudo dell’amministrazione – contattateci non appena la data è fissata.',
        en: 'At the handover inspection, the property management pays particular attention to: oven and baking trays, extractor hood and filters, fridge, limescale in the bathroom and kitchen, windows with frames and blinds, the inside of built-in cupboards, radiators, light switches and sockets, as well as the balcony and cellar. Schedule the cleaning only after the furniture has been moved out. Our move-out cleaning is handover-ready according to the property management’s inspection standards – get in touch as soon as your date is set.',
      },
    },
    {
      id: 'desinfektion', links: [], next: ['bio', 'mikrofaser', 'allergie'],
      k: {
        de: ['desinfekt', 'keime', 'bakterien', 'viren', 'hygiene', 'chlor'],
        fr: ['désinfect', 'desinfect', 'germe', 'bactéri', 'bacteri', 'virus', 'hygiène', 'hygiene', 'chlore', 'javel'],
        it: ['disinfett', 'germi', 'batteri', 'virus', 'igiene', 'cloro', 'candeggina', 'varechina'],
        en: ['disinfect', 'germ', 'bacteri', 'virus', 'hygien', 'chlorine', 'bleach', 'sanitis', 'sanitiz'],
      },
      q: {
        de: 'Braucht man im Haushalt Desinfektionsmittel?',
        fr: 'A-t-on besoin de désinfectant à la maison ?',
        it: 'In casa serve il disinfettante?',
        en: 'Do I need disinfectant at home?',
      },
      a: {
        de: 'In einem normalen Haushalt meistens nicht: Gründliches Reinigen mit Wasser, einem milden Reiniger und sauberen Tüchern entfernt die allermeisten Keime. Desinfektion ist sinnvoll bei Krankheit im Haushalt, für Praxen oder bei sehr empfindlichen Personen. Desinfektionsmittel nie mischen und nach Anleitung einwirken lassen. In Praxen arbeiten wir nach den dort geltenden Hygienevorgaben.',
        fr: 'Dans un ménage normal, la plupart du temps non : un nettoyage soigneux avec de l’eau, un nettoyant doux et des chiffons propres élimine la grande majorité des germes. La désinfection est utile en cas de maladie dans le ménage, pour les cabinets médicaux ou pour les personnes très sensibles. Ne mélangez jamais les désinfectants et laissez-les agir selon le mode d’emploi. Dans les cabinets, nous travaillons selon les directives d’hygiène qui y sont en vigueur.',
        it: 'In una casa normale di solito no: una pulizia accurata con acqua, un detergente delicato e panni puliti elimina la stragrande maggioranza dei germi. La disinfezione ha senso in caso di malattia in casa, negli studi medici o per persone molto sensibili. Non mescolate mai i disinfettanti e lasciateli agire secondo le istruzioni. Negli studi medici lavoriamo secondo le norme igieniche lì in vigore.',
        en: 'In a normal household, usually not: thorough cleaning with water, a mild cleaner and clean cloths removes the vast majority of germs. Disinfection makes sense when someone in the household is ill, in medical practices or for very sensitive people. Never mix disinfectants, and leave them to work as instructed. In medical practices, we follow the hygiene requirements that apply there.',
      },
    },
    // ---- Sauberlux ----
    {
      id: 'preis', links: ['book', 'contact'], next: ['team', 'haeufigkeit', 'empfehlung'],
      k: {
        de: ['preis', 'kost', 'tarif', 'chf', 'franken', 'teuer', 'günstig', 'offerte', 'angebot'],
        fr: ['prix', 'coût', 'cout', 'tarif', 'chf', 'franc', 'trop cher', 'pas cher', 'bon marché', 'devis', 'offre'],
        it: ['prezz', 'cost', 'tariff', 'chf', 'franchi', 'caro', 'economic', 'offerta', 'preventivo'],
        en: ['price', 'pricing', 'cost', 'hourly rate', 'rates', 'chf', 'franc', 'expensive', 'cheap', 'quote', 'how much'],
      },
      q: {
        de: 'Was kostet eine Reinigung?',
        fr: 'Combien coûte un nettoyage ?',
        it: 'Quanto costa una pulizia?',
        en: 'How much does a cleaning cost?',
      },
      a: {
        de: 'Eine einmalige Reinigung planen Sie online ab 2 Stunden – als Beispielpreis rechnen wir mit CHF 38 pro Stunde, den genauen Preis sehen Sie sofort bei der Buchung. Für regelmässige Reinigung, Umzug oder Facility Management erstellen wir Ihnen gerne eine unverbindliche Offerte, die genau zu Ihren Räumen passt.',
        fr: 'Vous planifiez un nettoyage ponctuel en ligne à partir de 2 heures – à titre d’exemple, nous comptons CHF 38 de l’heure ; vous voyez le prix exact immédiatement lors de la réservation. Pour un nettoyage régulier, un déménagement ou le facility management, nous vous établissons volontiers une offre sans engagement, parfaitement adaptée à vos locaux.',
        it: 'Una pulizia puntuale la pianificate online a partire da 2 ore – come prezzo indicativo calcoliamo CHF 38 all’ora; il prezzo esatto lo vedete subito al momento della prenotazione. Per pulizie regolari, traslochi o facility management vi prepariamo volentieri un’offerta senza impegno, su misura per i vostri spazi.',
        en: 'You can plan a one-off cleaning online from 2 hours – as an example price, we calculate CHF 38 per hour, and you’ll see the exact price instantly when booking. For regular cleaning, a move or facility management, we’re happy to prepare a no-obligation quote tailored to your premises.',
      },
    },
    {
      id: 'team', links: ['team'], next: ['preis', 'versicherung', 'haeufigkeit'],
      k: {
        de: ['team', 'gleich', 'personal', 'mitarbeit', 'wer kommt', 'vertrauen', 'schlüssel'],
        fr: ['équipe', 'equipe', 'même équipe', 'meme equipe', 'personnel', 'employé', 'employe', 'qui vient', 'confiance', 'clé', 'les cles'],
        it: ['team', 'squadra', 'stesso', 'stessa', 'personale', 'dipendent', 'chi viene', 'fiducia', 'chiave', 'chiavi'],
        en: ['team', 'same people', 'same cleaner', 'staff', 'employee', 'who comes', 'who will come', 'trust', 'key'],
      },
      q: {
        de: 'Kommt immer das gleiche Team?',
        fr: 'Est-ce toujours la même équipe qui vient ?',
        it: 'Viene sempre lo stesso team?',
        en: 'Is it always the same team?',
      },
      a: {
        de: 'Ja – bei Sauberlux kommt immer Ihr festes Team, fest angestellt und eingespielt. Wir arbeiten in Zweierteams, und Sie haben eine feste Ansprechperson. So kennt das Team Ihre Räume, Ihre Wünsche und die kleinen Details.',
        fr: 'Oui – chez Sauberlux, c’est toujours votre équipe attitrée qui vient, employée à titre fixe et bien rodée. Nous travaillons en binômes, et vous avez un interlocuteur fixe. Ainsi, l’équipe connaît vos locaux, vos souhaits et les petits détails.',
        it: 'Sì – da Sauberlux viene sempre il vostro team fisso, con impiego fisso e ben affiatato. Lavoriamo in coppia e avete una persona di riferimento fissa. Così il team conosce i vostri spazi, i vostri desideri e i piccoli dettagli.',
        en: 'Yes – at Sauberlux, it’s always your dedicated team, permanently employed and well-coordinated. We work in teams of two, and you have a fixed contact person. That way the team knows your rooms, your wishes and the little details.',
      },
    },
    {
      id: 'versicherung', links: [], next: ['team', 'preis', 'bio'],
      k: {
        de: ['versich', 'haftpflicht', 'schaden', 'kaputt'],
        fr: ['assur', 'responsabilité civile', 'responsabilite civile', 'dommage', 'dégât', 'degat', 'cassé', 'casse'],
        it: ['assicur', 'responsabilità civile', 'responsabilita civile', 'danno', 'danni', 'rotto', 'rotta', 'guasto'],
        en: ['insur', 'liability', 'damage', 'broken', 'breakage', 'accident'],
      },
      q: {
        de: 'Ist Sauberlux versichert?',
        fr: 'Sauberlux est-elle assurée ?',
        it: 'Sauberlux è assicurata?',
        en: 'Is Sauberlux insured?',
      },
      a: {
        de: 'Ja, die Sauberlux ist haftpflichtversichert. Sollte doch einmal etwas passieren, sind Sie geschützt.',
        fr: 'Oui, Sauberlux est assurée en responsabilité civile. Si jamais quelque chose devait arriver, vous êtes protégés.',
        it: 'Sì, Sauberlux ha un’assicurazione di responsabilità civile. Se dovesse succedere qualcosa, siete protetti.',
        en: 'Yes, Sauberlux has liability insurance. Should anything ever happen, you’re covered.',
      },
    },
    {
      id: 'deia', links: ['shop'], next: ['bio', 'kalk', 'fenster'],
      k: {
        de: ['deia', 'shop', 'produkt', 'kaufen', 'spray'],
        fr: ['deia', 'boutique', 'shop', 'produit', 'acheter', 'spray', 'vaporisateur'],
        it: ['deia', 'negozio', 'shop', 'prodott', 'comprare', 'acquist', 'spray'],
        en: ['deia', 'shop', 'product', 'buy', 'purchase', 'spray', 'store'],
      },
      q: {
        de: 'Was ist DEIA?',
        fr: 'Qu’est-ce que DEIA ?',
        it: 'Che cos’è DEIA?',
        en: 'What is DEIA?',
      },
      a: {
        de: 'DEIA ist unsere eigene, in der Schweiz eingetragene Marke: Allzweckreiniger und Glasreiniger (je CHF 7.90), Fettlöser und Badreiniger (je CHF 8.90), jeweils 1 Liter. Die Produkte sind bald erhältlich – im Shop können Sie sich benachrichtigen lassen.',
        fr: 'DEIA est notre propre marque, enregistrée en Suisse : nettoyant multi-usage et nettoyant pour vitres (CHF 7.90 chacun), dégraissant et nettoyant pour salle de bain (CHF 8.90 chacun), en flacons de 1 litre. Les produits seront bientôt disponibles – dans la boutique, vous pouvez demander à être informés.',
        it: 'DEIA è il nostro marchio, registrato in Svizzera: detergente multiuso e detergente per vetri (CHF 7.90 ciascuno), sgrassatore e detergente per il bagno (CHF 8.90 ciascuno), da 1 litro ciascuno. I prodotti saranno presto disponibili – nello shop potete chiedere di ricevere una notifica.',
        en: 'DEIA is our own brand, registered in Switzerland: all-purpose cleaner and glass cleaner (CHF 7.90 each), degreaser and bathroom cleaner (CHF 8.90 each), 1 litre each. The products will be available soon – you can sign up for a notification in the shop.',
      },
    },
    {
      id: 'app', links: ['app'], next: ['team', 'preis', 'deia'],
      k: {
        de: ['app', 'handy', 'iphone', 'android', 'twint', 'erinnerung'],
        fr: ['appli', 'l’app', 'l\'app', 'app ', 'my sauberlux', 'smartphone', 'iphone', 'android', 'twint', 'rappel'],
        it: ['l’app', 'l\'app', 'app ', 'applicazione', 'my sauberlux', 'cellulare', 'smartphone', 'iphone', 'android', 'twint', 'promemoria'],
        en: ['the app', 'an app', 'app?', 'app ', 'mobile app', 'my sauberlux', 'smartphone', 'iphone', 'android', 'twint', 'reminder'],
      },
      q: {
        de: 'Was kann die App My Sauberlux?',
        fr: 'Que peut faire l’app My Sauberlux ?',
        it: 'Cosa può fare l’app My Sauberlux?',
        en: 'What can the My Sauberlux app do?',
      },
      a: {
        de: 'Bald gibt es die App «My Sauberlux»: Ihr Reinigungsplan für 2 Monate, Extrawünsche per Nachricht, ich als Assistentin, eine Erinnerung am Vortag und Bezahlen mit Karte oder TWINT.',
        fr: 'L’app «My Sauberlux» arrive bientôt : votre plan de nettoyage sur 2 mois, vos demandes spéciales par message, moi-même comme assistante, un rappel la veille et le paiement par carte ou TWINT.',
        it: 'Presto arriva l’app «My Sauberlux»: il vostro piano di pulizia per 2 mesi, richieste extra via messaggio, io come assistente, un promemoria il giorno prima e il pagamento con carta o TWINT.',
        en: 'The “My Sauberlux” app is coming soon: your cleaning schedule for 2 months, extra requests by message, me as your assistant, a reminder the day before and payment by card or TWINT.',
      },
    },
    {
      id: 'empfehlung', links: ['contact'], next: ['preis', 'team', 'app'],
      k: {
        de: ['empfehl', 'freund', 'nachbar', 'rabatt', 'gutschein'],
        fr: ['recommand', 'parrain', 'amis', 'un ami', 'une amie', 'voisin', 'rabais', 'réduction', 'reduction', 'bon cadeau'],
        it: ['raccomand', 'passaparola', 'amic', 'vicini di casa', 'sconto', 'buono sconto', 'buono regalo'],
        en: ['recommend', 'referral', 'referring', 'refer a', 'friend', 'neighbo', 'discount', 'voucher', 'coupon'],
      },
      q: {
        de: 'Gibt es einen Rabatt für Empfehlungen?',
        fr: 'Y a-t-il un rabais pour les recommandations ?',
        it: 'C’è uno sconto se vi raccomando ad altri?',
        en: 'Is there a discount for referrals?',
      },
      a: {
        de: 'Ja: Wird eine Person, die Sie empfohlen haben, Kundin oder Kunde bei uns, erhalten Sie CHF 50 Rabatt auf einen Ihrer nächsten Einsätze. Die neue Kundschaft nennt bei der Anfrage einfach Ihren Namen.',
        fr: 'Oui : si une personne que vous avez recommandée devient cliente chez nous, vous recevez CHF 50 de rabais sur l’une de vos prochaines interventions. Il suffit que la nouvelle clientèle mentionne votre nom lors de sa demande.',
        it: 'Sì: se una persona che ci avete raccomandato diventa nostra cliente, ricevete CHF 50 di sconto su uno dei vostri prossimi interventi. Basta che la nuova clientela indichi il vostro nome al momento della richiesta.',
        en: 'Yes: if someone you recommended becomes a customer, you get CHF 50 off one of your next appointments. The new customer simply mentions your name when they enquire.',
      },
    },
    {
      id: 'fm', links: ['fm', 'contact'], next: ['haeufigkeit', 'team', 'preis'],
      k: {
        de: ['facility', 'hauswart', 'treppenhaus', 'garten', 'winterdienst', 'schnee', 'liegenschaft', 'verwaltung'],
        fr: ['facility', 'concierge', 'cage d’escalier', 'cage d\'escalier', 'escalier', 'jardin', 'service hivernal', 'déneige', 'deneige', 'neige', 'immeuble', 'gérance', 'gerance'],
        it: ['facility', 'custod', 'portinai', 'vano scala', 'scale', 'giardin', 'servizio invernale', 'sgombero neve', 'neve', 'immobil', 'stabile', 'amministrazione'],
        en: ['facility', 'caretak', 'janitor', 'stairwell', 'staircase', 'garden', 'winter service', 'snow', 'property', 'building management'],
      },
      q: {
        de: 'Was umfasst Ihr Facility Management?',
        fr: 'Que comprend votre facility management ?',
        it: 'Cosa comprende il vostro facility management?',
        en: 'What does your facility management include?',
      },
      a: {
        de: 'Wir übernehmen Hauswartung, Treppenhausreinigung, Kleinreparaturen sowie Garten und Winterdienst – alles über eine feste Ansprechperson, die Ihre Liegenschaft kennt.',
        fr: 'Nous assurons la conciergerie, le nettoyage des cages d’escalier, les petites réparations ainsi que le jardin et le service hivernal – le tout via un interlocuteur fixe qui connaît votre immeuble.',
        it: 'Ci occupiamo di servizio di custodia, pulizia delle scale, piccole riparazioni, giardino e servizio invernale – tutto tramite una persona di riferimento fissa che conosce il vostro stabile.',
        en: 'We take care of caretaking, stairwell cleaning, minor repairs, and garden and winter services – all through a fixed contact person who knows your property.',
      },
    },
    {
      id: 'jobs', links: ['jobs'], next: ['team', 'app', 'deia'],
      k: {
        de: ['job', 'stelle', 'sucht', 'mitarbeitende', 'mitarbeiter', 'arbeit', 'bewerb', 'lohn', 'karriere'],
        fr: ['emploi', 'poste', 'recrut', 'travailler chez', 'postul', 'candidat', 'salaire', 'carrière', 'carriere', 'job'],
        it: ['lavoro', 'lavorare', 'impiego', 'posto di lavoro', 'cerca personale', 'assum', 'candidat', 'stipendi', 'salario', 'carriera', 'job'],
        en: ['job', 'vacanc', 'position', 'career', 'apply', 'salary', 'wage', 'work for', 'hiring', 'recruit'],
      },
      q: {
        de: 'Sucht Sauberlux Mitarbeitende?',
        fr: 'Sauberlux recrute-t-elle ?',
        it: 'Sauberlux sta assumendo?',
        en: 'Is Sauberlux hiring?',
      },
      a: {
        de: 'Ja, wir suchen eine Hauswartin oder einen Hauswart sowie Reinigungskräfte für Privathaushalte und für Büros. Initiativbewerbungen sind jederzeit willkommen – alle Infos finden Sie unter «Offene Stellen».',
        fr: 'Oui, nous recherchons une ou un concierge ainsi que du personnel de nettoyage pour les ménages privés et pour les bureaux. Les candidatures spontanées sont toujours les bienvenues – vous trouverez toutes les infos sous «Offres d’emploi».',
        it: 'Sì, cerchiamo una custode o un custode e personale addetto alle pulizie per economie domestiche private e per uffici. Le candidature spontanee sono sempre benvenute – trovate tutte le informazioni alla voce «Posti vacanti».',
        en: 'Yes, we’re looking for a caretaker as well as cleaning staff for private households and offices. Speculative applications are welcome at any time – you’ll find all the details under “Jobs”.',
      },
    },
    {
      id: 'region', links: ['book'], next: ['preis', 'team', 'umzug'],
      k: {
        de: ['region', 'gebiet', 'zürich', 'zurich', 'plz', 'postleitzahl', 'kommen sie', 'winterthur', 'uster'],
        fr: ['région', 'region', 'zone', 'zurich', 'npa', 'code postal', 'venez-vous', 'intervenez', 'winterthur', 'uster'],
        it: ['regione', 'zona', 'zurigo', 'zurich', 'npa', 'codice postale', 'venite', 'operate', 'winterthur', 'uster'],
        en: ['region', 'area', 'zurich', 'postcode', 'postal code', 'zip', 'do you come', 'do you cover', 'winterthur', 'uster'],
      },
      q: {
        de: 'In welcher Region sind Sie tätig?',
        fr: 'Dans quelle région intervenez-vous ?',
        it: 'In quale regione operate?',
        en: 'Which area do you cover?',
      },
      a: {
        de: 'Wir sind in der Region Zürich unterwegs. Bei der Online-Buchung sehen Sie nach Eingabe Ihrer Postleitzahl sofort, ob wir zu Ihnen kommen.',
        fr: 'Nous intervenons dans la région de Zurich. Lors de la réservation en ligne, vous voyez immédiatement, après avoir saisi votre NPA, si nous venons chez vous.',
        it: 'Operiamo nella regione di Zurigo. Con la prenotazione online vedete subito, dopo aver inserito il vostro NPA, se veniamo da voi.',
        en: 'We operate in the Zurich region. When booking online, you’ll see right after entering your postcode whether we come to you.',
      },
    },
  ],
  fallback: {
    de: 'Dazu habe ich leider noch keine genaue Antwort. Fragen Sie mich gern zu Reinigungstipps – zum Beispiel Fenster, Kalk, Schimmel, Backofen, Parkett, Flecken oder biologische Mittel – oder zu unseren Leistungen. Für Ihr persönliches Anliegen ist unser Team unter 044 350 21 13 für Sie da.',
    fr: 'Je n’ai malheureusement pas encore de réponse précise à ce sujet. N’hésitez pas à me demander des astuces de nettoyage – par exemple fenêtres, calcaire, moisissure, four, parquet, taches ou produits biologiques – ou des informations sur nos prestations. Pour votre demande personnelle, notre équipe est à votre disposition au 044 350 21 13.',
    it: 'Purtroppo su questo non ho ancora una risposta precisa. Chiedetemi pure consigli di pulizia – ad esempio finestre, calcare, muffa, forno, parquet, macchie o prodotti biologici – oppure informazioni sui nostri servizi. Per la vostra richiesta personale il nostro team è a disposizione allo 044 350 21 13.',
    en: 'I’m afraid I don’t have a precise answer to that yet. Feel free to ask me for cleaning tips – for example windows, limescale, mould, the oven, parquet, stains or eco-friendly products – or about our services. For your personal request, our team is here for you on 044 350 21 13.',
  },
  more: {
    de: 'Das könnte Sie auch interessieren:',
    fr: 'Cela pourrait aussi vous intéresser :',
    it: 'Potrebbe interessarvi anche:',
    en: 'You might also be interested in:',
  },
};
