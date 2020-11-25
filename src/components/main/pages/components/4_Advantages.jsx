import React from 'react';
// import PropTypes from 'prop-types';
import { Box, Grid, Text, Heading, List } from 'grommet-v2';
import { Sun, FormNext } from 'grommet-icons';

// detailst propTypes = {
//   size: PropTypes.string,
//   colorIndex: PropTypes.string,
//   className: PropTypes.string,
// };

// detailst defaultProps = {
//   size: 'large',
//   colorIndex: 'dark-4',
//   className: '',
// };

// export const test_data = [
//     {
//         info: 'Professional management',
//         details: 'They are managed professionally by Asset Management Companies that reduce the burden on your part as an investor leaving the main task of fund allocation to the experts who know it best ',
//     },
//     {
//         info: 'Cost-effective',
//         details: 'Cost of investment research, infrastructure, and operational charges are not borne by the investor due to end-to-end management of the fund being taken up by the AMC.',
//     },
//     {
//         info: 'Diversification',
//         details: 'The biggest advantage of Mutual Funds is the diversification. It spreads your money across various sectors and hence reduces risk.',
//     },
//     {
//         info: 'Liquidity',
//         details: 'You can easily move your money in and out of mutual funds',
//     },
//     {
//         info: 'Tax benefits',
//         details: 'Various tax benefits are available for investments in Mutual Funds.',
//     },
//     {
//         info: 'Convenient Options',
//         details: 'Investors can structure their liquidity preference and tax position according to their convenience.',
//     },
//     {
//         info: 'Regulatory comfort',
//         details: 'Mutual Funds are regulated by SEBI which has mandated strict checks and balances in the structure of the Mutual funds. Mutual funds hence offer that kind of protection to the investor.',
//     },
//     {
//         info: 'A systematic approach to investments ',
//         details: 'Through plans that are regular and timely, mutual funds help people develop a disciplined approach to financial investments. Systematic Investment Plan (SIP), Systematic Transfer Plan (STP), and Systematic Withdrawal Plan (SWP)',
//     }
// ];

export default function Advantages({ about_advantages }) {
    return (
        <React.Fragment>
            <Box direction="row" align="baseline" gap="large" pad={{ horizontal: "345px" }} margin="medium">
                {/* margin={{ top: "35px", bottom: "35px" }} */}
                {/* Starting of the Box */}
                <Box background="white" responsive elevation="medium" round="5px">
                    <Box direction="row-responsive" align="baseline" margin={{ top: "15px", left: "15px", botton: "20px" }} >
                        {/* <Heading level={4} >Here are some major</Heading> */}
                        {/* &nbsp; */}
                        <Text size="40px" weight="bold">Advantages of Mutual Funds</Text>
                    </Box>
                    {/* Starting of info and Details description  */}
                    {about_advantages.map((item) =>
                        <Box direction="column" background="light-1" pad={{ bottom: "3px" }} elevation="small">
                            <Text className="underline" size="18px" margin="xsmall" weight={600}><FormNext alignSelf="baseline" size="22px" color="#c96" /> {item.info}</Text>
                            <Box margin={{ left: "60px" }}>
                                <Text size="16px" wordBreak="keep-all" margin="xsmall">{item.details}</Text>
                            </Box>
                        </Box>)
                    }
                </Box>
            </Box>
        </React.Fragment>
    );
}

// Advantages.propTypes = propTypes;
// Advantages.defaultProps = defaultProps;
