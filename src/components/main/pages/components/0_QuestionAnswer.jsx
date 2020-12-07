import React from 'react';
import { Box, Text, Heading } from 'grommet-v2';
import PropTypes from 'prop-types';
import { FormNext } from 'grommet-icons';

const propTypes = {
    qa_data: PropTypes.string.isRequired,
};

const defaultProps = {
    qa_data: ' ',
};

const resizeWidth = window.innerWidth || document.body.clientWidth;
var resizer;
if (resizeWidth > 1000) {
    resizer = "370px";
} else {
    resizer = "0px";
}


export default function QA({ qa_data }) {
    return (
        <React.Fragment>
            <Box elevation="medium" background="light-1" gap="small" pad="xsmall">
                <Box elevation="small" gap="xsmall" pad="small" background="white" margin="xsmall">
                    <Text size="16px" wordBreak="keep-all" margin="xsmall" weight={400} color="#c96">{qa_data[0].question}</Text>
                </Box>
                {
                    qa_data.map((item) => item.answers.map((it) => (
                        <Box pad="small" background="light-2" margin="xsmall">
                            <Text size="16px" wordBreak="keep-all" margin={{ left: "10px" }}><FormNext size="medium" color="#c96"/>{it}</Text>
                        </Box>)))
                }
            </Box>
        </React.Fragment>
    );
}

QA.propTypes = propTypes;
QA.defaultProps = defaultProps;
