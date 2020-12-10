import React from 'react';
import { Tab, Tabs, TabPanel, TabList } from 'react-tabs';
import { Box } from 'grommet-v2';
import PageHeader from '../../common/page-header';
import WWWH from './components/0_WWWHAccordian';
import { motori_about, motori_FeatFact, motori_types } from '../../../mock_data/data.jsx';
import Types from './components/0_Types';
import FF from './components/0_FeaturesFactors';

const switch_panel = ["About", "Features & Factors", "Types"];

export default function MultiTab_MotorI() {
    return (
        <React.Fragment>
            <Box direction="column" gap="large">
                <PageHeader title="Motor Insurance" subTitle="a must need vehicle insurance" />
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
                            about_data={motori_about} />
                    </TabPanel>
                    <TabPanel>
                        <FF featfact_data={motori_FeatFact}
                            feat_name="Features and Benefits of Motor Insurance Policy"/>
                    </TabPanel>
                    <TabPanel>
                        <Types types_data={motori_types}
                            name="Motor Insurance Policy" />
                    </TabPanel>
                </Tabs>
            </Box>
        </React.Fragment>
    )
}