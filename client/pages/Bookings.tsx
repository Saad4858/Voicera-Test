const Bookings = () => {
  return (
    <div className="w-full max-w-[1600px] mx-auto space-y-7">
      <div className="space-y-1">
        <h1 className="text-3xl font-semibold text-black tracking-tight">
          Bookings
        </h1>
        <p className="text-xl font-semibold text-gray-500 tracking-normal">
          Manage customer appointments and bookings
        </p>
      </div>

      <div className="bg-white rounded-[20px] border border-gray-200 p-16 text-center">
        <div className="space-y-4">
          <div className="w-16 h-16 bg-gray-100 rounded-full mx-auto flex items-center justify-center">
            <svg
              className="w-8 h-8 text-gray-400"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
              />
            </svg>
          </div>
          <h3 className="text-xl font-semibold text-black">
            Bookings Coming Soon
          </h3>
          <p className="text-gray-500 max-w-md mx-auto">
            This page is under development. Please continue to explore other
            features or prompt me to build this page's content.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Bookings;
