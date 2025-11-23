// import { useEffect, useState } from "react";

// export default function Omenu() {
//   const [card, setCard] = useState([]);

//   useEffect(() => {
//     const loadCardData = async () => {
//       const res = await fetch("/card.json");
//       const data = await res.json();
//       setCard(data);
//     };

//     loadCardData();
//   }, []);

//   console.log(card);
//   return (
//     <>
//       <div className="flex flex-col items-center justify-center py-10 bg-white">
//         {/* Time Text */}
//         <div className="text-center text-yellow-600 italic font-medium text-lg flex items-center">
//           <span className="h-[1px] w-10 bg-yellow-500 mr-2"></span>
//           Popular Items
//           <span className="h-[1px] w-10 bg-yellow-500 ml-2"></span>
//         </div>

//         {/* Divider */}
//         <div className="w-40 border-t border-yellow-500 mt-3 mb-5"></div>

//         {/* Main Heading */}
//         <h2 className="text-3xl font-bold text-gray-900 tracking-wide">
//           From Our Menu
//         </h2>

//         {/* Bottom Divider */}
//         <div className="w-40 border-t border-yellow-500 mt-5"></div>
//       </div>

//       {card.map((item) => (
//         <div key={item.id} className="m-5 space-y-10">
//           <div className="flex justify-between "></div>

//           <div
//             className="flex gap-10 bg-white border-gray-100 border-2 shadow-blue-100 p-5 w-[550px] h-[150px] rounded-md items-center w-64 p-4 bg-white rounded-xl shadow
//             transition-all duration-300 cursor-pointer
//             hover:bg-gray-100"
//           >
//             <img
//               src="src/assets/bburger.jpeg"
//               alt=""
//               className="h-28 w-28 rounded-r-full rounded-b-full "
//             />

//             <div>
//               <div className="flex justify-between">
//                 <h1 className="font-bold text-2xl">{item.name}</h1>
//                 <p>$14.5</p>
//               </div>
//               <p className="font-bold text-gray-400 text-sm">
//                 {}
//               </p>
//             </div>
//           </div>
//         </div>
//       ))}

//       {/* <div className="flex justify-between">
//           <div
//             className="flex gap-10 bg-white border-gray-100 border-2 shadow-blue-100 p-5 w-[550px] h-[150px] rounded-md items-center w-64 p-4 bg-white rounded-xl shadow
//             transition-all duration-300 cursor-pointer
//             hover:rotate-1 hover:shadow-xl"
//           >
//             <img
//               src="src/assets/bburger.jpeg"
//               alt=""
//               className="h-28 w-28 rounded-r-full rounded-b-full "
//             />

//             <div>
//               <div className="flex justify-between">
//                 <h1 className="font-bold text-2xl">Escalope de Veau </h1>
//                 <p>$14.5</p>
//               </div>
//               <p className="font-bold text-gray-400 text-sm">
//                 Roasted duck breast (served pink) with gratin <br></br> potato
//                 and a griottine cherry sauce
//               </p>
//             </div>
//           </div>

//           <div
//             className="flex gap-10 bg-white border-gray-100 border-2 shadow-blue-100 p-5 w-[550px] h-[150px] rounded-md items-center w-64 p-4 bg-white rounded-xl border border-transparent
//             transition-all duration-300 cursor-pointer
//             hover:border-blue-500 hover:shadow-lg hover:shadow-blue-300"
//           >
//             <img
//               src="src/assets/bburger.jpeg"
//               alt=""
//               className="h-28 w-28 rounded-r-full rounded-b-full "
//             />

//             <div>
//               <div className="flex justify-between">
//                 <h1 className="font-bold text-2xl">Escalope de Veau </h1>
//                 <p>$14.5</p>
//               </div>
//               <p className="font-bold text-gray-400 text-sm">
//                 Roasted duck breast (served pink) with gratin <br></br> potato
//                 and a griottine cherry sauce
//               </p>
//             </div>
//           </div>
//         </div> */}

//       <div></div>
//       <div className="flex justify-center">
//         <button className="rounded-md border-b-2 flex items-center gap-2 border-black px-5 py-2 px-4 py-2  text-black rounded-lg hover:scale-105 transition-transform duration-200">
//           View More Menu{" "}
//           <img src="src/assets/arrowr.png" alt="" className="h-4" />
//         </button>
//       </div>
//     </>
//   );
// }









import { useState } from "react";
import { ChefHat, Clock, Star, ArrowRight, X, ShoppingCart } from "lucide-react";

