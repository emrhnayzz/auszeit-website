// Englische Fassung. Setzt AZ.lang (aus ?lang=en oder der gemerkten Wahl) und liefert die Übersetzungen.
// Schlüssel ist immer der deutsche Text. Eigennamen (Margherita, Rüthen, Rollo Chef …) fehlen mit Absicht: sie bleiben, wie sie sind.
(function () {
  const AZ = window.AZ;
  let lang = new URLSearchParams(location.search).get('lang');
  try {
    if (lang === 'de' || lang === 'en') localStorage.setItem('az-lang', lang);
    else lang = localStorage.getItem('az-lang');
  } catch (e) {}
  AZ.lang = lang === 'en' ? 'en' : 'de';
  document.documentElement.lang = AZ.lang;
  // Sprachwechsel ohne Neuladen: die Seite ruft danach ihre Texte neu auf
  AZ.setLang = l => { AZ.lang = l === 'en' ? 'en' : 'de'; try { localStorage.setItem('az-lang', AZ.lang); } catch (e) {} document.documentElement.lang = AZ.lang; };

  // Rubriken der Karte (Schlüssel: id). Pizza, Pide, Calzone und Rollos heißen überall gleich.
  AZ.cats = { fruehstueck: 'Breakfast', extras: 'Breakfast extras', hollandaise: 'Hollandaise pizzas', pizzabroetchen: 'Pizza rolls', schnitzel: 'Schnitzel',
    nudeln: 'Pasta', ueberbacken: 'Baked pasta', snacks: 'Snacks', burger: 'Burgers', soft: 'Soft drinks', alkohol: 'Alcoholic drinks', heiss: 'Hot drinks' };

  AZ.dict = {
    // ---- Status, Zeiten ----
    'Jetzt geöffnet · bis ': 'Open now · until ', 'Geöffnet bis ': 'Open until ', 'Geschlossen · öffnet ': 'Closed · opens ', 'Geschlossen': 'Closed',
    'Öffnet ': 'Opens ', 'Zettel': 'List', 'bis': 'until', 'Ansicht': 'View', 'Wischen': 'Swipe', 'Vorherige Rubrik': 'Previous category', 'Nächste Rubrik': 'Next category', 'Ebenen': 'Layers', 'Liste': 'List', 'öffnet ': 'opens ', 'morgen': 'tomorrow', 'um': 'at', 'Heute': 'Today', 'Heute Ruhetag': 'Closed today', 'Ruhetag': 'Closed', 'und': 'and',
    'So': 'Sun', 'Mo': 'Mon', 'Di': 'Tue', 'Mi': 'Wed', 'Do': 'Thu', 'Fr': 'Fri', 'Sa': 'Sat',
    'Hallo': 'Hello', 'Guten Morgen': 'Good morning', 'Mahlzeit': 'Lunchtime', 'Guten Tag': 'Good afternoon', 'Guten Abend': 'Good evening',

    // ---- Bühne ----
    'Nudeln': 'Pasta', 'Kaffee': 'Coffee', 'Frühstück': 'Breakfast', 'NUDELN': 'PASTA', 'FRÜHSTÜCK': 'BREAKFAST',
    'Pizza mit Liebe zubereitet.': 'Pizza made with love.',
    'Herzhaft belegt, knusprig gebacken.': 'Generously topped, baked until crisp.',
    'Gefüllt, gefaltet, goldbraun.': 'Filled, folded, golden brown.',
    'Frisch gekocht oder aus dem Ofen.': 'Freshly cooked or straight from the oven.',
    'Knusprig paniert, frisch aus der Pfanne.': 'Crisp and golden, fresh from the pan.',
    '100 % homemade. 100 % halal.': '100% homemade. 100% halal.',
    'Mit einem Pott Kaffee oder Tee.': 'With a mug of coffee or tea.',
    'Deine Auszeit am Markt in Rüthen.': 'Your time out on the market square in Rüthen.',
    'Sorten': 'varieties', 'ab': 'from', 'klein ab': 'small from', 'Heißgetränke ab': 'Hot drinks from',
    'Pizza-Karte ansehen': 'See the pizzas', 'Pide ansehen': 'See the pide', 'Calzone ansehen': 'See the calzone', 'Nudeln ansehen': 'See the pasta',
    'Schnitzel ansehen': 'See the schnitzel', 'Burger ansehen': 'See the burgers', 'Frühstück ansehen': 'See breakfast', 'Heißgetränke ansehen': 'See the hot drinks',

    // ---- Auf einen Blick, Zettel ----
    'Anrufen': 'Call', 'Anrufen &amp; bestellen': 'Call &amp; order', 'Bestellt wird am Telefon': 'Orders are placed by phone',
    'Adresse': 'Address', 'Route planen →': 'Get directions →', 'Feiern': 'Events', 'Rund 60 Plätze': 'Around 60 seats',
    'auch Trauerkaffee · anfragen →': 'funeral receptions too · enquire →',
    'Nr.': 'No.', 'noch leer': 'still empty', 'Eins weniger': 'One less', 'Eins mehr': 'One more',
    'Bestellung bei Aus:Zeit': 'Order at Aus:Zeit', 'Summe': 'Total', 'Kopiert ✓': 'Copied ✓', 'Kopieren hier nicht möglich': 'Copying is not possible here',
    'Zettel kopieren': 'Copy list',
    'Der Zettel wird nicht abgeschickt – bestellt wird am Telefon.': 'The list is not sent anywhere – orders are placed by phone.',
    'Gerade geschlossen, wir öffnen': 'Closed right now – we open', 'Den Zettel kannst du schon vorbereiten.': 'You can already prepare your list.',
    'Im Entwurf wird noch nichts gesendet – hier kommt später der Versand an das Lokal.': 'Nothing is sent in this draft yet – the enquiry to the restaurant will be connected here later.',

    // ---- Karte: Bedienung ----
    'auf Anfrage': 'on request', 'klein': 'small', 'groß': 'large', 'notieren': '– add to your list', 'scharf': 'spicy', 'vegetarisch': 'vegetarian',
    'Vegetarisch': 'Vegetarian', 'Scharf': 'Spicy', 'Kategorien': 'Categories', 'Gericht oder Zutat suchen …': 'Search for a dish or ingredient …',
    'Speisekarte durchsuchen': 'Search the menu', 'Nichts gefunden. Ruf uns einfach an – wir helfen gern.': 'Nothing found. Just give us a call – we are happy to help.',
    'Impressum': 'Legal notice', 'Datenschutz': 'Privacy', 'Allergene &amp; Zusatzstoffe': 'Allergens &amp; additives',

    'Ernährung': 'Diet', 'Mit …': 'With …', 'Schließen': 'Close', 'Zurücksetzen': 'Reset', 'Alle löschen': 'Clear all', 'Fertig': 'Done', 'entfernen': '– remove',
    '{n} Treffer': '{n} results', '1 Treffer': '1 result', '{n} Treffer zeigen': 'Show {n} results', '1 Treffer zeigen': 'Show 1 result',
    'Zutaten laut Karte. Bei Allergien bitte im Lokal nachfragen.': 'Ingredients as listed on our menu. If you have allergies, please ask us.',
    '+ Wunsch': '+ Request', 'z. B. ohne Zwiebeln': 'e.g. no onions', 'Wunsch zu diesem Gericht': 'Special request for this dish',

    // ---- Karte: Rubriken und Hinweise ----
    'Bei jedem Frühstück ist ein Pott Kaffee oder Tee enthalten, für Kinder ein Apfelsaft, Wasser oder ein kleiner Kakao.': 'Every breakfast includes a mug of coffee or tea – for children an apple juice, water or a small hot chocolate.',
    'Alle mit Tomatensauce und Käse · groß Ø 28 cm, klein Ø 22 cm. Jede Pizza ist auch als Familienpizza erhältlich.': 'All with tomato sauce and cheese · large Ø 28 cm, small Ø 22 cm. Every pizza is also available as a family-size pizza.',
    'Alle Pizzen ohne Tomatensauce · groß, Ø 28 cm.': 'All of these pizzas come without tomato sauce · large, Ø 28 cm.',
    'Alle Pizzabrötchen mit Sauce.': 'All pizza rolls come with sauce.',
    'Alle Rollos mit Käse überbacken und Saucen.': 'All rollos are topped with melted cheese and served with sauces.',
    'Alle mit Käse überbacken.': 'All topped with melted cheese.',
    '100 % homemade · 100 % halal': '100% homemade · 100% halal',
    'Preise inkl. Pfand.': 'Prices include the bottle deposit.',

    // ---- Karte: Zutaten ----
    'mit Tomatensauce und Käse': 'with tomato sauce and cheese', 'mit Salami': 'with salami', 'mit Schinken': 'with ham', 'mit Schinken und Ananas': 'with ham and pineapple',
    'mit Salami, Paprika und Pilzen': 'with salami, peppers and mushrooms', 'mit Salami, Schinken, Paprika und Jalapeños': 'with salami, ham, peppers and jalapeños',
    'mit Salami, Thunfisch und Jalapeños': 'with salami, tuna and jalapeños', 'mit Salami, Schinken, Paprika und Pilzen': 'with salami, ham, peppers and mushrooms',
    'mit Salami, Schinken, Thunfisch und Pilzen': 'with salami, ham, tuna and mushrooms', 'mit Thunfisch und Zwiebeln': 'with tuna and onions',
    'mit Thunfisch und Pilzen': 'with tuna and mushrooms', 'mit Knoblauchwurst': 'with garlic sausage', 'mit Krabben und Knoblauch': 'with shrimp and garlic',
    'mit Schinken und Pilzen': 'with ham and mushrooms', 'mit Tomatenscheiben und Käse': 'with sliced tomato and cheese',
    'mit Schinken, Zwiebeln und Jalapeños': 'with ham, onions and jalapeños', 'mit Broccoli, Pilzen, Paprika und Mais': 'with broccoli, mushrooms, peppers and sweetcorn',
    'mit Pilzen': 'with mushrooms', 'mit Broccoli': 'with broccoli', 'mit Spinat': 'with spinach', 'mit Spinat, Zwiebeln und Knoblauch': 'with spinach, onions and garlic',
    'mit Dönerfleisch, Zwiebeln und Sauce': 'with doner meat, onions and sauce', 'mit Dönerfleisch und Paprika': 'with doner meat and peppers',
    'mit Dönerfleisch, Sucuk, Jalapeños und Hollandaise': 'with doner meat, sucuk, jalapeños and hollandaise',
    'mit Thunfisch, Broccoli, Paprika und Pilzen': 'with tuna, broccoli, peppers and mushrooms', 'mit Hähnchenbrust und Salat': 'with chicken breast and salad',
    'mit Dönerfleisch, Salat und Sauce': 'with doner meat, salad and sauce',
    'mit Dönerfleisch, Feta und Sucuk': 'with doner meat, feta and sucuk', 'mit Spinat, Knoblauchwurst und Gouda': 'with spinach, garlic sausage and gouda',
    'mit Dönerfleisch und Zwiebeln': 'with doner meat and onions', 'mit Salami, Schinken und Pilzen': 'with salami, ham and mushrooms',
    'mit Dönerfleisch und Hollandaise': 'with doner meat and hollandaise', 'mit Schinken, Broccoli und Hollandaise': 'with ham, broccoli and hollandaise',
    'mit Hähnchenbrust, Broccoli und Hollandaise': 'with chicken breast, broccoli and hollandaise',
    'mit Dönerfleisch, Sucuk, Broccoli und Hollandaise': 'with doner meat, sucuk, broccoli and hollandaise',
    'mit Paprika, Peperoni, Spinat und Hollandaise': 'with peppers, chillies, spinach and hollandaise',
    'mit Thunfisch, Spinat, Sucuk und Hollandaise': 'with tuna, spinach, sucuk and hollandaise',
    'mit Spinat, Pilzen und Paprika': 'with spinach, mushrooms and peppers', 'mit Fleisch, Sucuk und Hollandaise': 'with meat, sucuk and hollandaise',
    'mit Thunfisch, Zwiebeln und Feta': 'with tuna, onions and feta', 'mit Spinat, Paprika, Broccoli und Pilzen': 'with spinach, peppers, broccoli and mushrooms',
    'mit Dönerfleisch, Sucuk und Zwiebeln': 'with doner meat, sucuk and onions',
    'mit Dönerfleisch, Sucuk, Hollandaise und Jalapeños': 'with doner meat, sucuk, hollandaise and jalapeños',
    'mit Hollandaisesauce, Pommes und Salat': 'with hollandaise sauce, fries and salad', 'mit Jägersauce, Pommes und Salat': 'with mushroom gravy, fries and salad',
    'mit Paprikasauce, Pommes und Salat': 'with bell pepper sauce, fries and salad',
    'mit Broccoli überbacken, dazu Pommes und Salat': 'baked with broccoli, served with fries and salad',
    'mit Schinken und Ananas überbacken, dazu Pommes und Salat': 'baked with ham and pineapple, served with fries and salad',
    'mit gebratenen Pilzen, Rahmsauce, Pommes und Salat': 'with fried mushrooms, cream sauce, fries and salad',
    'mit Dönerfleisch und Hollandaise überbacken, dazu Pommes und Salat': 'baked with doner meat and hollandaise, served with fries and salad',
    'mit gebratenem Gemüse und Sahne-Hollandaise-Sauce, mit Käse überbacken': 'with fried vegetables and creamy hollandaise sauce, topped with melted cheese',
    'mit Rahmsauce, Pommes und Salat': 'with cream sauce, fries and salad',
    'mit Tomaten-Sahne-Sauce': 'with creamy tomato sauce', 'mit Schinken, Broccoli und Tomaten-Sahne-Sauce': 'with ham, broccoli and creamy tomato sauce',
    'mit gebratenem Gemüse und Tomaten-Sahne-Sauce': 'with fried vegetables and creamy tomato sauce',
    'mit gebratenem Gemüse, Dönerfleisch, Tomaten-Sahne- und Hollandaise-Sauce': 'with fried vegetables, doner meat, creamy tomato sauce and hollandaise',
    'mit Spinat, Broccoli, Paprika und Tomaten-Sahne-Hollandaise': 'with spinach, broccoli, peppers and creamy tomato hollandaise',
    'mit Broccoli, Hähnchenbrust und Tomaten-Sahne-Hollandaise': 'with broccoli, chicken breast and creamy tomato hollandaise',
    'mit Thunfisch und Tomaten-Sahne-Hollandaise': 'with tuna and creamy tomato hollandaise',
    'mit Dönerfleisch und Tomaten-Sahne-Hollandaise': 'with doner meat and creamy tomato hollandaise',
    'mit gebratenem Gemüse, Dönerfleisch und Tomaten-Sahne-Hollandaise': 'with fried vegetables, doner meat and creamy tomato hollandaise',
    'mit Dönerfleisch, Pommes, Tomaten-Sahne- und Hollandaise-Sauce': 'with doner meat, fries, creamy tomato sauce and hollandaise',

    // ---- Karte: Gerichte (nur was sich wörtlich übersetzen lässt) ----
    'Das süße Frühstück': 'The sweet breakfast', 'Das ganz kleine Frühstück': 'The very small breakfast', 'Brötchen mit Butter und Rührei': 'Bread roll with butter and scrambled eggs',
    'Das kleine Frühstück': 'The small breakfast', 'Das herzhafte Frühstück': 'The savoury breakfast', 'Lachsbrötchen': 'Salmon roll',
    '1 gekochtes Ei': '1 boiled egg', 'Portion Rührei': 'Scrambled eggs', 'Portion Bio-Lachs': 'Organic salmon', 'Portion Marmelade oder Bio-Schokocreme': 'Jam or organic chocolate spread',
    'Portion Wurst oder Bio-Käse': 'Cold cuts or organic cheese', 'Bio-Müsli mit Milch oder Joghurt und Obst': 'Organic muesli with milk or yoghurt and fruit',
    'Schinken': 'Ham', 'Krabben': 'Shrimp', 'Spinat': 'Spinach', 'Käse': 'Cheese', 'Spezial': 'Special', 'Rigatoni Spezial': 'Rigatoni Special',
    'Hollandaise-Schnitzel': 'Schnitzel with hollandaise', 'Jägerschnitzel': 'Hunter’s schnitzel', 'Paprikaschnitzel': 'Bell pepper schnitzel', 'Broccoli-Schnitzel': 'Broccoli schnitzel',
    'Hawaii-Schnitzel': 'Hawaiian schnitzel', 'Försterrahm-Schnitzel': 'Forester’s cream schnitzel', 'Döner-Schnitzel': 'Doner schnitzel', 'Rahmschnitzel': 'Cream sauce schnitzel',
    'Pommes': 'Fries', 'Kroketten': 'Potato croquettes', 'Falafel-Portion': 'Falafel (portion)', 'Falafel-Teller': 'Falafel plate', 'Nuggets (9 Stück)': 'Nuggets (9 pieces)',
    'Chilli-Cheeseburger': 'Chilli cheeseburger',
    'Eistee (0,33 l)': 'Iced tea (0.33 l)', 'Apfelschorle (0,33 l)': 'Apple spritzer (0.33 l)', 'Mineralwasser (0,33 l)': 'Mineral water (0.33 l)', 'Orangensaft (0,3 l)': 'Orange juice (0.3 l)',
    'Krombacher alkoholfrei (0,33 l)': 'Krombacher alcohol-free (0.33 l)', 'Radler (0,33 l)': 'Radler, shandy (0.33 l)', 'Erdinger Weizen (0,33 l)': 'Erdinger wheat beer (0.33 l)',
    'Wein, rot oder weiß (0,2 l)': 'Wine, red or white (0.2 l)', 'Sekt (0,2 l)': 'Sparkling wine (0.2 l)', 'Wodka (4 cl)': 'Vodka (4 cl)', 'Liköre (4 cl)': 'Liqueurs (4 cl)',
    'Tasse Kaffee': 'Cup of coffee', 'Pott Kaffee': 'Mug of coffee', 'Milchkaffee': 'Café au lait', 'Heiße Schokolade': 'Hot chocolate', 'Heiße Schokolade mit Sahne': 'Hot chocolate with whipped cream',
    'Türkischer Tee': 'Turkish tea', 'Haustee': 'House tea', 'Schwarzer Tee': 'Black tea', 'Grüner Tee': 'Green tea', 'Pfefferminztee': 'Peppermint tea', 'Kamillentee': 'Camomile tea',
    'Früchtetee': 'Fruit tea', 'Rooibos-Tee': 'Rooibos tea'
  };
})();
