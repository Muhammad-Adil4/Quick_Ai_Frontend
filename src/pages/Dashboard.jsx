import React, { useEffect, useState } from "react";
import { dummyCreationData } from "../assets/assets";
import { Gem, Sparkles } from "lucide-react";
import { Protect } from "@clerk/clerk-react";
import CreationItems from "../components/CreationItems";

const Dashboard = () => {
  const [creations, setCreations] = useState([]);
  const getDashboardData = async () => {
    setCreations(dummyCreationData);
  };
  useEffect(() => {
    getDashboardData();
  }, []);
  return (
    <div className="h-full overflow-y-scroll p-6">
      <div className="flex justify-start gap-4 flex-wrap">
        {/* Total Cards */}
        <div className="flex justify-between items-center w-72 p-4 px-6 bg-white rounded-xl border border-gray-200">
          <div className="text-slate-600">
            <p className="text-sm">Total Creations</p>
            <h2 className="text-xl font-semibold">{creations.length}</h2>
          </div>
          <div className="w-10 h-10 bg-gradient-to-r from-[#3C81F6] to-[#9234EA] rounded-full flex items-center justify-center">
            <Sparkles className="w-5 text-white" />
          </div>
        </div>
        {/* Plan Status */}
        <div className="flex justify-between items-center w-72 p-4 px-6 bg-white rounded-xl border border-gray-200">
          <div className="text-slate-600">
            <p className="text-sm">Active Plan</p>
            <h2 className="text-xs font-semibold">
              <Protect plan={"premium"} fallback={"free"}>
                Premium
              </Protect>
            </h2>
          </div>
          <div className="w-10 h-10 bg-gradient-to-r from-[#FF61C5] to-[#9E53EE] rounded-xl flex items-center justify-center">
            <Gem className="w-5 text-white" />
          </div>
        </div>
      </div>
      <div className="space-y-3">
        <p className="mt-6 mb-4">Recent Creations</p>
        {creations.map((item) => (
          <CreationItems key={item.id} item={item} />
        ))}
      </div>
    </div>
  );
};

export default Dashboard;
