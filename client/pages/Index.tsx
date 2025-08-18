import { Link } from "react-router-dom";
import {
  ArrowRight,
  Phone,
  Calendar,
  Settings,
  MessageCircle,
  Play,
} from "lucide-react";

const Index = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      {/* Hero Section */}
      <div className="relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
          <div className="text-center">
            <h1 className="text-4xl sm:text-6xl font-bold text-gray-900 mb-6">
              <span className="block">Voicera AI</span>
              <span className="block text-3xl sm:text-5xl text-gray-600 font-semibold">
                AI Voice Agent Platform
              </span>
            </h1>
            <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
              Automate customer calls, schedule appointments, and provide 24/7
              support with intelligent AI voice agents that understand and
              respond naturally.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/"
                className="inline-flex items-center px-8 py-4 bg-black text-white rounded-lg text-lg font-semibold hover:bg-gray-800 transition-colors"
              >
                <Play className="w-5 h-5 mr-2" />
                Launch Dashboard
              </Link>
              <Link
                to="/agent-configuration"
                className="inline-flex items-center px-8 py-4 border-2 border-gray-300 text-gray-700 rounded-lg text-lg font-semibold hover:border-gray-400 hover:bg-gray-50 transition-colors"
              >
                Setup Agent
                <ArrowRight className="w-5 h-5 ml-2" />
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Features Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Explore the Platform
          </h2>
          <p className="text-xl text-gray-600">
            Experience all features of the Voicera AI platform
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {/* Dashboard */}
          <Link
            to="/"
            className="group bg-white rounded-2xl p-8 shadow-sm border border-gray-200 hover:shadow-lg hover:border-gray-300 transition-all"
          >
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-6">
              <Phone className="w-6 h-6 text-blue-600" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-3">
              Dashboard
            </h3>
            <p className="text-gray-600 mb-4">
              Monitor AI agent performance, call analytics, and real-time
              metrics.
            </p>
            <div className="flex items-center text-black font-medium group-hover:gap-2 transition-all">
              View Dashboard <ArrowRight className="w-4 h-4 ml-1" />
            </div>
          </Link>

          {/* Call Logs */}
          <Link
            to="/call-logs"
            className="group bg-white rounded-2xl p-8 shadow-sm border border-gray-200 hover:shadow-lg hover:border-gray-300 transition-all"
          >
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-6">
              <MessageCircle className="w-6 h-6 text-green-600" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-3">
              Call Logs
            </h3>
            <p className="text-gray-600 mb-4">
              Review call history, transcripts, and conversation outcomes.
            </p>
            <div className="flex items-center text-black font-medium group-hover:gap-2 transition-all">
              View Call Logs <ArrowRight className="w-4 h-4 ml-1" />
            </div>
          </Link>

          {/* Agent Management */}
          <Link
            to="/agent-management"
            className="group bg-white rounded-2xl p-8 shadow-sm border border-gray-200 hover:shadow-lg hover:border-gray-300 transition-all"
          >
            <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mb-6">
              <Settings className="w-6 h-6 text-purple-600" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-3">
              Agent Management
            </h3>
            <p className="text-gray-600 mb-4">
              Configure AI agent knowledge, voice settings, and behavior.
            </p>
            <div className="flex items-center text-black font-medium group-hover:gap-2 transition-all">
              Manage Agent <ArrowRight className="w-4 h-4 ml-1" />
            </div>
          </Link>

          {/* Bookings */}
          <Link
            to="/bookings"
            className="group bg-white rounded-2xl p-8 shadow-sm border border-gray-200 hover:shadow-lg hover:border-gray-300 transition-all"
          >
            <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center mb-6">
              <Calendar className="w-6 h-6 text-orange-600" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-3">
              Bookings
            </h3>
            <p className="text-gray-600 mb-4">
              Manage customer appointments and scheduling system.
            </p>
            <div className="flex items-center text-black font-medium group-hover:gap-2 transition-all">
              View Bookings <ArrowRight className="w-4 h-4 ml-1" />
            </div>
          </Link>

          {/* Test Agent */}
          <Link
            to="/test-agent"
            className="group bg-white rounded-2xl p-8 shadow-sm border border-gray-200 hover:shadow-lg hover:border-gray-300 transition-all"
          >
            <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center mb-6">
              <Play className="w-6 h-6 text-red-600" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-3">
              Test Agent
            </h3>
            <p className="text-gray-600 mb-4">
              Simulate customer calls and test AI agent responses.
            </p>
            <div className="flex items-center text-black font-medium group-hover:gap-2 transition-all">
              Test Agent <ArrowRight className="w-4 h-4 ml-1" />
            </div>
          </Link>

          {/* Agent Configuration */}
          <Link
            to="/agent-configuration"
            className="group bg-white rounded-2xl p-8 shadow-sm border border-gray-200 hover:shadow-lg hover:border-gray-300 transition-all"
          >
            <div className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center mb-6">
              <Settings className="w-6 h-6 text-gray-600" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-3">
              Agent Setup
            </h3>
            <p className="text-gray-600 mb-4">
              Step-by-step wizard to configure your AI agent from scratch.
            </p>
            <div className="flex items-center text-black font-medium group-hover:gap-2 transition-all">
              Setup Agent <ArrowRight className="w-4 h-4 ml-1" />
            </div>
          </Link>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-200 mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center">
            <h3 className="text-2xl font-semibold text-black mb-2">
              Voicera AI
            </h3>
            <p className="text-gray-600">
              Built with React, TypeScript, Tailwind CSS, and modern web
              technologies
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;
