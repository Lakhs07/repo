import bill from "../assets/Icons/icon1.png";
import truck from '../assets/Icons/truck.png';
import cash from '../assets/Icons/cash.png';
import westauro from '../assets/Icons/westauro.png';
import material from '../assets/images/material.png'
import Pic1 from '../assets/images/The Auro Stands/pic1.png';
import Pic2 from '../assets/images/The Auro Stands/pic2.png';
import Pic3 from '../assets/images/The Auro Stands/pic3.jpg';
import Pic4 from '../assets/images/The Auro Stands/pic4.png'
import Banner from '../assets/images/Desktop.png';
import Festival from '../assets/images/Festival.png';
import style1 from '../assets/images/winter/img1.jpg';
import style2 from '../assets/images/winter/img6.jpg';
import style3 from '../assets/images/winter/img4.jpg';
import style4 from '../assets/images/winter/img2.jpg';

const Home = () => {
  return (
    <>
      <div className="container mx-auto max-w-full  justify-between bg-black text-white hidden md:flex">

          <p className="font-poppins">Free Home Delivery <br/><span className="font-podkova">for paid orders</span>
            
            </p>            
          <p className='font-poppins'>7 - Day Money Return
            
          </p>
          <p className="font-poppins">Cash On Delivery<br/>
            <span className="font-podkova">available</span>
            
          </p>
        </div>
     <div className=' hidden md:flex w-6 gap-[538px] ml-28 absolute top-6'>
         <img src={truck} alt="truck"/>
         <img src={bill} alt="bill" />
         <img src = {cash} className='ml-16' alt="cash"/>
     </div>
      <div style = {{backgroundImage :`url(${material})`}} className="h-[520px] bg-cover">
        <img src = {westauro} className="p-3"  alt="westAuro"/>
        <div className='absolute top-12  text-white [text-shadow:2px_2px_6px_rgba(0,0,0,0.5)] font-bold hidden md:flex flex-row ml-[460px] gap-8 p-5 text-xl font-poppins '>
          
          <a href='/' className="">Home</a>
          <a href='/edit' >The Edit</a>
          <a href='/' >Auro Picks</a>
          <a href='/' >Studio West</a>
          <a href='/' >Western Luxe</a>
          <a href='/' >About The Brand</a>

        </div>
        <div className="[text-shadow:2px_4px_4px_rgba(0,0,0,0.9)]  flex flex-col items-center h-80 mx-auto justify-center">
          <p className=" font-oregano text-[#fff700] text-5xl   
           ">Where Western Meets Elegance</p>
           <p className="text-white [text-shadow:2px_4px_4px_rgba(0,0,0,0.9)] font-bold font-pompiere m-2 p-2 text-xl tracking-wide">Discover premium western fashion crafted for the modern woman—bold, refined, and effortlessly stylish</p>
           
        </div>
        <button className="flex  w-full justify-center items-center text-[#fff700] font-poetsen underline underline-offset-8 font-2xl hover:bg-black hover:rounded-md hover:w-16">Shop Now</button>
     
      </div>
         <div className="container" >
          <p className="font-poiret flex w-full justify-center items-center  text-3xl font-bold m-10">The Auro Stand</p>
          <div className=" container flex flex-row  justify-around items-center ">
            <img src = {Pic1} alt = 'premium Wear' className="hover:scale-105 transition duration-200 h-[28rem]" />
            <img src={Pic2} alt = 'Party wear'  className="hover:scale-105 transition duration-200 h-[28rem]"/>
            <img src ={Pic3} alt = "Date night wear"  className="hover:scale-105 transition duration-200 h-[28rem]"/>
            <img src ={Pic4} alt = "Evening Party wear"  className="hover:scale-105 transition duration-200 h-[28rem]"/>
          </div>
        </div>
        <div>
          <p className="font-poiret font-bold text-3xl m-10 w-full flex  justify-center items-center">Friday Fashion Treats</p>
          <img src={Banner} alt ="Sale Offer" className="w-full"/>
        </div>
        <div>
          <p className="font-poiret font-bold text-3xl m-10 w-full flex  justify-center items-center">The Next Reveal</p>
          <p className="font-poiret text-center text-3xl m-10 w-full flex  justify-center items-center">“The season of sparkle begins soon…  <br/>
             Discover what West Auro has planned for Christmas & New Year 🎁✨.”</p>
             <img src = {Festival} alt ='Festival fest Image' className="h-[30rem] flex justify-center items-center mx-auto"/>
        </div>
        <div>
          <p className="font-poiret font-bold text-3xl m-10 w-full flex  justify-center items-center">New Season Styles</p>
        </div>
        <div className="container flex flex-row gap-10 mx-auto">
          <img src ={style1} alt=  "Winter new style 1" className="h-[28rem]"/>
          <img src ={style2} alt= "Winter new style 2"  className="h-[28rem]"/>
          <img src ={style3} alt = "Winter new style 3"  className="h-[28rem]"/>
          <img src ={style4} alt = "Winter new style 4"  className="h-[28rem]"/>

        </div>
    </>
  );
};

export default Home;

