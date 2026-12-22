import { Search, MapPin, Bell, User } from "lucide-react";
import logo from "../assets/images/deyhere_logo.jpg";

function Dashboard() {
  const categories = [
    { icon: "🔧", name: "Repairs" },
    { icon: "💇", name: "Beauty" },
    { icon: "🍔", name: "Food" },
    { icon: "🚗", name: "Auto" },
    { icon: "🏠", name: "Home" },
  ];

  const businesses = [
    {
      name: "Fresh Cut Studio",
      category: "Barbing & Beauty",
      distance: "0.8 km away",
      image:
        "https://images.unsplash.com/photo-1503951914875-452162b0f3f1?auto=format&fit=crop&w=500&q=80",
    },
    {
      name: "Mama's Kitchen",
      category: "Restaurant",
      distance: "1.2 km away",
      image:
        "https://images.unsplash.com/photo-1552566626-52f8b828add9?auto=format&fit=crop&w=500&q=80",
    },
  ];

  return (
    <div className="flex min-h-screen justify-center bg-[#d7d7d7]">
      <div className="min-h-screen w-full max-w-[390px] bg-[#f9faf9]">
        {/* Header */}
        <div className="bg-[#084c3b] px-5 pb-6 pt-8">
          <div className="flex items-center justify-between">
            <img
              src={logo}
              alt="DeyHere"
              className="h-8 w-8 rounded-md object-contain"
            />

            <div className="flex gap-3 text-white">
              <Bell size={19} />
              <User size={19} />
            </div>
          </div>

          <div className="mt-7">
            <p className="text-xs text-white/70">Good afternoon 👋</p>

            <h1 className="mt-1 text-xl font-bold text-white">
              What are you looking for?
            </h1>
          </div>

          <div className="mt-5 flex items-center rounded-xl bg-white px-4">
            <Search size={17} className="text-gray-400" />

            <input
              placeholder="Search services or businesses"
              className="h-12 flex-1 px-3 text-xs outline-none"
            />
          </div>
        </div>

        {/* Location */}
        <div className="flex items-center gap-2 px-5 py-4">
          <MapPin size={16} className="text-[#0b4c3b]" />

          <div>
            <p className="text-[8px] text-gray-400">Your location</p>
            <p className="text-xs font-bold text-[#07172f]">
              Yaba, Lagos
            </p>
          </div>
        </div>

        {/* Categories */}
        <section className="px-5">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-bold">Categories</h2>
            <span className="text-[9px] text-[#0b4c3b]">See all</span>
          </div>

          <div className="mt-4 flex gap-4 overflow-x-auto">
            {categories.map((category) => (
              <button
                key={category.name}
                className="flex min-w-[60px] flex-col items-center"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#e5f2ed] text-xl">
                  {category.icon}
                </div>

                <span className="mt-2 text-[8px] text-gray-600">
                  {category.name}
                </span>
              </button>
            ))}
          </div>
        </section>

        {/* Nearby */}
        <section className="mt-7 px-5 pb-24">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-bold">Nearby Services</h2>
            <span className="text-[9px] text-[#0b4c3b]">See all</span>
          </div>

          <div className="mt-4 space-y-4">
            {businesses.map((business) => (
              <div
                key={business.name}
                className="overflow-hidden rounded-xl bg-white shadow-sm"
              >
                <img
                  src={business.image}
                  alt=""
                  className="h-36 w-full object-cover"
                />

                <div className="p-3">
                  <div className="flex items-start justify-between">
                    <div>
                      <h3 className="text-sm font-bold">
                        {business.name}
                      </h3>

                      <p className="mt-1 text-[9px] text-gray-400">
                        {business.category}
                      </p>
                    </div>

                    <span className="rounded-full bg-[#e5f2ed] px-2 py-1 text-[8px] text-[#0b4c3b]">
                      Verified
                    </span>
                  </div>

                  <div className="mt-2 flex items-center gap-1 text-[8px] text-gray-400">
                    <MapPin size={11} />
                    {business.distance}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Bottom navigation */}
        <div className="fixed bottom-0 flex w-full max-w-[390px] justify-around border-t bg-white py-3">
          <button className="text-[#0b4c3b]">
            <span className="block text-center text-lg">⌂</span>
            <span className="text-[8px]">Home</span>
          </button>

          <button className="text-gray-400">
            <Search size={18} className="mx-auto" />
            <span className="text-[8px]">Search</span>
          </button>

          <button className="text-gray-400">
            <span className="block text-center text-lg">♡</span>
            <span className="text-[8px]">Saved</span>
          </button>

          <button className="text-gray-400">
            <User size={18} className="mx-auto" />
            <span className="text-[8px]">Profile</span>
          </button>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;