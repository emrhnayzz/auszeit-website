// Aus:Zeit – Stammdaten und Speisekarte (Stand Dezember 2026).
// Eintrag: [Nr, Name, Preis, Kennzeichen, Zutaten] – bei sizes:true: [Nr, Name, groß, klein, Kennzeichen, Zutaten]
// Kennzeichen: s = scharf (laut Karte), v = vegetarisch
window.AZ = {
  tel: { text: '02952 6799939', href: 'tel:+4929526799939' },
  street: 'Am Markt 3',
  city: '59602 Rüthen',
  maps: 'https://www.google.com/maps/search/?api=1&query=Am+Markt+3%2C+59602+R%C3%BCthen',
  // Minuten ab Mitternacht, 0 = Sonntag. Dienstag ist Ruhetag.
  hours: {
    0: [[540, 1260]],
    1: [[510, 840], [960, 1260]],
    2: [],
    3: [[510, 840], [960, 1260]],
    4: [[510, 840], [960, 1260]],
    5: [[510, 840], [960, 1260]],
    6: [[540, 1290]]
  },
  menu: [
    { id: 'fruehstueck', name: 'Frühstück', note: 'Bei jedem Frühstück ist ein Pott Kaffee oder Tee enthalten, für Kinder ein Apfelsaft, Wasser oder ein kleiner Kakao.', items: [
      [0, 'Das süße Frühstück', 6], [0, 'Das ganz kleine Frühstück', 5], [0, 'Brötchen mit Butter und Rührei', 7.2],
      [0, 'Das kleine Frühstück', 7.2], [0, 'Das herzhafte Frühstück', 9.9], [0, 'Lachsbrötchen', 8.5]
    ] },
    { id: 'extras', name: 'Frühstück-Extras', items: [
      [0, '1 gekochtes Ei', 1], [0, 'Portion Rührei', 2.8], [0, 'Portion Bio-Lachs', 4.8], [0, 'Portion Marmelade oder Bio-Schokocreme', 1],
      [0, 'Portion Wurst oder Bio-Käse', 1.8], [0, 'Bio-Müsli mit Milch oder Joghurt und Obst', 5.8]
    ] },
    { id: 'pizza', name: 'Pizza', sizes: true, note: 'Alle mit Tomatensauce und Käse · groß Ø 28 cm, klein Ø 22 cm. Jede Pizza ist auch als Familienpizza erhältlich.', items: [
      [1, 'Margherita', 7.5, 5.5, 'v', 'mit Tomatensauce und Käse'],
      [2, 'Salami', 9, 6, '', 'mit Salami'],
      [3, 'Schinken', 9, 6, '', 'mit Schinken'],
      [4, 'Hawaii', 9.5, 6, '', 'mit Schinken und Ananas'],
      [5, 'Rustica', 9.5, 6, '', 'mit Salami, Paprika und Pilzen'],
      [6, 'Pikant', 10, 7, '', 'mit Salami, Schinken, Paprika und Jalapeños'],
      [7, 'Diavolo', 10, 7, 's', 'mit Salami, Thunfisch und Jalapeños'],
      [8, 'Mista', 9.5, 6, '', 'mit Salami, Schinken, Paprika und Pilzen'],
      [9, 'Milano', 10, 7, '', 'mit Salami, Schinken, Thunfisch und Pilzen'],
      [10, 'Tonno', 10, 7, '', 'mit Thunfisch und Zwiebeln'],
      [11, 'Thun Funghi', 10, 7, '', 'mit Thunfisch und Pilzen'],
      [12, 'Sucuk', 9.5, 6.5, '', 'mit Knoblauchwurst'],
      [13, 'Krabben', 10, 7, '', 'mit Krabben und Knoblauch'],
      [14, 'Prosciutto Funghi', 9.5, 6.5, '', 'mit Schinken und Pilzen'],
      [15, 'Mozzarella', 9.5, 6.5, 'v', 'mit Tomatenscheiben und Käse'],
      [16, 'Garlion', 9.5, 6.5, 's', 'mit Schinken, Zwiebeln und Jalapeños'],
      [17, 'Vegetaria', 9.5, 6.5, 'v', 'mit Broccoli, Pilzen, Paprika und Mais'],
      [18, 'Funghi', 8.5, 6, 'v', 'mit Pilzen'],
      [19, 'Broccoli', 8.5, 6, 'v', 'mit Broccoli'],
      [20, 'Spinat', 8.5, 6, 'v', 'mit Spinat'],
      [21, 'Popeye', 9, 6.5, 'v', 'mit Spinat, Zwiebeln und Knoblauch'],
      [22, 'Rüthen', 10, 7, '', 'mit Dönerfleisch, Zwiebeln und Sauce'],
      [23, 'Drewer', 10, 7.5, '', 'mit Dönerfleisch und Paprika'],
      [24, 'Memko', 11, 8, '', 'mit Dönerfleisch, Sucuk, Jalapeños und Hollandaise'],
      [25, 'Ali', 10, 7, '', 'mit Thunfisch, Broccoli, Paprika und Pilzen'],
      [26, 'Aus Zeit', 12, 8, '', 'mit Hähnchenbrust und Salat'],
      [27, 'Altenrüthen', 12, 8, '', 'mit Dönerfleisch, Salat und Sauce']
    ] },
    { id: 'pide', name: 'Pide', items: [
      [35, 'Pide 1', 9, '', 'mit Dönerfleisch, Feta und Sucuk'],
      [36, 'Pide 2', 8.5, '', 'mit Spinat, Knoblauchwurst und Gouda']
    ] },
    { id: 'calzone', name: 'Calzone', items: [
      [41, 'Calzone Auszeit', 10, '', 'mit Dönerfleisch und Zwiebeln'],
      [42, 'Calzone Tonno', 10, '', 'mit Thunfisch und Zwiebeln'],
      [43, 'Calzone Venezia', 10, '', 'mit Salami, Schinken und Pilzen']
    ] },
    { id: 'hollandaise', name: 'Hollandaise-Pizzen', note: 'Alle Pizzen ohne Tomatensauce · groß, Ø 28 cm.', items: [
      [50, 'Östereiden', 10, '', 'mit Dönerfleisch und Hollandaise'],
      [51, 'Kneblinghausen', 10, '', 'mit Schinken, Broccoli und Hollandaise'],
      [52, 'Reuters', 10, '', 'mit Hähnchenbrust, Broccoli und Hollandaise'],
      [53, 'Rosella', 11, '', 'mit Dönerfleisch, Sucuk, Broccoli und Hollandaise'],
      [54, 'Papo', 10, 'v', 'mit Paprika, Peperoni, Spinat und Hollandaise'],
      [55, 'Spitto', 11, '', 'mit Thunfisch, Spinat, Sucuk und Hollandaise']
    ] },
    { id: 'pizzabroetchen', name: 'Pizzabrötchen', note: 'Alle Pizzabrötchen mit Sauce.', items: [
      [60, 'Panini', 4], [61, 'Käse', 6.5, 'v'], [62, 'Salami', 7.5], [63, 'Schinken', 7.5], [64, 'Tonno', 8], [65, 'Sucuk', 8], [66, 'Döner', 8],
      [67, 'Spinat', 8.5, 'v', 'mit Spinat, Pilzen und Paprika'],
      [68, 'Spezial', 9, '', 'mit Fleisch, Sucuk und Hollandaise']
    ] },
    { id: 'rollos', name: 'Rollos', note: 'Alle Rollos mit Käse überbacken und Saucen.', items: [
      [75, 'Rollo Menzel', 10, '', 'mit Salami, Schinken und Pilzen'],
      [76, 'Rollo Meiste', 10, '', 'mit Thunfisch, Zwiebeln und Feta'],
      [77, 'Rollo Vegi', 11, 'v', 'mit Spinat, Paprika, Broccoli und Pilzen'],
      [78, 'Rollo Chef', 11, '', 'mit Dönerfleisch, Sucuk und Zwiebeln'],
      [79, 'Rollo Deluxe', 12, 's', 'mit Dönerfleisch, Sucuk, Hollandaise und Jalapeños']
    ] },
    { id: 'schnitzel', name: 'Schnitzelgerichte', items: [
      [85, 'Hollandaise-Schnitzel', 10, '', 'mit Hollandaisesauce, Pommes und Salat'],
      [86, 'Jägerschnitzel', 10, '', 'mit Jägersauce, Pommes und Salat'],
      [87, 'Paprikaschnitzel', 10, '', 'mit Paprikasauce, Pommes und Salat'],
      [88, 'Broccoli-Schnitzel', 11, '', 'mit Broccoli überbacken, dazu Pommes und Salat'],
      [89, 'Hawaii-Schnitzel', 11, '', 'mit Schinken und Ananas überbacken, dazu Pommes und Salat'],
      [90, 'Försterrahm-Schnitzel', 11, '', 'mit gebratenen Pilzen, Rahmsauce, Pommes und Salat'],
      [91, 'Döner-Schnitzel', 11, '', 'mit Dönerfleisch und Hollandaise überbacken, dazu Pommes und Salat'],
      [92, 'Aus-Zeit-Schnitzel', 12, '', 'mit gebratenem Gemüse und Sahne-Hollandaise-Sauce, mit Käse überbacken'],
      [93, 'Rahmschnitzel', 10, '', 'mit Rahmsauce, Pommes und Salat']
    ] },
    { id: 'nudeln', name: 'Nudelgerichte', items: [
      [100, 'Rigatoni Classico', 8.5, 'v', 'mit Tomaten-Sahne-Sauce'],
      [101, 'Rigatoni Parma', 9.5, '', 'mit Schinken, Broccoli und Tomaten-Sahne-Sauce'],
      [102, 'Rigatoni Veggi', 9.5, 'v', 'mit gebratenem Gemüse und Tomaten-Sahne-Sauce'],
      [103, 'Rigatoni Memet', 10, '', 'mit gebratenem Gemüse, Dönerfleisch, Tomaten-Sahne- und Hollandaise-Sauce']
    ] },
    { id: 'ueberbacken', name: 'Nudeln überbacken', note: 'Alle mit Käse überbacken.', items: [
      [110, 'Rigatoni Zuzu', 10, 'v', 'mit Spinat, Broccoli, Paprika und Tomaten-Sahne-Hollandaise'],
      [111, 'Rigatoni Aus Zeit', 10, '', 'mit Broccoli, Hähnchenbrust und Tomaten-Sahne-Hollandaise'],
      [112, 'Rigatoni Mamko', 10, '', 'mit Thunfisch und Tomaten-Sahne-Hollandaise'],
      [113, 'Rigatoni Chef', 10, '', 'mit Dönerfleisch und Tomaten-Sahne-Hollandaise'],
      [114, 'Rigatoni Spezial', 11, '', 'mit gebratenem Gemüse, Dönerfleisch und Tomaten-Sahne-Hollandaise'],
      [115, 'Capsilon', 11, 's', 'mit Dönerfleisch, Pommes, Tomaten-Sahne- und Hollandaise-Sauce']
    ] },
    { id: 'snacks', name: 'Kleine Snacks', items: [
      [120, 'Pommes', 3.5, 'v'], [121, 'Kroketten', 3.5, 'v'], [122, 'Bratwurst', 3], [123, 'Currywurst', 3.5], [124, 'Mantaplatte', 7.5],
      [125, 'Falafel-Portion', 4.5, 'v'], [126, 'Falafel-Teller', 10, 'v'], [127, 'Nuggets (9 Stück)', 5]
    ] },
    { id: 'burger', name: 'Hamburger', note: '100 % homemade · 100 % halal', items: [
      [130, 'Hamburger', 6.5], [131, 'Cheeseburger', 7], [132, 'Chickenburger', 6.5], [133, 'Chilli-Cheeseburger', 7]
    ] },
    { id: 'soft', name: 'Softgetränke', note: 'Preise inkl. Pfand.', items: [
      [0, 'Coca-Cola (0,33 l)', 2.5], [0, 'Cola Zero (0,33 l)', 2.5], [0, 'Fanta (0,33 l)', 2.5], [0, 'Fanta Exotic (0,33 l)', 2.5], [0, 'Sprite (0,33 l)', 2.5],
      [0, 'Mezzo Mix (0,33 l)', 2.5], [0, 'Uludağ (0,33 l)', 2.5], [0, 'Eistee (0,33 l)', 2.5], [0, 'Apfelschorle (0,33 l)', 2.5],
      [0, 'Mineralwasser (0,33 l)', 2], [0, 'Durstlöscher (0,5 l)', 2], [0, 'Orangensaft (0,3 l)', 3.5]
    ] },
    { id: 'alkohol', name: 'Alkoholische Getränke', items: [
      [0, 'Krombacher Pils (0,33 l)', 2.8], [0, 'Krombacher alkoholfrei (0,33 l)', 2.8], [0, 'Radler (0,33 l)', 2.8], [0, 'Erdinger Weizen (0,33 l)', 4],
      [0, 'Wein, rot oder weiß (0,2 l)', 3.5], [0, 'Sekt (0,2 l)', 3.5], [0, 'Wodka (4 cl)', 4], [0, 'Rum (4 cl)', 3.5], [0, 'Gin (4 cl)', 4],
      [0, 'Whisky (4 cl)', 4.5], [0, 'Tequila (4 cl)', 4.5], [0, 'Liköre (4 cl)', 4], [0, 'Amaretto (4 cl)', 4], [0, 'Jägermeister (4 cl)', 3.5]
    ] },
    { id: 'heiss', name: 'Heißgetränke', items: [
      [0, 'Tasse Kaffee', 2], [0, 'Pott Kaffee', 2.6], [0, 'Kaffee Crema', 2.8], [0, 'Espresso', 2], [0, 'Cappuccino', 3.3], [0, 'Latte Macchiato', 3.8],
      [0, 'Milchkaffee', 3.7], [0, 'Heiße Schokolade', 3.5], [0, 'Heiße Schokolade mit Sahne', 4], [0, 'Türkischer Tee', 2.6], [0, 'Haustee', 2.6],
      [0, 'Schwarzer Tee', 2.6], [0, 'Grüner Tee', 2.6], [0, 'Pfefferminztee', 2.6], [0, 'Kamillentee', 2.6], [0, 'Früchtetee', 2.6],
      [0, 'Rooibos-Tee', 2.6], [0, 'Morgengruß', 2.6]
    ] }
  ]
};
