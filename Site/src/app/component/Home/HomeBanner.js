'use client';

import { useRouter } from 'next/navigation';
import { categoryData } from '../Categories/CategoryData';


export default function HomeBanner() {
  const router = useRouter();

  const handleNavigate = (category) => {
    router.push(`/pages/${category.toLowerCase()}`);
  };

  return (
    <div className="w-full bg-white">
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Left Side - Image Grid */}
          <div className="grid grid-cols-2 gap-4">
            {/* Women - Large Image */}
            <div 
              onClick={() => handleNavigate('Women')}
              className="relative col-span-2 h-80 overflow-hidden rounded-lg shadow-lg cursor-pointer hover:shadow-xl transition-shadow"
            >
              <img
                src={categoryData.Women.banner}
                alt="Women's Collection"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-black/40 flex flex-col justify-end p-6">
                <h2 className="text-white text-4xl font-bold mb-2">Women</h2>
                <p className="text-white text-sm">
                  {categoryData.Women.description}
                </p>
              </div>
            </div>

            {/* Bottom Left Image */}
            <div className="relative h-40 overflow-hidden rounded-lg shadow-lg">
              <img
                src={categoryData.Women.subcategories[1].image}
                alt="Women's Saree"
                className="w-full h-full object-cover"
              />
            </div>

            {/* Bottom Right Image */}
            <div className="relative h-40 overflow-hidden rounded-lg shadow-lg">
              <img
                src={categoryData.Women.subcategories[2].image}
                alt="Women's Traditional Wear"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* Right Side - Content */}
          <div className="space-y-6">
            {/* Top Images Row */}
            <div className="grid grid-cols-2 gap-4">
              {/* Men Card */}
              <div 
                onClick={() => handleNavigate('Men')}
                className="relative h-48 overflow-hidden rounded-lg shadow-lg cursor-pointer hover:shadow-xl transition-shadow"
              >
                <img
                  src={categoryData.Men.banner}
                  alt="Men's Collection"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-black/40 flex flex-col items-center justify-center text-center p-4">
                  <h3 className="text-white text-2xl font-bold mb-2">Men</h3>
                  <p className="text-white text-xs">{categoryData.Men.description}</p>
                </div>
              </div>

              {/* Kids Card */}
              <div 
                onClick={() => handleNavigate('Kids')}
                className="relative h-48 overflow-hidden rounded-lg shadow-lg cursor-pointer hover:shadow-xl transition-shadow"
              >
                <img
                  src={categoryData.Kids.banner}
                  alt="Kids Collection"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-black/40 flex flex-col items-center justify-center text-center p-4">
                  <h3 className="text-white text-2xl font-bold mb-2">Kids</h3>
                  <p className="text-white text-xs">{categoryData.Kids.description}</p>
                </div>
              </div>
            </div>

            {/* Text Content */}
            <div className="space-y-4">
              <h1 className="text-purple-600 text-3xl font-bold">Sri Shanthi</h1>
              <h2 className="text-4xl font-bold leading-tight">
                Elevate Your Shopping <br /> Experience Today!
              </h2>
              <p className="text-gray-600 text-sm leading-relaxed">
                Lorem Ipsum has been the industry's standard dummy text ever since
                the 1500s, when an unknown printer took a galley of type and scrambled
                it to make a type specimen book. It has survived not only five centuries,
                but also the leap into electronic typesetting, remaining essentially
                unchanged.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}