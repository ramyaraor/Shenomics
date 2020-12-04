import React from 'react';
import { Box, RangeInput, TextArea, Text } from 'grommet-v2';
import PropTypes from 'prop-types';


export default function Example() {
    const [value, setValue] = React.useState(10);
    return (
        <Box align="center" width="medium">
            <Box direction="row">
                <Text> Monthly Invstment </Text>
                <TextArea name="value" placeholder="placeholder from TextArea" />
            </Box>
            <RangeInput
                min={0}
                max={10}
                step={1}
                value={value}
                onChange={event => setValue(event.target.value)}
            />
        </Box>
    );
}