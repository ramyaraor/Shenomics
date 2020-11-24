import React, { useEffect, useRef, useState } from 'react';
import { Box, Drop, Grommet, Text, Grid, Heading, Avatar } from 'grommet-v2';
import { Diamond } from 'grommet-icons';

const data = [
  {
  title: "Equity Funds",
  sub_title: "Based on the time period during which they are operational, they are classified into three types",
  }
];

const test_data = [
  {
    info: 'Open-ended funds',
    details: 'These are open for investment round the year. Essentially, one can buy or sell units of mutual funds at any time.',
  },
  {
    info: 'Close-ended funds',
    details: 'These are open for investment for a limited period of time during which investors need to purchase the units. In order to provide liquidity, these units are then traded on stock exchange for the investors to redeem.',
  },
  {
    info: 'Interval funds',
    details: 'They are a combination of open-ended and closed-ended funds. They are not traded on the stock exchange as they open periodically for investors to buy back. The period when they are open-ended is called transaction period.',
  }
];



// const test = [{
//   category: "Equityfunds",
//   sub_category:
//   {
//     "Sector-specific funds":
//     {
//       details: "These are mutual funds that invest in a specific sector. These can be sectors like infrastructure, banking, mining, etc. or specific segments like mid-cap, small-cap or large-cap segments. They are suitable for investors having a high risIndex funds are ideal for investors who want to invest in equity mutual funds but at the same time dont want to depend on the fund manager. An index mutual fund follows the same strategy as the index it is based on.k appetite and have the potential to give high returns",
//       note: "here is the note",
//     }
//     ,
//     "Index funds":
//       { details: "Index funds are ideal for investors who want to invest in equity mutual funds but at the same time don't want to depend on the fund manager. An index mutual fund follows the same strategy as the index it is based on." },
//     "Tax saving funds":
//       { details: "These funds offer tax benefits to investors. They invest in equities and are also called Equity Linked Saving Schemes (ELSS). These type of schemes have a 3 year lock-in period. The investments in the scheme are eligible for tax deduction u/s 80C of the Income-Tax Act, 1961" },
//   },
// }];

export default function SimpleDrop() {
  const targetRef = useRef();

  const [, setShowDrop] = useState(false);
  useEffect(() => {
    setShowDrop(true);
  }, []);

  return (
    <React.Fragment>
      <Box background="light-1" border>
        <Grid
          fill
          columns={['20%', '60%', '20%']}
          gap="medium"
          areas={[
            ['col1', 'col2', 'col3'],
          ]}
        >
          <Box gridArea="col1" pad="small" background="light-5" />
          <Box gridArea="col2" background="light-3">
            <Text size="36px" weight="bold" style={{ textDecoration: "underline" }}>{data[0].title}</Text>
            <Text size="20px" weight="600">{data[0].sub_title}</Text>
            {/* one sub category */}
            {test_data.map((item, index) => (
              <Box pad={{ bottom: "25px", left: "25px" }} gap="xsmall">
                <Box direction="row" align="center" gap="small">
                  <Avatar round="30%" size="30px" background="dark-2">{index + 1}</Avatar>
                  <Text size="30px" weight="600">{item.info}</Text>
                  </Box>
                <Box elevation="small" background="light-1" pad="xsmall">
                  <Text size="15px" wordBreak="break-word">{item.details}</Text>
                  </Box>
              </Box>))
            }
            {/* one sub category end*/}
            {/* <Box pad={{ bottom: "25px", left: "25px" }} gap="xsmall">
              <Box direction="row" align="center" gap="small"><Avatar round="30%" size="30px" background="dark-2">2</Avatar><Text size="30px" weight="600">Index funds</Text></Box>
              <Box elevation="small" background="light-1" pad="xsmall"><Text size="15px" wordBreak="break-word"> Index funds are ideal for investors who want to invest in equity mutual funds but at the same time don't want to depend on the fund manager. An index mutual fund follows the same strategy as the index it is based on.</Text></Box>
            </Box>
            <Box pad={{ bottom: "25px", left: "25px" }} gap="xsmall">
              <Box direction="row" align="center" gap="xsmall"><Avatar round="30%" size="30px" background="dark-2">3</Avatar><Text size="30px" weight="600">Tax saving funds</Text></Box>
              <Box elevation="small" background="light-1" pad="xsmall"><Text size="15px" wordBreak="break-word">These funds offer tax benefits to investors. They invest in equities and are also called Equity Linked Saving Schemes (ELSS). These type of schemes have a 3 year lock-in period. The investments in the scheme are eligible for tax deduction u/s 80C of the Income-Tax Act, 1961</Text></Box>
            </Box> */}
          </Box>
          <Box gridArea="col3" pad="small" background="light-5" />
        </Grid>
      </Box>
    </React.Fragment>
  );
};

export const Simple = () => <SimpleDrop />;
Simple.story = {
  parameters: {
    chromatic: { disable: true },
  },
};