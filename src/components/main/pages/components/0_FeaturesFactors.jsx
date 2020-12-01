import React from 'react';
import { Box, Text, Heading } from 'grommet-v2';
import PropTypes from 'prop-types';
import { FormNext } from 'grommet-icons';

const propTypes = {
    featfact: PropTypes.array.isRequired,
    name: PropTypes.string.isRequired,
};

const defaultProps = {
    featfact: [],
    name: ' ',
};

const resizeWidth = window.innerWidth || document.body.clientWidth
// const resizeHeight = window.innerHeight || document.body.clientHeight;
var resizer;
if (resizeWidth > 1000) {
    resizer = "370px";
} else {
    resizer = "0px";
}


export default function FF({ featfact, name }) {
    console.log("featfact <>", featfact);
    return (
        <React.Fragment>
            <Box pad={{ horizontal: resizer }} margin={{ top: "25px", bottom: "25px" }} background="white">
                <Box background="light-1" round="05px" margin="small" elevation="medium" gap="small">
                    <Text size="34px" alignSelf="center" margin="small" weight={550}> Features and Benefits of {name}</Text>

                    {(featfact.features && featfact.features.length > 0) ? (featfact.map((item) => (
                        item.features && item.features.length > 0 && item.features.map((item) => (
                            <Box elevation="small" margin="small" pad="xsmall" background="white">
                                <Text size="16px" wordBreak="keep-all" margin="xsmall" weight={550}><FormNext size="medium" color="#c96" />{item.f_highlighter}</Text>
                                <Text size="16px" wordBreak="keep-all" margin={{ left: "30px" }}>{item.f_details}</Text>
                            </Box>
                        ))
                    ))) : (featfact.map((item) => (
                        item.features && item.features.length > 0 && item.features.map((item) => (
                            <Box elevation="small" margin="small" pad="xsmall" background="white">
                                <Text size="16px" wordBreak="keep-all" margin="small"><FormNext size="medium" color="#c96" />{item.f_details}</Text>
                            </Box>
                        ))
                    )))
                    }
                    <Text size="34px" alignSelf="center" margin="small" weight={550}>Factors to consider before investing in {name}</Text>

                    {(featfact.features && featfact.features.length > 0) ? (featfact.map((item) => (
                        item.factors && item.factors.length > 0 && item.factors.map((item) => (
                            <Box elevation="small" margin="small" pad="small" background="white">
                                <Text size="16px" wordBreak="keep-all" margin="xsmall" weight={550}><FormNext size="medium" color="#c96" />{item.ff_highlighter}</Text>
                                <Text size="16px" wordBreak="keep-all" margin={{ left: "30px" }}>{item.ff_details}</Text>
                            </Box>
                        ))
                    ))) : (featfact.map((item) => (
                        item.factors && item.factors.length > 0 && item.factors.map((item) => (
                            <Box elevation="small" margin="small" pad="small" background="white"> 
                                <Text size="16px" wordBreak="keep-all" margin={{ left: "30px" }}><FormNext size="medium" color="#c96" />{item.ff_details}</Text>
                            </Box>
                        ))
                    )))
                    }
                </Box>
            </Box>
        </React.Fragment>
    );
}

FF.propTypes = propTypes;
FF.defaultProps = defaultProps;
