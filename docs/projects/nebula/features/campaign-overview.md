# 投放概览增强

## 功能目标

让运营在概览页内完成大部分筛查动作，不需要先导出表格再比对异常。

## 本次改动

- 新增渠道、计划状态和责任人复合筛选。
- 在列表上方补充异常投放洞察摘要。
- 增加右侧快捷处理面板，承接批量暂停和指派动作。

## 原型预览

<PrototypeCanvas
  title="投放概览页 · Sprint 06"
  path="/prototypes/nebula/sprint-06/campaign-overview.html"
  source-key="nebula/sprint-06/campaign-overview.html"
  :annotations="[
    {
      id: 'filter-bar',
      title: '复合筛选条',
      description: '把渠道、状态和责任人前置到页面顶部，运营可以直接组合筛选，不用先打开抽屉。',
      selector: '.js-filter-bar'
    },
    {
      id: 'insight-strip',
      title: '异常洞察摘要',
      description: '把预算消耗异常、低转化和待处理计划汇总在同一行，先看结果，再看明细。',
      selector: '.js-insight-strip'
    },
    {
      id: 'ops-rail',
      title: '快捷处理面板',
      description: '选中计划后，右侧面板直接给出暂停、指派和备注入口，减少反复跳页。',
      selector: '.js-ops-rail'
    }
  ]"
/>

## 验收关注点

- 筛选项是否覆盖运营最常用的组合条件。
- 洞察摘要里的指标是否足够支撑“先判断再处理”。
- 批量操作入口是否会对列表阅读造成干扰。
