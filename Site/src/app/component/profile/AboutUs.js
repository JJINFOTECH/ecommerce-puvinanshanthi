'use client';

import ExploreProducts from "./ExploreProducts";



export default function AboutUsPage() {
  return (
    <div className="w-full bg-white relative">
      {/* Header Section */}
      <div
        className="relative w-full h-[400px] bg-cover bg-center flex items-center justify-center"
        style={{
          backgroundImage:
            'linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.5)), url(https://images.unsplash.com/photo-1552664730-d307ca884978?w=1200&h=600&fit=crop)',
        }}
      >
        {/* Text content on banner */}
        <div className="text-center text-white mt-[-100] z-10">
          <h1 className="text-5xl font-bold mb-2">About Us</h1>
        </div>

        {/* Overlayed Content Section */}
        <div className="absolute bottom-[-250px] left-1/2 transform -translate-x-1/2 w-full max-w-5xl px-6 z-20">
          <div className="flex flex-col md:flex-row gap-6 items-start">
            {/* Left Image */}
            <div className="w-full mt-[250] md:w-80 h-96 rounded-lg overflow-hidden shadow-lg flex-shrink-0">
              <p className="text-xl text-white">Target Minded Swimwear</p>
              <img
                src="https://images.unsplash.com/photo-1556905055-8f358a7a47b2?w=400&h=600&fit=crop"
                alt="Swimwear Collection"
                className="w-full h-full object-cover"
              />
            </div>

            {/* Right Content Boxes */}
            <div className="flex-1 flex flex-col mt-50 gap-2">
              {/* Core Values */}
              <div className="bg-white border border-gray-200 rounded-lg p-6 shadow-md">
                <h2 className="text-2xl font-bold text-gray-900 mb-3">Core Values</h2>
                <p className="text-gray-700 leading-relaxed text-sm">
                  At Target Minded Swimwear, we believe in delivering exceptional quality and style to our customers. Our core values are rooted in innovation, sustainability, and customer satisfaction. We are committed to creating premium swimwear products that empower individuals to express themselves confidently. Every piece is designed with meticulous attention to detail, ensuring comfort and durability.
                </p>
              </div>

              {/* Brief Company History */}
              <div className="bg-gradient-to-r from-purple-500 to-purple-600 rounded-lg p-6 text-white shadow-md">
                <h3 className="text-xl font-bold mb-3">Brief Company History</h3>
                <p className="text-sm leading-relaxed">
                  Founded in 2015, Target Minded Swimwear emerged from a passion for creating high-quality, stylish swimwear that combines functionality with fashion. Over the years, we've grown into a trusted brand known for our innovative designs and commitment to customer satisfaction. Our journey has been marked by continuous innovation and expansion into new markets, always keeping our customers' needs at the heart of everything we do.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Push the rest of the page down to make room for overlay */}
      <div className="mt-[250px] max-w-5xl mx-auto px-4 py-8">
        <ExploreProducts />
      </div>
    </div>
  );
}
