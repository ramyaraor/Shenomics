import React from 'react';
import { Tab, Tabs, TabPanel, TabList } from 'react-tabs';
import { Box } from 'grommet-v2';
import PageHeader from '../../common/page-header';
import WWWH from './components/0_WWWHAccordian';
import { potd_about, potd_FeatFact } from '../../../mock_data/data.jsx';
import FF from './components/0_FeaturesFactors';
import POTD_Calculator from './calculators/POTD_Calculator';

const switch_panel = ["About", "Features & Factors", "Calculate"];

export default function MultiTab_POTD() {
    return (
        <React.Fragment>
            <Box direction="column" gap="large">
                <PageHeader title="Post Office Term Deposit" subTitle="a Government Scheme" />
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
                            about_data={potd_about} />
                    </TabPanel>
                    <TabPanel>
                        <FF featfact_data={potd_FeatFact}
                            feat_name="Features and Benefits of Post Office Term Deposits" />
                    </TabPanel>
                    <TabPanel>
                        <POTD_Calculator headerdisplay={false} />
                    </TabPanel>
                </Tabs>
            </Box>
        </React.Fragment>
    )
}