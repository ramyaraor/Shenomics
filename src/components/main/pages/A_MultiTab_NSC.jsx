import React from 'react';
import { Tab, Tabs, TabPanel, TabList } from 'react-tabs';
import { Box } from 'grommet-v2';
import PageHeader from '../../common/page-header';
import WWWH from './components/0_WWWHAccordian';
import { nsc_about, nsc_FeatFact } from '../../../mock_data/data.jsx';
import FF from './components/0_FeaturesFactors';
import NSC_Calculator from './calculators/NSC_Calculator';

const switch_panel = ["About", "Features & Factors", "Calculate"];

export default function MultiTab_NSC() {
    return (
        <React.Fragment>
            <Box direction="column" gap="large">
                <PageHeader title="National Saving Certificate Scheme" subTitle="a Government Scheme" />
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
                            about_data={nsc_about} />
                    </TabPanel>
                    <TabPanel>
                    <FF featfact_data={nsc_FeatFact}
                            feat_name="Features and Benefits of National Saving Certificate(NSC)" 
                            fact_name="Factors to consider before buying NSC"/>
                    </TabPanel>
                    <TabPanel>
                        <NSC_Calculator headerdisplay={false}/>
                    </TabPanel>
                </Tabs>
            </Box>
        </React.Fragment>
    )
}