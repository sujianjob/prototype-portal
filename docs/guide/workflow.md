# 内容组织方式

这个 MVP 的核心原则很简单：文档页面负责“解释”，原型 HTML 负责“展示”。

## 目录约定

```text
docs/
  projects/
    <project-key>/
      index.md
      iterations/
      features/
  prototype-sources/
    <project-key>/
      <iteration-key>/
        <feature>.html
  public/
    prototypes/
      <project-key>/
        <iteration-key>/
          <feature>.html
```

## 新增一个项目

1. 新建 `docs/projects/<project-key>/index.md`。
2. 在 `docs/projects/index.md` 补一个入口。
3. 在 `docs/.vitepress/config.mts` 给这个项目加 sidebar。

## 新增一个迭代

1. 新建 `docs/projects/<project-key>/iterations/<iteration-key>.md`。
2. 在项目总览页补迭代入口。
3. 在迭代页里列清楚当前交付的功能。

## 新增一个功能原型

1. 把原型 HTML 放到 `docs/prototype-sources/<project-key>/<iteration-key>/`，这是站内嵌入渲染使用的源文件。
2. 如果你还想让别人直接打开原始 HTML，再复制一份到 `docs/public/prototypes/<project-key>/<iteration-key>/`。
3. 新建 `docs/projects/<project-key>/features/<feature-key>.md`。
4. 在功能页里用 `PrototypeCanvas` 引入这个 HTML。
5. 用 `source-key` 指向 `prototype-sources` 下的源文件。
6. 用 `annotations` 指定要框选的 CSS 选择器和备注内容。

## 标注规则

- 原型 HTML 尽量给关键模块补稳定 class，例如 `.js-filter-bar`。
- 一个标注只对应一个业务变化点，不要把太多内容塞进同一条说明。
- 功能页先写业务目的，再写改动，再放原型，评审顺序会更自然。
