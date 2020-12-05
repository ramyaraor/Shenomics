import React, { Component } from 'react';
import { Link } from 'react-router-dom';
import isotope from 'isotope-layout';
import imagesLoaded from 'imagesloaded';
import { Calculator } from 'grommet-icons';

import store from '../store';

import MobileMenu from './common/header/common/mobile-menus/menu-3';
import OuterOverlay from './common/overlay/outer-overlay';
import { Box, Text, Heading } from 'grommet-v2';

// import Utils
import { isotopeLoad, scrollToElement, mobileMenu } from '../utils/utils';
import { outerLoading } from '../actions';
// import from json
import _data from '../mock_data/data';
import style from './style.scss';

const resizeWidth = window.innerWidth || document.body.clientWidth
// const resizeHeight = window.innerHeight || document.body.clientHeight;
var resizer;
if (resizeWidth > 1000) {
    resizer = "200px";
} else {
    resizer = "0px";
}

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
                                {/* <Box direction="column" align="baseline">
                                    <Link to="#"><img src={`${process.env.PUBLIC_URL}/assets/images/demos-img/logo.png`} alt="She Finances" /></Link>
                                    <Text size="20px" color="white">S F</Text>
                                </Box> */}
                            </div>

                            {/* 3 main modules */}
                            <div className="header-main">
                                <ul className="menu">
                                    <li>
                                        <Link to="#" className="goto-demos" data-target=".section-demos" onClick={scrollToElement}>Learn</Link>
                                    </li>
                                    <li>
                                        <Link to="#" className="goto-features" data-target=".section-features" onClick={scrollToElement}>Calculate</Link>
                                    </li>
                                    <li>
                                        <Link to="#" className="goto-elements" data-target=".section-elements" onClick={scrollToElement}>Invest</Link>
                                    </li>
                                </ul>
                            </div>
                            <div className="header-right">
                                <Link to="#" className="mobile-menu-toggler mr-0 mr-sm-5"><i className="icon-bars"></i></Link>
                                <Link to="#buymolla" className="btn btn-primary btn-outline">Checkout Latest Finance Blogs</Link>
                            </div>
                        </div>
                    </header>

                    <div id="main">
                        <section className="banner section-dark mb-0" style={{ backgroundColor: "#222" }}>
                            <img src={`${process.env.PUBLIC_URL}/assets/images/demos-img/header_splash.jpg`} alt="splash" width="1920" height="1120" />
                            <div className="banner-text text-center">
                                {/* <h1>Lets get started</h1> */}
                                <Heading level={2}>Getting started</Heading>
                                <Heading level={5}>In this Section , you will learn about most popular saving and investment options avalable</Heading>
                                <p className="mb-0"><Link to="#" className="btn btn-primary btn-outline goto-demos" data-target="#scroll-to-content" onClick={scrollToElement}>Explore Our First Module</Link></p>
                            </div>
                        </section>
                        {/* Starting of - First Module margin={{ top: "25px", bottom: "25px" }} */}
                        <Box pad={{ horizontal: resizer }} background="light-1">
                            <section className="section section-demos text-center container-lg"  >
                                <h2>Here goes our very first Module on Learning</h2>
                                <p>In this Section , you will learn about most populat saving and investment options avalable</p>
                                <div className="demo-filter menu" style={{
                                    display: 'flex',
                                    flexDirection: 'row',
                                    justifyContent: 'space-between',
                                }}>
                                    <Link to="#taxexemption" className="active" data-filter=".taxexemption" style={{ margin: '10px', fontSize: '20px' }}>Tax Exemption Schemes</Link>
                                    <Link to="#popularinvests" data-filter=".popularinvests" style={{ margin: '10px', fontSize: '20px' }}>Popular Investment Options</Link>
                                    <Link to="#govtschemes" data-filter=".govtschemes" style={{ margin: '10px', fontSize: '20px' }}>Government Schemes</Link>
                                    <Link to="#others" data-filter=".others" style={{ margin: '10px', fontSize: '20px' }}>Others</Link>
                                </div>

                                <div className="row demos" id="scroll-to-content">
                                    {/* Section - A */}
                                    <div className="row">
                                        {_data.taxExemp.map(item => (
                                            <div className="demo-elem col-sm-6 col-md-3 col-lg-1-5 taxexemption" key={item.name}>
                                                <Link to={process.env.PUBLIC_URL + item.url}>
                                                    <div className="img-box all">
                                                        <Box pad={{ top: "25px", bottom: "25px" }} elevation="small">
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
                                                <Link to={process.env.PUBLIC_URL + item.url}>
                                                    <div className="img-box all">
                                                        <Box pad={{ top: "25px", bottom: "25px" }} elevation="small">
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
                                                <Link to={process.env.PUBLIC_URL + item.url}>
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
                                                <Link to={process.env.PUBLIC_URL + item.url} >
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
                                <h5 className="text-load-more">Many more learning modules are coming Soon ...</h5>
                            </section>
                        </Box>
                        {/* Staring of Second Module */}
                        <Box pad={{ horizontal: resizer }} background="light-1">
                            <section className="section section-features">
                                <h2 className="text-center">Calculators for you</h2>
                                <p className="text-center">We bring you some of the trending investmnets calculators to do your calculations . Lets start calculating and investing</p>
                                <div className="divider-line">
                                    <div className="container-lg">
                                        <div className="overflow-hidden">
                                            <div className="row">
                                                <div className="col-sm-6 col-lg-3">
                                                    {/* 1st calc */}
                                                    <Link to={process.env.PUBLIC_URL + '/calculate/ppf'}>
                                                        <div className="icon-box">
                                                            <i className="icon-laptop"></i>
                                                            <h4>Public Provident Fund Calculator</h4>
                                                            <p>About PPF</p>
                                                        </div>
                                                    </Link>
                                                </div>
                                                {/* 2nd calc */}
                                                <div className="col-sm-6 col-lg-3">
                                                    <Link to={process.env.PUBLIC_URL + '/calculate/epf'}>
                                                        <div className="icon-box">
                                                            <i className="icon-code"></i>
                                                            <h4>Employee Provident Fund Calculator</h4>
                                                            <p>About EPF</p>
                                                        </div>
                                                    </Link>
                                                </div>
                                                {/* 3rd calc */}
                                                <div className="col-sm-6 col-lg-3">
                                                    <Link to={process.env.PUBLIC_URL + '/calculate/sip'}>
                                                        <div className="icon-box">
                                                            <i className="icon-fill-drip"></i>
                                                            <h4>Systematic Investment Plan Calculator</h4>
                                                            <p>About SIP</p>
                                                        </div>
                                                    </Link>
                                                </div>
                                                {/* 4th calc */}
                                                <div className="col-sm-6 col-lg-3">
                                                    <Link to={process.env.PUBLIC_URL + '/calculate/mf'}>
                                                        <div className="icon-box">
                                                            <i className="icon-align-left"></i>
                                                            <h4>Mutual Funds Calculator</h4>
                                                            <p>About MF</p>
                                                        </div>
                                                    </Link>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="container-lg">
                                        <div className="overflow-hidden">
                                            <div className="row">
                                                {/* 5th calc */}
                                                <div className="col-sm-6 col-lg-3">
                                                    <Link to={process.env.PUBLIC_URL + '/calculate/it'}>
                                                        <div className="icon-box">
                                                            <i className="icon-th"></i>
                                                            <h4>Income Tax Calculator</h4>
                                                            <p>About IT</p>
                                                        </div>
                                                    </Link>
                                                </div>
                                                {/* 6th calc */}
                                                <div className="col-sm-6 col-lg-3">
                                                    <Link to={process.env.PUBLIC_URL + '/calculate/ssy'}>
                                                        <div className="icon-box">
                                                            <i className="icon-envelope-open-text"></i>
                                                            <h4>Sukanya Samridhi Yojana Calculator</h4>
                                                            <p>About SSY</p>
                                                        </div>
                                                    </Link>
                                                </div>
                                                {/* 7th calc */}
                                                <div className="col-sm-6 col-lg-3">
                                                    <Link to={process.env.PUBLIC_URL + '/calculate/fd'}>
                                                        <div className="icon-box">
                                                            <i className="icon-cogs"></i>
                                                            <h4>Fixed Deposit Calculator</h4>
                                                            <p>ABout F.D</p>
                                                        </div>
                                                    </Link>
                                                </div>
                                                {/* 8th calc */}
                                                <div className="col-sm-6 col-lg-3">
                                                    <Link to={process.env.PUBLIC_URL + '/calculate/rd'}>
                                                        <div className="icon-box">
                                                            <i className="icon-html5" style={{ fontSize: "2.4rem" }}></i>
                                                            <h4>Recurring Deposit Calculator</h4>
                                                            <p>About R.D</p>
                                                        </div>
                                                    </Link>
                                                </div>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="container-lg">
                                        <div className="overflow-hidden">
                                            <div className="row">
                                                {/* 9th Calc */}
                                                <div className="col-sm-6 col-lg-3">
                                                    <Link to={process.env.PUBLIC_URL + '/calculate/potd'}>
                                                        <div className="icon-box">
                                                            <i className="icon-react"></i>
                                                            <h4>Post Office Term Deposit Calculator</h4>
                                                            <p>About POTD</p>
                                                        </div>
                                                    </Link>
                                                </div>

                                                {/* 10th Calc */}
                                                <div className="col-sm-6 col-lg-3">
                                                    <Link to={process.env.PUBLIC_URL + '/calculate/potd'}>
                                                        <div className="icon-box">
                                                            <i className="icon-delicious"></i>
                                                            <h4>Post Office Fixed Deposit Calculator</h4>
                                                            <p>About POFD</p>
                                                        </div>
                                                    </Link>
                                                </div>
                                                {/* 11th Calc */}
                                                <div className="col-sm-6 col-lg-3">
                                                    <Link to={process.env.PUBLIC_URL + '/calculate/pord'}>
                                                        <div className="icon-box">
                                                            <i className="icon-clone-1"></i>
                                                            <h4>Post Office Recurring Deposit Calculator</h4>
                                                            <p>About PORD</p>
                                                        </div>
                                                    </Link>
                                                </div>
                                                {/* 12th Calc */}
                                                <div className="col-sm-6 col-lg-3">
                                                    <Link to={process.env.PUBLIC_URL + '/calculate/pomis'}>
                                                        <div className="icon-box">
                                                            <i className="icon-searchengin" style={{ fontSize: "2.4rem" }}></i>
                                                            <h4>Post Office Monthly Investment Calculator</h4>
                                                            <p>About POMIS</p>
                                                        </div>
                                                    </Link>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </section>
                        </Box>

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

// target="_blank" in Link will open the link in new tab

export default Landing;