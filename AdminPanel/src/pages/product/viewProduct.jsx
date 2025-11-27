import React, { useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { getProductById } from "../../redux/action/productAction";

function ViewProduct() {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { productId } = useParams();

  const { selectedProduct, loading } = useSelector((state) => state.products);

  useEffect(() => {
    if (productId) {
      dispatch(getProductById(productId));
    }
  }, [dispatch, productId]);

  if (loading || !selectedProduct)
    return (
      <p className="text-center mt-10 text-gray-500">
        Loading product details...
      </p>
    );

  const product = selectedProduct;
  const category = product?.subcategory?.category?.name;
  const subcategory = product?.subcategory?.name;
  const brand = product?.brand?.name;

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-6">
      {/* Header */}
      <div className="mb-8 border-b pb-4">
        <h1 className="text-3xl font-semibold text-gray-800">
          Product Details
        </h1>
        <p className="text-gray-500 mt-1">
          View and manage detailed product information
        </p>
      </div>

      {/* Product Card */}
      <div className="bg-white rounded-2xl shadow-md p-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {/* Left - Details */}
          <div className="space-y-5">
            <Section title="Basic Information">
              <GridInfo label="Product Name" value={product?.name} />
              <GridInfo label="Category" value={category} />
              <GridInfo label="Subcategory" value={subcategory} />
              <GridInfo label="Brand" value={brand} />
              <GridInfo label="SKU" value={product?.sku} />
              <GridInfo
                label="Base Price"
                value={`₹${product?.basePrice?.toFixed(2)}`}
              />
              <GridInfo label="Gender" value={product?.gender} />
            </Section>

            <Section title="Additional Details">
              <GridInfo label="Description" value={product?.description} />
              <GridInfo label="Material" value={product?.material} />
              <GridInfo label="Dimensions" value={product?.dimensions} />
              <GridInfo label="HSN Code" value={product?.hsnCode} />
              <GridInfo label="Weight" value={`${product?.weight} kg`} />
              <GridInfo
                label="Care Instructions"
                value={product?.careInstructions}
              />
              <GridInfo label="Return Policy" value={product?.returnPolicy} />
              <GridInfo label="Warranty" value={product?.warranty} />
              <GridInfo label="Tags" value={product?.tags?.join(", ")} />
            </Section>

            <Section title="Tax Information">
              <GridInfo label="CGST" value={`${product?.cgst}%`} />
              <GridInfo label="SGST" value={`${product?.sgst}%`} />
              <GridInfo label="IGST" value={`${product?.igst}%`} />
            </Section>

            {product?.stockInfo && (
              <Section title="Stock Information">
                <GridInfo
                  label="Available Quantity"
                  value={product?.stockInfo?.availableQuantity}
                />
                <GridInfo
                  label="Reserved Quantity"
                  value={product?.stockInfo?.reservedQuantity}
                />
                <GridInfo
                  label="Location"
                  value={product?.stockInfo?.location}
                />
                <GridInfo
                  label="Supplier"
                  value={product?.stockInfo?.supplier}
                />
                <GridInfo
                  label="Cost Price"
                  value={`₹${product?.stockInfo?.costPrice}`}
                />
                <GridInfo
                  label="Last Restocked"
                  value={
                    product?.stockInfo?.lastRestocked
                      ? new Date(
                          product?.stockInfo?.lastRestocked
                        ).toLocaleString()
                      : "—"
                  }
                />
              </Section>
            )}
          </div>

          {/* Right - Images */}
          <div>
            <img
              src={
                product?.thumbnail
                  ? product.thumbnail
                  : "https://via.placeholder.com/400x400?text=No+Image"
              }
              alt={product?.name}
              className="w-full h-[400px] object-cover rounded-xl shadow-md mb-5"
            />

            {product?.imageUrls?.length > 0 && (
              <div className="grid grid-cols-2 gap-3">
                {product.imageUrls.map((img, i) => (
                  <img
                    key={i}
                    src={img}
                    alt={`product-img-${i}`}
                    className="rounded-lg shadow-sm object-cover w-full h-40"
                  />
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Variants */}
        {product?.variants?.length > 0 && (
          <Section title="Variant Details" className="mt-10">
            <div className="grid md:grid-cols-2 gap-6">
              {product.variants.map((variant) => (
                <div
                  key={variant.id}
                  className="border border-gray-200 rounded-xl p-5 bg-gray-50"
                >
                  <GridInfo label="Variant SKU" value={variant?.sku} />
                  <GridInfo
                    label="Price"
                    value={`₹${variant?.price?.toFixed(2)}`}
                  />
                  <GridInfo
                    label="Discount"
                    value={`${variant?.discount}%`}
                  />
                  <GridInfo label="Size" value={variant?.size?.name} />
                  <GridInfo
                    label="Color"
                    value={`${variant?.color?.name} (${variant?.color?.hexCode})`}
                  />
                  {variant?.imageUrl && (
                    <img
                      src={variant.imageUrl}
                      alt={variant.sku}
                      className="rounded-lg shadow-sm mt-3 w-40 h-40 object-cover"
                    />
                  )}
                </div>
              ))}
            </div>
          </Section>
        )}

        {/* Stock Movements */}
        {product?.stockInfo?.stockMovements?.length > 0 && (
          <Section title="Stock Movements" className="mt-10">
            <div className="border border-gray-200 rounded-lg overflow-hidden">
              <table className="w-full text-sm text-left text-gray-700">
                <thead className="bg-gray-100 text-gray-800">
                  <tr>
                    <th className="px-4 py-2">Type</th>
                    <th className="px-4 py-2">Quantity</th>
                    <th className="px-4 py-2">Reference</th>
                    <th className="px-4 py-2">Reason</th>
                    <th className="px-4 py-2">Date</th>
                  </tr>
                </thead>
                <tbody>
                  {product.stockInfo.stockMovements.map((move) => (
                    <tr key={move.id} className="border-t">
                      <td className="px-4 py-2">{move.movementType}</td>
                      <td className="px-4 py-2">{move.quantity}</td>
                      <td className="px-4 py-2">{move.reference}</td>
                      <td className="px-4 py-2">{move.reason}</td>
                      <td className="px-4 py-2">
                        {new Date(move.createdAt).toLocaleString()}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Section>
        )}

        {/* Action Buttons */}
        <div className="flex justify-end gap-3 mt-10 border-t pt-6">
          <button
            onClick={() => navigate("/products")}
            className="px-6 py-2 border border-gray-300 rounded-lg hover:bg-gray-100 transition"
          >
            Back
          </button>
          <button
            onClick={() => navigate(`/addeditProduct/${product.id}`)}
            className="px-6 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition"
          >
            Edit Product
          </button>
        </div>
      </div>
    </div>
  );
}

/* Section Wrapper */
const Section = ({ title, children, className = "" }) => (
  <div className={`border-b border-gray-200 pb-4 ${className}`}>
    <h3 className="text-lg font-semibold text-gray-800 mb-4">{title}</h3>
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-3">
      {children}
    </div>
  </div>
);

/* GridInfo Component */
const GridInfo = ({ label, value }) => (
  <div>
    <p className="text-sm text-gray-500">{label}</p>
    <p className="text-base font-medium text-gray-900">{value || "—"}</p>
  </div>
);

export default ViewProduct;
