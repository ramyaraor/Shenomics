import React, { useEffect, useRef, useState } from 'react';
import { Box, Drop, Grommet, Text, Grid, Heading, Avatar } from 'grommet-v2';
import { FormNext } from 'grommet-icons';

export default function Categories({ Categories_data }) {
  const targetRef = useRef();

  const [, setShowDrop] = useState(false);
  useEffect(() => {
    setShowDrop(true);
  }, []);

  return (
    <React.Fragment>
      <Box margin="medium">
        <Grid
          fill
          columns={['20%', '60%', '20%']}
          gap="medium"
          areas={[
            ['col1', 'col2', 'col3'],
          ]}
        >
          <Box gridArea="col1" pad="small" background="white" />
          <Box gridArea="col2" background="light-1" pad={{ top: "20px", bottom: "20px" }}>
            <Text size="36px" weight="bold" style={{ textDecoration: "underline" }}>{Categories_data[0].title}</Text>
            <Box direction="row" pad={{ top: "15px", bottom: "20px", left: "20px" }} align="baseline">
              <FormNext size="22px" color="#c96" /><Text size="22px" weight="500">{Categories_data[0].title}</Text>
            </Box>
            {/* one sub category */}
            {Categories_data.map((item, index) => (
              <Box pad={{ bottom: "25px", left: "45px" }} gap="small">
                <Box direction="row" align="center" gap="small">
                  {/* <Avatar round="30%" size="25px" background="dark-3"><strong>{index + 1}</strong></Avatar> */}
                  <Text size="22px" weight="500">{item.title_info} : </Text>
                </Box>

                <Box elevation="small" background="light-1" margin={{ left: "35px", right: "30px" }} pad="small" gap="small" border>
                  <Text size="17px" wordBreak="break-word">{item.title_details}</Text>
                  {item.title_details_steps && item.title_details_steps.map((stepitem, index) => (
                    <Text size="17px" wordBreak="break-word"><FormNext size="22px" color="#c96" />{stepitem}</Text>
                  ))}
                  <Text size="22px" weight="500">{item.titlesub_types_details_info}</Text>
                  {item.sub_types && item.sub_types.map((item) => (
                    <Box pad="small" border elevation="small">
                      <Text size="20px" weight="400"><FormNext size="22px" color="#c96" />{item.sub_title_info}</Text>
                      <Text size="18px" margin={{ left: "80px" }}>{item.sub_title_details}</Text>
                    </Box>
                  ))
                  }
                  {/* done till here  */}
                </Box>
              </Box>))
            }
          </Box>
          <Box gridArea="col3" pad="small" background="white" />
        </Grid>
      </Box>
    </React.Fragment>
  );
};

export const Simple = () => <Categories />;
Simple.story = {
  parameters: {
    chromatic: { disable: true },
  },
};