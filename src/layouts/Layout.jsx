import React from 'react';
import { Outlet } from 'react-router-dom';
import Navbar from '../components/Shared/Navbar';
import Footer from '../components/Shared/Footer';



export default function Layout() {
  return (
    <>
      <Navbar />
      <div className='mt-16'>
        <Outlet /> 
        </div>  {/* Pages will render here */}
      <Footer />
    </>
  );
}
