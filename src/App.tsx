import { Route, Routes } from "react-router-dom"
import Navbar from "./components/Navbar"
import Home from "./pages/Home"
import Footer from "./components/Footer" // <- FALTAVA ISSO

function App() {
    return (
             <div className="w-full min-h-screen overflow-hidden bg-[#18322d]">
            <Navbar />

            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/home" element={<Home />} />
            </Routes>

            <Footer />
        </div>
    )
}

export default App