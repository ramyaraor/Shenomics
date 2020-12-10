import React, { Component } from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet';

// import Custom Components
import Breadcrumb from '../../common/breadcrumb';

class PageNotFound extends Component {
    render() {
        return (
            <div className="main">
                <Helmet>
                    <title>Shefinances.in - 404 Page</title>
                </Helmet>
                
                <h1 className="d-none">Shefinances.in - 404 Page</h1>

                <Breadcrumb title="404" parent1={ ["Pages","pages/about"] } adClass="border-0 mb-0"/>

                <div className="error-content text-center" style={ {backgroundImage: "url(assets/images/backgrounds/error-bg.jpg)"} }>
                    <div className="container">
                        <h1 className="error-title">This module is under change.. Wait for some time !</h1>
                        
                        <p>We are sorry, the page you've requested is not available for the moment.</p>
                        <Link to="/" className="btn btn-outline-primary-2 btn-minwidth-lg">
                            <span>BACK TO HOMEPAGE</span>
                            <i className="icon-long-arrow-right"></i>
                        </Link>
                    </div>
                </div>
            </div>
        );
    }
}

export default PageNotFound;
