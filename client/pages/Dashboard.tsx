import {
  Phone,
  Calendar,
  TrendingUp,
  Clock,
  CheckCircle,
  Users,
  PhoneOff,
  XCircle,
} from "lucide-react";

const Dashboard = () => {
  const statsCards = [
    {
      title: "Total Calls",
      value: "0",
      subtitle: "0 calls today",
      icon: Phone,
      iconColor: "text-gray-500",
    },
    {
      title: "Total Bookings",
      value: "0",
      subtitle: "Appointments Scheduled",
      icon: Calendar,
      iconColor: "text-gray-500",
    },
    {
      title: "Conversion Rate",
      value: "0.0%",
      subtitle: "Calls to bookings",
      icon: TrendingUp,
      iconColor: "text-gray-500",
    },
    {
      title: "Avg Call Duration",
      value: "0s",
      subtitle: "Avg Call Duration",
      icon: Clock,
      iconColor: "text-gray-500",
    },
  ];

  const recentCalls = [
    {
      id: "#1000",
      time: "16:54:03",
      status: "Booked",
      statusColor: "bg-black text-white",
    },
    {
      id: "#1001",
      time: "16:55:10",
      status: "Dropped",
      statusColor: "bg-red-500 text-white",
    },
    {
      id: "#1002",
      time: "16:56:45",
      status: "Inquiry",
      statusColor: "bg-gray-200 text-black",
    },
    {
      id: "#1003",
      time: "16:57:30",
      status: "Booked",
      statusColor: "bg-black text-white",
    },
    {
      id: "#1004",
      time: "16:58:15",
      status: "Inquiry",
      statusColor: "bg-gray-200 text-black",
    },
    {
      id: "#1001",
      time: "16:55:10",
      status: "Dropped",
      statusColor: "bg-red-500 text-white",
    },
  ];

  const callOutcomes = [
    {
      icon: CheckCircle,
      iconColor: "text-green-500",
      label: "Successful Bookings",
      count: "0",
    },
    {
      icon: Users,
      iconColor: "text-blue-500",
      label: "Information Inquires",
      count: "0",
    },
    {
      icon: PhoneOff,
      iconColor: "text-red-500",
      label: "Dropped/Missed",
      count: "2",
    },
    {
      icon: XCircle,
      iconColor: "text-gray-500",
      label: "Unsuccessful",
      count: "1",
    },
  ];

  return (
    <div className="w-full max-w-[1600px] mx-auto space-y-7">
      {/* Header */}
      <div className="space-y-1">
        <h1 className="text-3xl font-semibold text-black tracking-tight">
          Dashboard
        </h1>
        <p className="text-xl font-semibold text-gray-500 tracking-normal">
          Monitor your AI agent performance and call analytics
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
        {statsCards.map((stat, index) => (
          <div key={index} className="stat-card space-y-9">
            <div className="flex justify-between items-center">
              <h3 className="text-lg font-semibold text-black">{stat.title}</h3>
              <stat.icon className={`w-6 h-6 ${stat.iconColor}`} />
            </div>
            <div className="space-y-2">
              <div className="text-3xl font-semibold text-black tracking-tight">
                {stat.value}
              </div>
              <div className="text-base text-gray-500">{stat.subtitle}</div>
            </div>
          </div>
        ))}
      </div>

      {/* Recent Calls and Call Outcomes */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {/* Recent Calls */}
        <div className="bg-white rounded-[20px] p-5 space-y-5">
          <div className="space-y-1">
            <h2 className="text-xl font-semibold text-black tracking-normal">
              Recent Calls
            </h2>
            <p className="text-lg font-semibold text-gray-500">
              Latest call activity from your AI agent
            </p>
          </div>

          <div className="space-y-3.5">
            {recentCalls.map((call, index) => (
              <div
                key={index}
                className="flex justify-between items-center p-2 bg-gray-50 rounded-lg"
              >
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                  <div className="space-y-1">
                    <div className="text-lg font-semibold text-black">
                      Incoming Call {call.id}
                    </div>
                    <div className="text-base text-gray-500">{call.time}</div>
                  </div>
                </div>
                <div
                  className={`px-4 py-1 rounded-lg text-base font-medium ${call.statusColor}`}
                >
                  {call.status}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Call Outcomes */}
        <div className="bg-white rounded-[20px] p-5 space-y-5">
          <div className="space-y-1">
            <h2 className="text-xl font-semibold text-black tracking-normal">
              Call Outcomes
            </h2>
            <p className="text-lg font-semibold text-gray-500">
              Distribution of call results
            </p>
          </div>

          <div className="space-y-3">
            {callOutcomes.map((outcome, index) => (
              <div
                key={index}
                className="flex justify-between items-center py-1"
              >
                <div className="flex items-center gap-3">
                  <outcome.icon className={`w-5 h-5 ${outcome.iconColor}`} />
                  <span className="text-lg text-black">{outcome.label}</span>
                </div>
                <span className="text-lg font-semibold text-black">
                  {outcome.count}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
