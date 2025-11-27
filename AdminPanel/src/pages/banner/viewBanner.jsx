import { useParams, useNavigate } from "react-router-dom";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { getBannerById } from "../../redux/action/bannerAction";

export default function ViewBannerPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const { selectedBanner, loading } = useSelector((state) => state.banners);

  useEffect(() => {
    if (id) {
      dispatch(getBannerById(id));
    }
  }, [dispatch, id]);

  if (loading) {
    return (
      <div className="p-6 text-center text-gray-600">
        <p>Loading banner details...</p>
      </div>
    );
  }

  if (!selectedBanner || !selectedBanner.data) {
    return (
      <div className="p-6 text-center text-gray-600">
        <p>Banner not found.</p>
        <button
          onClick={() => navigate("/banners")}
          className="mt-4 px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700"
        >
          Go Back
        </button>
      </div>
    );
  }

  const banner = selectedBanner.data;

  return (
    <div className="p-6 max-w-5xl mx-auto">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-2xl font-semibold text-gray-800">View Banner</h1>
        <p className="text-sm text-gray-500">Detailed banner information</p>
      </div>

      {/* Banner Details */}
      <div className="bg-white rounded-lg shadow p-8">
        <div className="grid grid-cols-2 gap-12">
          <div>
            <div className="mb-8">
              <h3 className="text-sm font-medium text-gray-500 mb-2">
                Banner Title
              </h3>
              <p className="text-base text-gray-900">{banner.title}</p>
            </div>

            <div className="mb-8">
              <h3 className="text-sm font-medium text-gray-500 mb-2">
                Category
              </h3>
              <p className="text-base text-gray-900">{banner.category}</p>
            </div>

            <div className="mb-8">
              <h3 className="text-sm font-medium text-gray-500 mb-2">
                Start Date
              </h3>
              <p className="text-base text-gray-900">
                {new Date(banner.startDate).toLocaleDateString()}
              </p>
            </div>

            <div className="mb-8">
              <h3 className="text-sm font-medium text-gray-500 mb-2">
                End Date
              </h3>
              <p className="text-base text-gray-900">
                {new Date(banner.endDate).toLocaleDateString()}
              </p>
            </div>

            <div className="mb-8">
              <h3 className="text-sm font-medium text-gray-500 mb-2">Status</h3>
              <span
                className={`inline-flex px-3 py-1 text-xs font-medium rounded-full ${
                  banner.status?.toLowerCase() === "active"
                    ? "bg-green-100 text-green-700"
                    : "bg-orange-100 text-orange-700"
                }`}
              >
                {banner.status}
              </span>
            </div>

            <div>
              <h3 className="text-sm font-medium text-gray-500 mb-2">
                Description
              </h3>
              <p className="text-sm text-gray-700 leading-relaxed">
                {banner.description}
              </p>
            </div>
          </div>

          <div className="flex items-start">
            <img
              src={banner.imageUrl}
              alt={banner.title}
              className="w-full rounded-lg shadow-md object-cover"
            />
          </div>
        </div>

        {/* Buttons */}
        <div className="flex justify-end gap-3 mt-8 pt-6 border-t border-gray-200">
          <button
            onClick={() => navigate("/banners")}
            className="px-6 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
          >
            Back
          </button>
          <button
            onClick={() => navigate(`/addeditbanner/${banner.id}`)}
            className="px-6 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors"
          >
            Edit Banner
          </button>
        </div>
      </div>
    </div>
  );
}
