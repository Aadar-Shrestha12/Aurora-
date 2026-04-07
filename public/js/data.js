const iceCreams = [
    {
        id: 1,
        name: "Vanilla Bean Dream",
        description: "Classic creamy vanilla made with real Madagascar vanilla beans.",
        ingredients: ["Milk", "Cream", "Sugar", "Madagascar Vanilla Beans", "Egg Yolks"],
        price: 4.50,
        image: "https://images.unsplash.com/photo-1558500201-987747e704de?auto=format&fit=crop&q=80&w=800"
    },
    {
        id: 2,
        name: "Chocolate Fudge Brownie",
        description: "Rich dark chocolate ice cream with chunks of chewy fudge brownies.",
        ingredients: ["Milk", "Cream", "Sugar", "Cocoa Powder", "Brownie Pieces", "Fudge Swirl"],
        price: 5.00,
        image: "https://images.unsplash.com/photo-1570197781417-0a82375c9371?auto=format&fit=crop&q=80&w=800"
    },
    {
        id: 3,
        name: "Strawberry Bliss",
        description: "Sweet and refreshing strawberry ice cream bursting with real fruit.",
        ingredients: ["Milk", "Cream", "Sugar", "Fresh Strawberries", "Lemon Juice"],
        price: 4.50,
        image: "https://images.unsplash.com/photo-1557142046-c704a3adf364?auto=format&fit=crop&q=80&w=800"
    },
    {
        id: 4,
        name: "Mint Chocolate Chip",
        description: "Cool mint ice cream loaded with dark chocolate flakes.",
        ingredients: ["Milk", "Cream", "Sugar", "Mint Extract", "Dark Chocolate Chips"],
        price: 4.75,
        image: "https://images.unsplash.com/photo-1559705915-d72b64b3ef86?auto=format&fit=crop&q=80&w=800"
    },
    {
        id: 5,
        name: "Cookie Dough Delight",
        description: "Vanilla ice cream packed with chunks of chocolate chip cookie dough.",
        ingredients: ["Milk", "Cream", "Sugar", "Cookie Dough Chunks", "Chocolate Chips"],
        price: 5.25,
        image: "https://images.unsplash.com/photo-1620589125156-fd5028c5e05b?auto=format&fit=crop&q=80&w=800"
    },
    {
        id: 6,
        name: "Salted Caramel Swirl",
        description: "Sweet caramel ice cream with a hint of sea salt and extra caramel swirls.",
        ingredients: ["Milk", "Cream", "Sugar", "Caramel Sauce", "Sea Salt"],
        price: 5.00,
        image: "https://images.unsplash.com/photo-1575506254425-424a045cae72?auto=format&fit=crop&q=80&w=800"
    },
    {
        id: 7,
        name: "Pistachio Perfection",
        description: "Nutty and creamy pistachio ice cream with roasted pistachio pieces.",
        ingredients: ["Milk", "Cream", "Sugar", "Pistachio Paste", "Roasted Pistachios"],
        price: 5.50,
        image: "https://images.unsplash.com/photo-1502598379101-7fa1559b1dc0?auto=format&fit=crop&q=80&w=800"
    },
    {
        id: 8,
        name: "Coffee Hazelnut",
        description: "Bold coffee ice cream blended with roasted hazelnuts.",
        ingredients: ["Milk", "Cream", "Sugar", "Espresso", "Hazelnuts"],
        price: 5.00,
        image: "https://images.unsplash.com/photo-1497034825429-c343d7c6a68f?auto=format&fit=crop&q=80&w=800"
    },
    {
        id: 9,
        name: "Mango Sorbet",
        description: "Dairy-free, refreshing sorbet made from sweet, ripe mangoes.",
        ingredients: ["Mango Puree", "Water", "Sugar", "Lemon Juice"],
        price: 4.50,
        image: "https://images.unsplash.com/photo-1601362840469-51e4d8d58785?auto=format&fit=crop&q=80&w=800"
    },
    {
        id: 10,
        name: "Rocky Road",
        description: "Chocolate ice cream with marshmallows and toasted almonds.",
        ingredients: ["Milk", "Cream", "Sugar", "Cocoa Powder", "Marshmallows", "Almonds"],
        price: 5.25,
        image: "https://images.unsplash.com/photo-1563805042-7684c8e9e5cb?auto=format&fit=crop&q=80&w=800"
    },
    {
        id: 11,
        name: "Lemon Raspberry Swirl",
        description: "Zesty lemon ice cream laced with a tart raspberry ribbon.",
        ingredients: ["Milk", "Cream", "Sugar", "Lemon Juice", "Raspberry Puree"],
        price: 4.75,
        image: "https://images.unsplash.com/photo-1515022356555-41221b207559?auto=format&fit=crop&q=80&w=800"
    },
    {
        id: 12,
        name: "Peanut Butter Cup",
        description: "Smooth peanut butter ice cream scattered with chocolate peanut butter cups.",
        ingredients: ["Milk", "Cream", "Sugar", "Peanut Butter", "Chocolate Cups"],
        price: 5.50,
        image: "https://images.unsplash.com/photo-1582337402636-23f2f84b6f1d?auto=format&fit=crop&q=80&w=800"
    },
    {
        id: 13,
        name: "Matcha Green Tea",
        description: "Earthy and sweet ice cream made with premium ceremonial matcha.",
        ingredients: ["Milk", "Cream", "Sugar", "Matcha Powder"],
        price: 5.00,
        image: "https://images.unsplash.com/photo-1505394033641-40c6ad1178d7?auto=format&fit=crop&q=80&w=800"
    },
    {
        id: 14,
        name: "Cherry Garcia Mimic",
        description: "Cherry ice cream mixed with dark chocolate flakes and fresh cherries.",
        ingredients: ["Milk", "Cream", "Sugar", "Cherries", "Dark Chocolate"],
        price: 5.25,
        image: "https://images.unsplash.com/photo-1579954115545-a95591f28bfc?auto=format&fit=crop&q=80&w=800"
    },
    {
        id: 15,
        name: "Coconut Almond Fudge",
        description: "Coconut ice cream with toasted almonds and chocolate fudge swirls.",
        ingredients: ["Coconut Milk", "Cream", "Sugar", "Toasted Almonds", "Fudge"],
        price: 5.25,
        image: "https://images.unsplash.com/photo-1549487920-dca75ccdb9da?auto=format&fit=crop&q=80&w=800"
    },
    {
        id: 16,
        name: "Blackberry Sage",
        description: "Unique gourmet pairing of sweet blackberries with a touch of earthy sage.",
        ingredients: ["Milk", "Cream", "Sugar", "Blackberries", "Sage"],
        price: 5.75,
        image: "https://images.unsplash.com/photo-1559182574-d4b9015cfa25?auto=format&fit=crop&q=80&w=800"
    },
    {
        id: 17,
        name: "Dulce de Leche",
        description: "Rich and creamy Latin American caramel ice cream.",
        ingredients: ["Milk", "Cream", "Sugar", "Dulce de Leche"],
        price: 5.00,
        image: "https://images.unsplash.com/photo-1497034825429-c343d7c6a68f?auto=format&fit=crop&q=80&w=800"
    },
    {
        id: 18,
        name: "Cotton Candy Carnival",
        description: "Fun, bright blue and pink ice cream tasting just like the carnival classic.",
        ingredients: ["Milk", "Cream", "Sugar", "Cotton Candy Flavor", "Food Coloring"],
        price: 4.50,
        image: "https://images.unsplash.com/photo-1557142046-c704a3adf364?auto=format&fit=crop&q=80&w=800"
    },
    {
        id: 19,
        name: "Tiramisu Gelato",
        description: "Italian classic dessert turned into creamy gelato with cocoa dusting.",
        ingredients: ["Milk", "Cream", "Sugar", "Mascarpone", "Coffee", "Cocoa"],
        price: 6.00,
        image: "https://images.unsplash.com/photo-1570197781417-0a82375c9371?auto=format&fit=crop&q=80&w=800"
    },
    {
        id: 20,
        name: "Blueberry Cheesecake",
        description: "Cream cheese ice cream swirled with blueberry compote and graham crust.",
        ingredients: ["Milk", "Cream", "Cream Cheese", "Sugar", "Blueberries", "Graham Crumb"],
        price: 5.50,
        image: "https://images.unsplash.com/photo-1558500201-987747e704de?auto=format&fit=crop&q=80&w=800"
    }
];

if (typeof module !== 'undefined' && module.exports) {
    module.exports = iceCreams;
}
