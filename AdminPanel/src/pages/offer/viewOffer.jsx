import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, useParams } from "react-router-dom";
import { getOfferById } from "../../redux/action/offerAction";
import { Loader2 } from "lucide-react";

export default function ViewOfferPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const { selectedOffer, loading, error } = useSelector((state) => state.offers);

  useEffect(() => {
    if (id) {
      dispatch(getOfferById(id));
    }
  }, [dispatch, id]);

  
  console.log("selectedOffer =>", selectedOffer);


  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen text-gray-600">
        <Loader2 className="animate-spin w-6 h-6 text-purple-600 mr-2" />
        <p>Loading offer details...</p>
      </div>
    );
  }

  
  if (error || !selectedOffer) {
    return (
      <div className="p-8 text-center text-gray-600">
        <p>{error ? error.message || error : "Offer not found."}</p>
        <button
          onClick={() => navigate("/offers")}
          className="mt-4 px-5 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition"
        >
          Go Back
        </button>
      </div>
    );
  }

 
  const offer = selectedOffer;

  return (
    <div className="p-6 max-w-6xl mx-auto">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-2xl font-semibold text-gray-800">View Offer</h1>
        <p className="text-sm text-gray-500">
          Complete details of the selected offer.
        </p>
      </div>

      {/* Offer Details */}
      <div className="bg-white rounded-xl shadow p-8 border border-gray-100">
        <div className="grid grid-cols-2 gap-x-16 gap-y-8">
          {/* Left Side */}
          <div className="space-y-6">
            <div>
              <h3 className="text-sm text-gray-500 mb-1">Offer Type</h3>
              <p className="font-medium text-gray-900">{offer.offerType || "-"}</p>
            </div>

            <div>
              <h3 className="text-sm text-gray-500 mb-1">Category</h3>
              <p className="font-medium text-gray-900">{offer.category || "-"}</p>
            </div>

            <div>
              <h3 className="text-sm text-gray-500 mb-1">Customer ID</h3>
              <p className="font-medium text-gray-900">{offer.customerId || "-"}</p>
            </div>

            <div>
              <h3 className="text-sm text-gray-500 mb-1">Target Type</h3>
              <p className="font-medium text-gray-900">{offer.targetType || "-"}</p>
            </div>
          </div>

          {/* Right Side */}
          <div className="space-y-6">
            <div>
              <h3 className="text-sm text-gray-500 mb-1">Website URL</h3>
              <a
                href={offer.websiteUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-blue-700 underline break-all"
              >
                {offer.websiteUrl || "-"}
              </a>
            </div>

            <div>
              <h3 className="text-sm text-gray-500 mb-1">Start Date</h3>
              <p className="font-medium text-gray-900">
                {offer.startDate
                  ? new Date(offer.startDate).toLocaleDateString()
                  : "-"}
              </p>
            </div>

            <div>
              <h3 className="text-sm text-gray-500 mb-1">End Date</h3>
              <p className="font-medium text-gray-900">
                {offer.endDate
                  ? new Date(offer.endDate).toLocaleDateString()
                  : "-"}
              </p>
            </div>

            <div>
              <h3 className="text-sm text-gray-500 mb-1">Status</h3>
              <span
                className={`inline-flex px-3 py-1 text-xs font-medium rounded-full ${
                  offer.status?.toLowerCase() === "active"
                    ? "bg-green-100 text-green-700"
                    : "bg-red-100 text-red-700"
                }`}
              >
                {offer.status || "Inactive"}
              </span>
            </div>
          </div>

          {/* Description */}
          <div className="col-span-2">
            <h3 className="text-sm text-gray-500 mb-1">Description</h3>
            <p className="text-base text-gray-800 leading-relaxed">
              {offer.description || "-"}
            </p>
          </div>

          {/* Image Preview */}
          {offer.imageUrl && (
            <div className="col-span-2">
              <h3 className="text-sm text-gray-500 mb-2">Image</h3>
              <img
                src={
                  offer.imageUrl.startsWith("data:image")
                    ? offer.imageUrl // base64
                    : offer.imageUrl // url
                }
                alt={offer.offerType}
                className="max-w-2xl w-full rounded-lg shadow border border-gray-200 object-cover"
              />
            </div>
          )}
        </div>

        {/* Footer Actions */}
        <div className="flex justify-end gap-3 mt-8 pt-6 border-t border-gray-200">
          <button
            onClick={() => navigate("/offers")}
            className="px-6 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50"
          >
            Back
          </button>
          <button
            onClick={() => navigate(`/addeditoffer?id=${offer.id}`)}
            className="px-6 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700"
          >
            Edit Offer
          </button>
        </div>
      </div>
    </div>
  );
}
