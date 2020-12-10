import React from 'react';
import { Tab, Tabs, TabPanel, TabList } from 'react-tabs';
import { Box } from 'grommet-v2';
import PageHeader from '../../common/page-header';
import WWWH from './components/0_WWWHAccordian';
import { pomis_about, pomis_FeatFact } from '../../../mock_data/data.jsx';
import FF from './components/0_FeaturesFactors';
import POMIS_Calculator from './calculators/POMIS_Calculator';

const switch_panel = ["About", "Features & Factors", "Calculate"];

export default function MultiTab_POMIS() {
    return (
        <React.Fragment>
            <Box direction="column" gap="large">
                <PageHeader title="Post Office Monthly Income Scheme(POMIS)" subTitle="a Governement Scheme" />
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
                            about_data={pomis_about} />
                    </TabPanel>
                    <TabPanel>
                        <FF featfact_data={pomis_FeatFact}
                            feat_name="Features of Post Office Monthly Income Scheme(POMIS)"
                            feat_name="Factors to consider before buying POMIS" />
                    </TabPanel>
                    <TabPanel>
                        <POMIS_Calculator headerdisplay={false} />
                    </TabPanel>
                </Tabs>
            </Box>
        </React.Fragment>
    )
}