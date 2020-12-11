import React from 'react';
import { Tab, Tabs, TabPanel, TabList } from 'react-tabs';
import { Box } from 'grommet-v2';
import PageHeader from '../../common/page-header';
import WWWH from './components/0_WWWHAccordian';
import { cbse_about } from '../../../mock_data/data.jsx';

const switch_panel = ["About"];

export default function MultiTab_CBSEs() {
    return (
        <React.Fragment>
            <Box direction="column" gap="large">
                <PageHeader title="CBSE Single Girl Child Scholarship" subTitle="Scheme offered for a Young Girl Child " />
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
                            about_data={cbse_about} />
                    </TabPanel>
                </Tabs>
            </Box>
        </React.Fragment>
    )
}