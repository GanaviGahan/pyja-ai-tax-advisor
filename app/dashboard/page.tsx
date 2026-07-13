import DashboardCard from "@/components/DashboardCard";
import Navbar from "@/components/Navbar";
import Sidebar from "@/components/Sidebar";

export default function Dashboard() {

return(

<div className="flex">

<Sidebar/>

<div className="flex-1 bg-slate-100 min-h-screen">

<Navbar/>

<div className="p-8">

<h1 className="text-3xl font-bold">

Dashboard

</h1>

<p className="text-gray-500">

AI Powered Tax Planning

</p>

<div className="grid grid-cols-4 gap-6 mt-8">

<DashboardCard
title="Gross Salary"
value="₹12,40,000"
/>

<DashboardCard
title="Current Tax"
value="₹92,000"
/>

<DashboardCard
title="Potential Savings"
value="₹31,500"
/>

<DashboardCard
title="Documents"
value="2"
/>

</div>

</div>

</div>

</div>

)

}