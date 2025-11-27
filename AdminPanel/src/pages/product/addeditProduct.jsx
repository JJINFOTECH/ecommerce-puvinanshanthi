import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { Upload, Trash2, Edit, X } from "lucide-react";
import { getCategories } from "../../redux/action/categoryAction";
import { getBrands } from "../../redux/action/brandAction";
import { getColors } from "../../redux/action/colorAction";
import { getSizes } from "../../redux/action/sizeAction";
import { getSubcategoriesByCategory } from "../../redux/action/subcategoryAction";
import { createProduct, getProductById, updateProduct } from "../../redux/action/productAction";

const Toast = ({ message, type, onClose }) => {
  useEffect(() => {
    const timer = setTimeout(() => {
      onClose();
    }, 3000);
    return () => clearTimeout(timer);
  }, [onClose]);

  const bgColor = type === 'success' ? 'bg-green-500' : 'bg-red-500';

  return (
    <div className={`fixed top-4 right-4 ${bgColor} text-white px-6 py-3 rounded-lg shadow-lg flex items-center gap-3 z-50 animate-slide-in`}>
      <span>{message}</span>
      <button onClick={onClose} className="hover:bg-white/20 rounded p-1">
        <X className="w-4 h-4" />
      </button>
    </div>
  );
};

