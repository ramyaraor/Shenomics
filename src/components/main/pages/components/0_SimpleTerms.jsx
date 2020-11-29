import React from 'react';
import { Box, Text, Heading, Accordion, AccordionPanel } from 'grommet-v2';
import PropTypes from 'prop-types';
import { FormNext } from 'grommet-icons';

const propTypes = {
    about_data: PropTypes.string.isRequired,
};

const defaultProps = {
    about_data: '',
};

const resizeWidth = window.innerWidth || document.body.clientWidth
// const resizeHeight = window.innerHeight || document.body.clientHeight;
var resizer;
if (resizeWidth > 1000) {
    resizer = "370px";
} else {
    resizer = "0px";
}


export default function SimpleTerms({ about_data }) {
    return (
        <React.Fragment>
            <Box pad={{ horizontal: resizer }} margin={{ top: "25px", bottom: "25px" }} background="#33FFFF">
            </Box>
        </React.Fragment>
    );
}


SimpleTerms.propTypes = propTypes;
SimpleTerms.defaultProps = defaultProps;