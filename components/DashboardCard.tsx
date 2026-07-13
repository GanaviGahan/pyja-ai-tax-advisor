interface Props {
  title: string;
  value: string;
}

export default function DashboardCard({ title, value }: Props) {
  return (
    <div className="bg-white rounded-xl shadow-md p-6 hover:shadow-xl transition">

      <h2 className="text-gray-500">
        {title}
      </h2>

      <h1 className="text-3xl font-bold mt-3 text-blue-700">
        {value}
      </h1>

    </div>
  );
}