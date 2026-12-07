
import './App.css'
import { BrowserRouter ,Routes,Route} from "react-router-dom";
import Navbar from './components/Navbar'
import SalsCard from './components/SalsCard'
import SalsChart from './components/SalsChart'
import Sidebar from './components/Sidebar'
import Home from './pages/Home'
import AddProductForm from './pages/AddProductForm'
import AddCategory from './pages/AddCategory'
import AddOffer from './pages/AddOffer';
import ManageProduct from './pages/ManageProduct';


function App() {

  return (
    <BrowserRouter>
      <Sidebar/>
      <div className="content">
        <Navbar/>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/add-product" element={<AddProductForm />} />
          <Route path="/add-category" element={<AddCategory />} />
          <Route path='/add-offer' element={<AddOffer/>}/>
          <Route path='/manage-product' element={<ManageProduct/>}/>
        </Routes>
        
      </div>
    </BrowserRouter>
  )
}

export default App
