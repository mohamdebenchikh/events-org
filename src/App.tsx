import { Routes, Route } from "react-router"
import RootLayout from "./layouts/RootLayout"
import Home from "./pages/Home"
import Gallery from "./pages/Gallery"
import Booking from "./pages/Booking"
import Services from "./pages/Services"

export default function App() {
  return (
    <Routes>
      <Route element={<RootLayout />}>
        <Route index element={<Home />} />
        <Route path="gallery" element={<Gallery />} />
        <Route path="booking" element={<Booking />} />
        <Route path="services" element={<Services />} />
      </Route>
    </Routes>
  )
}
