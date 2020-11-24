import React from 'react';
import { Tab, Tabs, TabPanel, TabList } from 'react-tabs';
import Link from 'react-router-dom/Link';
import { Box } from 'grommet-v2';
import PageHeader from '../../common/page-header';
import Connections from '../pages/components/Connections';
import PPFCalc from './ppf-calc';
import { stocks_about, stocks_prosncons, stocks_abbreviation, stocks_glossary, stocks_tradingtypes, stocks_ordertypes, stocks_types } from '../../../mock_data/data.jsx';
import { scrollToElement } from '../../../utils/utils';

const switch_panel = ["About", "Calculator"];

export default function MultiTab_PPF() {
    return (
        <React.Fragment>
            <Box direction="column" gap="large">
                {/* <PageHeader title="Public Provident Fund" subTitle="a Governement Scheme" /> */}
                <PageHeader title="Testing" subTitle="a Governement Scheme" />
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
                        <Connections />  
                    </TabPanel>
                    <TabPanel>
                        < PPFCalc />  
                    </TabPanel>
                </Tabs>
            </Box>
        </React.Fragment>
    )
}