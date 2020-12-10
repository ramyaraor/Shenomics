import React from 'react';
import { Tab, Tabs, TabPanel, TabList } from 'react-tabs';
import Link from 'react-router-dom/Link';
import { Box } from 'grommet-v2';
import PageHeader from '../../common/page-header';
import WWWH from './components/0_WWWHAccordian';
import { mobilei_about  } from '../../../mock_data/data.jsx';

const switch_panel = ["About", "Features & Factors", "Calculate"];

export default function MultiTab_HealthI() {
    return (
        <React.Fragment>
            <Box direction="column" gap="large">
                {/* <PageHeader title="Public Provident Fund" subTitle="a Governement Scheme" /> */}
                <PageHeader title="How to open a bank account" subTitle="Type: Saving" />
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
                            about_data={mobilei_about} />
                    </TabPanel>
                    <TabPanel>
                    <TabPanel>
                        {/* <FF featfact_data={lifei_FeatFact}
                            name="Life Insurance Policy" /> */}
                    </TabPanel>
                    </TabPanel>
                </Tabs>
            </Box>
        </React.Fragment>
    )
}