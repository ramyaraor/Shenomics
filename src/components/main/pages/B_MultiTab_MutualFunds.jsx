import React from 'react';
import { Tab, Tabs, TabPanel, TabList } from 'react-tabs';
import Link from 'react-router-dom/Link';
import { Box } from 'grommet-v2';
import PageHeader from './components/1_Header';
import WWWH from './components/0_WWWHAccordian';
import HowDoesItWork from './components/0_HowDoesItWork';
import Prosnsons from './components/0_ProsNCons';
import Abbreviation from './components/0_Abbreviations';
import StockTypes from './components/1.0_StockTypes';
import TradingTypes from './components/1.1_StockTradingTypes';
import OrderTypes from './components/1.2_StockOrderTypes';
import { stocks_about, stocks_prosncons, stocks_abbreviation, stocks__basic_glossary, stocks_tradingtypes, stocks_ordertypes, stocks_types } from '../../../mock_data/data.jsx';
import { scrollToElement } from '../../../utils/utils';

const switch_panel = ["About", "How does it work?", "Types and Classifications", "Abbreviations", "Basic Glossary", "Advanced Glossary"];

export default function MultiTab_Stocks() {
    return (
        <React.Fragment>
            <Box direction="column" gap="large">
                <PageHeader title="Stocks" subTitle="a financial instrument" />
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
                            about_data={stocks_about} />
                         <Prosnsons
                            stocks_prosncons_data={stocks_prosncons} />
                    </TabPanel>
                    <TabPanel>
                        <HowDoesItWork />
                    </TabPanel>
                    <TabPanel>
                        <Box align="center" justify="center">
                            <ul className="menu">
                                <li>
                                    <Link to="#" data-target=".section-stocktypes" onClick={scrollToElement}>Types of Stocks</Link>
                                </li>
                                <li>
                                    <Link to="#" data-target=".section-ordertypes" onClick={scrollToElement}>Types of Stock Orders</Link>
                                </li>
                                <li>
                                    <Link to="#" data-target=".section-tradingtypes" onClick={scrollToElement}>Types of Stock Trading</Link>
                                </li>
                                <li>
                                    <Link to="#" data-target=".section-tradertypes" onClick={scrollToElement}>Types of Stock Traders</Link>
                                </li>
                                <li>
                                    <Link to="#" data-target=".section-brokertypes" onClick={scrollToElement}>Types of Stock Brokers</Link>
                                </li>
                            </ul>
                        </Box>
                        <section className="section-stocktypes">
                            <StockTypes
                                stocks_types_data={stocks_types} />
                        </section>
                        <section className="section-ordertypes">
                            <OrderTypes
                                stocks_types_data={stocks_ordertypes} />
                        </section>
                        <section className="section-tradingtypes">
                            <TradingTypes
                                stocks_types_data={stocks_tradingtypes} />
                        </section>
                    </TabPanel>
                    <TabPanel>
                        <Abbreviation
                            stocks_abbreviation_data={stocks_abbreviation} />
                    </TabPanel>
                    <TabPanel>
                        <Abbreviation
                            stocks_abbreviation_data={stocks__basic_glossary} />
                    </TabPanel>
                </Tabs>
            </Box>
        </React.Fragment>
    )
}