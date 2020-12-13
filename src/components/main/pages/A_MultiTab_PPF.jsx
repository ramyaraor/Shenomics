import React from 'react';
import { Tab, Tabs, TabPanel, TabList } from 'react-tabs';
import { Box } from 'grommet-v2';
import PageHeader from '../../common/page-header';
import WWWH from './components/0_WWWHAccordian';
import FF from './components/0_FeaturesFactors';
import PPFCalc from './ppf-calc';
import { ppf_about, ppf_FeatFact } from '../../../mock_data/data.jsx';

const switch_panel = ["About", "Features & Factors", "Calculate"];

export default function MultiTab_PPF({ about_ppf }) {
    return (
        <React.Fragment>
            <Box direction="column" gap="large">
                {/* <PageHeader title="Public Provident Fund" subTitle="a Governement Scheme" /> */}
                <PageHeader title="Public Provident Fund" subTitle="a Governement Scheme" />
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
                            about_data={ppf_about} />
                    </TabPanel>
                    <TabPanel>
                        <FF featfact_data={ppf_FeatFact}
                            feat_name="Features and Benefits of Public Provident Fund(PPF)"
                            fact_name="Factors to consider before buying PPF" />
                    </TabPanel>
                    <TabPanel>
                        <PPFCalc headerdisplay={false} />
                    </TabPanel>
                </Tabs>
            </Box>
        </React.Fragment>
    )
}