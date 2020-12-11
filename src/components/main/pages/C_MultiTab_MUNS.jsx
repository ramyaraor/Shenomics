import React from 'react';
import { Tab, Tabs, TabPanel, TabList } from 'react-tabs';
import { Box } from 'grommet-v2';
import PageHeader from '../../common/page-header';
import WWWH from './components/0_WWWHAccordian';
import { muns_about } from '../../../mock_data/data.jsx';


const switch_panel = ["About"];

export default function MultiTab_MUNS() {
    return (
        <React.Fragment>
            <Box direction="column" gap="large">
                <PageHeader title="Bhartiya Mahila Bank Business Loan" subTitle="helpful for women enterpreneurs" />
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
                        {/* <WWWH
                            about_data={muns_about} /> */}
                    </TabPanel>
                </Tabs>
            </Box>
        </React.Fragment>
    )
}