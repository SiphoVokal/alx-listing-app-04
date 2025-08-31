// components/property/PropertyDetail.tsx

type Property = {
  id: number;
  title: string;
  location: string;
  price: number;
  description: string;
  imageUrl: string;
};

export default function PropertyDetail({ property }: { property: Property }) {
  return (
    <div className="max-w-3xl mx-auto p-6">
      {/* Property Image */}
      <img
        src={property.imageUrl}
        alt={property.title}
        className="w-full h-64 object-cover rounded-lg shadow-md"
      />

      {/* Title & Location */}
      <h1 className="text-2xl font-bold mt-4">{property.title}</h1>
      <p className="text-gray-600">{property.location}</p>

      {/* Price */}
      <p className="mt-2 text-indigo-600 font-semibold">
        ${property.price} / night
      </p>

      {/* Description */}
      <p className="mt-4 text-gray-700">{property.description}</p>
    </div>
  );
}
