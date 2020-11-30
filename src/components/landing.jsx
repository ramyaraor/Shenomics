import React, { Component } from 'react';
import { Link } from 'react-router-dom';
import isotope from 'isotope-layout';
import imagesLoaded from 'imagesloaded';

import store from '../store';

import MobileMenu from './common/header/common/mobile-menus/menu-3';
import OuterOverlay from './common/overlay/outer-overlay';
import { Box, Text } from 'grommet-v2';

// import Utils
import { isotopeLoad, scrollToElement, mobileMenu } from '../utils/utils';
import { outerLoading } from '../actions';
// import from json
import _data from '../mock_data/data';
import style from './style.scss';

class Landing extends Component {
    componentDidMount() {
        mobileMenu();
        isotopeLoad(isotope, imagesLoaded, '.demos', '.demo-elem', '.demo-filter');
        document.getElementById('scroll-top').style.display = 'none';
    }

    componentWillMount() {
        store.dispatch(outerLoading());
        style.use();
    }

    componentDidUpdate() {
        document.querySelector(".demo-filter a").click();
    }

    componentWillUnmount() {
        style.unuse();
    }

    render() {
        console.log("test", process.env.PUBLIC_URL);
        return (
            <React.Fragment>
                <OuterOverlay />
                <div className="page-wrapper">
                    <header id="header">
                        <div className="container-lg">
                            <div className="header-left">
                                <div className="logo">
                                    <Link to="#"><img src={`${process.env.PUBLIC_URL}/assets/images/demos-img/logo.png`} alt="Molla Logo" /></Link>
                                </div>
                            </div>
                            <div className="header-main">
                                <ul className="menu">
                                    <li>
                                        <Link to="#" className="goto-demos" data-target=".section-demos" onClick={scrollToElement}>Demos</Link>
                                    </li>
                                    <li>
                                        <Link to="#" className="goto-features" data-target=".section-features" onClick={scrollToElement}>Features</Link>
                                    </li>
                                    <li>
                                        <Link to="#" className="goto-elements" data-target=".section-elements" onClick={scrollToElement}>Elements</Link>
                                    </li>
                                    <li>
                                        <Link to="#" className="goto-support" data-target=".section-support" onClick={scrollToElement}>Support</Link>
                                    </li>
                                    <li>
                                        <Link to={`${process.env.PUBLIC_URL}/documentation`} target="_blank" >Documentation</Link>
                                    </li>
                                </ul>
                            </div>
                            <div className="header-right">
                                <Link to="#" className="mobile-menu-toggler mr-0 mr-sm-5"><i className="icon-bars"></i></Link>
                                <Link to="#buymolla" className="btn btn-primary btn-outline"><i className="icon-shopping-cart"></i>Buy Molla</Link>
                            </div>
                        </div>
                    </header>

                    <div id="main">
                        <section className="banner section-dark mb-0" style={{ backgroundColor: "#222" }}>
                            <img src={`${process.env.PUBLIC_URL}/assets/images/demos-img/header_splash.jpg`} alt="splash" width="1920" height="1120" />
                            <div className="banner-text text-center">
                                <h1>Learning Module</h1>
                                <h5 className="mb-3">In this Section , you will learn about most populat saving and investment options avalable</h5>
                                <p className="mb-0"><Link to="#" className="btn btn-primary btn-outline goto-demos" data-target="#scroll-to-content" onClick={scrollToElement}>Explore Demos</Link></p>
                            </div>
                        </section>
                        <section className="section section-demos text-center container-lg"  >
                            <h2>Here goes our very first Module on Learning</h2>
                            <p>In this Section , you will learn about most populat saving and investment options avalable</p>
                            <div className="demo-filter menu">
                                <Link to="#taxexemption" className="active" data-filter=".taxexemption">Tax Exemption Schemes</Link>
                                <Link to="#popularinvests" data-filter=".popularinvests">Popular Investment Options</Link>
                                <Link to="#govtschemes" data-filter=".govtschemes">Government Schemes</Link>
                                <Link to="#others" data-filter=".others">Others</Link>
                            </div>

                            <div className="row demos" id="scroll-to-content">
                                {/* Section - A */}
                                <div className="row">
                                    {_data.taxExemp.map(item => (
                                        <div className="demo-elem col-sm-6 col-md-3 taxexemption" key={item.name}>
                                            <Link to={process.env.PUBLIC_URL + item.url} target="_blank">
                                                <div className="img-box all">
                                                    <Box pad={{ top: "35px", bottom: "35px" }} elevation="small">
                                                        <Text size="22px" weight={500} alignSelf="center"> {item.name} </Text>
                                                    </Box>
                                                </div>
                                            </Link>
                                        </div>
                                    ))}
                                </div>

                                {/* Section - B */}
                                <div className="row">
                                    {_data.popInvest.map(item => (
                                        <div className="demo-elem col-sm-6 col-md-3 col-lg-1-5 popularinvests" key={item.name}>
                                            <Link to={process.env.PUBLIC_URL + item.url} target="_blank">
                                                <div className="img-box all">
                                                    <Box pad={{ top: "35px", bottom: "35px" }} elevation="small">
                                                        <Text size="22px" weight={500} alignSelf="center"> {item.name} </Text>
                                                    </Box>
                                                </div>
                                            </Link>
                                        </div>
                                    ))}
                                </div>

                                {/* Section - C */}
                                <div className="row">
                                    {_data.govtSchemes.map(item => (
                                        <div className="demo-elem col-sm-6 col-md-3 col-lg-1-5 govtschemes" key={item.name}>
                                            <Link to={process.env.PUBLIC_URL + item.url} target="_blank">
                                                <div className="img-box all">
                                                    <Box pad={{ top: "35px", bottom: "35px" }} elevation="small">
                                                        <Text size="22px" weight={500} alignSelf="center"> {item.name} </Text>
                                                    </Box>
                                                </div>
                                            </Link>
                                        </div>
                                    ))}
                                </div>
                                {/* </section> */}

                                {/* Section - D */}
                                <div className="row">
                                    {_data.others.map(item => (
                                        <div className="demo-elem col-sm-6 col-md-3 col-lg-1-5 others" key={item.name}>
                                            <Link to={process.env.PUBLIC_URL + item.url} target="_blank">
                                                <div className="img-box all">
                                                    <Box pad={{ top: "35px", bottom: "35px" }} elevation="small">
                                                        <Text size="22px" weight={500} alignSelf="center"> {item.name} </Text>
                                                    </Box>
                                                </div>
                                            </Link>
                                        </div>
                                    ))}
                                </div>
                                {/* </section> */}
                            </div>
                            <h5 className="text-load-more">More New Demos Coming Soon ...</h5>
                        </section>

                        <section className="section section-features">
                            <h2 className="text-center">Our Core Features</h2>
                            <p className="text-center">Powerful features and inclusions, which makes Molla standout,<br />easily customizable and scalable.</p>
                            <div className="divider-line">
                                <div className="container-lg">
                                    <div className="overflow-hidden">
                                        <div className="row">
                                            <div className="col-sm-6 col-lg-3">
                                                <div className="icon-box">
                                                    <i className="icon-laptop"></i>
                                                    <h4>Fully Responsive Design Layouts</h4>
                                                    <p>The Template looks good and sharp with all kind of devices and screen sizes. which increase the layout flexibility.</p>
                                                </div>
                                            </div>
                                            <div className="col-sm-6 col-lg-3">
                                                <div className="icon-box">
                                                    <i className="icon-code"></i>
                                                    <h4>Clean And Professional Codes</h4>
                                                    <p>The Template is ready with clean and well structured coding style by the Professional developers team.</p>
                                                </div>
                                            </div>
                                            <div className="col-sm-6 col-lg-3">
                                                <div className="icon-box">
                                                    <i className="icon-fill-drip"></i>
                                                    <h4>Creative And Modern Design Layout</h4>
                                                    <p>Every single section is created with the passion and years of experience in the website development.</p>
                                                </div>
                                            </div>
                                            <div className="col-sm-6 col-lg-3">
                                                <div className="icon-box">
                                                    <i className="icon-align-left"></i>
                                                    <h4>Perfect Documentations</h4>
                                                    <p>There are lots of creative section for you. So we have create a documentation that will helpful to understand the flow.</p>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                <div className="container-lg">
                                    <div className="overflow-hidden">
                                        <div className="row">
                                            <div className="col-sm-6 col-lg-3">
                                                <div className="icon-box">
                                                    <i className="icon-th"></i>
                                                    <h4>Build With Bootstrap</h4>
                                                    <p>This Template is created with latest bootstrap version which used its new classes and tags.</p>
                                                </div>
                                            </div>
                                            <div className="col-sm-6 col-lg-3">
                                                <div className="icon-box">
                                                    <i className="icon-envelope-open-text"></i>
                                                    <h4>Working Contact Form</h4>
                                                    <p>There are different different styled form layouts that used to get in touch with you.</p>
                                                </div>
                                            </div>
                                            <div className="col-sm-6 col-lg-3">
                                                <div className="icon-box">
                                                    <i className="icon-cogs"></i>
                                                    <h4>Easily Customizable</h4>
                                                    <p>The design is fully customizable. Unlimited color styles, all 500+ Google fonts, and etc!</p>
                                                </div>
                                            </div>
                                            <div className="col-sm-6 col-lg-3">
                                                <div className="icon-box">
                                                    <i className="icon-html5" style={{ fontSize: "2.4rem" }}></i>
                                                    <h4>Valid HTML 5 And CSS 3</h4>
                                                    <p>We have used latest HTML and Css Coding style that makes the pages in well working state.</p>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                <div className="container-lg">
                                    <div className="overflow-hidden">
                                        <div className="row">
                                            <div className="col-sm-6 col-lg-3">
                                                <div className="icon-box">
                                                    <i className="icon-react"></i>
                                                    <h4>Build With React Libraries</h4>
                                                    <p>We have used ReactJS to optimize performance, so Molla has very good performance.</p>
                                                </div>
                                            </div>
                                            <div className="col-sm-6 col-lg-3">
                                                <div className="icon-box">
                                                    <i className="icon-clone-1"></i>
                                                    <h4>Quickview Integrated</h4>
                                                    <p>You can see skeleton concept based quickview feature while browsing shop demos. It's very clean and nice compared to other template.</p>
                                                </div>
                                            </div>
                                            <div className="col-sm-6 col-lg-3">
                                                <div className="icon-box">
                                                    <i className="icon-delicious"></i>
                                                    <h4>Unlimited Colors & Skins</h4>
                                                    <p>You can configure any color you want, for entire site or certain sections through poewrful admin options.</p>
                                                </div>
                                            </div>
                                            <div className="col-sm-6 col-lg-3">
                                                <div className="icon-box">
                                                    <i className="icon-searchengin" style={{ fontSize: "2.4rem" }}></i>
                                                    <h4>SEO Friendly</h4>
                                                    <p>SEO Friendly is one of our top priorities while working on Molla improvements, you can expect high seo performance while using Molla.</p>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </section>

                        {/* <section className="section section-elements container">
                            <h2 className="text-center">Elements For Everything</h2>
                            <p className="text-center">Use your creativity and the power of Molla elements to create your pages,<br />check out some of them.</p>
                            <br />
                            <div className="row">
                                {_data.elementsUrl.map(item => (
                                    <div className="col-sm-6 col-md-3 col-lg-1-5" key={item.name}>
                                        <Link to={process.env.PUBLIC_URL + item.url} target="_blank">
                                            <div className="img-box">
                                                <i className={item.class}></i>
                                                <h5>{item.name}</h5>
                                            </div>
                                        </Link>
                                    </div>

                                ))}
                            </div>
                        </section> */}

                        <section className="section section-support section-dark">
                            <div className="container molla-lz text-center" style={{ backgroundImage: `url(${process.env.PUBLIC_URL}/assets/images/demos-img/support_bg.jpg)` }}>
                                <h2>Outstanding Support Center<span className="fw-400">+</span>Extensive Documentation</h2>
                                <p>Support is one of our priorities, our dedicatated support<br />will be waiting for you if you have any questions.</p>
                            </div>
                        </section>
                        <section className="section section-light section-ready container text-center">
                            <h2 className="mb-1">Molla Is Ready To Use. Get It Now!</h2>
                            <p>DON'T FORGET TO APPRECIATE OUR WORK. RATE US NOW!</p>
                            <div className="star-rating pb-1" style={{ marginBottom: '1.5rem' }}>
                                <i className="icon-star"></i><i className="icon-star"></i><i className="icon-star"></i><i className="icon-star"></i><i className="icon-star"></i>
                            </div>
                            <p><Link className="btn btn-primary btn-outline" to="#"><i className="icon-shopping-cart"></i>Buy Molla</Link></p>
                        </section>
                    </div>

                    <footer id="footer" className="container-lg">
                        <div className="row">
                            <div className="col-md-6 text-center text-md-left mb-1 mb-md-0">
                                <p className="copyright mb-0">Copyright © {(new Date()).getFullYear()} Molla Store. All Rights Reserved.<Link to="#">Terms Of Use</Link>  | <Link to="#">Privacy Policy</Link></p>
                            </div>
                            <div className="col-md-6 text-center text-md-right social-icons">
                                <label className="mr-3">Social Media</label>
                                <Link to="#" title="Facebook"><i className="icon-facebook-f"></i></Link>
                                <Link to="#" title="Twitter"><i className="icon-twitter"></i></Link>
                                <Link to="#" title="Instagram"><i className="icon-instagram"></i></Link>
                                <Link to="#" title="Youtube"><i className="icon-youtube"></i></Link>
                                <Link to="#" title="Pinterest"><i className="icon-pinterest"></i></Link>
                            </div>
                        </div>
                    </footer>

                    <MobileMenu />
                </div>
            </React.Fragment>
        )
    }
}

export default Landing;