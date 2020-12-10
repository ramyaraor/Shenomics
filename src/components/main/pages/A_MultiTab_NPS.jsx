import React from 'react';
import { Tab, Tabs, TabPanel, TabList } from 'react-tabs';
import { Box } from 'grommet-v2';
import PageHeader from '../../common/page-header';
import WWWH from './components/0_WWWHAccordian';
import { nps_about, nps_featfact } from '../../../mock_data/data.jsx';
import FF from './components/0_FeaturesFactors';
import NPS_Calculator from './calculators/NPS_Calculator';

const switch_panel = ["About", "Features & Factors", "Calculate"];

export default function MultiTab_NPS() {
    return (
        <React.Fragment>
            <Box direction="column" gap="large">
                {/* <PageHeader title="Public Provident Fund" subTitle="a Governement Scheme" /> */}
                <PageHeader title="National Pension Scheme" subTitle="a Government Scheme" />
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
                            about_data={nps_about} />
                    </TabPanel>
                    <TabPanel>
                        <FF featfact_data={nps_featfact}
                            feat_name="Features and Benefits of National Pension Scheme(NPS)"
                            fact_name="Factors to consider before buying NPS" />
                    </TabPanel>
                    <TabPanel>
                        <NPS_Calculator headerdisplay={false}/>
                    </TabPanel>

                </Tabs>
            </Box>
        </React.Fragment>
    )
}