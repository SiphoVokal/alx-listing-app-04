type Property = {
  id: number;
  title: string;
  location: string;
  price: number;
  imageUrl: string;
};

export default function PropertyCard({ property }: { property: Property }) {
  return (
    <div className="border rounded-lg shadow-md overflow-hidden">
      <img
        src={property.imageUrl}
        alt={property.title}
        className="w-full h-48 object-cover"
      />
      <div className="p-4">
        <h2 className="text-lg font-bold">{property.title}</h2>
        <p className="text-sm text-gray-600">{property.location}</p>
        <p className="mt-2 text-indigo-600 font-semibold">${property.price}/night</p>
      </div>
    </div>
  );
}


