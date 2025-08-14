import {BrowserRouter,Route,Routes} from'react-router-dom'
import "bootstrap/dist/css/bootstrap.min.css";
import './App.css'
import Header from './components/header';
import CreatePage from './components/createPage';
import EventList from './components/eventList';
import UpdatePage from './components/editPage';

function App() {
  return(
    <BrowserRouter>
    <Header/>
    <Routes>
      <Route path='/' element={<EventList/>}/>
      <Route path='/add' element={<CreatePage/>}/>
      <Route path='/edit/:id' element={<UpdatePage/>}/>
    </Routes>
    </BrowserRouter>
  )
}

export default App
