import React, { useState } from "react";
import { Search, Filter, ArrowUpDown } from "lucide-react";

export default function Settings() {
  const [settings, setSettings] = useState({
    systemLanguage: "English",
    userSignIn: true,
    systemUpdateFrequency: "Monthly",
    timeZone: "EST - Central European Time",
    dateTimeFormat: "DD/MM/YYYY",
    securityCheckFrequency: "Weekly",
    notifications: true,
    fileFormat: "3 Selected (CSV, PDF & XLS)",
  });

  const handleToggle = (field) => {
    setSettings({
      ...settings,
      [field]: !settings[field],
    });
  };

  const handleSelectChange = (field, value) => {
    setSettings({
      ...settings,
      [field]: value,
    });
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-2xl font-semibold text-gray-800">Settings</h1>
        <p className="text-sm text-gray-500">System settings</p>
      </div>

      {/* Settings Content */}
      <div className="bg-white rounded-lg shadow p-6">
        <h2 className="text-lg font-semibold text-gray-800 mb-6">General</h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* System Language */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              System Language
            </label>
            <select
              value={settings.systemLanguage}
              onChange={(e) =>
                handleSelectChange("systemLanguage", e.target.value)
              }
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 appearance-none bg-white"
            >
              <option value="English">English</option>
              <option value="Spanish">Spanish</option>
              <option value="French">French</option>
              <option value="German">German</option>
            </select>
          </div>

          {/* User Sign In */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              User Sign in
            </label>
            <div className="flex items-center justify-between px-4 py-2 border border-gray-300 rounded-lg bg-gray-50">
              <span className="text-sm text-gray-600">
                Allow new users to sign up
              </span>
              <button
                onClick={() => handleToggle("userSignIn")}
                className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                  settings.userSignIn ? "bg-purple-600" : "bg-gray-300"
                }`}
              >
                <span
                  className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                    settings.userSignIn ? "translate-x-6" : "translate-x-1"
                  }`}
                />
              </button>
            </div>
          </div>

          {/* System Update Frequency */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              System Update Frequency
            </label>
            <select
              value={settings.systemUpdateFrequency}
              onChange={(e) =>
                handleSelectChange("systemUpdateFrequency", e.target.value)
              }
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 appearance-none bg-white"
            >
              <option value="Daily">Daily</option>
              <option value="Weekly">Weekly</option>
              <option value="Monthly">Monthly</option>
              <option value="Quarterly">Quarterly</option>
            </select>
          </div>

          {/* Time Zone */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Time Zone
            </label>
            <select
              value={settings.timeZone}
              onChange={(e) => handleSelectChange("timeZone", e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 appearance-none bg-white"
            >
              <option value="EST - Central European Time">
                EST - Central European Time
              </option>
              <option value="PST - Pacific Standard Time">
                PST - Pacific Standard Time
              </option>
              <option value="IST - Indian Standard Time">
                IST - Indian Standard Time
              </option>
              <option value="GMT - Greenwich Mean Time">
                GMT - Greenwich Mean Time
              </option>
            </select>
          </div>

          {/* Date and Time Format */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Date and Time Format
            </label>
            <select
              value={settings.dateTimeFormat}
              onChange={(e) =>
                handleSelectChange("dateTimeFormat", e.target.value)
              }
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 appearance-none bg-white"
            >
              <option value="DD/MM/YYYY">DD/MM/YYYY</option>
              <option value="MM/DD/YYYY">MM/DD/YYYY</option>
              <option value="YYYY-MM-DD">YYYY-MM-DD</option>
              <option value="DD-MM-YYYY">DD-MM-YYYY</option>
            </select>
          </div>

          {/* Security Checks Frequency */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Security Checks Frequency
            </label>
            <select
              value={settings.securityCheckFrequency}
              onChange={(e) =>
                handleSelectChange("securityCheckFrequency", e.target.value)
              }
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 appearance-none bg-white"
            >
              <option value="Daily">Daily</option>
              <option value="Weekly">Weekly</option>
              <option value="Monthly">Monthly</option>
              <option value="Never">Never</option>
            </select>
          </div>

          {/* Notifications */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Notifications
            </label>
            <div className="flex items-center justify-between px-4 py-2 border border-gray-300 rounded-lg bg-gray-50">
              <span className="text-sm text-gray-600">
                Allow system notifications
              </span>
              <button
                onClick={() => handleToggle("notifications")}
                className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                  settings.notifications ? "bg-purple-600" : "bg-gray-300"
                }`}
              >
                <span
                  className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                    settings.notifications ? "translate-x-6" : "translate-x-1"
                  }`}
                />
              </button>
            </div>
          </div>

          {/* Login/Reports File Format for Download */}
          <div className="md:col-span-2">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Login/Reports File Format for Download
            </label>
            <select
              value={settings.fileFormat}
              onChange={(e) => handleSelectChange("fileFormat", e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 appearance-none bg-white"
            >
              <option value="3 Selected (CSV, PDF & XLS)">
                3 Selected (CSV, PDF & XLS)
              </option>
              <option value="CSV Only">CSV Only</option>
              <option value="PDF Only">PDF Only</option>
              <option value="XLS Only">XLS Only</option>
              <option value="All Formats">All Formats</option>
            </select>
          </div>
        </div>
      </div>
    </div>
  );
}