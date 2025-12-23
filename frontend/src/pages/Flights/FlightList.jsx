import FlightCard from './FlightCard'

export default function FlightList({ flights }) {
  return (
    <div className="space-y-4">
      {flights.map((flight, index) => (
        <div 
          key={flight.id} 
          className="animate-fadeInUp"
          style={{ animationDelay: `${index * 80}ms` }}
        >
          <FlightCard flight={flight} index={index} />
        </div>
      ))}
    </div>
  )
}
