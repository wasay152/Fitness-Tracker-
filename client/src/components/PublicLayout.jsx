import {useEffect} from 'react';
import {Outlet,useLocation} from 'react-router-dom';
import Navbar from './Navbar';
import Footer from './Footer';

// Layout for all public pages: Navbar + page + Footer
export default function PublicLayout(){
  const {pathname}=useLocation();
  useEffect(()=>{window.scrollTo(0,0)},[pathname]);
  return <><Navbar/><main><Outlet/></main><Footer/></>;
}
