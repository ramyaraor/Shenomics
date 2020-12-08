import React from 'react';
import { Box, Grid, RangeInput, TextInput, Heading, Text, Meter, Stack } from 'grommet-v2';
import PageHeader from '../../../common/page-header';
import convertNumberToWords from '../calculators/0_To_Words';
import { formatter } from './0_fomatter';

export default function EMI_Calculator() { // done
    const [investvalue, setinvestvalue] = React.useState(100000);
    const [interest, setinterest] = React.useState(7);
    const [time, settime] = React.useState(2);
    const [active, setActive] = React.useState(0);
    const [label, setLabel] = React.useState('');

    var monthlyEMIval, totalInterestVal, totalAmountVal, loanBorrowed;
    if (investvalue >= 100000 && interest >= 1) {
            let n = time * 12;
            let i = interest / (100 * 12);
        
            monthlyEMIval = Math.round(
                investvalue * i * (Math.pow(1 + i, n) / (Math.pow(1 + i, n) - 1))
            );
            totalInterestVal = monthlyEMIval * time * 12 - investvalue;
            totalAmountVal = monthlyEMIval * time * 12;
            loanBorrowed = Number(totalAmountVal - totalInterestVal);


        console.log("totalInterestVal <>", totalInterestVal);
        console.log("investvalue <>", investvalue);
        console.log("loanBorrowed", loanBorrowed);
}

    const resizeWidth = window.innerWidth || document.body.clientWidth;
    var resizer, headingWidth, bigScreen, RangeInputWidth, textSize;
    if (resizeWidth > 1000) {
        resizer = "370px";
        RangeInputWidth = "400px"
        headingWidth = "500px"
        bigScreen = true;
        textSize = "20px";
    } else {
        resizer = "0px";
        RangeInputWidth = "300px"
        bigScreen = false;
        headingWidth = "700px";
        textSize = "18px";
    }

    const grid1 = (<Box pad="small" background="light-1" elevation="small">
        <Box pad="large" gap="xlarge">

            <Box direction="column" align="baseline" gap="medium">
                <Box direction="row" align="baseline" gap="small" >
                    <Heading style={{ width: headingWidth }} level={5}> Borrowed Amount </Heading>
                    <TextInput
                        size="small"
                        placeholder="type here"
                        value={investvalue}
                        onChange={event => setinvestvalue(event.target.value)}
                    />
                </Box>
                <RangeInput
                    style={{ width: RangeInputWidth }}
                    min={100000}
                    max={10000000}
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
                    min={0}
                    max={30}
                    step={0.5}
                    value={interest}
                    onChange={event => setinterest(event.target.value)}
                />
            </Box>

            <Box direction="column" align="baseline" gap="medium">
                <Box direction="row" align="baseline" gap="small">
                    <Heading style={{ width: headingWidth }} level={5}> Loan Tenure</Heading>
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
                (totalInterestVal >= 1) ? (
                    <Box background="light-1" margin="small" align="center" justify="center" gap="medium" pad="medium">
                        <Text size="24px " weight={550}>Here's your data !</Text>
                        <Text color="#c96" size={textSize} weight={550} style={{ textAlign:"center"}}>Principal Amount - {formatter(investvalue)} </Text>
                        <Text color="#c96" size={textSize} weight={550} style={{ textAlign:"center"}}>Total Interest - {formatter(totalInterestVal)} </Text>
                        <Text color="#c96" size={textSize} weight={550} style={{ textAlign:"center"}}>Total Amount Paid - {formatter(totalAmountVal)} </Text>
                        <Box background="white" align="center" justify="center" elevation="small" margin="xsmall" gap="small" pad="small">
                            <Text size="20px" weight={550} alignSelf="center">
                                Monthly EMI - {formatter(monthlyEMIval)}<br />
                            </Text>
                            <Text size="16px" weight={550} alignSelf="center" style={{ textAlign:"center"}}>
                                {convertNumberToWords(monthlyEMIval)}
                            </Text>
                        </Box>
                        <Stack anchor="center">
                            <Meter
                                values={[{
                                    value: loanBorrowed,
                                    label: 'Loan',
                                    "color": "#c96",
                                    onHover: over => {
                                        setActive(over ? formatter(loanBorrowed) : 0);
                                        setLabel(over ? 'Loan' : undefined);
                                    },
                                },
                                {
                                    value: totalInterestVal,
                                    label: 'Total Interest',
                                    "color": "dark-3",
                                    onHover: over => {
                                        setActive(over ? formatter(totalInterestVal) : 0);
                                        setLabel(over ? 'Total Interest' : undefined);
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
            <PageHeader title="EMI Calculator" subTitle="Calculate your future investments" />
            {/* https://groww.in/calculators/emi-calculator/ */}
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