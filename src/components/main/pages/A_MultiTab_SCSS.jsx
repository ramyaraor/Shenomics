import React from 'react';
import { Tab, Tabs, TabPanel, TabList } from 'react-tabs';
import { Box } from 'grommet-v2';
import WWWH from './components/0_WWWHAccordian';
import FF from './components/0_FeaturesFactors';
import PageHeader from '../../common/page-header';
import { scss_about, scss_featfact } from '../../../mock_data/data.jsx';

const switch_panel = ["About", "Features & Factors", "Calculator"];

export default function MultiTab_PPF() {
    return (
        <React.Fragment>
            <Box direction="column" gap="large">
                {/* <PageHeader title="Public Provident Fund" subTitle="a Governement Scheme" /> */}
                <PageHeader title="Senior Citizen Savings Scheme" subTitle="a Governement Scheme" />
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
                            about_data={scss_about} />
                    </TabPanel>
                    <TabPanel>
                        <FF featfact_data={scss_featfact}
                            name="Senior Citizens Savings Scheme(SCSS)" />
                    </TabPanel>
                </Tabs>
            </Box>
        </React.Fragment>
    )
}