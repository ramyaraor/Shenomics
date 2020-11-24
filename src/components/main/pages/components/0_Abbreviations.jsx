import React from 'react';
import { Box, Grid, Text, Heading, List } from 'grommet-v2';
import PropTypes from 'prop-types';
import { FormNextLink, Notes } from 'grommet-icons';

const propTypes = {
    stocks_abbreviation_data: PropTypes.string.isRequired,
};

const defaultProps = {
    stocks_abbreviation_data: '',
};

export default function Abbreviation({ stocks_abbreviation_data }) {
    return (
        <React.Fragment>
            <Box direction="column" gap="large" pad={{ horizontal: "370px" }} margin={{ top: "25px", bottom: "25px" }} background="light-1">
                <Heading level={4} align="center" justify="center"> Here are some zerodha listed product codes </Heading>
                {
                    stocks_abbreviation_data.map((item, index) => (
                        <Box key={index} responsive elevation="small" round="5px" background="white">
                            <Box direction="row-responsive" align="baseline" margin={{ top: "10px", left: "4px" }} >
                                <Text size="24px" weight="bold">{item.short_form}</Text>
                                &nbsp;
                                <Text size="24px" weight="bold"> <FormNextLink color="#c96" /> {item.long_form}</Text>
                            </Box>
                            <Text size="18px" wordBreak="keep-all" margin="small" weight={380}>{item.description}</Text>
                            {
                                item.example && item.example.length > 0 && (
                                    <Box background="light-1" margin="small" direction="row" pad="small" border={{ color: "#c96" }} align="center" justify="center">
                                        <Notes color="#c96" />
                                        <Text size="16px" wordBreak="keep-all" margin="medium" weight={380}> &nbsp; {item.example}</Text>
                                    </Box>
                                )
                            }
                        </Box>
                    ))}
            </Box>
        </React.Fragment>
    );
}

Abbreviation.propTypes = propTypes;
Abbreviation.defaultProps = defaultProps;
