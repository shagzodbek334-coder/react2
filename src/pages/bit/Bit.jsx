import React from 'react'

function Bit() {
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
                        <img src="/public/imgs/1(1).png" alt="" />
                    </div>
                </div>
            </div>
            <div className="pricing">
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
                <div className="hero">
                    <div className="info1">
                        <h2>
                            Not sure which solution is best for you?
                        </h2>
                        <p>Don’t worry, we can help match you to your perfect brand & product solution in just 30 seconds.</p>
                        <button className='s'>
                            Try for free
                        </button>
                    </div>
                    <div className="heroimg">
                        <img src="/public/imgs/2(2).png" alt="" />
                    </div>
                </div>
            </div>
        </>
    )
}

export default Bit