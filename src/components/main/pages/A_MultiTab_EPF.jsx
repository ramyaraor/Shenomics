import React from 'react';
import { Tab, Tabs, TabPanel, TabList } from 'react-tabs';
import { Box } from 'grommet-v2';
import PageHeader from '../../common/page-header';
import WWWH from './components/0_WWWHAccordian';
import FF from './components/0_FeaturesFactors';
import PPFCalc from './ppf-calc';
import { epf_about, epf_FeatFact } from '../../../mock_data/data.jsx';

const switch_panel = ["About", "Working of EPF", "Features & Factors", "Calculate", "Withdrawal"];

export default function MultiTab_EPF() {
    return (
        <React.Fragment>
            <Box direction="column" gap="large">
                <PageHeader title="Employee Provident Fund" subTitle="a Governement Scheme" />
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
                            about_data={epf_about} />
                    </TabPanel>

                    <TabPanel>
                    </TabPanel>

                    <TabPanel>
                        <FF featfact_data={epf_FeatFact}
                            name="Employee Provident Fund(PPF)" />
                    </TabPanel>
                    <TabPanel>
                        <PPFCalc />
                    </TabPanel>

                    <TabPanel>
                    </TabPanel>
                </Tabs>
            </Box>
        </React.Fragment>
    )
}