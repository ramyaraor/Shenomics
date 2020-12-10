import React from 'react';
import { Tab, Tabs, TabPanel, TabList } from 'react-tabs';
import { Box } from 'grommet-v2';
import PageHeader from '../../common/page-header';
import WWWH from './components/0_WWWHAccordian';
import FF from './components/0_FeaturesFactors';
import { elss_about, elss_featfact } from '../../../mock_data/data.jsx';


const switch_panel = ["About", "Features & Factors"];

export default function MultiTab_ELSS() {
    return (
        <React.Fragment>
            <Box direction="column" gap="large">
                {/* <PageHeader title="Public Provident Fund" subTitle="a Governement Scheme" /> */}
                <PageHeader title="Equity Linked Savings Scheme" subTitle="A Tax Saving Scheme" />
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
                            about_data={elss_about} />
                    </TabPanel>
                    <TabPanel>
                        <FF featfact_data={elss_featfact}
                            feat_name="Features of Equity Linked Savings Scheme(ELSS)" 
                            fact_name="Factors to consider before buying ELSS "/>
                    </TabPanel>
                </Tabs>
            </Box>
        </React.Fragment>
    )
}