export default function Card({ name, price, image ,onBuy, onRemove}) {
  return (
    <div className="bg-white shadow-md rounded-lg overflow-hidden w-64 hover:shadow-xl transition">
      <div className="w-full h-40 overflow-hidden">
        <img src={image} alt={name} className="w-full h-full object-cover" />
      </div>

      <div className="p-4">
        <h2 className="text-lg font-semibold">{name}</h2>

        <p className="text-gray-600">${price}</p>

        <button className="mt-3 w-full bg-blue-500 text-white py-2 rounded hover:bg-blue-600"  onClick={onBuy}>
          Add
        </button>
        <button className="mt-3 w-full bg-blue-500 text-white py-2 rounded hover:bg-blue-600"  onClick={onRemove} >
          Remove 
        </button>
      </div>
    </div>
  );
}
