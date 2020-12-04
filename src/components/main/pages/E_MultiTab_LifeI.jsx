import React from 'react';
import { Tab, Tabs, TabPanel, TabList } from 'react-tabs';
import { Box } from 'grommet-v2';
import PageHeader from '../../common/page-header';
import WWWH from './components/0_WWWHAccordian';
import { lifei_about, lifei_FeatFact, lifei_types } from '../../../mock_data/data.jsx';
import FF from './components/0_FeaturesFactors';

const switch_panel = ["About", "Features & Factors", "Types"];

export default function MultiTab_Lifei() {
    return (
        <React.Fragment>
            <Box direction="column" gap="large">
                <PageHeader title="Life Insurance Policy" subTitle="a insurance need for all" />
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
                            about_data={lifei_about} />
                    </TabPanel>
                    <TabPanel>
                        <FF featfact_data={lifei_FeatFact}
                            name="Life Insurance Policy" />
                    </TabPanel>
                    <TabPanel>
                        <FF featfact_data={lifei_types}
                            name="Life Insurance Policy" />
                    </TabPanel>
                </Tabs>
            </Box>
        </React.Fragment>
    )
}