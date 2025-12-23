import { BrowserRouter } from 'react-router-dom'
import { FlightProvider } from '../context/FlightContext'
import { WalletProvider } from '../context/WalletContext'
import { BookingProvider } from '../context/BookingContext'
import Layout from './layout'
import AppRoutes from './routes'

export default function App() {
  return (
    <BrowserRouter>
      <WalletProvider>
        <FlightProvider>
          <BookingProvider>
            <Layout>
              <AppRoutes />
            </Layout>
          </BookingProvider>
        </FlightProvider>
      </WalletProvider>
    </BrowserRouter>
  )
}
