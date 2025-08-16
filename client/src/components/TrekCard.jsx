export default function TrekCard({ trek }) {
  return (
    <div className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition transform hover:-translate-y-1">
      <img src={trek.image} alt={trek.name} className="w-full h-48 object-cover" />
      <div className="p-4">
        <h3 className="text-lg font-bold text-primary">{trek.name}</h3>
        <p className="text-sm text-gray-600">{trek.location}</p>
        <p className="mt-2 text-sm">Difficulty: <span className="font-semibold">{trek.difficulty}</span></p>
        <button className="mt-4 w-full px-4 py-2 bg-secondary text-white rounded-lg hover:bg-primary transition">
          View Details
        </button>
      </div>
    </div>
  );
}
