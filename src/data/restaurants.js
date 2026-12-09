const restaurants = [
  {
    id: "1",
    name: "Pizzeria Napoli",
    category: "Italijanska",
    location: "Velenje",
    rating: 4.8,
    price: "€€",
    description: "Pristne italijanske pice iz krušne peči, pripravljene iz svežih sestavin.",
    imageUrl: "https://images.unsplash.com/photo-1579751626657-72bc17010498?auto=format&fit=crop&w=1000&q=80",
    dishes: ["Margherita – 9,50 €", "Capricciosa – 11,00 €", "Quattro formaggi – 12,00 €"]
  },
  {
    id: "2",
    name: "Burger House",
    category: "Burgerji",
    location: "Celje",
    rating: 4.7,
    price: "€€",
    description: "Sočni burgerji, domače omake in hrustljav krompirček.",
    imageUrl: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=1000&q=80",
    dishes: ["Classic burger – 10,00 €", "Cheese burger – 11,50 €", "Veggie burger – 10,50 €"]
  },
  {
    id: "3",
    name: "Azijska Hiša",
    category: "Azijska",
    location: "Ljubljana",
    rating: 4.6,
    price: "€€",
    description: "Raznolike azijske jedi, sveže pripravljeni rezanci in riževe sklede.",
    imageUrl: "https://images.unsplash.com/photo-1552566626-52f8b828add9?auto=format&fit=crop&w=1000&q=80",
    dishes: ["Pad thai – 12,00 €", "Sushi mix – 15,00 €", "Kokošji ramen – 13,00 €"]
  },
  {
    id: "4",
    name: "Bistro Pri Parku",
    category: "Domača",
    location: "Velenje",
    rating: 4.5,
    price: "€",
    description: "Domače malice in kosila v prijetnem ambientu ob parku.",
    imageUrl: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=1000&q=80",
    dishes: ["Goveja juha – 4,00 €", "Dunajski zrezek – 12,00 €", "Solatni krožnik – 9,00 €"]
  },
  {
    id: "5",
    name: "Green Garden",
    category: "Vegetarijanska",
    location: "Maribor",
    rating: 4.9,
    price: "€€",
    description: "Sveže vegetarijanske in veganske jedi iz lokalnih sestavin.",
    imageUrl: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=1000&q=80",
    dishes: ["Buddha skleda – 11,00 €", "Veganski wrap – 9,00 €", "Zelenjavna juha – 6,00 €"]
  },
  {
    id: "6",
    name: "Steak Corner",
    category: "Žar",
    location: "Celje",
    rating: 4.7,
    price: "€€€",
    description: "Izbrani kosi mesa z žara in priloge po želji.",
    imageUrl: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=1000&q=80",
    dishes: ["Ribeye steak – 25,00 €", "Piščanec na žaru – 14,00 €", "Mešana plošča – 22,00 €"]
  },
  {
    id: "7",
    name: "Sushi Time",
    category: "Azijska",
    location: "Ljubljana",
    rating: 4.6,
    price: "€€€",
    description: "Sushi, maki in druge japonske specialitete.",
    imageUrl: "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?auto=format&fit=crop&w=1000&q=80",
    dishes: ["California roll – 9,00 €", "Salmon nigiri – 8,00 €", "Sushi set – 18,00 €"]
  },
  {
    id: "8",
    name: "Sladka Ura",
    category: "Sladice",
    location: "Velenje",
    rating: 4.8,
    price: "€",
    description: "Kavarniške sladice, torte in dobra kava.",
    imageUrl: "https://images.unsplash.com/photo-1551024506-0bccd828d307?auto=format&fit=crop&w=1000&q=80",
    dishes: ["Čokoladna torta – 5,00 €", "Cheesecake – 4,80 €", "Kava – 2,00 €"]
  },
  {
    id: "9",
    name: "Mehiški Kotiček",
    category: "Mehiška",
    location: "Maribor",
    rating: 4.5,
    price: "€€",
    description: "Tacos, burritos in pikantne mehiške specialitete.",
    imageUrl: "https://images.unsplash.com/photo-1551503766-ac63dfa6401c?auto=format&fit=crop&w=1000&q=80",
    dishes: ["Tacos – 10,00 €", "Burrito – 12,00 €", "Quesadilla – 11,00 €"]
  },
  {
    id: "10",
    name: "Mediteran",
    category: "Mediteranska",
    location: "Koper",
    rating: 4.7,
    price: "€€",
    description: "Sredozemske jedi, ribe in sveže sezonske sestavine.",
    imageUrl: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1000&q=80",
    dishes: ["Brancin – 19,00 €", "Rižota z morskimi sadeži – 16,00 €", "Grška solata – 9,00 €"]
  }
];

export default restaurants;