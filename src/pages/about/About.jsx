import React from 'react'

function About() {
    return (
        <>
            <div className="container">
                <div className="hero">
                    <div className="info1">
                        <h2>
                            About Yogi
                        </h2>
                        <p>We free and empower consumers and families to confidently enjoy life online.</p>
                        <button className='s'>
                            Corporate Fact Sheet
                        </button>
                    </div>
                    <div className="heroimg">
                        <img src="/public/imgs/111.png" alt="" />
                    </div>
                </div>
            </div>
            <div className="container">
                <section className="yogi">
                    <h2>What’s happening at Yogi ?</h2>

                    <div className="cards">
                        <div className="card">
                            <img src="/public/imgs/img3.png" alt="Awards" />
                            <h3>Awards</h3>
                            <p>See product evaluations from third-party analysts.</p>
                            <span>8 September, 2019</span>
                        </div>

                        <div className="card">
                            <img src="/public/imgs/img2.png" alt="Company" />
                            <h3>Company</h3>
                            <p>Access the latest press releases and other resources for the media.</p>
                            <span>8 September, 2019</span>
                        </div>

                        <div className="card">
                            <img src="/public/imgs/img1.png" alt="Works" />
                            <h3>Works</h3>
                            <p>Inclusion at McAfee is about the power of working together and creating a culture where all voices are valued.</p>
                            <span>8 September, 2019</span>
                        </div>
                    </div>
                </section>

            </div>
        </>
    )
}

export default About