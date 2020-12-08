import React from 'react';
import { Box, Grid, RangeInput, TextInput, Heading, Text, Meter, Stack } from 'grommet-v2';
import PageHeader from '../../../common/page-header';
import convertNumberToWords from '../calculators/0_To_Words';
import { formatter } from './0_fomatter';

export default function FD_Calculator() { // done
    const [investvalue, setinvestvalue] = React.useState(10000)
    const [interest, setinterest] = React.useState(5.5);
    const [time, settime] = React.useState(2);
    const [active, setActive] = React.useState(0);
    const [label, setLabel] = React.useState('');

    var totalInterest = null;
    var maturityValue = 0;
    var TI, ER;

  if (investvalue >= 500 && interest >= 1) {
    // if (interest === "YY") {
      for (let i = 1; i <= time * 12; i++) {
        let temp = investvalue * Math.pow(1 + interest / 400, (4 * i) / 12);
        maturityValue = Math.round(maturityValue + temp);
      }
      TI = investvalue * time * 12;
      ER = Math.round(maturityValue - TI);
    //   TI = investvalue * T * 12;
    // } else if (interest === "MM") {
    //   for (let i = 1; i <= T; i++) {
    //     let temp = investvalue * Math.pow(1 + interest / 400, (4 * i) / 12);
    //     maturityValue = Math.round(maturityValue + temp);
    //   }
    //   TI = investvalue * time;

    // console.log("TI <>", TI);
    // console.log("ER <>", ER);
    // console.log("investvalue <>", investvalue);
    // console.log("maturityValue <>", maturityValue);
    }
    


    const resizeWidth = window.innerWidth || document.body.clientWidth;
    var resizer, bigScreen, RangeInputWidth, headingWidth;
    if (resizeWidth > 1000) {
        resizer = "370px";
        RangeInputWidth = "400px"
        headingWidth = "500px"
        bigScreen = true;
    } else {
        resizer = "0px";
        RangeInputWidth = "300px"
        headingWidth = "700px"
        bigScreen = false;
    }

    const grid1 = (<Box pad="small" background="light-1" elevation="small">
        <Box pad="large" gap="xlarge">

            <Box direction="column" align="baseline" gap="medium">
                <Box direction="row" align="baseline" gap="small" >
                    <Heading style={{ width: headingWidth }} level={5}> Total Investment </Heading>
                    <TextInput
                        size="small"
                        placeholder="type here"
                        value={investvalue}
                        onChange={event => setinvestvalue(event.target.value)}
                    />
                </Box>
                <RangeInput
                    style={{ width: RangeInputWidth }}
                    investvaluen={0}
                    max={1000000}
                    step={1}
                    value={investvalue}
                    onChange={event => setinvestvalue(event.target.value)}
                />
            </Box>

            <Box direction="column" align="baseline" gap="medium">
                <Box direction="row" align="baseline" gap="small">
                    <Heading style={{ width: headingWidth }} level={5}> Rate of Interest (P.A) </Heading>
                    <TextInput
                        size="xsmall"
                        placeholder="type here"
                        value={interest}
                        onChange={event => setinterest(event.target.value)}
                    />
                </Box>
                <RangeInput
                    style={{ width: RangeInputWidth }}
                    investvaluen={0}
                    max={30}
                    step={0.5}
                    value={interest}
                    onChange={event => setinterest(event.target.value)}
                />
            </Box>

            <Box direction="column" align="baseline" gap="medium">
                <Box direction="row" align="baseline" gap="small">
                    <Heading style={{ width: headingWidth }} level={5}> Time Period in Years <br/> (every month for x years)</Heading>
                    <TextInput
                        size="xsmall"
                        placeholder="type here"
                        value={time}
                        onChange={event => settime(event.target.value)}
                    />
                </Box>
                <RangeInput
                    style={{ width: RangeInputWidth }}
                    investvaluen={1}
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
                (maturityValue !== null) ? (
                    <Box background="light-1" margin="small" align="center" justify="center" gap="medium" pad="medium">
                        <Text size="24px " weight={550}>Here's your data !</Text>
                        <Text color="#c96" size="20px " weight={550}>Total Investment - {formatter(TI)} </Text>
                        <Text color="#c96" size="20px" weight={550}>Maturity Value - {formatter(maturityValue)} </Text>
                        <Box background="white" align="center" justify="center" elevation="small" margin="xsmall" gap="small" pad="small">
                            <Text size="20px" weight={550} alignSelf="center">
                                Total Interest Earned - {formatter(ER)}<br />
                            </Text>
                            <Text size="16px" weight={550} alignSelf="center" style={{ textAlign:"center"}}>
                                 {convertNumberToWords(ER)}
                            </Text>
                        </Box>
                        <Stack anchor="center">
                            <Meter
                                values={[{
                                    value: ER,
                                    label: 'totalInterest',
                                    "color": "dark-3",
                                    onHover: over => {
                                        setActive(over ? formatter(ER) : 0);
                                        setLabel(over ? 'Interest' : undefined);
                                    },
                                },
                                {
                                    value: TI,
                                    label: 'investvalue',
                                    "color": "#c96",
                                    onHover: over => {
                                        setActive(over ? formatter(TI) : 0);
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
                                    <Text size="16px" weight={500} alignSelf="center" style={{ textAlign:"center"}}>
                                    {label || undefined} <br/>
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
            <PageHeader title="Recurring Deposit Calculator" subTitle="Calculate your future investments" />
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