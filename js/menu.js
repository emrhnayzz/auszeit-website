// Aus:Zeit – Stammdaten und Speisekarte (Stand Dezember 2026).
// Eintrag: [Nr, Name, Preis, Kennzeichen, Hinweis] – bei sizes:true: [Nr, Name, groß, klein, Kennzeichen, Hinweis]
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
    { id: 'pizza', name: 'Pizza', sizes: true, items: [
      [1, 'Margherita', 7.5, 5.5, 'v'], [2, 'Salami', 9, 6], [3, 'Schinken', 9, 6], [4, 'Hawaii', 9.5, 6], [5, 'Rustica', 9.5, 6],
      [6, 'Pikant', 10, 7], [7, 'Diavolo', 10, 7, 's'], [8, 'Mista', 9.5, 6], [9, 'Milano', 10, 7], [10, 'Tonno', 10, 7],
      [11, 'Thun Funghi', 10, 7, '', 'mit Thunfisch & Pilzen'], [12, 'Sucuk', 9.5, 6.5], [13, 'Krabben', 10, 7],
      [14, 'Prosciutto Funghi', 9.5, 6.5], [15, 'Mozzarella', 9.5, 6.5, 'v'], [16, 'Garlion', 9.5, 6.5, 's'],
      [17, 'Vegetaria', 9.5, 6.5, 'v'], [18, 'Funghi', 8.5, 6, 'v'], [19, 'Broccoli', 8.5, 6, 'v'], [20, 'Spinat', 8.5, 6, 'v'],
      [21, 'Popeye', 9, 6.5], [22, 'Rüthen', 10, 7], [23, 'Drewer', 10, 7.5], [24, 'Memko', 11, 8], [25, 'Ali', 10, 7],
      [26, 'Aus Zeit', 12, 8], [27, 'Altenrüthen', 12, 8]
    ] },
    { id: 'pide', name: 'Pide', items: [[35, 'Pide 1', 9], [36, 'Pide 2', 8.5]] },
    { id: 'calzone', name: 'Calzone', items: [[41, 'Calzone Auszeit', 10], [42, 'Calzone Tonno', 10], [43, 'Calzone Venezia', null]] },
    { id: 'hollandaise', name: 'Hollandaise-Pizzen', note: 'Alle Pizzen ohne Tomatensauce.', items: [
      [50, 'Östereiden', 10], [51, 'Kneblinghausen', 10], [52, 'Reuters', 10], [53, 'Rosella', 11], [54, 'Papo', 10], [55, 'Spitto', 11]
    ] },
    { id: 'pizzabroetchen', name: 'Pizzabrötchen', note: 'Alle Pizzabrötchen mit Sauce.', items: [
      [60, 'Panini', 4], [61, 'Käse', 6.5, 'v'], [62, 'Salami', 7.5], [64, 'Tonno', 8], [65, 'Sucuk', 8], [66, 'Döner', 8], [67, 'Spinat', 8.5, 'v'], [68, 'Spezial', 9]
    ] },
    { id: 'rollos', name: 'Rollos', note: 'Alle Rollos mit Käse überbacken und Saucen.', items: [
      [75, 'Rollo Menzel', 10], [76, 'Rollo Meiste', 10], [77, 'Rollo Vegi', 11, 'v'], [78, 'Rollo Chef', 11], [79, 'Rollo Deluxe', 12, 's']
    ] },
    { id: 'schnitzel', name: 'Schnitzelgerichte', items: [
      [85, 'Hollandaise-Schnitzel', 10], [86, 'Jägerschnitzel', 10], [87, 'Paprikaschnitzel', 10], [88, 'Broccoli-Schnitzel', 11], [89, 'Hawaii-Schnitzel', 11],
      [90, 'Försterrahm-Schnitzel', 11], [91, 'Döner-Schnitzel', 11], [92, 'Aus-Zeit-Schnitzel', 12], [93, 'Rahmschnitzel', 10]
    ] },
    { id: 'nudeln', name: 'Nudelgerichte', items: [
      [100, 'Rigatoni Classico', 8.5], [101, 'Rigatoni Parma', 9.5], [102, 'Rigatoni Veggi', 9.5, 'v'], [103, 'Rigatoni Memet', 10]
    ] },
    { id: 'ueberbacken', name: 'Nudeln überbacken', note: 'Alle mit Käse überbacken.', items: [
      [110, 'Rigatoni Zuzu', 10], [111, 'Rigatoni Aus Zeit', 10], [112, 'Rigatoni Mamko', 10], [113, 'Rigatoni Chef', 10], [114, 'Rigatoni Spezial', 11], [115, 'Capsilon', 11, 's']
    ] },
    { id: 'snacks', name: 'Kleine Snacks', items: [
      [120, 'Pommes', 3.5, 'v'], [121, 'Kroketten', 3.5, 'v'], [122, 'Bratwurst', 3], [123, 'Currywurst', 3.5], [124, 'Mantaplatte', 7.5],
      [125, 'Falafel-Portion', 4.5, 'v'], [126, 'Falafel-Teller', 10, 'v'], [127, 'Nuggets (9 Stück)', 5]
    ] },
    { id: 'burger', name: 'Hamburger', note: '100 % homemade · 100 % halal', items: [
      [130, 'Hamburger', 6.5], [131, 'Cheeseburger', 7], [132, 'Chickenburger', 6.5], [133, 'Chilli-Cheeseburger', 7]
    ] },
    { id: 'soft', name: 'Softgetränke', items: [
      [0, 'Coca-Cola (0,33 l)', 2.5], [0, 'Cola Zero (0,33 l)', 2.5], [0, 'Fanta (0,33 l)', 2.5], [0, 'Fanta Exotic (0,33 l)', 2.5], [0, 'Sprite (0,33 l)', 2.5],
      [0, 'Mezzo Mix (0,33 l)', 2.5], [0, 'Uludağ (0,33 l)', 2.5], [0, 'Eistee (0,33 l)', 2.5], [0, 'Apfelschorle (0,33 l)', 2.5],
      [0, 'Mineralwasser (0,25 l)', 2], [0, 'Durstlöscher (0,5 l)', 2], [0, 'Orangensaft (0,3 l)', 3.5]
    ] },
    { id: 'alkohol', name: 'Alkoholische Getränke', items: [
      [0, 'Pils', 2.8], [0, 'Radler', 2.8], [0, 'Alkoholfreies Bier', 2.8], [0, 'Weizenbier', 4], [0, 'Erdinger Weizen', 4],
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
