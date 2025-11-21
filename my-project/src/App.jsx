import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Login from './components/Login';
import Signup from './components/Signup';
import Mainpage from './components/Mainpage';
import Trendingcategory from './components/Trendingcategory';
import Featureproducts from './components/Featureproducts';
import Cards from './components/Cards';
import Blogs from './components/Blogs';
import Footer1 from './components/Footer1';
import Footer2 from './components/Footer2';
import OurServices from './components/OurServices';
import Webstories from './components/Webstories';
import ProductSlidersSection from './components/ProductSlidersSection';
import UpcomingTradeshow from './components/UpcomingTradeshow';
function App() {

  return (
    <>
    <Navbar></Navbar>
      <Routes>
        <Route path="/" element={<Mainpage />} />
        <Route path="/login" element={< Login/>} />
        <Route path='/signup' element={<Signup />}/>
      </Routes>
      <Trendingcategory></Trendingcategory>
      <Featureproducts></Featureproducts>
      <Cards></Cards>
      <Cards></Cards>
      <Cards></Cards>
      <Cards></Cards>
      <Cards></Cards>
      <Cards></Cards>
      <Trendingcategory></Trendingcategory>
      <Webstories></Webstories>
      <ProductSlidersSection></ProductSlidersSection>
      <Blogs></Blogs>
      <UpcomingTradeshow></UpcomingTradeshow>
      <OurServices></OurServices>
      <Footer1></Footer1>
      <Footer2></Footer2>
      
    </>
  )
}

export default App
