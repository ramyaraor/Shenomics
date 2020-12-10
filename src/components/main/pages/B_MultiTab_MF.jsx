import React from 'react';
import { Tab, Tabs, TabPanel, TabList } from 'react-tabs';
import { Box } from 'grommet-v2';
import PageHeader from '../../common/page-header';
import WWWH from './components/0_WWWHAccordian';
import { mutualfunds_about, mutualfunds_categories_1, mutualfunds_categories_2 } from '../../../mock_data/data.jsx';
import MF_Calculator from './calculators/MF_Calculator';
import PageNotFound from '../pages/404';

const switch_panel = ["About", "Types of Mutual Funds", "Calculator"];

export default function MultiTab_MF() {
    return (
        <React.Fragment>
            <Box direction="column" gap="large">
                {/* <PageHeader title="Public Provident Fund" subTitle="a Governement Scheme" /> */}
                <PageHeader title="Mutual Funds" subTitle="a good investment" />
                <Tabs selectedTabClassName="show">
                    <TabList className="nav nav-pills nav-border-anim nav-big justify-content-center mb-3">
                        {
                            switch_panel.length > 0 && switch_panel.map((item) =>
                                <Tab className="nav-item">
                                    <span className="nav-link">{item}</span>
                                </Tab>
                            )
                        }
                    </TabList>
                    <TabPanel>
                        <WWWH
                            about_data={mutualfunds_about} />
                    </TabPanel>
                    <TabPanel>
                        <PageNotFound />
                    </TabPanel>
                    <TabPanel>
                        {/* <Categories 
                            Categories_data={mutualfunds_categories_1} /> */}
							 <MF_Calculator headerdisplay={false} />
                    </TabPanel>
                </Tabs>
            </Box>
        </React.Fragment>
    )
}