function AddEditProduct() {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { id } = useParams();
  const isEdit = !!id;

  const { categories: categoryList = [] } = useSelector((state) => state.categories || {});
  const { subcategoryList = [] } = useSelector((state) => state.subcategories || {});
  const { brandList = [] } = useSelector((state) => state.brands || {});
  const { colorList = [] } = useSelector((state) => state.colors || {});
  const { sizeList = [] } = useSelector((state) => state.sizes || {});
  const { selectedProduct, loading } = useSelector((state) => state.products || {});
  
  const [imageFiles, setImageFiles] = useState([]); // Changed to array for multiple images
  const [imagePreviews, setImagePreviews] = useState([]); // Changed to array
  
  const [toast, setToast] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    categoryId: '',
    subcategoryId: '',
    brandId: '',
    description: '',
    sku: '',
    basePrice: '',
    stock: '',
    gender: 'Women',
    cgst: '',
    sgst: '',
  });
  
  const [variants, setVariants] = useState([]);
  const [currentVariant, setCurrentVariant] = useState({
    colorId: '',
    sizeId: '',
    length: '',
    width: '',
    sku: '',
    discount: '',
    price: '',
    stock: ''
  });

  const showToast = (message, type) => {
    setToast({ message, type });
  };

  useEffect(() => {
    dispatch(getCategories());
    dispatch(getBrands());
    dispatch(getColors());
    dispatch(getSizes());
  }, [dispatch]);

  useEffect(() => {
    if (formData.categoryId) {
      dispatch(getSubcategoriesByCategory(formData.categoryId));
    }
  }, [formData.categoryId, dispatch]);

  useEffect(() => {
    if (isEdit && id) {
      dispatch(getProductById(id));
    }
  }, [isEdit, id, dispatch]);

  useEffect(() => {
    if (isEdit && selectedProduct) {
      setFormData({
        name: selectedProduct.name || '',
        categoryId: selectedProduct.subcategory?.category?.id || '',
        subcategoryId: selectedProduct.subcategoryId || '',
        brandId: selectedProduct.brandId || '',
        description: selectedProduct.description || '',
        sku: selectedProduct.sku || '',
        basePrice: selectedProduct.basePrice || '',
        stock: selectedProduct.stock || '',
        gender: selectedProduct.gender || 'Women',
        cgst: selectedProduct.cgst || '',
        sgst: selectedProduct.sgst || '',
      });
      if (selectedProduct.imageUrls && selectedProduct.imageUrls.length > 0) {
        setImagePreviews(selectedProduct.imageUrls);
      }
      if (selectedProduct.variants) {
        setVariants(selectedProduct.variants.map(v => ({
          id: v.id,
          colorId: v.colorId,
          sizeId: v.sizeId,
          length: v.length,
          width: v.width,
          sku: v.sku,
          discount: v.discount,
          price: v.price,
          stock: v.stockInfo?.availableQuantity || 0
        })));
      }
    }
  }, [isEdit, selectedProduct]);

  const handleImageUpload = (e) => {
    const files = Array.from(e.target.files);
    if (files.length > 0) {
      setImageFiles(files);
      const previews = files.map(file => URL.createObjectURL(file));
      setImagePreviews(previews);
    }
  };

  const addVariant = () => {
    if (!currentVariant.colorId || !currentVariant.sizeId) {
      showToast("Please select both color and size for the variant", "error");
      return;
    }
    if (!currentVariant.price || !currentVariant.length || !currentVariant.width) {
      showToast("Please fill in all required variant fields", "error");
      return;
    }
    setVariants([...variants, { ...currentVariant, id: Date.now() }]);
    setCurrentVariant({
      colorId: '',
      sizeId: '',
      length: '',
      width: '',
      sku: '',
      discount: '',
      price: '',
      stock: ''
    });
    showToast("Variant added successfully", "success");
  };

  const editVariant = (variantId) => {
    const variant = variants.find(v => v.id === variantId);
    if (variant) {
      setCurrentVariant(variant);
      setVariants(variants.filter(v => v.id !== variantId));
    }
  };

  const deleteVariant = (variantId) => {
    setVariants(variants.filter(v => v.id !== variantId));
    showToast("Variant deleted", "success");
  };

  const handleSave = async () => {
    try {
      // Validate required fields
      if (!formData.name || !formData.subcategoryId || !formData.basePrice) {
        showToast("Please fill in all required fields", "error");
        return;
      }

      const form = new FormData();
      
      // Add text fields
      form.append('name', formData.name);
      form.append('subcategoryId', formData.subcategoryId);
      if (formData.brandId) form.append('brandId', formData.brandId);
      if (formData.description) form.append('description', formData.description);
      if (formData.sku) form.append('sku', formData.sku);
      form.append('basePrice', formData.basePrice);
      if (formData.stock) form.append('stock', formData.stock);
      if (formData.gender) form.append('gender', formData.gender);
      if (formData.cgst) form.append('cgst', formData.cgst);
      if (formData.sgst) form.append('sgst', formData.sgst);

      // Add images (multiple files with same field name)
      imageFiles.forEach(file => {
        form.append('images', file);
      });

      // Add variants as JSON string
      if (variants.length > 0) {
        const variantsData = variants.map(v => ({
          variantType: 'color-size',
          colorId: v.colorId,
          sizeId: v.sizeId,
          length: v.length,
          width: v.width,
          sku: v.sku || '',
          price: parseFloat(v.price),
          discount: parseFloat(v.discount) || 0,
          stock: parseInt(v.stock) || 0
        }));
        form.append('variants', JSON.stringify(variantsData));
      }

      // Log FormData for debugging
      console.log('FormData entries:');
      for (let [key, value] of form.entries()) {
        console.log(key, ':', value);
      }

      if (isEdit) {
        await dispatch(updateProduct({ id, productData: form })).unwrap();
        showToast("Product updated successfully!", "success");
      } else {
        await dispatch(createProduct(form)).unwrap();
        showToast("Product created successfully!", "success");
      }
      
      setTimeout(() => {
        navigate('/products');
      }, 1500);
    } catch (error) {
      console.error('Save error:', error);
      showToast(error.message || "Failed to save product", "error");
    }
  };

  const getColorName = (colorId) => {
    const color = colorList.find(c => c.id === colorId);
    return color ? color.name : 'Unknown';
  };

  const getSizeName = (sizeId) => {
    const size = sizeList.find(s => s.id === sizeId);
    return size ? size.name : 'Unknown';
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {toast && (
        <Toast
          message={toast.message}
          type={toast.type}
          onClose={() => setToast(null)}
        />
      )}

      <div className="p-6">
        <div className="mb-6">
          <h1 className="text-2xl font-semibold text-gray-800">
            {isEdit ? 'Edit Product' : 'Add New Product'}
          </h1>
          <p className="text-sm text-gray-500">Manage your textile inventory</p>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <div className="grid grid-cols-2 gap-6">
            {/* Product Name */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Product Name <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                placeholder="Enter product Name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
              />
            </div>

            {/* Category */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Category <span className="text-red-500">*</span>
              </label>
              <select
                value={formData.categoryId}
                onChange={(e) => {
                  setFormData({
                    ...formData,
                    categoryId: e.target.value,
                    subcategoryId: "",
                  });
                }}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
              >
                <option value="">Select Category</option>
                {categoryList.map((cat) => (
                  <option key={cat.id} value={cat.id}>
                    {cat.name}
                  </option>
                ))}
              </select>
            </div>

            {/* Subcategory */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Subcategory <span className="text-red-500">*</span>
              </label>
              <select
                value={formData.subcategoryId}
                onChange={(e) => setFormData({ ...formData, subcategoryId: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                disabled={!formData.categoryId}
              >
                <option value="">Select Subcategory</option>
                {categoryList
                  .find((cat) => cat.id === formData.categoryId)?.subcategories?.map((sub) => (
                    <option key={sub.id} value={sub.id}>
                      {sub.name}
                    </option>
                  ))}
              </select>
            </div>

            {/* Brand */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Brand <span className="text-red-500">*</span>
              </label>
              <select
                value={formData.brandId}
                onChange={(e) => setFormData({ ...formData, brandId: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
              >
                <option value="">Select Brand</option>
                {brandList.map((brand) => (
                  <option key={brand.id} value={brand.id}>
                    {brand.name}
                  </option>
                ))}
              </select>
            </div>

            {/* Base Price */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Base Price <span className="text-red-500">*</span>
              </label>
              <input
                type="number"
                placeholder="Enter Base Price"
                value={formData.basePrice}
                onChange={(e) => setFormData({ ...formData, basePrice: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
              />
            </div>

            {/* SKU */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">SKU</label>
              <input
                type="text"
                placeholder="Enter SKU"
                value={formData.sku}
                onChange={(e) => setFormData({ ...formData, sku: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
              />
            </div>

            {/* Stock */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Stock</label>
              <input
                type="number"
                placeholder="Enter Stock"
                value={formData.stock}
                onChange={(e) => setFormData({ ...formData, stock: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
              />
            </div>

            {/* Description */}
            <div className="col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Description
              </label>
              <textarea
                placeholder="Enter Description"
                rows="3"
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
              />
            </div>

            {/* Image Upload */}
            <div className="col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-2">Media Upload</label>
              <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center">
                <input
                  type="file"
                  id="image-upload"
                  className="hidden"
                  accept="image/*"
                  multiple
                  onChange={handleImageUpload}
                />
                <label htmlFor="image-upload" className="cursor-pointer">
                  {imagePreviews.length > 0 ? (
                    <div className="flex gap-4 flex-wrap justify-center">
                      {imagePreviews.map((preview, idx) => (
                        <img key={idx} src={preview} alt={`Preview ${idx}`} className="max-h-40 rounded" />
                      ))}
                    </div>
                  ) : (
                    <>
                      <div className="mx-auto w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mb-3">
                        <Upload className="w-8 h-8 text-purple-600" />
                      </div>
                      <p className="text-sm text-gray-600 mb-1">Drag & Drop or Choose files to upload</p>
                      <p className="text-xs text-gray-400">JPEG, PNG, WEBP (Multiple files supported)</p>
                    </>
                  )}
                </label>
              </div>
            </div>
          </div>

          {/* Variants Section */}
          <div className="mt-8 border-t pt-6">
            <h2 className="text-xl font-semibold text-gray-800 mb-4">Variants</h2>

            <div className="grid grid-cols-4 gap-4 mb-4">
              {/* Product Color */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Product Color</label>
                <select
                  value={currentVariant.colorId}
                  onChange={(e) => setCurrentVariant({ ...currentVariant, colorId: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                >
                  <option value="">Select Color</option>
                  {colorList.map(color => (
                    <option key={color.id} value={color.id}>{color.name}</option>
                  ))}
                </select>
              </div>

              {/* Product Size */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Product Size</label>
                <select
                  value={currentVariant.sizeId}
                  onChange={(e) => setCurrentVariant({ ...currentVariant, sizeId: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                >
                  <option value="">Select Size</option>
                  {sizeList.map(size => (
                    <option key={size.id} value={size.id}>{size.name}</option>
                  ))}
                </select>
              </div>

              {/* Product Length */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Length (m)</label>
                <input
                  type="text"
                  placeholder="Enter Length"
                  value={currentVariant.length}
                  onChange={(e) => setCurrentVariant({ ...currentVariant, length: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                />
              </div>

              {/* Product Width */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Width (m)</label>
                <input
                  type="text"
                  placeholder="Enter Width"
                  value={currentVariant.width}
                  onChange={(e) => setCurrentVariant({ ...currentVariant, width: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                />
              </div>

              {/* SKU */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Variant SKU</label>
                <input
                  type="text"
                  placeholder="Enter SKU"
                  value={currentVariant.sku}
                  onChange={(e) => setCurrentVariant({ ...currentVariant, sku: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                />
              </div>

              {/* Price */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Price</label>
                <input
                  type="number"
                  placeholder="Enter Price"
                  value={currentVariant.price}
                  onChange={(e) => setCurrentVariant({ ...currentVariant, price: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                />
              </div>

              {/* Discount % */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Discount %</label>
                <input
                  type="number"
                  placeholder="Enter Discount"
                  value={currentVariant.discount}
                  onChange={(e) => setCurrentVariant({ ...currentVariant, discount: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                />
              </div>

              {/* Stock */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Stock</label>
                <input
                  type="number"
                  placeholder="Enter Stock"
                  value={currentVariant.stock}
                  onChange={(e) => setCurrentVariant({ ...currentVariant, stock: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                />
              </div>

              {/* Add Button */}
              <div className="flex items-end col-span-4">
                <button
                  onClick={addVariant}
                  className="px-6 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 flex items-center justify-center gap-2"
                >
                  <Upload className="w-4 h-4" />
                  Add Variant
                </button>
              </div>
            </div>

            {/* Variants Table */}
            {variants.length > 0 && (
              <div className="mt-6">
                <h3 className="text-sm font-medium text-gray-700 mb-3">Added Variants ({variants.length})</h3>
                <div className="overflow-x-auto">
                  <table className="w-full border-collapse">
                    <thead>
                      <tr className="bg-gray-50">
                        <th className="border border-gray-200 px-4 py-2 text-left text-sm font-medium text-gray-700">Color</th>
                        <th className="border border-gray-200 px-4 py-2 text-left text-sm font-medium text-gray-700">Size</th>
                        <th className="border border-gray-200 px-4 py-2 text-left text-sm font-medium text-gray-700">Length</th>
                        <th className="border border-gray-200 px-4 py-2 text-left text-sm font-medium text-gray-700">Width</th>
                        <th className="border border-gray-200 px-4 py-2 text-left text-sm font-medium text-gray-700">Price</th>
                        <th className="border border-gray-200 px-4 py-2 text-left text-sm font-medium text-gray-700">Discount</th>
                        <th className="border border-gray-200 px-4 py-2 text-left text-sm font-medium text-gray-700">Stock</th>
                        <th className="border border-gray-200 px-4 py-2 text-left text-sm font-medium text-gray-700">Action</th>
                      </tr>
                    </thead>
                    <tbody>
                      {variants.map((variant, index) => (
                        <tr key={variant.id || index} className="hover:bg-gray-50">
                          <td className="border border-gray-200 px-4 py-2 text-sm">{getColorName(variant.colorId)}</td>
                          <td className="border border-gray-200 px-4 py-2 text-sm">{getSizeName(variant.sizeId)}</td>
                          <td className="border border-gray-200 px-4 py-2 text-sm">{variant.length}m</td>
                          <td className="border border-gray-200 px-4 py-2 text-sm">{variant.width}m</td>
                          <td className="border border-gray-200 px-4 py-2 text-sm">₹{variant.price}</td>
                          <td className="border border-gray-200 px-4 py-2 text-sm">{variant.discount}%</td>
                          <td className="border border-gray-200 px-4 py-2 text-sm">{variant.stock}</td>
                          <td className="border border-gray-200 px-4 py-2">
                            <div className="flex gap-2">
                              <button
                                onClick={() => editVariant(variant.id)}
                                className="p-1 text-gray-600 hover:bg-gray-100 rounded"
                                title="Edit"
                              >
                                <Edit className="w-4 h-4" />
                              </button>
                              <button
                                onClick={() => deleteVariant(variant.id)}
                                className="p-1 text-red-600 hover:bg-red-50 rounded"
                                title="Delete"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </div>

          {/* Tax Section */}
          <div className="mt-8 border-t pt-6">
            <h2 className="text-xl font-semibold text-gray-800 mb-4">Tax</h2>
            <div className="grid grid-cols-2 gap-6">
              {/* CGST */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">CGST %</label>
                <input
                  type="number"
                  step="0.01"
                  placeholder="Enter CGST"
                  value={formData.cgst}
                  onChange={(e) => setFormData({ ...formData, cgst: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                />
              </div>

              {/* SGST */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">SGST %</label>
                <input
                  type="number"
                  step="0.01"
                  placeholder="Enter SGST"
                  value={formData.sgst}
                  onChange={(e) => setFormData({ ...formData, sgst: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                />
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex justify-end gap-3 mt-8">
            <button
              onClick={() => navigate('/products')}
              className="px-6 py-2 border border-gray-300 rounded-lg hover:bg-gray-50"
              disabled={loading}
            >
              Cancel
            </button>
            <button
              onClick={handleSave}
              className="px-6 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 disabled:bg-purple-400"
              disabled={loading}
            >
              {loading ? 'Saving...' : (isEdit ? 'Update Product' : 'Create Product')}
            </button>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes slide-in {
          from {
            transform: translateX(100%);
            opacity: 0;
          }
          to {
            transform: translateX(0);
            opacity: 1;
          }
        }
        .animate-slide-in {
          animation: slide-in 0.3s ease-out;
        }
      `}</style>
    </div>
  );
}

export default AddEditProduct;