import React from 'react';
import { Box, Grid, Text, Heading, List } from 'grommet-v2';
import PropTypes from 'prop-types';

const propTypes = {
  stocks_prosncons_data: PropTypes.string.isRequired,
};

const defaultProps = {
  stocks_prosncons_data: '',
};

export default function Prosnsons({ stocks_prosncons_data }) {
  return (
    <React.Fragment>
      <Box direction="column" gap="large" pad={{ horizontal: "370px" }} margin={{ top: "25px", bottom: "25px" }}>
        <Grid
          columns={{
            count: 2,
            size: 'auto',
          }}
          gap="large"
        >
          <Box background="light-1" elevation="small">
            <Box background="black" align="start" justify="center" elevation="small" gap={{ left: "5px" }}>
              <Text size="38px" color="#c96" weight="bold" margin={{ left: "5px" }}>Pros</Text>
            </Box>
            <List
              data={stocks_prosncons_data}
              border={{
                "color": "light-2",
                "side": "horizontal",
                "size": "xsmall"
              }}
              background="light-1">
              {(datum, index) => (
                <Box>
                  { datum.pros_highlighter && datum.pros_highlighter.length > 0 ?
                    (<Box>
                      <Text key={index} size="16px" wordBreak="break-word" alignSelf="start" weight="600" style={{ textDecoration: "underline" }}>{datum.pros_highlighter}</Text>
                      <Text key={index} size="16px" wordBreak="break-word" alignSelf="start" margin={{ left: "30px" }}>{datum.pros}</Text>
                    </Box>)
                    : (<Text key={index} size="16px" wordBreak="break-word" alignSelf="start">{datum.pros}</Text>)
                  }
                </Box>
              )}
            </List>
          </Box>
          <Box background="light-1" elevation="small">
            <Box background="black" elevation="small" gap={{ left: "5px" }}>
              <Text size="38px" color="#c96" weight="bold" margin={{ left: "5px" }} >Cons</Text>
            </Box>
            <List
              data={stocks_prosncons_data}
              border={{
                "color": "light-2",
                "side": "horizontal",
                "size": "xsmall"
              }}
              background="light-1">
              {(datum, index) => (
                <Box>
                  { datum.cons_highlighter && datum.cons_highlighter.length > 0 ?
                    (<Box>
                      <Text key={index} size="16px" wordBreak="break-word" alignSelf="start" weight="600" style={{ textDecoration: "underline" }}>{datum.cons_highlighter}</Text>
                      <Text key={index} size="16px" wordBreak="break-word" alignSelf="start" margin={{ left: "30px" }}>{datum.cons}</Text>
                    </Box>)
                    : (<Text key={index} size="16px" wordBreak="break-word" alignSelf="start">{datum.cons}</Text>)
                  }
                </Box>
              )}
            </List>
          </Box>
        </Grid>
      </Box>
    </React.Fragment>
  );
}

Prosnsons.propTypes = propTypes;
Prosnsons.defaultProps = defaultProps;
