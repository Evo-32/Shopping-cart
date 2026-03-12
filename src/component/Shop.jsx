import Card from "./Card";
import { useState, useMemo, useReducer } from "react";

export default function Shop() {
  const [search, setSearch] = useState("");
  const [sorted, setSorted] = useState("none");

  const shopping = (state, action) => {
    switch (action.type) {
      case "Add":
        const exist = state.find((item) => item.id === action.payload.id);
        if (exist) {
          return state.map((item) =>
            item.id === action.payload.id
              ? { ...item, quantity: item.quantity + 1 }
              : item,
          );
        } else {

          return [...state, { ...action.payload, quantity: 1 }];
        }

      case "Remove":
        return state
          .map((item) =>
            item.id === action.payload.id
              ? { ...item, quantity: item.quantity - 1 }
              : item,
          )
          .filter((item) => item.quantity > 0); // remove if quantity reaches 0

      default:
        return state;
    }
  };

  const [cart, dispatch] = useReducer(shopping, []); //dispatch is  a function that sends an action to the reducer(shopping)

  const chairs = [
    {
      id: 1,
      name: "Modern Office Chair",
      price: 150,
      image: "/1.jpg",
      quantity: 1,
    },
    {
      id: 2,
      name: "Wooden Dining Chair",
      price: 80,
      image: "/2.jpg",
      quantity: 1,
    },
    {
      id: 3,
      name: "Recliner Lounge Chair",
      price: 200,
      image: "/3.jpg",
      quantity: 1,
    },
    {
      id: 4,
      name: "Minimalist Chair",
      price: 100,
      image: "/4.jpg",
      quantity: 1,
    },
  ];

  const choice = useMemo(() => {
    return chairs.filter((chair) =>
      chair.name.toLowerCase().includes(search.toLowerCase()),
    );
  }, [search, chairs]);

  const arranged = useMemo(() => {
    let result = [...choice];

    if (sorted === "price-low") {
      result.sort((a, b) => a.price - b.price);
    }
    if (sorted === "price-high") {
      result.sort((a, b) => b.price - a.price);
    }
    if (sorted === "alphabetical") {
      result.sort((a, b) => a.name.localeCompare(b.name));
    }

    return result;
  }, [choice, sorted]);

  function handleAddToCart(chair) {
    dispatch({
      type: "Add",
      payload: chair,
    });
  }

  function handleRemoveFromCart(chair) {
    dispatch({
      type: "Remove",
      payload: chair,
    });
  }

  return (
    <div className="flex flex-col text-center">
      <h2 className="mt-5 p-3 text-xl">Welcome to our shop</h2>

      <div className="flex justify-center mb-6">
        <input
          type="text"
          placeholder="Search chairs..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-64 p-2 border border-gray-300 rounded shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
        />

        <select
          value={sorted}
          onChange={(e) => setSorted(e.target.value)}
          className="border p-2 rounded"
        >
          <option value="none">Default</option>
          <option value="price-low">Price: Low → High</option>
          <option value="price-high">Price: High → Low</option>
          <option value="alphabetical">Alphabetical</option>
        </select>
      </div>

      <h3 className="text-lg">Cart Items: {cart.length}</h3>

      <div className="flex gap-6 flex-wrap justify-center p-6">
        <div className="flex gap-6 flex-wrap justify-center p-6">
          {arranged.map((chair) => (
            <Card
              key={chair.id}
              name={chair.name}
              price={chair.price}
              image={chair.image}
              onBuy={() => handleAddToCart(chair)}
              onRemove={() => handleRemoveFromCart(chair)}
            />
          ))}

          {arranged.length === 0 && (
            <p className="text-center col-span-full text-gray-500">
              No chairs found
            </p>
          )}
        </div>
      </div>

      <div className="flex flex-col items-center gap-3 mt-4">
        {cart.map((item) => (
          <div
            key={item.id}
            className="flex justify-between items-center w-80 bg-gray-100 p-3 rounded"
          >
            <span>{item.name}</span>

            <span>
              ${item.price} x {item.quantity}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
