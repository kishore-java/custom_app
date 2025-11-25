 
import './App.css';
// import ButtonPage from './pages/ButtonPage';
import AccordionPage from './pages/AccordionPage';
import Route from './components/Route';
 import Sidebar from './components/Sidebar';
import ButtonPage from './pages/ButtonPage';
import DropdownPage from './pages/DropdownPage';
import { ModalPage } from './pages/ModalPage';



 

function App() {


   
  return (
    <div className="container mx-auto grid grid-cols-6 gap-4 mt-4">
       <Sidebar />
     
      <div className='col-span-5'>
        <Route pathname="/accordion">
        <AccordionPage />
      </Route>
      <Route pathname="/">
        <DropdownPage/>
      </Route>
      <Route pathname="/buttons">
        <ButtonPage />
      </Route> 
      <Route pathname="/modals">
        <ModalPage />
      </Route>
      </div> 
    </div>
  );
}

export default App;
