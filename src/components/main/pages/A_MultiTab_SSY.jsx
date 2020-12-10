import React from 'react';
import { Tab, Tabs, TabPanel, TabList } from 'react-tabs';
import { Box } from 'grommet-v2';
import PageHeader from '../../common/page-header';
import WWWH from './components/0_WWWHAccordian';
import FF from './components/0_FeaturesFactors';
import { ssy_about, ssy_featfact } from '../../../mock_data/data.jsx';
import SSY_Calculator from './calculators/SSY_Calculator';

const switch_panel = ["About", "Features & Factors", "Calculate"];

export default function MultiTab_SSY() {
    return (
        <React.Fragment>
            <Box direction="column" gap="large">
                <PageHeader title="Sukanya Samriddhi Yojana " subTitle="a Government Scheme" />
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
                            about_data={ssy_about} />
                    </TabPanel>
                    <TabPanel>
                        <FF featfact_data={ssy_featfact}
                            feat_name="Features and Benefits of Sukanya Samriddhi Yojana(SSY)"
                            fact_name="Factors to consider before buying SSY" />
                    </TabPanel>
                    <TabPanel>
                        <SSY_Calculator headerdisplay={false} />
                    </TabPanel>
                </Tabs>
            </Box>
        </React.Fragment>
    )
}