import React from 'react';
import { Box, Text, Avatar, Heading } from 'grommet-v2';
// import TwoInOne from './Manyin1_Stocks';
import PageHeader from '../../common/page-header';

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

export default function FAQs({ size, colorIndex, className }) {
  return (
    <React.Fragment>
      <Box direction="column" gap="large">
      <PageHeader title="Public Provident Fund" subTitle="a govt scheme"/>
        {/* <TwoInOne /> */}
      </Box>
    </React.Fragment>
  );
}

// FAQS.propTypes = propTypes;
// FAQS.defaultProps = defaultProps;
