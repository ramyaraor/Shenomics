import React from 'react';
// import PropTypes from 'prop-types';
import { List, Box, Text, Avatar, Heading } from 'grommet-v2';
import { StatusCriticalSmall } from 'grommet-icons';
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

        question: 'What is the risk involved?',
        answer: 'As a Government of India initiative, PPF investments are safe.',
    },
    {
        question: 'What returns can I expect?',
        answer: 'The Government declares the rate of interest for PPF investments every year. It is usually between 7% and 8% p.a.',
    },
    {
        question: 'What are the tax exmption applicable on PPF?',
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

export const money = [
    {

        question: 'What is the risk involved?',
        answer: 'As a Government of India initiative, PPF investments are safe.',
    },
    {
        question: 'What returns can I expect?',
        answer: 'The Government declares the rate of interest for PPF investments every year. It is usually between 7% and 8% p.a.',
    },
    {
        question: 'What are the tax exmption applicable on PPF?',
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

export default function MoneyAndYou({ }) {
    return (
        <React.Fragment>
            <Box pad={{ horizontal: "370px" }} responsive>
                {/* <Heading level={3} pad="medium" > Quick Overview</Heading> */}
                {/* <div className="heading"> */}
                {/* <h3 className="heading-title">Quick Overview</h3> */}
                {/* </div> */}
                <Text size="38px" weight="bold">Quick Overview</Text>
            </Box>
            {window.innerWidth > 900 ?
                items.map((item, index) => (
                    <Box pad={{ horizontal: "370px", vertical: "10px" }} gap="medium">
                        {/* Question and Answer */}
                        <Box direction="column" background="light-1" gap="xsmall">
                            <div />
                            <Box direction="row" align="center" gap="xsmall">
                                <StatusCriticalSmall size="small" /><Text size="14px" weight={500}>{item.question}</Text>
                            </Box>
                            {/* <Box direction="row" align="center" justify="start">
                                <StatusCriticalSmall size="small" />
                                <h6 className="heading-title">{item.question}</h6>
                            </Box> */}
                            <div />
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

// MoneyAndYou.propTypes = propTypes;
// MoneyAndYou.defaultProps = defaultProps;
