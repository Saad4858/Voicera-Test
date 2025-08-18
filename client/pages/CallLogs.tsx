import { Search, MessageCircle, Play, Phone, Clock, User } from "lucide-react";

const CallLogs = () => {
  const callHistory = [
    {
      id: "Call-001",
      phoneNumber: "+1 (555) 123-4567",
      duration: "3:00",
      timestamp: "01/08/2025, 16:16:07",
      type: "Incoming",
      status: "booking",
      statusColor: "bg-green-100 text-green-800",
      booking: {
        customer: "John Smith",
        service: "Consultation",
        datetime: "2024-01-15 at 14:00",
      },
    },
    {
      id: "Call-002",
      phoneNumber: "+1 (555) 987-6543",
      duration: "1:35",
      timestamp: "01/08/2025, 15:16:07",
      type: "Incoming",
      status: "Inquiry",
      statusColor: "bg-blue-100 text-blue-600",
    },
    {
      id: "Call-002",
      phoneNumber: "Unknown",
      duration: "0:15",
      timestamp: "01/08/2025, 14:16:07",
      type: "Incoming",
      status: "dropped",
      statusColor: "bg-red-100 text-red-600",
    },
  ];

  return (
    <div className="w-full max-w-[1600px] mx-auto space-y-7">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div className="space-y-1">
          <h1 className="text-3xl font-semibold text-black tracking-tight">
            Call Logs
          </h1>
          <p className="text-xl font-semibold text-gray-500 tracking-normal">
            View and analyze all call interactions
          </p>
        </div>

        {/* Search Bar */}
        <div className="flex items-center gap-5 bg-white rounded-lg px-5 py-3 border border-gray-200">
          <Search className="w-6 h-6 text-gray-500" />
          <input
            type="text"
            placeholder="Search by caller, call ID, or customer name..."
            className="text-base text-gray-500 placeholder:text-gray-500 outline-none w-80"
          />
        </div>
      </div>

      {/* Call History Section */}
      <div className="bg-white rounded-[20px] border border-gray-200 p-5 space-y-5">
        <div className="space-y-1">
          <h2 className="text-xl font-semibold text-black tracking-normal">
            Call History
          </h2>
          <p className="text-lg font-semibold text-gray-500">3 or 3 calls</p>
        </div>

        <div className="space-y-3.5">
          {callHistory.map((call, index) => (
            <div
              key={index}
              className="border border-gray-200 rounded-lg p-4 space-y-4"
            >
              {/* Main Call Info */}
              <div className="flex justify-between items-center">
                <div className="flex items-center gap-3">
                  {/* Call Icon */}
                  <div className="w-9 h-9 bg-green-100 rounded-full flex items-center justify-center">
                    <Phone className="w-5 h-5 text-green-500" />
                  </div>

                  {/* Call Details */}
                  <div className="space-y-3">
                    {/* Call ID and Tags */}
                    <div className="flex items-center gap-4">
                      <span className="text-lg font-semibold text-black">
                        {call.id}
                      </span>
                      <div className="px-3 py-0.5 border border-gray-200 rounded-lg">
                        <span className="text-base text-black">
                          {call.type}
                        </span>
                      </div>
                      <div
                        className={`px-3 py-0.5 rounded-lg ${call.statusColor}`}
                      >
                        <span className="text-base font-medium">
                          {call.status}
                        </span>
                      </div>
                    </div>

                    {/* Contact Info */}
                    <div className="flex items-center gap-7">
                      <div className="flex items-center gap-1">
                        <User className="w-6 h-6 text-gray-500" />
                        <span className="text-base text-gray-500">
                          {call.phoneNumber}
                        </span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Clock className="w-6 h-6 text-gray-500" />
                        <span className="text-base text-gray-500">
                          {call.duration}
                        </span>
                      </div>
                      <span className="text-base text-gray-500">
                        {call.timestamp}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex items-center gap-3">
                  <button className="flex items-center gap-2.5 px-4 py-2 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
                    <MessageCircle className="w-5 h-5" />
                    <span className="text-base text-black">Transcript</span>
                  </button>
                  <button className="flex items-center gap-2.5 px-4 py-2 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
                    <Play className="w-5 h-5" />
                    <span className="text-base text-black">Replay</span>
                  </button>
                </div>
              </div>

              {/* Booking Info (if applicable) */}
              {call.booking && (
                <div className="bg-green-50 border border-green-200 rounded-lg p-3 flex justify-between items-center">
                  <span className="text-base text-green-800">
                    Booking: {call.booking.customer} - {call.booking.service}
                  </span>
                  <span className="text-base text-green-500">
                    {call.booking.datetime}
                  </span>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default CallLogs;
