import React from 'react';
// import PropTypes from 'prop-types';
import { List, Box, Text, Avatar, Heading } from 'grommet-v2';
import { FormNextLink } from 'grommet-icons';
// import { grommet } from 'grommet/themes';

// const propTypes = {
//   size: PropTypes.string,
//   question: PropTypes.string,
//   className: PropTypes.string,
// };

// const defaultProps = {
//   size: 'large',
//   question: 'dark-4',
//   className: '',
// };

export const items = [
    {

        question: 'Time Limit',
        answer: 'As a Government of India initiative, PPF investments are safe.',
    },
    {
        question: 'Amonut Range ',
        answer: 'The Government declares the rate of interest for PPF investments every year. It is usually between 7% and 8% p.a.',
    },
    {
        question: 'Current Interest Rate',
        answer: 'EEE (Exempt Exempt Exempt) – The invested amount is exempt from taxes at the time of investment, accumulation, and withdrawal.',
    },
    {
        question: 'Time limit for investment?',
        answer: 'You cannot invest for more than 15 years. However, you can extend to 5 more years. ',
    },
    {
        question: 'How much can I invest?',
        answer: 'You can invest anything between ₹500 and ₹150,000 in a financial year, either in a lump sum or in 12 installments.',
    },
];

export default function QuickReads() {
    return (
        <React.Fragment>
            <Box pad={{ horizontal: "370px" }} responsive>
                <Text size="38px" weight="bold">Quick Reads</Text>
            </Box>
            {window.innerWidth > 900 ?
                items.map((item, index) => (
                    <Box pad={{ horizontal: "370px", vertical: "10px" }} gap="small">
                        {/* Question and Answer */}
                        <Box direction="row" background="light-1" gap="xsmall" align="baseline">
                               <Text style ={{ textDecoration: "underline"}} size="14px" weight="bold">{item.question}</Text>
                               <FormNextLink align="baseline" />
                            <Text size="14px" color="dark-3" margin={{ bottom: "5px"}}>{item.answer}</Text>
                        </Box>
                    </Box>
                ))
                : (
                    <Box pad={{ horizontal: "20px" }} direction="row-responsive" responsive>
                    </Box>
                )
            }
        </React.Fragment>
    );
}

// QuickReads.propTypes = propTypes;
// QuickReads.defaultProps = defaultProps;
