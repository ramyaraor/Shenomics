import React from 'react';
import { Tab, Tabs, TabPanel, TabList } from 'react-tabs';
import { Box } from 'grommet-v2';
import PageHeader from '../../common/page-header';
import WWWH from './components/0_WWWHAccordian';
import FF from './components/0_FeaturesFactors';
import Types from './components/0_Types';
import { traveli_about, traveli_FeatFact, traveli_types } from '../../../mock_data/data.jsx';

const switch_panel = ["About", "Features & Factors", "Types"];

export default function MultiTab_HealthI() {
    return (
        <React.Fragment>
            <Box direction="column" gap="large">
                <PageHeader title="Travel Insurance" subTitle="your travel buddy" />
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
                            about_data={traveli_about} />
                    </TabPanel>
                    <TabPanel>
                        <FF featfact_data={traveli_FeatFact}
                            feat_name="Features and Benefits of Travel Insurance" />
                    </TabPanel>
                    <TabPanel>
                        <Types types_data={traveli_types}
                            name="Travel Insurance" />
                    </TabPanel>
                </Tabs>
            </Box>
        </React.Fragment>
    )
}