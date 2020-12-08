import React from 'react';
import { Box, Grid, RangeInput, TextInput, Heading, Text, Meter, Stack } from 'grommet-v2';
import PageHeader from '../../../common/page-header';
import convertNumberToWords from '../calculators/0_To_Words';
import { formatter } from './0_fomatter';

export default function POTD_Calculator() { // done
    const [investvalue, setinvestvalue] = React.useState(100000);
    const [interest, setinterest] = React.useState(6.5);
    const [time, settime] = React.useState(5);
    const [active, setActive] = React.useState(0);
    const [label, setLabel] = React.useState('');

    var totalInterest, temp, totalInterestValue;
    var MV, T;
    if (investvalue !== 0) {
        totalInterest = parseInt((investvalue * ((interest) / 100)) * time)
        temp = parseInt(totalInterest) + parseInt(investvalue);
        if (investvalue >= 1000 && interest >= 1) {
            MV = Math.round(investvalue * Math.pow(1 + interest / 400, 4 * time));
            T = (time / 12).toFixed(2);
            totalInterestValue = Number(MV - investvalue);
          // } else if (tp_mode === "MM") {
          //   if (T <= 6) {
          //     T = (T / 12).toFixed(2);
          //     MV = Math.round(TI + (TI * ROI * T) / 100);
          //   } else {
          //     T = (T / 12).toFixed(2);
          //     MV = Math.round(TI * Math.pow(1 + ROI / 400, 4 * T));
          //   }
          // } else if (tp_mode === "DD") {
          //   T = (T / 365).toFixed(3);
          //   MV = Math.round(TI + (TI * ROI * T) / 100);
          // }
      }
    }

    const resizeWidth = window.innerWidth || document.body.clientWidth;
    var resizer;
    var bigScreen;
    var RangeInputWidth;
    if (resizeWidth > 1000) {
        resizer = "370px";
        RangeInputWidth = "400px"
        bigScreen = true;
    } else {
        resizer = "0px";
        RangeInputWidth = "300px"
        bigScreen = false;
    }

    const grid1 = (<Box pad="small" background="light-1" elevation="small">
        <Box pad="large" gap="xlarge">

            <Box direction="column" align="baseline" gap="medium">
                <Box direction="row" align="baseline" gap="small" >
                    <Heading style={{ width: "300px" }} level={5}> Total Investment </Heading>
                    <TextInput
                        size="small"
                        placeholder="type here"
                        value={investvalue}
                        onChange={event => setinvestvalue(event.target.value)}
                    />
                </Box>
                <RangeInput
                    style={{ width: RangeInputWidth }}
                    min={0}
                    max={1000000}
                    step={1}
                    value={investvalue}
                    onChange={event => setinvestvalue(event.target.value)}
                />
            </Box>

            <Box direction="column" align="baseline" gap="medium">
                <Box direction="row" align="baseline" gap="small">
                    <Heading style={{ width: "300px" }} level={5}> Rate of Interest (P.A) </Heading>
                    <TextInput
                        size="xsmall"
                        placeholder="type here"
                        value={interest}
                        onChange={event => setinterest(event.target.value)}
                    />
                </Box>
                <RangeInput
                    style={{ width: RangeInputWidth }}
                    min={0}
                    max={30}
                    step={0.5}
                    value={interest}
                    onChange={event => setinterest(event.target.value)}
                />
            </Box>

            <Box direction="column" align="baseline" gap="medium">
                <Box direction="row" align="baseline" gap="small">
                    <Heading style={{ width: "300px" }} level={5}> Time Period in Years</Heading>
                    <TextInput
                        size="xsmall"
                        placeholder="type here"
                        value={time}
                        onChange={event => settime(event.target.value)}
                    />
                </Box>
                <RangeInput
                    style={{ width: RangeInputWidth }}
                    min={1}
                    max={30}
                    step={1}
                    value={time}
                    onChange={event => settime(event.target.value)}
                />
            </Box>

        </Box>
    </Box>)

    const grid2 = (
        <Box background="light-1" elevation="small">
            {
                (MV !== null) ? (
                    <Box background="light-1" margin="small" align="center" justify="center" gap="medium" pad="medium">
                        <Text size="24px " weight={550}>Here's your data !</Text>
                        <Text color="#c96" size="20px " weight={550}>Total Investment - {formatter(investvalue)} </Text>
                        <Text color="#c96" size="20px" weight={550}>Maturity Value - {formatter(MV)} </Text>
                        <Box background="white" align="center" justify="center" elevation="small" margin="xsmall" gap="small" pad="small">
                            <Text size="20px" weight={550} alignSelf="center">
                                Total Interest Earned - {formatter(totalInterestValue)}<br />
                            </Text>
                            <Text size="16px" weight={550} alignSelf="center" style={{ textAlign: "center" }}>
                                {convertNumberToWords(totalInterestValue)}
                            </Text>
                        </Box>
                        <Stack anchor="center">
                            <Meter
                                values={[{
                                    value: totalInterestValue,
                                    label: 'totalInterest',
                                    "color": "dark-3",
                                    onHover: over => {
                                        setActive(over ? formatter(totalInterestValue) : 0);
                                        setLabel(over ? 'Interest' : undefined);
                                    },
                                },
                                {
                                    value: investvalue,
                                    label: 'investvalue',
                                    "color": "#c96",
                                    onHover: over => {
                                        setActive(over ? formatter(investvalue) : 0);
                                        setLabel(over ? 'Invested' : undefined);
                                    },
                                }]}
                                type="circle"
                                aria-label="meter"
                                size="250px"
                                thickness="60px"
                            />
                            <Box align="center">
                                <Box direction="row" pad={{ bottom: 'xsmall' }}>
                                    <Text size="16px" weight={500} alignSelf="center" style={{ textAlign: "center" }}>
                                        {label || undefined} <br />
                                        {active || undefined}
                                    </Text>
                                </Box>
                            </Box>
                        </Stack>
                    </Box>
                ) :
                    (
                        null
                    )
            }
        </Box>)
    return (
        <React.Fragment>
            <PageHeader title="Post Office Term Deposit Calculator" subTitle="also as called Post Office Fixed Deposit Calculator, Calculate your future investments" />
            <Box pad={{ horizontal: resizer }} margin={{ top: "25px", bottom: "25px" }} align="center" justify="center" margin="large">
                {bigScreen === true ?
                    <Grid
                        columns={{
                            count: 2,
                            size: 'auto',
                        }}
                        gap="large"
                    >
                        {grid1}
                        {grid2}
                    </Grid>
                    :
                    < Grid
                        rows={{
                            count: 2,
                            size: 'auto',
                        }}
                        gap="medium"
                    >
                        {grid1}
                        {grid2}
                    </Grid>
                }
            </Box >
        </React.Fragment>
    );
}