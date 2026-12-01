import {BrowserRouter,Routes,Route,Navigate} from 'react-router-dom';
import {AuthProvider} from './auth';
import PublicLayout from './components/PublicLayout';
import MemberLayout from './components/MemberLayout';
// public website pages
import Home from './pages/Home';
import About from './pages/About';
import Programs from './pages/Programs';
import Trainers from './pages/Trainers';
import Pricing from './pages/Pricing';
import Contact from './pages/Contact';
import Login from './pages/Login';
import Register from './pages/Register';
// member (logged-in) pages
import Dashboard from './pages/member/Dashboard';
import Workouts from './pages/member/Workouts';
import Nutrition from './pages/member/Nutrition';
import Water from './pages/member/Water';
import Progress from './pages/member/Progress';
import Reminders from './pages/member/Reminders';
import Support from './pages/member/Support';
import Profile from './pages/member/Profile';

export default function App(){
  return <AuthProvider><BrowserRouter><Routes>
    <Route element={<PublicLayout/>}>
      <Route index element={<Home/>}/>
      <Route path="about" element={<About/>}/>
      <Route path="programs" element={<Programs/>}/>
      <Route path="trainers" element={<Trainers/>}/>
      <Route path="pricing" element={<Pricing/>}/>
      <Route path="contact" element={<Contact/>}/>
    </Route>
    <Route path="login" element={<Login/>}/>
    <Route path="register" element={<Register/>}/>
    <Route element={<MemberLayout/>}>
      <Route path="dashboard" element={<Dashboard/>}/>
      <Route path="workouts" element={<Workouts/>}/>
      <Route path="nutrition" element={<Nutrition/>}/>
      <Route path="water" element={<Water/>}/>
      <Route path="progress" element={<Progress/>}/>
      <Route path="reminders" element={<Reminders/>}/>
      <Route path="support" element={<Support/>}/>
      <Route path="profile" element={<Profile/>}/>
    </Route>
    <Route path="*" element={<Navigate to="/" replace/>}/>
  </Routes></BrowserRouter></AuthProvider>;
}
