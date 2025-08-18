import { useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";

interface ConfigStep {
  step: number;
  totalSteps: number;
  title: string;
  subtitle: string;
  completionPercentage: number;
}

const AgentConfiguration = () => {
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState({
    businessName: "",
    primaryLocation: "",
  });

  const configSteps: Record<number, ConfigStep> = {
    1: {
      step: 1,
      totalSteps: 15,
      title: "Business Name",
      subtitle: "What is your business name?",
      completionPercentage: 7,
    },
    3: {
      step: 3,
      totalSteps: 15,
      title: "Primary Location",
      subtitle: "Where is your main business location?",
      completionPercentage: 20,
    },
  };

  const currentConfig = configSteps[currentStep] || configSteps[1];

  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const handlePrevious = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep === 3 ? 1 : currentStep - 1);
    }
  };

  const handleNext = () => {
    if (currentStep === 1) {
      setCurrentStep(3);
    } else {
      // Handle form submission or next step
      console.log("Configuration completed", formData);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-8">
      <div className="w-full max-w-[800px] bg-white rounded-3xl border-2 border-gray-200 p-7 space-y-16">
        {/* Header */}
        <div className="space-y-8">
          {/* Title and Progress */}
          <div className="flex justify-between items-center">
            <div className="space-y-1">
              <h1 className="text-2xl font-semibold text-black tracking-wide">
                Agent Configuration
              </h1>
              <p className="text-xl font-semibold text-gray-500 tracking-normal">
                Step {currentConfig.step} of {currentConfig.totalSteps}
              </p>
            </div>
            <div className="text-xl font-semibold text-gray-500 tracking-normal">
              {currentConfig.completionPercentage}% completed
            </div>
          </div>

          {/* Progress Bar */}
          <div className="h-2.5 bg-gray-300 rounded-full overflow-hidden">
            <div
              className="h-full bg-black rounded-l-full transition-all duration-300"
              style={{ width: `${currentConfig.completionPercentage}%` }}
            />
          </div>
        </div>

        {/* Form Content */}
        <div className="space-y-7">
          <div className="space-y-7">
            <div className="space-y-2">
              <h2 className="text-2xl font-semibold text-black tracking-wide">
                {currentConfig.title}
              </h2>
              <p className="text-xl font-semibold text-gray-500 tracking-normal">
                {currentConfig.subtitle}
              </p>
            </div>

            {/* Input Field */}
            <div className="bg-gray-100 rounded-lg p-4">
              <input
                type="text"
                placeholder={
                  currentStep === 1
                    ? "Enter your business name?"
                    : "City, State or Full Address"
                }
                value={
                  currentStep === 1
                    ? formData.businessName
                    : formData.primaryLocation
                }
                onChange={(e) => {
                  const field =
                    currentStep === 1 ? "businessName" : "primaryLocation";
                  handleInputChange(field, e.target.value);
                }}
                className="w-full bg-transparent text-lg font-semibold text-gray-500 placeholder:text-gray-500 outline-none"
              />
            </div>
          </div>
        </div>

        {/* Navigation Buttons */}
        <div className="flex justify-between items-center">
          <button
            onClick={handlePrevious}
            className="flex items-center gap-2.5 px-5 py-3.5 bg-gray-100 rounded-lg text-lg font-semibold text-gray-500 hover:bg-gray-200 transition-colors"
          >
            <ArrowLeft className="w-6 h-6" />
            Previous
          </button>

          <button
            onClick={handleNext}
            className="flex items-center gap-2.5 px-5 py-3.5 bg-black rounded-lg text-lg font-semibold text-white hover:bg-gray-800 transition-colors"
          >
            Next
            <ArrowRight className="w-6 h-6" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default AgentConfiguration;
