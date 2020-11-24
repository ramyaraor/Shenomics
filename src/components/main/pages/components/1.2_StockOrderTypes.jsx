import React from 'react';
import { Box, Grid, Text, Heading } from 'grommet-v2';
import PropTypes from 'prop-types';
import { FormNext, CircleAlert, Alert } from 'grommet-icons';

const propTypes = {
    stocks_types_data: PropTypes.string.isRequired,
};

const defaultProps = {
    stocks_types_data: '',
};

// Props-Passed : long_form , description , note

export default function OrderTypes({ stocks_types_data }) {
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
                    <Heading level={1}> List of Stock Orders available in the Stock Market </Heading>
                    {
                        stocks_types_data.map((item, index) => (
                            <Box key={index} background="light-1" responsive elevation="small" round="5px">
                                <Box direction="row-responsive" align="baseline" margin={{ top: "10px", left: "4px" }} >
                                    <Text size="32px" weight="bold">{item.long_form}</Text>
                                </Box>
                                <Text size="18px" wordBreak="keep-all" margin="xsmall">{item.description}</Text>
                                {
                                    item.steps && item.steps.length > 0 && item.steps.map((item) => (
                                        <Text size="18px" wordBreak="keep-all" margin="small"><FormNext color="#c96" /> &nbsp; {item}</Text>
                                    ))
                                }
                                {
                                    item.note && item.note.length > 0 && (
                                        <Box border={{ color: "#c96", size: "small" }} margin="small" direction="row-responsive">
                                            <Text size="17px" wordBreak="keep-all" margin="small"><Alert size="medium" color="#c96" />&nbsp; {item.note}</Text>
                                        </Box>
                                    )
                                }
                            </Box>
                        ))}
                </Grid>
            </Box>
        </React.Fragment>
    );
}


OrderTypes.propTypes = propTypes;
OrderTypes.defaultProps = defaultProps;