import React, { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, useSearchParams } from "react-router-dom";
import toast from "react-hot-toast";
import { getRoles } from "../../redux/action/roleAction";
import {
  addUser,
  getUserById,
  updateUser,
} from "../../redux/action/userAction";
import { clearSelectedUser } from "../../redux/slice/userSlice";

export default function AddEditUser() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const userId = searchParams.get("id");

  const { roleList, loading: roleLoading } = useSelector((state) => state.roles);
  const { selectedUser, loading: userLoading } = useSelector(
    (state) => state.users
  );

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    mobileNumber: "",
    emailId: "",
    password: "",
    roleId: "",
  });

  useEffect(() => {
    dispatch(getRoles());
    if (userId) {
      dispatch(getUserById(userId));
    } else {
      dispatch(clearSelectedUser());
    }
  }, [dispatch, userId]);

  useEffect(() => {
    if (selectedUser && userId) {
      setFormData({
        firstName: selectedUser.firstName || "",
        lastName: selectedUser.lastName || "",
        mobileNumber: selectedUser.mobileNumber || "",
        emailId: selectedUser.emailId || "",
        password: "",
        roleId: selectedUser.roleId || selectedUser.role?.id || "",
      });
    }
  }, [selectedUser, userId]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSave = async () => {
    if (
      !formData.firstName ||
      !formData.lastName ||
      !formData.mobileNumber ||
      !formData.emailId ||
      (!userId && !formData.password) ||
      !formData.roleId
    ) {
      toast.error("Please fill all required fields!");
      return;
    }

    const payload = {
      firstName: formData.firstName.trim(),
      lastName: formData.lastName.trim(),
      mobileNumber: formData.mobileNumber.trim(),
      emailId: formData.emailId.trim(),
      roleId: formData.roleId,
    };

    if (!userId) {
      payload.password = formData.password.trim();
    }

    try {
      let res;
      if (userId) {
        res = await dispatch(updateUser({ id: userId, userData: payload }));
        if (res.meta.requestStatus === "fulfilled") {
          toast.success("User updated successfully!");
          navigate("/user");
        } else {
          toast.error("Failed to update user. Please try again.");
        }
      } else {
        res = await dispatch(addUser(payload));
        if (res.meta.requestStatus === "fulfilled") {
          toast.success("User added successfully!");
          navigate("/user");
        } else {
          toast.error("Failed to add user. Please try again.");
        }
      }
    } catch (err) {
      toast.error("An unexpected error occurred.");
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="p-6">
        {/* Header */}
        <div className="mb-6">
          <h1 className="text-2xl font-semibold text-gray-800">
            {userId ? "Edit User" : "Add User"}
          </h1>
          <p className="text-sm text-gray-500">
            {userId ? "Update existing user details" : "Add a new user"}
          </p>
        </div>

        {/* Form */}
        <div className="bg-white rounded-lg shadow p-6 max-w-4xl mx-auto">
          <div className="grid grid-cols-2 gap-6">
            {/* First Name */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                First Name *
              </label>
              <input
                type="text"
                name="firstName"
                value={formData.firstName}
                onChange={handleChange}
                placeholder="Enter first name"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 text-sm"
              />
            </div>

            {/* Last Name */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Last Name *
              </label>
              <input
                type="text"
                name="lastName"
                value={formData.lastName}
                onChange={handleChange}
                placeholder="Enter last name"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 text-sm"
              />
            </div>

            {/* Mobile */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Mobile Number *
              </label>
              <input
                type="text"
                name="mobileNumber"
                value={formData.mobileNumber}
                onChange={handleChange}
                placeholder="Enter mobile number"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 text-sm"
              />
            </div>

            {/* Email */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Email *
              </label>
              <input
                type="email"
                name="emailId"
                value={formData.emailId}
                onChange={handleChange}
                placeholder="Enter email address"
                disabled={!!userId}
                className={`w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 text-sm ${
                  userId ? "bg-gray-100" : ""
                }`}
              />
            </div>

            {/* Role */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Role *
              </label>
              <select
                name="roleId"
                value={formData.roleId}
                onChange={handleChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 text-sm text-gray-700"
              >
                <option value="">Select Role</option>
                {roleLoading ? (
                  <option>Loading...</option>
                ) : (
                  roleList?.map((role) => (
                    <option key={role.id} value={role.id}>
                      {role.name}
                    </option>
                  ))
                )}
              </select>
            </div>

            {/* Password (only for Add) */}
            {!userId && (
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Password *
                </label>
                <input
                  type="password"
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="Enter password"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 text-sm"
                />
              </div>
            )}
          </div>

          {/* Buttons */}
          <div className="flex justify-end gap-3 mt-6">
            <button
              onClick={() => navigate("/users")}
              className="px-6 py-2 border border-gray-300 rounded-lg hover:bg-gray-50"
            >
              Cancel
            </button>
            <button
              disabled={userLoading}
              onClick={handleSave}
              className="px-6 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700"
            >
              {userLoading
                ? "Saving..."
                : userId
                ? "Update User"
                : "Save User"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
