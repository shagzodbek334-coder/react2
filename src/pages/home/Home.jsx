import React from 'react'

function Home() {
    return (
        <>
            <div className="container">
                <div className="hero">
                    <div className="info1">
                        <h2>
                            Keeping It All Together
                        </h2>
                        <p>Enjoy special design, development & advertising offers from Google, Microsoft Advertising, and other leading sites to help grow your business, - Start Today.</p>
                        <button className='s'>
                            Try for free
                        </button>
                    </div>
                    <div className="heroimg">
                        <img src="/public/imgs/Picture.png" alt="" />
                    </div>
                </div>
            </div>

            <div className="container">
                <div className="logolar">
                    <p>
                        Thousands of teams worldwide are using Hugi
                    </p>
                    <div className="imgs">
                        <img src="/public/imgs/1.png" alt="" />
                        <img src="/public/imgs/2.png" alt="" />
                        <img src="/public/imgs/3.png" alt="" />
                        <img src="/public/imgs/4.png" alt="" />
                    </div>
                </div>
            </div> <div className="pricing">
                <h2 className="pricing-title">Our Pricing</h2>
                <p className="pricing-sub">
                    Shop, stream, bank and browse the web design & dev. by an industry-leader for all your devices.
                </p>

                <div className="pricing-cards">
                  
                    <div className="card">
                        <h3 className="price">$50<span>/hr</span></h3>
                        <h4 className="card-title">App Design</h4>
                        <p className="card-desc">Essential Services for a Startup App Design</p>

                        <ul>
                            <li>Only Android App</li>
                            <li>Responsive Design</li>
                        </ul>

                        <button>Buy Now</button>
                    </div>

                  
                    <div className="card popular">
                        <h3 className="price">$499<span>/hr</span></h3>
                        <h4 className="card-title">Popular</h4>
                        <p className="card-desc">Advanced Level Company App Design for Mobile</p>

                        <ul>
                            <li>Android Version App</li>
                            <li>iOS Version App</li>
                            <li>Landing Page Design</li>
                            <li>Responsive Designs</li>
                            <li>Advertising Designs</li>
                        </ul>

                        <button>Buy Now</button>
                    </div>

                  
                    <div className="card">
                        <h3 className="price">$999<span>/hr</span></h3>
                        <h4 className="card-title">Premium Suite</h4>
                        <p className="card-desc">VIP Level of Product Design Services</p>

                        <ul>
                            <li>Android App Version</li>
                            <li>iOS App Version</li>
                            <li>Landing Page Design</li>
                            <li>Web Application Design</li>
                            <li>Marketing Materials</li>
                            <li>Advertisement Design</li>
                            <li>Dashboard Design</li>
                            <li>Branding</li>
                        </ul>

                        <button>Buy Now</button>
                    </div>
                </div>
            </div>
            <div className="container">
                <section className='sect1'>
                    <div className="infosec1">
                        <h2>
                            Global leader in Design & Development
                        </h2>
                        <p>The company’s comprehensive security portfolio includes leading endpoint protection and a number of specialized security solutions and services to fight sophisticated and evolving digital threats. Over 400 million users are protected by Yogi technologies and we help 250,000 corporate clients protect what matters most to them.</p>
                        <button className='s'>
                            Try for free
                        </button>

                    </div>
                    <img src="/public/imgs/10.png" alt="" />
                </section>
            </div>
            <div className="container">
                <section className='sect2'>
                    <h2>Digital Branding & Product Design&Services by a Global Leader.</h2>
                    <p>With our advanced technology, you can enjoy a safe and private Internet experience without compromising the performance of your computer and mobile devices. </p>
                    <button>Try for free</button>

                </section>
            </div>

        </>
    )
}

export default Home