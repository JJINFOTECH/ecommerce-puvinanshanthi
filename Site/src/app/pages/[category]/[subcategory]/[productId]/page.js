"use client";
import { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import { useDispatch, useSelector } from "react-redux";
import { Star, Heart, Minus, Plus } from "lucide-react";
import Navbar from "@/app/layouts/Navbar";
import Footer from "@/app/layouts/Footer";
import ReviewsPage from "@/app/component/Cart/Review";
import { getProductById } from "@/redux/action/productAction";
import { addToCart, checkoutCart } from "@/redux/action/cartAction";
import { clearCartMessage } from "@/redux/slicer/cartSlice";
import { API_BASE_URL } from "@/redux/baseurl";
import toast from "react-hot-toast";

export default function ProductDetailPage() {
  const params = useParams();
  const router = useRouter();
  const dispatch = useDispatch();

  const allParams = Object.entries(params);
  const lastParam = allParams[allParams.length - 1];
  const actualProductId = lastParam[1];

  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [isZoomed, setIsZoomed] = useState(false);
  const [zoomPosition, setZoomPosition] = useState({ x: 0, y: 0 });
  const [selectedVariant, setSelectedVariant] = useState(null);

  const { selectedProduct, loading, error } = useSelector((state) => state.products);
  const { loading: cartLoading, success: cartSuccess, error: cartError, checkoutLoading, checkoutSuccess } = useSelector((state) => state.cart);
  const { user, isAuthenticated } = useSelector((state) => state.auth);

  useEffect(() => {
    if (actualProductId) {
      dispatch(getProductById(actualProductId));
    }
  }, [actualProductId, dispatch]);

  useEffect(() => {
    if (selectedProduct && selectedProduct.variants && selectedProduct.variants.length > 0) {
      setSelectedVariant(selectedProduct.variants[0]);
    }
  }, [selectedProduct]);

  useEffect(() => {
   if (cartSuccess) {
  toast.success("Product added to cart successfully!");
  setQuantity(1);
  router.push("/pages/cart");   
  dispatch(clearCartMessage());
}

    if (cartError) {
      toast.error(cartError.message || "Failed to add product to cart");
      dispatch(clearCartMessage());
    }
  }, [cartSuccess, cartError, dispatch]);

  useEffect(() => {
    if (checkoutSuccess) {
      router.push("/pages/cart/checkout");
    }
  }, [checkoutSuccess, router]);

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;

    setZoomPosition({
      x: Math.min(Math.max(x, 0), 100),
      y: Math.min(Math.max(y, 0), 100),
    });
  };

  const handleAddToCart = async () => {
    if (!isAuthenticated || !user) {
      toast.error("Please login to add items to cart");
      router.push("/pages/login");
      return;
    }

    if (!selectedVariant) {
      toast.error("Please select a variant");
      return;
    }

    const availableStock = getAvailableStock();
    if (availableStock === 0) {
      toast.error("Product is out of stock");
      return;
    }

    if (quantity > availableStock) {
      toast.error(`Only ${availableStock} items available`);
      return;
    }

    const cartData = {
      productId: selectedProduct.id,
      productVariantId: selectedVariant.id,
      quantity: quantity,
    };

    dispatch(addToCart(cartData));
  };

  const handleBuyNow = async () => {
    if (!isAuthenticated || !user) {
      alert("Please login to proceed");
      router.push("/pages/login");
      return;
    }

    if (!selectedVariant) {
      alert("Please select a variant");
      return;
    }

    const availableStock = getAvailableStock();
    if (availableStock === 0) {
      alert("Product is out of stock");
      return;
    }

    if (quantity > availableStock) {
      alert(`Only ${availableStock} items available in stock`);
      return;
    }

    // Add to cart first
    const cartData = {
      productId: selectedProduct.id,
      productVariantId: selectedVariant.id,
      quantity: quantity,
    };

    await dispatch(addToCart(cartData));
    
    // Then checkout immediately
    dispatch(checkoutCart({}));
  };

  const getAvailableStock = () => {
    if (selectedVariant && selectedVariant.stockInfo) {
      return selectedVariant.stockInfo.availableQuantity || 0;
    }
    if (selectedProduct && selectedProduct.stockInfo) {
      return selectedProduct.stockInfo.availableQuantity || 0;
    }
    return 0;
  };

  // Loading state
  if (loading) {
    return (
      <>
        <Navbar />
        <div className="flex items-center justify-center min-h-screen">
          <div className="text-center">
            <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-purple-600 mx-auto"></div>
            <p className="mt-4 text-gray-600">Loading product...</p>
          </div>
        </div>
        <Footer />
      </>
    );
  }

  // Error state
  if (error) {
    return (
      <>
        <Navbar />
        <div className="text-center py-20">
          <p className="text-xl text-red-600">{error}</p>
          <button
            onClick={() => router.back()}
            className="mt-4 px-6 py-2 bg-purple-600 text-white rounded-lg"
          >
            Go Back
          </button>
        </div>
        <Footer />
      </>
    );
  }

  // Product not found
  if (!selectedProduct) {
    return (
      <>
        <Navbar />
        <div className="text-center py-20">
          <p className="text-xl text-gray-600">Product not found</p>
          <button
            onClick={() => router.back()}
            className="mt-4 px-6 py-2 bg-purple-600 text-white rounded-lg"
          >
            Go Back
          </button>
        </div>
        <Footer />
      </>
    );
  }

  const product = selectedProduct;

  const productImages =
    product.imageUrls && product.imageUrls.length > 0
      ? product.imageUrls.map((url) => {
          if (url.startsWith("http") || url.startsWith("data:image") || url.startsWith("/uploads")) {
            return `${API_BASE_URL}${url}`;
          }
          return `${API_BASE_URL}/uploads/products/${url}`;
        })
      : product.thumbnail
      ? [
          product.thumbnail.startsWith("http") ||
          product.thumbnail.startsWith("data:image") ||
          product.thumbnail.startsWith("/uploads")
            ? `${API_BASE_URL}${product.thumbnail}`
            : `${API_BASE_URL}/uploads/products/${product.thumbnail}`,
        ]
      : ["/no-image.png"];

  const availableStock = getAvailableStock();

  return (
    <>
      <Navbar />

      <div className="min-h-screen bg-[#f8f5ef] font-sans">
        {/* Title Section */}
        <div className="text-center py-8">
          <h1 className="text-4xl font-serif text-purple-700">{product.name}</h1>
          <p className="text-gray-500 mt-2">{product.description || "Premium quality product"}</p>
        </div>

        {/* Product Section */}
        <div className="max-w-7xl mx-auto px-8 py-10 grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Left Side - Images */}
          <div className="flex gap-6 relative">
            {/* Thumbnails */}
            {productImages.length > 1 && (
              <div className="flex flex-col gap-4">
                {productImages.map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => setSelectedImage(idx)}
                    className={`w-24 h-28 rounded-lg overflow-hidden border-2 transition-all ${
                      selectedImage === idx ? "border-purple-500" : "border-transparent"
                    }`}
                  >
                    <img src={img} alt={`Thumbnail ${idx + 1}`} className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}

            {/* Main Image + Zoom */}
            <div
              className="relative flex-1 rounded-xl overflow-hidden shadow-md bg-white border border-gray-200"
              onMouseEnter={() => setIsZoomed(true)}
              onMouseLeave={() => setIsZoomed(false)}
              onMouseMove={handleMouseMove}
            >
              <img src={productImages[selectedImage]} alt={product.name} className="w-full h-[500px] object-cover" />

              {/* Zoom Window */}
              {isZoomed && (
                <div className="hidden lg:block absolute top-0 left-[105%] w-[400px] h-[400px] border bg-white shadow-xl overflow-hidden rounded-lg z-20">
                  <div
                    className="w-full h-full bg-no-repeat bg-cover"
                    style={{
                      backgroundImage: `url(${productImages[selectedImage]})`,
                      backgroundSize: "200% 200%",
                      backgroundPosition: `${zoomPosition.x}% ${zoomPosition.y}%`,
                      transition: "background-position 0.05s ease",
                    }}
                  />
                </div>
              )}
            </div>
          </div>

          {/* Right Side - Product Details */}
          <div className="space-y-6">
            {/* Title + Wishlist */}
            <div className="flex items-start justify-between">
              <div>
                <h2 className="text-lg font-semibold text-gray-900">{product.name}</h2>
                <p className="text-sm text-gray-500 mt-1">SKU: {product.sku || product.id}</p>
              </div>

              <button className="text-sm text-gray-600 flex items-center gap-2 hover:text-red-500">
                <Heart className="w-5 h-5" /> Add to wishlist
              </button>
            </div>

            {/* Price + Rating */}
            <div>
              <p className="text-xl font-semibold text-gray-900">
                M.R.P: ₹{selectedVariant?.price || product.basePrice}{" "}
                <span className="text-sm text-gray-500">(Inclusive of all taxes)</span>
              </p>
              {selectedVariant?.discount && (
                <p className="text-sm text-green-600 mt-1">{selectedVariant.discount}% OFF</p>
              )}
              <div className="flex items-center gap-2 mt-2">
                <div className="flex items-center gap-1">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      className={`w-4 h-4 ${
                        i < (product.rating || 0) ? "fill-yellow-400 text-yellow-400" : "text-gray-300"
                      }`}
                    />
                  ))}
                </div>
                <p className="text-sm text-gray-600">{product.reviews?.length || 0} reviews</p>
              </div>
            </div>

            {/* Product Details */}
            <div className="space-y-1 text-sm text-gray-700">
              {product.brand && (
                <p>
                  <span className="font-semibold">Brand:</span> {product.brand.name}
                </p>
              )}
              {product.material && (
                <p>
                  <span className="font-semibold">Material:</span> {product.material}
                </p>
              )}
              {product.gender && (
                <p>
                  <span className="font-semibold">Gender:</span> {product.gender}
                </p>
              )}
              <p>
                <span className="font-semibold">Availability:</span>{" "}
                {availableStock > 0 ? (
                  <span className="text-green-600">In Stock ({availableStock} available)</span>
                ) : (
                  <span className="text-red-600">Out of Stock</span>
                )}
              </p>
            </div>

            {/* Variant Selection */}
            {product.variants && product.variants.length > 0 && (
              <div>
                <p className="font-semibold text-sm mb-2">
                  Select Variant: {selectedVariant?.color?.name} / {selectedVariant?.size?.name}
                </p>
                <div className="flex gap-2 flex-wrap">
                  {product.variants.map((variant) => (
                    <button
                      key={variant.id}
                      onClick={() => setSelectedVariant(variant)}
                      className={`px-4 py-2 border-2 rounded-lg text-sm ${
                        selectedVariant?.id === variant.id ? "border-purple-600 bg-purple-50" : "border-gray-300"
                      }`}
                    >
                      {variant.color?.name} / {variant.size?.name}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Quantity Selector */}
            <div className="flex items-center gap-3 pt-2">
              <button
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                className="p-2 border rounded-full hover:bg-gray-100"
                disabled={quantity <= 1}
              >
                <Minus className="w-4 h-4" />
              </button>
              <p className="text-gray-800 w-8 text-center">{quantity}</p>
              <button
                onClick={() => setQuantity(Math.min(availableStock || 99, quantity + 1))}
                className="p-2 border rounded-full hover:bg-gray-100"
                disabled={quantity >= (availableStock || 99)}
              >
                <Plus className="w-4 h-4" />
              </button>
              <span className="text-gray-500 text-sm ml-2">{quantity} item(s) selected</span>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col gap-3 pt-4">
              <div className="flex gap-4">
                <button
                  onClick={handleAddToCart}
                  disabled={availableStock === 0 || cartLoading}
                  className="flex-1 border-2 border-gray-900 py-3 rounded-full text-gray-900 font-medium hover:bg-gray-50 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {cartLoading ? "ADDING..." : "ADD TO CART 🛒"}
                </button>
                <button
                  onClick={handleBuyNow}
                  disabled={availableStock === 0 || cartLoading || checkoutLoading}
                  className="flex-1 bg-gray-900 py-3 rounded-full text-white font-medium hover:bg-gray-800 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {checkoutLoading ? "PROCESSING..." : "BUY NOW"}
                </button>
              </div>
            </div>

            {/* Description Section */}
            <div className="pt-6">
              <h3 className="text-gray-900 font-semibold text-base mb-3">Description</h3>

              <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
                <p>{product.description || "No description available"}</p>

                {product.careInstructions && (
                  <div>
                    <p className="font-semibold uppercase text-gray-800 mb-2">CARE INSTRUCTIONS</p>
                    <p>{product.careInstructions}</p>
                  </div>
                )}

                {product.returnPolicy && (
                  <div>
                    <p className="font-semibold uppercase text-gray-800 mb-2">RETURN POLICY</p>
                    <p>{product.returnPolicy}</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      <ReviewsPage productId={actualProductId} />

      <Footer />
    </>
  );
}