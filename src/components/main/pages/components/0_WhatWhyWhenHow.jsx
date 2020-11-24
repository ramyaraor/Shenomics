import React from 'react';
import { Box, Grid, Text, Heading } from 'grommet-v2';
import PropTypes from 'prop-types';
import { FormNext } from 'grommet-icons';

const propTypes = {
    about_stocks_data: PropTypes.string.isRequired,
};

const defaultProps = {
    about_stocks_data: '',
};

export default function WWWH({ about_stocks_data }) {
    console.log("about_stocks_data", about_stocks_data);
    return (
        <React.Fragment>
            <Box pad={{ horizontal: "370px" }} margin={{ top: "25px", bottom: "25px" }}>
                <Grid
                    rows={{
                        count: 4,
                        size: 'auto',
                    }}
                    gap="medium"
                >
                    {
                        about_stocks_data.map((item, index) => (
                            <Box key={index} background="light-1" responsive elevation="small" round="5px">
                                <Box direction="row-responsive" align="baseline" margin={{ top: "10px", left: "4px" }} >
                                    <Text size="40px" weight="bold">{item.topic}</Text>
                                &nbsp;
                                <Heading level={4} >{item.question}</Heading>
                                </Box>
                                <Text size="18px" wordBreak="keep-all" margin="xsmall">{item.description}</Text>
                                {
                                    item.steps && item.steps.length > 0 && item.steps.map((item, index) => (
                                        <Text size="16px" wordBreak="keep-all" margin="small"><FormNext color="#c96" /> &nbsp; {item}</Text>
                                    ))
                                }
                            </Box>
                        ))}
                </Grid>
            </Box>
        </React.Fragment>
    );
}


WWWH.propTypes = propTypes;
WWWH.defaultProps = defaultProps;