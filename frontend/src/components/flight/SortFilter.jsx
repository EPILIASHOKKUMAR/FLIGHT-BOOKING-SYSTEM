export default function SortFilter({ sortBy, onSortChange }) {
  return (
    <div className="flex items-center gap-3">
      <span className="text-sm text-gray-500">Sort by:</span>
      <select
        value={sortBy}
        onChange={(e) => onSortChange(e.target.value)}
        className="bg-white border-2 border-gray-200 rounded-xl px-4 py-2 text-sm font-medium text-gray-700 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition-all cursor-pointer hover:border-gray-300"
      >
        <option value="price">💰 Price: Low to High</option>
        <option value="price-desc">💰 Price: High to Low</option>
        <option value="duration">⏱️ Duration</option>
        <option value="departure">🕐 Departure Time</option>
      </select>
    </div>
  )
}
