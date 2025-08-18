import { useState } from "react";
import { Settings, RefreshCw, Play } from "lucide-react";

const AgentManagement = () => {
  const [activeTab, setActiveTab] = useState("basic");
  const [formData, setFormData] = useState({
    businessName: "",
    businessType: "",
    primaryLocation: "",
    businessHours: "",
    businessDescription: "",
  });

  const tabs = [
    { id: "basic", label: "Basic info" },
    { id: "knowledge", label: "Knowledge Base" },
    { id: "voice", label: "Voice Settings" },
    { id: "advanced", label: "Advanced" },
  ];

  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  return (
    <div className="w-full max-w-[1600px] mx-auto space-y-7">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div className="space-y-1">
          <h1 className="text-3xl font-semibold text-black tracking-tight">
            Agent Management
          </h1>
          <p className="text-xl font-semibold text-gray-500 tracking-normal">
            Configure your AI agent and test its performance
          </p>
        </div>

        {/* Tab Buttons */}
        <div className="flex items-center gap-3 bg-gray-100 rounded-lg p-1">
          <div className="flex items-center gap-2 px-4 py-2 bg-white rounded-lg shadow-md">
            <Settings className="w-6 h-6" />
            <span className="text-base text-black">Configurations</span>
          </div>
          <div className="flex items-center gap-2 px-4 py-2">
            <svg
              className="w-6 h-6 text-gray-500"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
            >
              <path
                d="M19 16V14C19 11.1716 19 9.75736 18.1213 8.87868C17.2426 8 15.8284 8 13 8H11C8.17157 8 6.75736 8 5.87868 8.87868C5 9.75736 5 11.1716 5 14V16C5 18.8284 5 20.2426 5.87868 21.1213C6.75736 22 8.17157 22 11 22H13C15.8284 22 17.2426 22 18.1213 21.1213C19 20.2426 19 18.8284 19 16Z"
                strokeLinejoin="round"
              />
              <path
                d="M19 18C20.4142 18 21.1213 18 21.5607 17.5607C22 17.1213 22 16.4142 22 15C22 13.5858 22 12.8787 21.5607 12.4393C21.1213 12 20.4142 12 19 12"
                strokeLinejoin="round"
              />
              <path
                d="M5 18C3.58579 18 2.87868 18 2.43934 17.5607C2 17.1213 2 16.4142 2 15C2 13.5858 2 12.8787 2.43934 12.4393C2.87868 12 3.58579 12 5 12"
                strokeLinejoin="round"
              />
              <path d="M13.5 3.5C13.5 4.32843 12.8284 5 12 5C11.1716 5 10.5 4.32843 10.5 3.5C10.5 2.67157 11.1716 2 12 2C12.8284 2 13.5 2.67157 13.5 3.5Z" />
              <path d="M12 5V8" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M9 13V14" strokeLinecap="round" strokeLinejoin="round" />
              <path
                d="M15 13V14"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M10 17.5C10 17.5 10.6667 18 12 18C13.3333 18 14 17.5 14 17.5"
                strokeLinecap="round"
              />
            </svg>
            <span className="text-base text-gray-500">Test Agent</span>
          </div>
        </div>
      </div>

      {/* Secondary Header */}
      <div className="flex justify-between items-center">
        <div className="space-y-1">
          <h2 className="text-3xl font-semibold text-black tracking-tight">
            Agent Management
          </h2>
          <p className="text-xl font-semibold text-gray-500 tracking-normal">
            Customize your AI agent's knowledge base and behavior
          </p>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-3">
          <button className="flex items-center gap-2.5 px-4 py-2 border border-gray-200 bg-white rounded-lg hover:bg-gray-50 transition-colors">
            <RefreshCw className="w-5 h-5" />
            <span className="text-base text-black">Refresh</span>
          </button>
          <button className="flex items-center gap-2.5 px-4 py-2 bg-black rounded-lg text-white hover:bg-gray-800 transition-colors">
            <Play className="w-5 h-5" fill="white" />
            <span className="text-base">Save Changes</span>
          </button>
        </div>
      </div>

      {/* Tab Navigation */}
      <div className="bg-gray-200 rounded-full p-2 flex items-center gap-3">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`flex-1 px-4 py-1.5 rounded-full text-lg font-semibold transition-all ${
              activeTab === tab.id
                ? "bg-white shadow-md text-black"
                : "text-black hover:bg-gray-100"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Configuration Form */}
      <div className="bg-white rounded-[20px] border border-gray-200 p-5 space-y-5">
        {/* Section Header */}
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <Settings className="w-6 h-6" />
            <h3 className="text-xl font-semibold text-black tracking-normal">
              Business Information
            </h3>
          </div>
          <p className="text-lg font-semibold text-gray-500">
            Basic information about your business that the AI agent will use
          </p>
        </div>

        {/* Form Fields */}
        <div className="space-y-5">
          {/* Business Name and Type Row */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div className="space-y-3">
              <label className="text-lg font-semibold text-black">
                Business Name
              </label>
              <div className="h-13 bg-gray-100 rounded-lg p-4">
                <input
                  type="text"
                  value={formData.businessName}
                  onChange={(e) =>
                    handleInputChange("businessName", e.target.value)
                  }
                  className="w-full bg-transparent outline-none text-base text-gray-600"
                  placeholder="Enter business name"
                />
              </div>
            </div>
            <div className="space-y-3">
              <label className="text-lg font-semibold text-black">
                Business Type
              </label>
              <div className="h-13 bg-gray-100 rounded-lg p-4">
                <input
                  type="text"
                  value={formData.businessType}
                  onChange={(e) =>
                    handleInputChange("businessType", e.target.value)
                  }
                  className="w-full bg-transparent outline-none text-base text-gray-600"
                  placeholder="Enter business type"
                />
              </div>
            </div>
          </div>

          {/* Primary Location */}
          <div className="space-y-3">
            <label className="text-lg font-semibold text-black">
              Primary Location
            </label>
            <div className="h-13 bg-gray-100 rounded-lg p-4">
              <input
                type="text"
                value={formData.primaryLocation}
                onChange={(e) =>
                  handleInputChange("primaryLocation", e.target.value)
                }
                className="w-full bg-transparent outline-none text-base text-gray-600"
                placeholder="Enter primary location"
              />
            </div>
          </div>

          {/* Business Hours */}
          <div className="space-y-3">
            <label className="text-lg font-semibold text-black">
              Business Hours
            </label>
            <div className="h-20 bg-gray-100 rounded-lg p-4">
              <textarea
                value={formData.businessHours}
                onChange={(e) =>
                  handleInputChange("businessHours", e.target.value)
                }
                className="w-full h-full bg-transparent outline-none text-base text-gray-600 resize-none"
                placeholder="Enter business hours"
              />
            </div>
          </div>

          {/* Business Description */}
          <div className="space-y-3">
            <label className="text-lg font-semibold text-black">
              Business Description
            </label>
            <div className="h-20 bg-gray-100 rounded-lg p-4">
              <textarea
                value={formData.businessDescription}
                onChange={(e) =>
                  handleInputChange("businessDescription", e.target.value)
                }
                className="w-full h-full bg-transparent outline-none text-base text-gray-600 resize-none"
                placeholder="Enter business description"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AgentManagement;
