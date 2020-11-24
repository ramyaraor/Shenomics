import React from 'react';
// import PropTypes from 'prop-types';
import { List, Box, Text, Avatar } from 'grommet-v2';
// import { grommet } from 'grommet/themes';

// const propTypes = {
//   size: PropTypes.string,
//   colorIndex: PropTypes.string,
//   className: PropTypes.string,
// };

// const defaultProps = {
//   size: 'large',
//   colorIndex: 'dark-4',
//   className: '',
// };

export const data = ['Withdrawals are tax free and do not affect tax liability of the individual.Corpus withdrawn on maturity is also tax free.', 'The interest rate offered on the PPF is not fixed but it is linked to the 10-year government bond yield.', 'Open a PPFaccount in the name of your spouse or child to gain additional tax benefi ts. As per tax laws, if money gifted to a spouse is invested, income from investment is clubbed with that of giver. Since PPF income is tax free, it does not push up tax liability of giver. So one can invest up to Rs 1.5 lakh a year in this tax-free haven.', 'A 15-year tenure does not mean your money is locked up for that long. The 15-year term is from the day of opening the account and the lock-in progressively reduces.', 'PPF interest is compounded annually but the calculation is done every month. The interest is on the lowest balance between the 5th and last day of every month. If you invest before the 5th, the contribution will earn interest for that month too. Otherwise, it’s like an interest-free loan to the government for a month. If you are investing through a cheque, make sure you deposit it at least 3-4 days before the cut-off date. If your bank is lethargic in crediting the amount to your PPF account,', 'Open a PPF account in the name of your spouse or child to gain additional tax benefi ts. As per tax laws, if money gifted to a spouse is invested, income from investment is clubbed with that of giver. Since PPF income is tax free, it does not push up tax liability of giver. So one can invest up to Rs 1.5 lakh a year in this tax-free haven.', 'The bonds have a lock-in period, which depends on the age of the bondholder. It is seven years for regular investors below 60. For those between 60 and 70, it is six years. Between 70 and 80 it is five years and for those above 80 it is only four years.', 'Bonds are not tradeable or transferable. You can’t even take a loan against them. If the bondholder dies, his nominee will have to wait till maturity.There is no limit on the amount that can be invested in these bonds. Bonds will be held in electronic form but there is no need for a demat account.'];

const SerialArray = [];
// Creating an Array
function CreateSerialNumber() { // add second argument
  // const SerialArray = []; // change to array (so that we can store multiple numbers - not just one multiple)
  for (var i = 0; i < data.length; i++) {
    //   if (numbers[i] % number === 0) { // divide by the number
    console.log("value of i", i)
    SerialArray.push(i); // add the current multiple found to the multiples array
    //   }
  }
  console.log("Serial Array has ->", SerialArray)
  // return SerialArray;
}
CreateSerialNumber();
console.log("SerialArray <>", SerialArray);

export default function PointsList({ size, colorIndex, className }) {
  return (
    <React.Fragment>
      { window.innerWidth > 900 ?
        (<Box pad={{ horizontal: "370px" }} responsive margin={{top:"30px"}}>
          {/* <Heading level={3} pad="medium">Here are the Rules</Heading> */}
          {/* <div className="heading"> */}
            {/* <h3 className="heading-title">Here are the Rules</h3> */}
            <Text size="38px" weight="bold">More stuffs to know about PPF</Text>
          {/* </div> */}
          <List
            data={data}
            border={{
              "color": "light-2",
              "side": "horizontal",
              "size": "xsmall"
            }}
            align="center"
            pad={{
              vertical: "01px",
            }}
            background="light-1">
            {(datum, index) => (
              <Box
                key={index}
                direction="row-responsive"
                gap="medium"
                pad="small"
                justify="start"
              >
                  {/* <Box 
                  basis="1/4"
                   > */}
                    {/* <Avatar background="dark-2"> */}
                      {/* <Text size="24px" weight="bold">{index}</Text> */}
                  <Text size="28px" weight="bold">{index}</Text>
                    {/* </Avatar> */}
                  {/* </Box> */}
                  {/* <Box
                  basis="3/4"
                    > */}
                <Text size="14px" wordBreak="break-word" alignSelf="start">{datum}</Text>
                {/* </Box> */}
              </Box>
            )}
          </List>
        </Box>) : (
          <Box pad={{ horizontal: "20px" }} direction="row-responsive" responsive>
            <List
              data={data}
              border={{
                "color": "light-2",
                "side": "horizontal",
                "size": "xsmall"
              }}
              pad={{
                vertical: "01px",
              }}
              background="light-4">
              {(datum, index) => (
                <Box
                  key={index}
                  direction="row"
                  gap="medium"
                  align="center"
                  pad="medium"
                >
                  <Box border={{
                    "color": "status-critical"
                  }}
                    basis="1/4">
                    <Avatar background="dark-2">
                      {index}
                    </Avatar>
                  </Box>
                  <Box border={{
                    "color": "status-critical"
                  }} basis="3/4">
                    <Text workBreak="normal" size="14px">{datum}</Text>
                  </Box>
                </Box>
              )}
            </List>
          </Box>
        )
      }
    </React.Fragment>
  );
}

// PointsList.propTypes = propTypes;
// PointsList.defaultProps = defaultProps;
