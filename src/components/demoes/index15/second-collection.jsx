import React, { Component } from 'react';
import { connect } from 'react-redux';
import { Link } from 'react-router-dom';
import Product from './product';
import Banner from './banner';

// import Action
import { addToCart, toggleWishlist, showQuickViewModal, addToCompare } from '../../../actions';
import { getDealProducts, getProductsByDemo } from '../../../services';

import data from '../../../mock_data/data';


class SecondCollection extends Component {
    render() {
        const { addToCart, toggleWishlist, showQuickViewModal, addToCompare } = this.props;

        let products = getDealProducts(getProductsByDemo(this.props.products, "demo15"), "springdress");

        return (
            <div className="display-row" style={ { backgroundColor: "#f2f2f2" } }>
                <div className="container-fluid">
                    <div className="row align-items-center">
                        <div className="col-lg-6">
                            <Banner banner = { data.demo15.categoryBanners[1] } />
                        </div>

                        <div className="col-lg-6">
                            <div className="heading text-center">
                                <h2 className="title">Second Phase</h2>
                                <p className="title-desc">Lorem ipsum dolor sit amet, consectetuer adipiscing elit. Donec odio. Quisque volutpat mattis eros. Nullam malesuada erat ut turpis.</p>
                            </div>

                            <br/>
                            <div className="heading text-center">
                                        <Link to={`${process.env.PUBLIC_URL}/shop/sidebar/list`} className="btn btn-outline-primary-2"><span>Click on me to get Started</span><i className="icon-long-arrow-right"></i></Link>
                            </div>
                            {/* <div className="row">
                                { products.map((item, index) => 
                                    <div className="col-6 col-md-4" key={ `2_${index}` }>
                                        <Product 
                                            product={ item }
                                            onAddToCartClick={ addToCart} 
                                            onToggleWishlistClick={ toggleWishlist} 
                                            onAddToCompareClick={ addToCompare}  
                                            showQuickViewModal={ showQuickViewModal} 
                                        />
                                    </div>
                                ) }
                            </div> */}
                        </div>
                    </div>
                </div>
            </div>
        )
    }
}

export const mapStateToProps = (state) => ({
    products: state.data.products ? state.data.products : []
})

export default connect(mapStateToProps, { addToCart, toggleWishlist, showQuickViewModal, addToCompare }) (SecondCollection);