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
    'Vegetarisch': 'Vegetarian', 'Scharf': 'Spicy', 'Kategorien': 'Categories', 'Gericht oder Nummer suchen …': 'Search for a dish or number …',
    'Speisekarte durchsuchen': 'Search the menu', 'Nichts gefunden. Ruf uns einfach an – wir helfen gern.': 'Nothing found. Just give us a call – we are happy to help.',
    'Impressum': 'Legal notice', 'Datenschutz': 'Privacy', 'Allergene &amp; Zusatzstoffe': 'Allergens &amp; additives',

    // ---- Karte: Rubriken und Hinweise ----
    'Bei jedem Frühstück ist ein Pott Kaffee oder Tee enthalten, für Kinder ein Apfelsaft, Wasser oder ein kleiner Kakao.': 'Every breakfast includes a mug of coffee or tea – for children an apple juice, water or a small hot chocolate.',
    'Alle Pizzen ohne Tomatensauce.': 'All of these pizzas come without tomato sauce.',
    'Alle Pizzabrötchen mit Sauce.': 'All pizza rolls come with sauce.',
    'Alle Rollos mit Käse überbacken und Saucen.': 'All rollos are topped with melted cheese and served with sauces.',
    'Alle mit Käse überbacken.': 'All topped with melted cheese.',
    '100 % homemade · 100 % halal': '100% homemade · 100% halal',
    'mit Thunfisch & Pilzen': 'with tuna & mushrooms',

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
    'Eistee (0,33 l)': 'Iced tea (0.33 l)', 'Apfelschorle (0,33 l)': 'Apple spritzer (0.33 l)', 'Mineralwasser (0,25 l)': 'Mineral water (0.25 l)', 'Orangensaft (0,3 l)': 'Orange juice (0.3 l)',
    'Radler': 'Radler (shandy)', 'Alkoholfreies Bier': 'Alcohol-free beer', 'Weizenbier': 'Wheat beer', 'Erdinger Weizen': 'Erdinger wheat beer',
    'Wein, rot oder weiß (0,2 l)': 'Wine, red or white (0.2 l)', 'Sekt (0,2 l)': 'Sparkling wine (0.2 l)', 'Wodka (4 cl)': 'Vodka (4 cl)', 'Liköre (4 cl)': 'Liqueurs (4 cl)',
    'Tasse Kaffee': 'Cup of coffee', 'Pott Kaffee': 'Mug of coffee', 'Milchkaffee': 'Café au lait', 'Heiße Schokolade': 'Hot chocolate', 'Heiße Schokolade mit Sahne': 'Hot chocolate with whipped cream',
    'Türkischer Tee': 'Turkish tea', 'Haustee': 'House tea', 'Schwarzer Tee': 'Black tea', 'Grüner Tee': 'Green tea', 'Pfefferminztee': 'Peppermint tea', 'Kamillentee': 'Camomile tea',
    'Früchtetee': 'Fruit tea', 'Rooibos-Tee': 'Rooibos tea'
  };
})();
