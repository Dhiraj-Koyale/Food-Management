import React from 'react';
import web from "../src/images/m3.jpg";
import wed from "../src/images/m1.jpg";
import wem from "../src/images/m4.jpg";
import wes from "../src/images/f22.jpg";

// import wen from "../src/images/f12.jpg";
// import {NavLink} from "react-router-dom";




const About = () =>{
  return (
      <>

<div className ="container-fluid main_header">
    <div className="row">
        <div className="col-md-10 col-12 mx-auto">
            <div className="row">
                {/* <!-- left side div --> */}

                <div className = "col-md-6 col-12 main_header_left">
                  <h1>Moto of Food_waste management</h1>
                  <p>We are a team of socially conscious developers and innovators committed to reducing food waste through technology. <span className ="text_clr"> FooD_Waste </span>Our goal is to create a smart, easy-to-use platform that helps individuals, restaurants, and communities manage their food more efficiently — minimizing waste and maximizing impact.</p>
                  <a href="/donatefood"><button> DONATE NOW </button></a>
            </div>
{/* <!-- right side div --> */}
<div className="col-md-6 col-12 main_header_right">
<div id="carouselExampleControls" className="carousel slide" data-bs-ride="carousel">
  <div className="carousel-inner">
    <div className="carousel-item active">
      <img src={web} className="d-block" alt="..."/>
    </div>
    <div className="carousel-item">
      <img src={wed} className="d-block" alt="..."/>
    </div>
   
    <div className="carousel-item">
    <img src={wes} className="d-block" alt="..."/>
    </div>
    <div className="carousel-item">
    <img src={wem} className="d-block" alt="..."/>
    </div>
   
  </div>
  <button className="carousel-control-prev" type="button" data-bs-target="#carouselExampleControls" data-bs-slide="prev">
    <span className="carousel-control-prev-icon" aria-hidden="true"></span>
    <span className="visually-hidden">Previous</span>
  </button>
  <button className="carousel-control-next" type="button" data-bs-target="#carouselExampleControls" data-bs-slide="next">
    <span className="carousel-control-next-icon" aria-hidden="true"></span>
    <span className="visually-hidden">Next</span>
  </button>
</div>
            </div>
        </div></div>
    </div>
    </div>
    <div className="back">
    <h1 className="wws">Moto of Food_waste management</h1>
    <div className='wvsp'>
    <p className="wvsp"> Food waste is one of the most pressing global issues — while millions go hungry, tons of edible food are thrown away every day. We saw this gap and wanted to take action. The idea behind Food_Waste was born out of a desire to reduce this imbalance using technology..<br/>We noticed that many households, restaurants, and shops discard food due to poor inventory tracking or lack of awareness. At the same time, NGOs and people in need struggle to find food donations in time. Our app aims to bridge this gap.<br/> We noticed that many households, restaurants, and shops discard food due to poor inventory tracking or lack of awareness. At the same time, NGOs and people in need struggle to find food donations in time. Our app aims to bridge this gap.<br/><br/> By providing features like inventory management, expiry alerts, leftover recipes, and donation tracking, we empower users to make mindful food decisions. Through this project, we want to promote sustainability, reduce food waste, and support hunger relief — one step at a time.</p>
    </div>
    </div>
   


 {/* Second part######################## */}
 
 <div className='second'>
   <h1>Our Mission</h1>
 </div>
 

 <div className="accordion" id="accordionExample">
  <div className="accordion-item">
    <h2 className="accordion-header" id="headingOne">
      <button className="accordion-button" type="button" data-bs-toggle="collapse" data-bs-target="#collapseOne" aria-expanded="true" aria-controls="collapseOne">
      We believe contributing to society is a long-term solution to making a beautiful future.
      </button>
    </h2>
    <div id="collapseOne" className="accordion-collapse collapse show" aria-labelledby="headingOne" data-bs-parent="#accordionExample">
      <div class="accordion-body">
     <p>Our vision is to create a world where people have all the basic necessities by today’s global standards. It’s our responsibility to make a better environment, provide education and solve health issues in any way we can.</p>
      </div>
    </div>
  </div>
  <div className="accordion-item">
    <h2 className="accordion-header" id="headingTwo">
      <button className="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#collapseTwo" aria-expanded="false" aria-controls="collapseTwo">
      The pathway to a great way is educating the youth of today through educational campaigns.
      </button>
    </h2>
    <div id="collapseTwo" className="accordion-collapse collapse" aria-labelledby="headingTwo" data-bs-parent="#accordionExample">
      <div className="accordion-body">
     <p> Our vision is to create a world where people have all the basic necessities by today’s global standards. It’s our responsibility to make a better environment, provide education and solve health issues in any way we can.</p>
      </div>
    </div>
  </div>
  <div className="accordion-item">
    <h2 className="accordion-header" id="headingThree">
      <button className="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#collapseThree" aria-expanded="false" aria-controls="collapseThree">
      No one deserves to live without basic necessities and that’s true across all borders.
      </button>
    </h2>
    <div id="collapseThree" className="accordion-collapse collapse" aria-labelledby="headingThree" data-bs-parent="#accordionExample">
      <div className="accordion-body">
      <p> Our vision is to create a world where people have all the basic necessities by today’s global standards. It’s our responsibility to make a better environment, provide education and solve health issues in any way we can.</p>
      </div>
    </div>
  </div>
</div>



{/* Volunteers card */}



    </>
  );
};
export default About