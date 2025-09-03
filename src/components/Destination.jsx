export default function DestinationCard({ image, city, station, frequency, price }) {
  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden">
      <img src={image} alt={city} className="w-full h-40 object-cover" />
      <div className="p-4">
        <h3 className="text-lg font-semibold">{city}</h3>
        <p className="text-sm text-gray-600">{station}</p>
        <div className="flex justify-between items-center mt-2">
          <p className="text-sm text-gray-500">{frequency}</p>
          <p className="text-red-500 font-semibold">From ${price}</p>
        </div>
      </div>
    </div>
  );
}