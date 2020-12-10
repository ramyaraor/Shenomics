import React from 'react';
import { Tab, Tabs, TabPanel, TabList } from 'react-tabs';
import { Box } from 'grommet-v2';
import PageHeader from '../../common/page-header';
import WWWH from './components/0_WWWHAccordian';
import { pord_about, pord_FeatFact } from '../../../mock_data/data.jsx';
import FF from './components/0_FeaturesFactors';
import PORD_Calculator from './calculators/PORD_Calculator';


const switch_panel = ["About", "Features & Factors", "Calculate"];

export default function MultiTab_PORD() {
    return (
        <React.Fragment>
            <Box direction="column" gap="large">
                <PageHeader title="Post Office Recurring Deposits" subTitle="a Government Scheme" />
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
                            about_data={pord_about} />
                    </TabPanel>
                    <TabPanel>
                        <FF featfact_data={pord_FeatFact}
                            feat_name="Features of Post Office Recurring Deposits" />
                    </TabPanel>
                    <TabPanel>
                        <PORD_Calculator headerdisplay={false} />
                    </TabPanel>
                </Tabs>
            </Box>
        </React.Fragment>
    )
}