import { useState } from "react";
import { Settings, Play, MessageCircle, Mic, Volume2 } from "lucide-react";

const TestAgent = () => {
  const [isTestActive, setIsTestActive] = useState(false);
  const [activeTab, setActiveTab] = useState("test");

  const testScenarios = [
    '"I\'d like to book an appointment"',
    '"What are your business hours?"',
    '"How much does a consultation cost?"',
    '"Where are you located?"',
    '"I need to cancel my appointment "',
    '"What services do you offer?"',
  ];

  const handleStartTest = () => {
    setIsTestActive(true);
  };

  const handleScenarioClick = (scenario: string) => {
    // Handle scenario selection
    console.log("Selected scenario:", scenario);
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
          <div className="flex items-center gap-2 px-4 py-2">
            <Settings className="w-6 h-6 text-gray-500" />
            <span className="text-base text-gray-500">Configurations</span>
          </div>
          <div className="flex items-center gap-2 px-4 py-2 bg-white rounded-lg shadow-md">
            <svg
              className="w-6 h-6"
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
            <span className="text-base text-black">Test Agent</span>
          </div>
        </div>
      </div>

      {/* Secondary Header */}
      <div className="flex justify-between items-center">
        <div className="space-y-1">
          <h2 className="text-3xl font-semibold text-black tracking-tight">
            Test AI Agent
          </h2>
          <p className="text-xl font-semibold text-gray-500 tracking-normal">
            Simulate customer calls to test your AI agent's responses
          </p>
        </div>

        {/* Start Test Button */}
        <div className="flex items-center gap-3">
          <button
            onClick={handleStartTest}
            className="flex items-center gap-2.5 px-4 py-2 bg-black rounded-lg text-white hover:bg-gray-800 transition-colors"
          >
            <Play className="w-5 h-5" fill="white" />
            <span className="text-base">Start Test Call</span>
          </button>
        </div>
      </div>

      {/* Test Interface */}
      <div className="flex gap-7">
        {/* Test Conversation Panel */}
        <div className="flex-1 bg-white border border-gray-200 rounded-2xl p-5 space-y-20 min-h-[731px]">
          {/* Header */}
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <MessageCircle className="w-5 h-5" />
              <h3 className="text-xl font-semibold text-black tracking-normal">
                Test Conversation
              </h3>
            </div>
            <p className="text-lg font-semibold text-gray-500">
              Start a test call to begin conversation
            </p>
          </div>

          {/* Conversation Area */}
          <div className="flex flex-col items-center justify-center space-y-2 flex-1">
            <MessageCircle className="w-12 h-12 text-gray-400" />
            <p className="text-xl font-semibold text-gray-500 tracking-normal">
              Start a test call to login conversation
            </p>
          </div>
        </div>

        {/* Right Panel */}
        <div className="w-[500px] space-y-7">
          {/* Call Controls */}
          <div className="bg-white border border-gray-200 rounded-2xl p-5 space-y-7">
            <h3 className="text-xl font-semibold text-black tracking-normal">
              Call Controls
            </h3>

            <div className="flex gap-2">
              <div className="flex-1 border border-gray-200 rounded-lg p-2.5 flex items-center justify-center">
                <Mic className="w-6 h-6" />
              </div>
              <div className="flex-1 border border-gray-200 rounded-lg p-2.5 flex items-center justify-center">
                <Volume2 className="w-6 h-6" />
              </div>
            </div>
          </div>

          {/* Test Scenarios */}
          <div className="bg-white border border-gray-200 rounded-2xl p-5 space-y-7 flex-1">
            <div className="space-y-1">
              <h3 className="text-xl font-semibold text-black tracking-normal">
                Test Scenerios
              </h3>
              <p className="text-lg font-semibold text-gray-500">
                Try these common customer scenarios
              </p>
            </div>

            <div className="space-y-3">
              {testScenarios.map((scenario, index) => (
                <button
                  key={index}
                  onClick={() => handleScenarioClick(scenario)}
                  className="w-full p-3 border border-gray-200 rounded-lg text-left text-base text-gray-500 hover:bg-gray-50 transition-colors"
                >
                  {scenario}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Knowledge Base Tooltip */}
      <div className="relative">
        <div className="absolute right-52 -top-16 bg-black text-white px-3 py-2 rounded-lg text-sm">
          Click to manage knowledge base
          <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 translate-y-full">
            <div className="w-0 h-0 border-l-[14px] border-l-transparent border-r-[14px] border-r-transparent border-t-[10px] border-t-black"></div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TestAgent;
