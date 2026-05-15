import { Route, Routes } from "react-router-dom"
import Navbar from "./components/Navbar"
import Footer from "./components/Footer"
import Home from "./pages/Home"
import Categorias from "./pages/Categorias"

function App() {
    return (
        <div className="w-full min-h-screen overflow-hidden bg-[#18322d]">

            <Navbar />
            <Routes>
                <Route path="/" element={<Home />}/>
                <Route path="/home" element={<Home />} />
                <Route path="/categorias" element={<Categorias />} />
            </Routes>
           <Footer />
        </div>
    )
}

export default App