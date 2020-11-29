import React from 'react';
import { Box, Grid, Text, Heading, Image } from 'grommet-v2';
import PropTypes from 'prop-types';
import { FormNext } from 'grommet-icons';

const propTypes = {
    about_data: PropTypes.string.isRequired,
};

const defaultProps = {
    about_data: '',
};

export default function HowDoesItWork({ about_data }) {
    console.log("about_data", about_data);
    return (
        <React.Fragment>
            <Box pad={{ horizontal: "370px" }} margin={{ top: "25px", bottom: "25px" }}>
                <Image
                    a11yTitle="a user friendly label for screen readers"
                    fit="contain"
                    src="assets/images/demos/demo-15/assets/stock_market.png"
                />
            </Box>
        </React.Fragment>
    );
}


HowDoesItWork.propTypes = propTypes;
HowDoesItWork.defaultProps = defaultProps;