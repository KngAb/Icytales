
import AppRoutes from './AppRoutes';
import Navbar from "./components/layout/Navbar";
import Footer from './components/layout/Footer';

function App() {

  return (
    <div className="App">
      <Navbar />
      <AppRoutes />
      <Footer />
    </div>
  )
}

export default App
