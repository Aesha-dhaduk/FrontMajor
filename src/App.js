import About1 from "./Components/About1";
import About2 from "./Components/About2";
import Available from "./Components/Available";
import Book from "./Components/Book";
import Contact from "./Components/Contact";
import Gallery1 from "./Components/Gallery1";
import Home1 from "./Components/Home1";
import Registration from "./Components/Registration";
import Login from "./Components/Login";
import Team from "./Components/Team";
import Teamd1 from "./Components/Teamd1";
import Teamd2 from "./Components/Teamd2";
import Teamd3 from "./Components/Teamd3";
import Footer from "./Global/Footer";
import Navbar from "./Global/Navbar";
import { Route, Routes } from "react-router-dom";
import PrivateRoute from "./Components/PrivateRoute";
import Home from "./Pages/Home";
import About from "./Pages/About";
import Gallary from "./Pages/Gallary";
import Discover from "./Components/Discover";
import Discovermain from "./Components/Discovermain";
// import DashBoard from "./Components/DashBoard";
import Happycustomer from "./Components/Happycustomer";
import Services from "./Pages/Services";
import ContactMe from "./Components/ContactMe";
import AddProduct from "./Components/AddProduct";
import UserProducts from "./Components/UserProducts";
// Admin Components
import AdminLayout from "./Components/AdminLayout";
import AdminDashboard from "./Components/AdminDashboard";
import RegisteredUsers from "./Components/RegisteredUsers";
import ProductList from "./Components/ProductList";
import ReservationRecords from "./Components/ReservationRecords";
import ContactMessages from "./Components/ContactMessages";
import CartProducts from "./Components/CartProducts";
import { AuthProvider } from "./context/AuthContext";
import Menu from "./Components/Menu";

function App() {
  return (
    <AuthProvider>
      <Navbar/>
      <Routes>
        {/* Public Routes with Navbar */}
        <Route path="/register" element={<Registration/>}/>
        <Route path="/login" element={<Login/>}/>
        
        {/* Protected Routes */}
        <Route element={<PrivateRoute/>}>
          {/* Regular Routes */}
          <Route path="/Home" element={<Home/>}/>
          <Route path="/About" element={<About/>}/>
          <Route path="/about2" element={<About2/>}/>
          <Route path="/Contact" element={<Contact/>}/>
          <Route path="/Gallary" element={<Gallary/>}/>
          <Route path="/team" element={<Team/>}/>
          <Route path="/teamd1" element={<Teamd1/>}/>
          <Route path="/teamd2" element={<Teamd2/>}/>
          <Route path="/teamd3" element={<Teamd3/>}/>
          <Route path="/Reservation" element={<Book/>}/>
          <Route path="/discover" element={<Discover/>}/>
          <Route path="/discovermain" element={<Discovermain/>}/>
          <Route path="/happycustomer" element={<Happycustomer/>}/>
          <Route path="/Services" element={<Services/>}/>
          <Route path="/contactme" element={<ContactMe/>}/>
          <Route path="/AddProduct" element={<AddProduct/>}/>
          <Route path="/products" element={<UserProducts/>}/>
          {/* Menu page for front-side product list */}
          <Route path="/menu" element={<Menu/>}/>
          <Route path="/Menu" element={<Menu/>}/>

          {/* Admin Routes */}
          <Route path="/admin" element={<AdminLayout><AdminDashboard /></AdminLayout>}/>
          <Route path="/admin/dashboard" element={<AdminLayout><AdminDashboard /></AdminLayout>}/>
          <Route path="/admin/users" element={<AdminLayout><RegisteredUsers /></AdminLayout>}/>
          <Route path="/admin/add-product" element={<AdminLayout><AddProduct /></AdminLayout>}/>
          <Route path="/admin/products" element={<AdminLayout><ProductList /></AdminLayout>}/>
          <Route path="/admin/reservations" element={<AdminLayout><ReservationRecords /></AdminLayout>}/>
          <Route path="/admin/messages" element={<AdminLayout><ContactMessages /></AdminLayout>}/>
          <Route path="/admin/cart" element={<AdminLayout><CartProducts /></AdminLayout>}/>
        </Route>
      </Routes>
      {/* <Footer/> */}
    </AuthProvider>
  );
}

export default App;
