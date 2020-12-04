import React from 'react';
import { Box, RangeInput, TextArea, Text, TextInput, Heading } from 'grommet-v2';
import PropTypes from 'prop-types';


export default function Example() {
    const [mivalue, setmiValue] = React.useState(25000);
    const [ervalue, seterValue] = React.useState(12);
    const [tpvalue, settpValue] = React.useState(10);

    return (
        <Box pad={{ horizontal: "370px" }} margin={{ top: "25px", bottom: "25px" }} align="center" justify="center" gap="medium">
            <Box direction="column" align="baseline" gap="xsmall" border>
                <Box direction="row" align="baseline" gap="medium">
                    <Heading level={5}> Monthly Investment </Heading>
                    <TextInput
                        size="small"
                        placeholder="type here"
                        value={mivalue}
                        onChange={event => setmiValue(event.target.value)}
                    />
                </Box>
                <RangeInput
                    style={{ width: "400px" }}
                    min={0}
                    max={100000}
                    step={1}
                    value={mivalue}
                    onChange={event => setmiValue(event.target.value)}
                />
            </Box>
            <Box direction="column" align="baseline" gap="small" border>
                <Box direction="row" align="baseline" gap="medium">
                    {/* <Text wordBreak="normal"> Monthly Invstment </Text> */}
                    <Heading level={5}> Expected Return Rate </Heading>
                    <TextInput
                        size="small"
                        placeholder="type here"
                        value={ervalue}
                        onChange={event => seterValue(event.target.value)}
                    />
                </Box>
                <RangeInput
                    style={{ width: "400px" }}
                    min={0}
                    max={30}
                    step={0.5}
                    value={ervalue}
                    onChange={event => seterValue(event.target.value)}
                />
            </Box>
            <Box direction="column" align="baseline" gap="small" border>
                <Box direction="row" align="baseline" gap="medium">
                    {/* <Text wordBreak="normal"> Monthly Invstment </Text> */}
                    <Heading level={5}> Time Period </Heading>
                    <TextInput
                        plain
                        size="small"
                        placeholder="type here"
                        value={tpvalue}
                        onChange={event => settpValue(event.target.value)}
                    />
                </Box>
                <RangeInput
                    style={{ width: "400px" }}
                    min={1}
                    max={30}
                    step={1}
                    value={tpvalue}
                    onChange={event => settpValue(event.target.value)}
                />
            </Box>
        </Box>
    );
}