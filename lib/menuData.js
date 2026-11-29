export const MENU = [
  { slug: "mezze", section: "Mezze", items: [
    { id: "m1", name: "Smoked baba ghanoush", note: "Aubergine, tahini, pomegranate, baladi bread", price: 95, img: "hummus" },
    { id: "m2", name: "Hummus, brown butter", note: "Chickpeas, cumin, warm pine nuts", price: 85, img: "salad" },
    { id: "m3", name: "Roasted beetroot, labneh", note: "Walnuts, dill, date syrup", price: 85, img: "mezze2" },
    { id: "m4", name: "Fried halloumi, fig jam", note: "Sesame, thyme, lemon", price: 120, img: "mezze3" },
    { id: "m5", name: "Crisp falafel", note: "Green inside, tahini, pickled turnip", price: 70, img: "falafel" },
    { id: "m6", name: "Stuffed vine leaves", note: "Rice, herbs, lemon, served warm", price: 90, img: "leaves" },
    { id: "m7", name: "Mezze board for two", note: "Six of our cold and hot mezze, bread", price: 260, img: "mezze", signature: true } ] },
  { slug: "salads", section: "Soup and salad", items: [
    { id: "s1", name: "Lentil soup", note: "Cumin, caramelised onion, crisp bread", price: 65, img: "mezze4" },
    { id: "s2", name: "Fattoush", note: "Sumac, radish, toasted bread, pomegranate molasses", price: 80, img: "falafel2" },
    { id: "s3", name: "Rocket and goat's cheese", note: "Pomegranate, walnuts, honey dressing", price: 110, img: "falafel3" } ] },
  { slug: "grill", section: "From the grill", items: [
    { id: "g1", name: "Charcoal kofta", note: "Beef and lamb, parsley, tahini", price: 245, img: "kofta", signature: true },
    { id: "g2", name: "Chicken shish tawook", note: "Garlic and yoghurt marinade, toum", price: 210, img: "kebab" },
    { id: "g3", name: "Lamb chops", note: "Rosemary, grilled onions, harissa", price: 420, img: "chops", signature: true },
    { id: "g4", name: "Mixed grill for two", note: "Kofta, tawook, chops, grilled vegetables", price: 640, img: "grill" },
    { id: "g5", name: "Chicken shawarma plate", note: "Pickles, garlic sauce, hand-cut chips", price: 190, img: "shawarma" },
    { id: "g6", name: "Rack of lamb", note: "Pomegranate glaze, charred leeks", price: 520, img: "rack" } ] },
  { slug: "pot", section: "From the pot", items: [
    { id: "p1", name: "Molokhia with roast chicken", note: "Garlic and coriander ta'leya, rice", price: 215, img: "chicken", signature: true },
    { id: "p2", name: "Slow lamb shank", note: "Saffron rice, caramelised onion", price: 395, img: "shank", signature: true },
    { id: "p3", name: "Sea bass sayadeya", note: "Caramelised onion rice, lemon, tahini", price: 385, img: "rice" },
    { id: "p4", name: "Stuffed pigeon", note: "Freekeh, spices, a little butter", price: 360, img: "roast" },
    { id: "p5", name: "Roast chicken, freekeh", note: "Half bird, smoked grain, herbs", price: 240, img: "platter" },
    { id: "p6", name: "Spiced lamb rice", note: "Cinnamon, toasted nuts, yoghurt", price: 310, img: "rice2" } ] },
  { slug: "sweet", section: "To finish", items: [
    { id: "d1", name: "Om Ali", note: "Warm milk, pastry, pistachio", price: 115, img: "dessert" },
    { id: "d2", name: "Pistachio baklava", note: "Hand-rolled, orange blossom syrup", price: 130, img: "baklava2" },
    { id: "d3", name: "Kunafa nest", note: "Crisp threads, cream, honey", price: 125, img: "baklava3", signature: true },
    { id: "d4", name: "Baklava selection", note: "Four pieces, mixed nuts", price: 120, img: "baklava" } ] },
  { slug: "drinks", section: "Tea and coffee", items: [
    { id: "t1", name: "Arabic coffee", note: "Cardamom, served in a small cup", price: 45, img: "coffee" },
    { id: "t2", name: "Mint tea, Egyptian style", note: "Fresh leaves, brewed strong", price: 40, img: "coffee2" },
    { id: "t3", name: "Hibiscus", note: "Served cold, a little sweet", price: 50, img: "coffee2" } ] },
];
export const SIGNATURE = MENU.flatMap((s) => s.items).filter((i) => i.signature);
export const GALLERY = ["hero","fire","kofta","room","dessert","chops","terrace","mezze","chef","baklava3","room2","coffee","shank","dining","platter","chef2"];
export const REVIEWS = [
  { name: "Mariam A.", text: "The lamb shank fell apart with a spoon and the bread came out of the oven while we sat. We booked again before leaving.", where: "Dinner for four" },
  { name: "Omar S.", text: "Warm room, quick service, and the mezze board is big enough for a table of three. Kunafa to finish is a must.", where: "Friday lunch" },
  { name: "Dina R.", text: "Booked the back room for my mother's birthday. The team handled the cake, the candles and the dietary notes without being asked twice.", where: "Private dining" },
];
export const PACKAGES = [
  { name: "Table for twelve", price: "From EGP 900 per guest", text: "A shared mezze course, two mains from the grill, dessert and tea. Seated in the main room.", img: "dining" },
  { name: "The back room", price: "From EGP 1,400 per guest", text: "Your own room for up to 24 guests, a set menu of five courses and a dedicated server.", img: "room3" },
  { name: "Full venue", price: "Ask for a quote", text: "Exclusive use of the restaurant and terrace for up to 60 guests, with live grill and a dessert table.", img: "terrace" },
];
export const FAQ = [
  { q: "Do I need a reservation?", a: "We keep half the tables for walk-ins, but evenings and Fridays fill up fast. Booking is free." },
  { q: "Do you cater for vegetarians and allergies?", a: "Yes. Most mezze and salads are vegetarian. Tell us about allergies when you book and the kitchen will plan around them." },
  { q: "Is there parking?", a: "There is street parking on the block and a paid garage two minutes away." },
  { q: "Can I bring a cake?", a: "Of course. We will plate and serve it for a small fee of EGP 50." },
];
export const HOURS = [["Saturday to Thursday", "12:00 to 00:00"], ["Friday", "13:00 to 00:30"]];
export const TIMELINE = [
  { year: "2016", title: "A clay oven and twelve tables", text: "Karim Saleh opens a small room in Zamalek with a clay oven in the middle and a short menu written by hand." },
  { year: "2019", title: "Charcoal moves in", text: "A long charcoal grill replaces the gas range. The kofta and the lamb chops become the dishes people ask for." },
  { year: "2021", title: "Closer to the farm", text: "Two farms, one fisherman, one lamb producer. Menus now change every month." },
  { year: "Today", title: "Still a neighbourhood room", text: "We grew to a terrace and a back room, but the cooks still work where you can see them." },
];
export const TEAM = [
  { img: "chef", name: "Karim Saleh", role: "Head chef and founder" },
  { img: "chef2", name: "Youssef Hamdy", role: "Grill and fire" },
  { img: "fire", name: "Nada Fouad", role: "Bread and pastry" },
];
export const TIMES = ["13:00", "15:00", "19:00", "21:00"];
export const CAPACITY_PER_SLOT = 12;