export default function Omenu() {
  const [selectedItem, setSelectedItem] = useState(null);
  const [cart, setCart] = useState([]);


  const menuItems = [
    {
      id: 1,
      name: "Truffle Beef Wellington",
      price: 32.5,
      image: "https://images.unsplash.com/photo-1600891964092-4316c288032e?w=800&q=80",
      category: "Main Course",
      prepTime: "35 min",
      rating: 4.9,
      description: "Premium beef tenderloin wrapped in puff pastry with mushroom duxelles and black truffle.",
      ingredients: ["Beef Tenderloin", "Puff Pastry", "Black Truffle", "Mushrooms", "Foie Gras"],
      calories: 680,
      isSpicy: false,
      isVegetarian: false
    },
    {
      id: 2,
      name: "Lobster Thermidor",
      price: 45.0,
      image: "https://images.unsplash.com/photo-1625944525533-473f1a3d54e7?w=800&q=80",
      category: "Seafood",
      prepTime: "25 min",
      rating: 4.8,
      description: "Succulent lobster meat in a creamy cognac sauce, gratinated with Gruyère cheese.",
      ingredients: ["Fresh Lobster", "Cognac", "Gruyère Cheese", "Heavy Cream", "Mustard"],
      calories: 520,
      isSpicy: false,
      isVegetarian: false
    },
    {
      id: 3,
      name: "Wagyu Ribeye Steak",
      price: 58.0,
      image: "https://images.unsplash.com/photo-1558030006-450675393462?w=800&q=80",
      category: "Signature",
      prepTime: "30 min",
      rating: 5.0,
      description: "Premium A5 Wagyu ribeye, perfectly grilled and served with roasted garlic butter.",
      ingredients: ["A5 Wagyu Beef", "Garlic Butter", "Sea Salt", "Black Pepper", "Rosemary"],
      calories: 850,
      isSpicy: false,
      isVegetarian: false
    },
    {
      id: 4,
      name: "Mediterranean Risotto",
      price: 24.0,
      image: "https://images.unsplash.com/photo-1476124369491-c0e0b8e80532?w=800&q=80",
      category: "Vegetarian",
      prepTime: "28 min",
      rating: 4.7,
      description: "Creamy arborio rice with sun-dried tomatoes, olives, and fresh basil pesto.",
      ingredients: ["Arborio Rice", "Parmesan", "Basil Pesto", "Sun-dried Tomatoes", "Olives"],
      calories: 480,
      isSpicy: false,
      isVegetarian: true
    },
    {
      id: 5,
      name: "Pan-Seared Duck Breast",
      price: 36.5,
      image: "https://images.unsplash.com/photo-1609501676725-7186f017a4b7?w=800&q=80",
      category: "Main Course",
      prepTime: "32 min",
      rating: 4.9,
      description: "Crispy duck breast with cherry gastrique, served with potato gratin and seasonal vegetables.",
      ingredients: ["Duck Breast", "Cherry Sauce", "Potato Gratin", "Green Beans", "Thyme"],
      calories: 620,
      isSpicy: false,
      isVegetarian: false
    },
    {
      id: 6,
      name: "Saffron Seafood Paella",
      price: 42.0,
      image: "https://images.unsplash.com/photo-1534080564583-6be75777b70a?w=800&q=80",
      category: "Seafood",
      prepTime: "40 min",
      rating: 4.8,
      description: "Traditional Spanish paella with prawns, mussels, squid, and saffron-infused rice.",
      ingredients: ["Prawns", "Mussels", "Squid", "Saffron Rice", "Bell Peppers"],
      calories: 590,
      isSpicy: true,
      isVegetarian: false
    },
    {
      id: 7,
      name: "Gourmet Burger Deluxe",
      price: 22.5,
      image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=800&q=80",
      category: "Casual",
      prepTime: "20 min",
      rating: 4.6,
      description: "Double wagyu patty with aged cheddar, caramelized onions, truffle mayo, and brioche bun.",
      ingredients: ["Wagyu Beef", "Aged Cheddar", "Truffle Mayo", "Brioche Bun", "Caramelized Onions"],
      calories: 780,
      isSpicy: false,
      isVegetarian: false
    },
    {
      id: 8,
      name: "Wild Mushroom Ravioli",
      price: 28.0,
      image: "https://images.unsplash.com/photo-1587740908075-9e245070dfaa?w=800&q=80",
      category: "Pasta",
      prepTime: "22 min",
      rating: 4.7,
      description: "Handmade ravioli filled with porcini mushrooms in a sage brown butter sauce.",
      ingredients: ["Fresh Pasta", "Porcini Mushrooms", "Ricotta", "Sage Butter", "Parmesan"],
      calories: 540,
      isSpicy: false,
      isVegetarian: true
    },
    {
      id: 9,
      name: "Miso-Glazed Black Cod",
      price: 48.0,
      image: "https://images.unsplash.com/photo-1580959375944-2c898a6f7c26?w=800&q=80",
      category: "Seafood",
      prepTime: "25 min",
      rating: 4.9,
      description: "Buttery black cod marinated in sweet miso glaze, served with jasmine rice and bok choy.",
      ingredients: ["Black Cod", "Miso Paste", "Mirin", "Jasmine Rice", "Baby Bok Choy"],
      calories: 460,
      isSpicy: false,
      isVegetarian: false
    },
    {
      id: 10,
      name: "Chocolate Lava Cake",
      price: 14.5,
      image: "https://images.unsplash.com/photo-1624353365286-3f8d62daad51?w=800&q=80",
      category: "Dessert",
      prepTime: "15 min",
      rating: 5.0,
      description: "Warm chocolate cake with molten center, served with vanilla bean ice cream and berries.",
      ingredients: ["Belgian Chocolate", "Butter", "Eggs", "Vanilla Ice Cream", "Fresh Berries"],
      calories: 520,
      isSpicy: false,
      isVegetarian: true
    }
  ];

  const categories = ["All", "Main Course", "Seafood", "Signature", "Vegetarian", "Pasta", "Casual", "Dessert"];
  const [selectedCategory, setSelectedCategory] = useState("All");

  const filteredItems = selectedCategory === "All" 
    ? menuItems 
    : menuItems.filter(item => item.category === selectedCategory);

  const addToCart = (item) => {
    setCart([...cart, item]);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-amber-50">

      <div className="flex flex-col items-center justify-center py-10 bg-white">
      {/* Time Text */}
      <div className="text-center text-yellow-600 italic font-medium text-lg flex items-center">
        <span className="h-[1px] w-10 bg-yellow-500 mr-2"></span>
        Our Popular Items
        <span className="h-[1px] w-10 bg-yellow-500 ml-2"></span>
      </div>

      {/* Divider */}
      <div className="w-40 border-t border-yellow-500 mt-3 mb-5"></div>

      {/* Main Heading */}
      <h2 className="text-3xl font-bold text-gray-900 tracking-wide">
        FROM OUR MENU
      </h2>

      {/* Bottom Divider */}
      <div className="w-40 border-t border-yellow-500 mt-5"></div>
    </div>

      {/* Category Filter */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-wrap gap-3 justify-center">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-4 sm:px-6 py-2 rounded-full font-medium transition-all duration-300 text-sm sm:text-base ${
                selectedCategory === category
                  ? "bg-amber-600 text-white shadow-lg scale-105"
                  : "bg-white text-gray-700 hover:bg-amber-50 border border-gray-200"
              }`}
            >
              {category}
            </button>
          ))}
        </div>
      </div>

      {/* Menu Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 lg:gap-8">
          {filteredItems.map((item) => (
            <div
              key={item.id}
              onClick={() => setSelectedItem(item)}
              className="group bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 cursor-pointer transform hover:-translate-y-2"
            >
              <div className="relative overflow-hidden h-56 sm:h-64">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute top-4 right-4 bg-white/95 backdrop-blur-sm px-3 py-1 rounded-full flex items-center gap-1">
                  <Star className="w-4 h-4 fill-amber-500 text-amber-500" />
                  <span className="font-semibold text-sm">{item.rating}</span>
                </div>
                {item.isVegetarian && (
                  <div className="absolute top-4 left-4 bg-green-500 text-white px-3 py-1 rounded-full text-xs font-medium">
                    Vegetarian
                  </div>
                )}
              </div>
              
              <div className="p-5 sm:p-6">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex-1">
                    <h3 className="text-lg sm:text-xl font-bold text-gray-900 mb-1 group-hover:text-amber-600 transition-colors">
                      {item.name}
                    </h3>
                    <span className="inline-block px-3 py-1 bg-amber-50 text-amber-700 rounded-full text-xs font-medium">
                      {item.category}
                    </span>
                  </div>
                  <div className="text-right ml-3">
                    <p className="text-2xl font-bold text-amber-600">${item.price}</p>
                  </div>
                </div>
                
                <p className="text-gray-600 text-sm mb-4 line-clamp-2">
                  {item.description}
                </p>
                
                <div className="flex items-center justify-between text-sm text-gray-500 pt-4 border-t border-gray-100">
                  <div className="flex items-center gap-2">
                    <Clock className="w-4 h-4" />
                    <span>{item.prepTime}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="font-medium">{item.calories} cal</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Detail Modal */}
      {selectedItem && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-in fade-in duration-300">
          <div className="bg-white rounded-3xl max-w-4xl w-full max-h-[90vh] overflow-y-auto shadow-2xl animate-in slide-in-from-bottom duration-300">
            <div className="relative">
              <img
                src={selectedItem.image}
                alt={selectedItem.name}
                className="w-full h-64 sm:h-96 object-cover"
              />
              <button
                onClick={() => setSelectedItem(null)}
                className="absolute top-4 right-4 bg-white/95 backdrop-blur-sm p-2 rounded-full hover:bg-white transition-colors shadow-lg"
              >
                <X className="w-6 h-6" />
              </button>
              <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between">
                <div className="bg-white/95 backdrop-blur-sm px-4 py-2 rounded-full flex items-center gap-2">
                  <Star className="w-5 h-5 fill-amber-500 text-amber-500" />
                  <span className="font-bold text-lg">{selectedItem.rating}</span>
                  <span className="text-gray-600 text-sm">Rating</span>
                </div>
                <div className="bg-amber-600 text-white px-6 py-2 rounded-full font-bold text-2xl shadow-lg">
                  ${selectedItem.price}
                </div>
              </div>
            </div>
            
            <div className="p-6 sm:p-8">
              <div className="flex flex-wrap items-center gap-3 mb-4">
                <h2 className="text-3xl sm:text-4xl font-bold text-gray-900">{selectedItem.name}</h2>
                <span className="px-4 py-1 bg-amber-100 text-amber-700 rounded-full text-sm font-medium">
                  {selectedItem.category}
                </span>
                {selectedItem.isVegetarian && (
                  <span className="px-4 py-1 bg-green-100 text-green-700 rounded-full text-sm font-medium">
                    Vegetarian
                  </span>
                )}
              </div>
              
              <p className="text-gray-700 text-base sm:text-lg mb-6 leading-relaxed">
                {selectedItem.description}
              </p>
              
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 mb-6">
                <div className="bg-gradient-to-br from-amber-50 to-orange-50 p-4 rounded-xl text-center">
                  <Clock className="w-6 h-6 mx-auto mb-2 text-amber-600" />
                  <p className="text-sm text-gray-600">Prep Time</p>
                  <p className="font-bold text-gray-900">{selectedItem.prepTime}</p>
                </div>
                <div className="bg-gradient-to-br from-blue-50 to-cyan-50 p-4 rounded-xl text-center">
                  <ChefHat className="w-6 h-6 mx-auto mb-2 text-blue-600" />
                  <p className="text-sm text-gray-600">Calories</p>
                  <p className="font-bold text-gray-900">{selectedItem.calories} cal</p>
                </div>
                <div className="bg-gradient-to-br from-purple-50 to-pink-50 p-4 rounded-xl text-center col-span-2 sm:col-span-1">
                  <Star className="w-6 h-6 mx-auto mb-2 text-purple-600 fill-purple-600" />
                  <p className="text-sm text-gray-600">Rating</p>
                  <p className="font-bold text-gray-900">{selectedItem.rating} / 5.0</p>
                </div>
              </div>
              
              <div className="mb-6">
                <h3 className="text-xl font-bold text-gray-900 mb-3 flex items-center gap-2">
                  <ChefHat className="w-5 h-5 text-amber-600" />
                  Key Ingredients
                </h3>
                <div className="flex flex-wrap gap-2">
                  {selectedItem.ingredients.map((ingredient, index) => (
                    <span
                      key={index}
                      className="px-4 py-2 bg-gradient-to-r from-gray-50 to-gray-100 rounded-full text-sm font-medium text-gray-700 border border-gray-200"
                    >
                      {ingredient}
                    </span>
                  ))}
                </div>
              </div>
              
              <button
                onClick={() => {
                  addToCart(selectedItem);
                  setSelectedItem(null);
                }}
                className="w-full bg-gradient-to-r from-amber-600 to-orange-600 text-white py-4 rounded-xl font-bold text-lg hover:from-amber-700 hover:to-orange-700 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-[1.02] flex items-center justify-center gap-2"
              >
                <ShoppingCart className="w-5 h-5" />
                Add to Cart - ${selectedItem.price}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* View Full Menu Button */}
      <div className="flex justify-center pb-12">
        <button className="group bg-gradient-to-r from-amber-600 to-orange-600 text-white px-8 py-4 rounded-full font-bold text-lg hover:from-amber-700 hover:to-orange-700 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105 flex items-center gap-3">
          Explore Full Menu
          <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
        </button>
      </div>
    </div>
  );
}