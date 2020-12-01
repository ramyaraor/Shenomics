import React from 'react';
import { Tab, Tabs, TabPanel, TabList } from 'react-tabs';
import Link from 'react-router-dom/Link';
import { Box } from 'grommet-v2';
import PageHeader from '../../common/page-header';
import WWWH from './components/0_WWWHAccordian';
import FF from './components/0_FeaturesFactors';
import { ssy_about, ssy_featfact } from '../../../mock_data/data.jsx';

const switch_panel = ["About", "Features & Factors", "Calculate"];

export default function MultiTab_SSY() {
    return (
        <React.Fragment>
            <Box direction="column" gap="large">
                {/* <PageHeader title="Public Provident Fund" subTitle="a Governement Scheme" /> */}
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
                            name="Sukanya Samriddhi Yojana(SSY)" />
                    </TabPanel>
                </Tabs>
            </Box>
        </React.Fragment>
    )
}