# 素材审核工作台

## 功能目标

让审核同学在一个工作台里完成素材查看、差异确认和审批动作，减少窗口切换。

## 本次改动

- 队列中增加优先级和风险标签。
- 预览区支持查看本次修改摘要。
- 右侧审批面板提供快速意见模板和 SLA 提醒。

## 原型预览

<PrototypeCanvas
  title="素材审核工作台 · Sprint 06"
  path="/prototypes/nebula/sprint-06/review-workbench.html"
  source-key="nebula/sprint-06/review-workbench.html"
  :annotations="[
    {
      id: 'queue',
      title: '审核队列',
      description: '审核任务按优先级和风险标签排序，先处理高风险素材。',
      selector: '.js-review-queue'
    },
    {
      id: 'preview',
      title: '差异预览区',
      description: '中间区域强化本次修改摘要，让审核同学在大图旁边直接看到改动内容。',
      selector: '.js-preview-stage'
    },
    {
      id: 'panel',
      title: '审批侧栏',
      description: '意见模板、风险确认和 SLA 提醒集中在右侧，减少审批时来回查找。',
      selector: '.js-review-panel'
    }
  ]"
/>

## 验收关注点

- 优先级标签是否足够清晰，能否直接支持排队决策。
- 修改摘要和主预览是否能在同屏内完成阅读。
- 审批动作是否符合当前审核流程。
