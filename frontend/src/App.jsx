import { Routes, Route } from "react-router-dom";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
function App(){

    return(

        <Routes>
          <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/about" element={<About />} />
<Route path="/contact" element={<Contact />} />
            <Route path="/" element={<Home/>}/>

            <Route path="/login" element={<Login/>}/>

            <Route path="/register" element={<Register/>}/>

        </Routes>

    );

}

export default App;