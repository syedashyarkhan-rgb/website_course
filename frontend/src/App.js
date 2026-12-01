
import './App.css';
import {BrowserRouter as Router, Routes, Route} from 'react-router-dom'
import Home from './Home';
// import Header from './Header';
// import Footer from './Footer';
import Contact from './Contact';
import News from "./News"
import Courses from './Courses';
import About from './About';
import Login from './Login';
import UserRegister from './UserRegister';


// import Tableform from './Tableform';

import MongoReg from './MongoReg';
import MHero from './MHero';
import MCourse from './MCourse';
import MService from './MService';
import MTestimonial from './MTestimonial';
import MEvent from './MEvent';
import MNewspost from './MNewspost';
import MLatestnews from './MLatestnews';
import MContact from './MContact';
// import Tables from './Tables';
import Teacher from './Teacher';
import MTeacher from './MTeacher';
import MTeacherBecome from './MTeacherBecome';
import UpdateHero from './UpdateHero';
import Updatecourse from './Updatecourse';
import Updateregister from './Updateregister';
import Updateservice from './Updateservice';
import Updatetestimonials from './Updatetestimonials';
import Updateevent from './Updateevent';
import Updatenewspost from './Updatenewspost';
import Updatelatestnews from './Updatelatestnews';
import Updatecontact from './Updatecontact';
import Updateteacher from './Updateteacher';
import Updateteacherbecome from './Updateteacherbecome';
import Search from './Search';
// import Dashboard from '../../backend/Dashboard';
import ProtectedRoutes from './Protectedroutes';
import { AuthProvider } from './AuthContext';
import Dashboard from './Dashboard';
import Adminuser from './Adminuser';
import ListUsers from './ListUsers';
import Herotable from './Herotable';
import Coursetable from './Coursetable';
import Registertable from './Registertable';
import Servicetable from './Servicetable';
import Testimonialstable from './Testimonialstable';
import Eventtable from './Eventtable';
import Newsposttable from './Newsposttable';
import Latestnewstable from './Latestnewstable';
import Contacttable from './Contacttable';
import Teachertable from './Teachertable';
import Becometable from './Becometable';



function App() {
  return (
    <AuthProvider>
    <Router>
      {/* <div className="super_container"> */}
        {/* <Header /> */}
        <Routes>
          <Route path='/' element={<Home />}></Route>
          <Route path='/home' element={<Home />}></Route>
          <Route path='/about' element={<About />}></Route>
          <Route path='/courses' element={<Courses />}></Route>
          <Route path="/teacher" element={<Teacher />}></Route>
          <Route path="/news" element={<News />}></Route>
          <Route path="/contacts" element={<Contact />}></Route>
          
          
          {/* <Route path="/tableform" element={<Tableform />}></Route> */}
         
          

           

              
              
              <Route path="/searchpage/:search?" element={<Search />} />
              
              <Route path="/mlogin" element={<Login />}></Route>
              <Route path="/mregister" element={<UserRegister />}></Route>
               <Route element={<ProtectedRoutes />}>
                <Route element={<Dashboard />} path='/dashboard' /> 
                <Route element={<Adminuser />} path='/admin' /> 

                  <Route path="/mreg" element={<MongoReg />}></Route>
              <Route path="/mhero" element={<MHero />}></Route>
              <Route path="/mcourse" element={<MCourse />}></Route>
              <Route path="/mservice" element={<MService />}></Route>
              <Route path="/mtestimonial" element={<MTestimonial />}></Route>
              <Route path="/mevent" element={<MEvent />}></Route>
              <Route path="/mnewspost" element={<MNewspost />}></Route>
              <Route path="/mlatestnews" element={<MLatestnews />}></Route>
              <Route path="/mcontact" element={<MContact />}></Route>
              <Route path="/mteacher" element={<MTeacher />}></Route>
              <Route path="/mbecome" element={<MTeacherBecome />}></Route>



              {/* <Route path="/table" element={<Tables />}></Route> */}
              <Route path="/herotable" element={<Herotable />}></Route>
              <Route path="/coursetable" element={<Coursetable />}></Route>
              <Route path="/regtable" element={<Registertable />}></Route>
              <Route path="/servicetable" element={<Servicetable />}></Route>
              <Route path="/testable" element={<Testimonialstable />}></Route>
              <Route path="/eventtable" element={<Eventtable />}></Route>
              <Route path="/newsposttable" element={<Newsposttable />}></Route>
              <Route path="/latestnewstable" element={<Latestnewstable />}></Route>
              <Route path="/contacttable" element={<Contacttable />}></Route>
              <Route path="/teachertable" element={<Teachertable />}></Route>
              <Route path="/becometable" element={<Becometable />}></Route>
              <Route path='/listusers' element={<ListUsers />}></Route>




              
              <Route path="/updatehero/:id?" element={<UpdateHero />} />
              <Route path="/updatecourse/:id?" element={<Updatecourse />} />
              <Route path="/msingleregister/:id?" element={<Updateregister />} />
              <Route path="/msingleservice/:id?" element={<Updateservice />} />
              <Route path="/msingletestimonial/:id?" element={<Updatetestimonials />} />
              <Route path="/msingleevent/:id?" element={<Updateevent />} />
              <Route path="/msinglenewspost/:id?" element={<Updatenewspost />} />
              <Route path="/msinglelatestnews/:id?" element={<Updatelatestnews />} />
              <Route path="/msinglecontact/:id?" element={<Updatecontact />} />
              <Route path="/msingleteacher/:id?" element={<Updateteacher />} />
              <Route path="/msinglebecome/:id?" element={<Updateteacherbecome />} />

              {/* 
                                          Dashboard Routes
              */}
          

              

               </Route>



          
        </Routes>
        {/* <Footer /> */}
      {/* </div> */}
    </Router> 
    
     </AuthProvider>
    // <Home />
    // <h2> Welcome to ITSAWK</h2>
    
  
  );
}

export default App;
