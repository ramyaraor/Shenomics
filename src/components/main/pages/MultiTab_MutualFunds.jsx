import React from 'react';
import { Tab, Tabs, TabPanel, TabList } from 'react-tabs';
import Link from 'react-router-dom/Link';
import { Box } from 'grommet-v2';
import PageHeader from '../../common/page-header';
import Categories from '../pages/components/3_Categories';
import Connections from '../pages/components/Connections';
import PPFCalc from './ppf-calc';
import WWWH from './components/0_WhatWhyWhenHow';
import Advantages from './components/4_Advantages';
import { mutualfunds_about, mutualfunds_advantages, mutualfunds_categories_1, mutualfunds_categories_2 } from '../../../mock_data/data.jsx';
import { scrollToElement } from '../../../utils/utils';

const switch_panel = ["About","How does it work?", "Types of Mutual Funds"];

export default function MultiTab_MutualFunds() {
    return (
        <React.Fragment>
            <Box direction="column" gap="large">
                {/* <PageHeader title="Public Provident Fund" subTitle="a Governement Scheme" /> */}
                <PageHeader title="Mutual Funds" subTitle="a good investment" />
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
                            about_data={mutualfunds_about} />
                        <Advantages 
                            about_advantages={mutualfunds_advantages}/>
                    </TabPanel>
                    <TabPanel>
                        
                    </TabPanel>
                    <TabPanel>
                        {/* <Connections /> */}
                        <Categories 
                            Categories_data={mutualfunds_categories_2} />
                    </TabPanel>
                </Tabs>
            </Box>
        </React.Fragment>
    )
}