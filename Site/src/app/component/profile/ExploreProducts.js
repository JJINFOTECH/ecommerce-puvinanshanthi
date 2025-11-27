'use client';

export default function ExploreProducts() {
  return (
    <div>
      {/* Explore Our Products */}
      <h2 className="text-3xl font-bold text-center text-gray-900 mb-8">
        Explore Our Products
      </h2>

      {/* Men Section */}
      <div className="mb-8 border-2 border-dashed border-purple-300 rounded-xl p-5">
        <div className="flex flex-col md:flex-row gap-6 items-center">
          <div className="flex-1">
            <h4 className="text-2xl font-bold text-gray-900 mb-3">Men</h4>
            <p className="text-gray-600 leading-relaxed text-sm">
              Our men's swimwear collection features cutting-edge designs that blend style, comfort, and durability. From classic board shorts to modern swim trunks, each piece is crafted with premium materials to ensure longevity and performance.
            </p>
          </div>
          <div className="w-full md:w-56 h-40 rounded-lg overflow-hidden shadow-lg flex-shrink-0">
            <img
              src="https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=400&h=400&fit=crop"
              alt="Men Swimwear"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>

      {/* Women Section */}
      <div className="mb-8 border-2 border-dashed border-purple-300 rounded-xl p-5">
        <div className="flex flex-col md:flex-row-reverse gap-6 items-center">
          <div className="flex-1">
            <h4 className="text-2xl font-bold text-gray-900 mb-3">Women</h4>
            <p className="text-gray-600 leading-relaxed text-sm">
              Our women's swimwear collection celebrates femininity and confidence with elegant designs and superior quality. From one-pieces to bikinis, each design is carefully curated to flatter different body shapes and styles.
            </p>
          </div>
          <div className="w-full md:w-56 h-40 rounded-lg overflow-hidden shadow-lg flex-shrink-0">
            <img
              src="https://images.unsplash.com/photo-1583225214464-9296029427aa?w=400&h=400&fit=crop"
              alt="Women Swimwear"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>

      {/* Kids Section */}
      <div className="border-2 border-dashed border-purple-300 rounded-xl p-5">
        <div className="flex flex-col md:flex-row gap-6 items-center">
          <div className="flex-1">
            <h4 className="text-2xl font-bold text-gray-900 mb-3">Kids</h4>
            <p className="text-gray-600 leading-relaxed text-sm">
              Our kids' swimwear line combines fun, vibrant designs with practical features that parents appreciate. Safety is our top priority, with UV protection and secure-fit designs. Our collection includes playful patterns and comfortable fits.
            </p>
          </div>
          <div className="w-full md:w-56 h-40 rounded-lg overflow-hidden shadow-lg flex-shrink-0">
            <img
              src="https://images.unsplash.com/photo-1503919005314-30d93d07d823?w=400&h=400&fit=crop"
              alt="Kids Swimwear"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
