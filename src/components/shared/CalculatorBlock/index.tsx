/* eslint-disable no-magic-numbers */
import { useState } from 'react';
import {
  Tab, type TabId, TabPanel, Tabs,
} from '@blueprintjs/core';
import { Calculator } from 'components/shared/CalculatorBlock/Calculator';

const CalculatorBlock = () => {
  const [selectedTabId, setSelectedTabId] = useState<TabId>('private');

  const tabs = [{ id: 'private', title: 'Частным лицам' }, { id: 'business', title: 'Для бизнеса', percentage: 20 }];

  const selectedTab = tabs.find((tab) => tab.id === selectedTabId);

  return (
    <section className="section" id="calculator">
      <div className="container">
        <h2 className="heading">
          Рассчитайте условия на калькуляторе
        </h2>

        <Tabs className="calculator__tabs" id="CalculatorTabs" onChange={setSelectedTabId} selectedTabId={selectedTabId}>
          {tabs.map((tab) => (
            <Tab
              key={tab.id}
              className={tab.id === selectedTab.id ? 'calculator__tab active' : 'calculator__tab'}
              id={tab.id}
              title={tab.title}
            />
          ))}
        </Tabs>
        <TabPanel
          id={selectedTabId}
          panel={<Calculator percentage={selectedTab?.percentage} />}
          parentId="CalculatorTabs"
          selectedTabId={selectedTabId}
        />
      </div>
    </section>
  );
};

export default CalculatorBlock;
