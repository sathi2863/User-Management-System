import React from "react";
import { Check, X } from "lucide-react";

function UserModel({
  isOpen,
  onClose,
  formData = {},
  setFormData,
  onSubmit,
  loading,
  status = [],
}) {
  if (!isOpen) return null;

  const handleChange = (key, value) => {
    setFormData({
      ...formData,
      [key]: value,
    });
  };

  return (
    <div className="fixed inset-0 bg-black/80 flex items-center justify-center py-4 z-50">
      <div className="bg-gray-900 rounded-lg shadow-2xl max-w-2xl w-full max-h-screen overflow-y-auto border border-gray-800">

        {/* Header */}
        <div className="flex justify-between items-center p-6 border-b border-gray-800">
          <h2 className="text-2xl font-bold text-white">
            {formData?._id ? "Edit User" : "Add New User"}
          </h2>

          <button
            className="text-gray-400 hover:text-white transition-all"
            onClick={onClose}
          >
            <X size={24} />
          </button>
        </div>

        {/* Body */}
        <div className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

            {/* Name */}
            <div>
              <label className="block text-gray-300 font-medium mb-2">
                Name *
              </label>
              <input
                type="text"
                value={formData?.name || ""}
                onChange={(e) => handleChange("name", e.target.value)}
                placeholder="John Doe"
                className="w-full px-4 py-2.5 bg-gray-800 border border-gray-700 placeholder-gray-500 rounded-lg focus:ring-2 focus:ring-green-500 outline-none"
              />
            </div>

            {/* Email */}
            <div>
              <label className="block text-gray-300 font-medium mb-2">
                Email *
              </label>
              <input
                type="email"
                value={formData?.email || ""}
                onChange={(e) => handleChange("email", e.target.value)}
                placeholder="john@example.com"
                className="w-full px-4 py-2.5 bg-gray-800 border border-gray-700 placeholder-gray-500 rounded-lg focus:ring-2 focus:ring-green-500 outline-none"
              />
            </div>

            {/* Phone */}
            <div>
              <label className="block text-gray-300 font-medium mb-2">
                Phone *
              </label>
              <input
                type="tel"
                value={formData?.phone || ""}
                onChange={(e) => handleChange("phone", e.target.value)}
                placeholder="+8801xxxxxxxxx"
                className="w-full px-4 py-2.5 bg-gray-800 border border-gray-700 placeholder-gray-500 rounded-lg focus:ring-2 focus:ring-green-500 outline-none"
              />
            </div>

            {/* Status */}
            <div>
              <label className="block text-gray-300 font-medium mb-2">
                Status *
              </label>

              <select
                value={formData?.status || ""}
                onChange={(e) => handleChange("status", e.target.value)}
                className="w-full px-4 py-2.5 bg-gray-800 border border-gray-700 text-white rounded-lg focus:ring-2 focus:ring-green-500 outline-none"
              >
                {status.length > 0 ? (
                  status.map((s, i) => (
                    <option key={i} value={s}>
                      {s}
                    </option>
                  ))
                ) : (
                  <option value="">No status</option>
                )}
              </select>
            </div>

          </div>

          {/* Buttons */}
          <div className="flex gap-3 mt-6">
            <button
              onClick={onClose}
              className="flex-1 px-4 py-2.5 bg-gray-800 border border-gray-700 text-gray-300 rounded-lg hover:bg-gray-700 transition-all"
            >
              Cancel
            </button>

            <button
              onClick={onSubmit}
              disabled={loading}
              className="flex items-center justify-center gap-2 flex-1 bg-green-500 text-gray-900 px-5 py-2.5 rounded-lg hover:bg-green-400 transition-colors shadow-lg font-semibold disabled:opacity-60"
            >
              <Check size={20} />
              {loading
                ? "Saving..."
                : formData?._id
                ? "Update User"
                : "Add User"}
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}

export default UserModel;
