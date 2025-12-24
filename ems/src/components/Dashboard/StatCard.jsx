const StatCard = ({ title, count }) => (
  <div className="bg-white rounded-2xl shadow-sm p-6 border-t-4 border-sky-500">
    <p className="text-sm text-gray-500">{title}</p>
    <h2 className="text-3xl font-bold text-sky-600 mt-2">{count}</h2>
  </div>
);
export default StatCard;
