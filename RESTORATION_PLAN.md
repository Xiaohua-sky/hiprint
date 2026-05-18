# hiprint 插件还原计划

## 一、还原目标

将 Webpack 打包混淆后的 34 个模块（`hiprint.bundle.js` → `hiprint_unpacked/*.js`）还原为可维护的 **ES6+ 模块化源码**，输出到 `hiprint-xiaohua/src/` 目录下。

### 目标技术栈
- **语言**: ES6+（Class 语法、箭头函数、解构赋值）
- **模块化**: ES Module（`export` / `import`）
- **依赖**: jQuery（$）、JsBarcode、QRCode、jsPDF、html2canvas、canvg、socket.io（保持不变）
- **目录结构**: 按架构分层，文件 1:1 对应原模块

### 命名约定
| 原代码特征 | 推断命名 |
|-----------|---------|
| `var t;` → `this.xxx = t` | 根据赋值目标字段推断参数名 |
| `t.prototype.xxx` | 直接还原为 class 方法 |
| `_instanceof` / `_typeof` | 改为原生 `instanceof` / `typeof` |
| `__extends(t, e)` | 改为 `class A extends B {}` |
| `_WEBPACK_IMPORTED_MODULE_0__` | 改为语义化 import 别名 |

---

## 二、目标目录结构

```
hiprint-xiaohua/
├── src/
│   ├── index.js                    # 入口：统一导出公共 API
│   │
│   ├── core/                       # 核心工具层 (Phase 1)
│   │   ├── event-bus.js            # 原 0.js → hinnn.event
│   │   ├── unit-convert.js         # 原 0.js → hinnn.pt/px/mm
│   │   ├── utils.js                # 原 0.js → throttle/debounce/toUtf8/groupBy/orderBy/dateFormat
│   │   └── guid.js                 # 原 11.js → ID 生成器
│   │
│   ├── dto/                        # 数据传输对象层 (Phase 1)
│   │   ├── paper-html-result.js    # 原 6.js → PaperHtmlResult
│   │   ├── reference-element.js    # 原 8.js → PrintReferenceElement
│   │   └── print-element-entity.js # 原 17.js → PrintElementEntity
│   │
│   ├── config/                     # 配置层 (Phase 2)
│   │   ├── print-config.js         # 原 1.js → HiPrintConfig（所有元素类型配置）
│   │   └── option-base.js          # 原 3.js → PrintElementOption 基类
│   │
│   ├── base/                       # 基类层 (Phase 3)
│   │   ├── print-lib.js            # 原 2.js → HiPrintLib（纸张尺寸、GUID、模板容器）
│   │   └── base-print-element.js   # 原 4.js → BasePrintElement（所有打印元素父类）
│   │
│   ├── elements/                   # 打印元素层 (Phase 4)
│   │   ├── print-element-factory.js # 原 33.js → PrintElementFactory
│   │   ├── print-element-type.js    # 原 33.js → PrintElementType 基类
│   │   ├── text-print-element.js    # 原 33.js → TextPrintElement（含条码/二维码）
│   │   ├── image-print-element.js   # 原 33.js → ImagePrintElement
│   │   ├── long-text-print-element.js # 原 33.js → LongTextPrintElement（分页算法）
│   │   ├── html-print-element.js    # 原 33.js → HtmlPrintElement
│   │   ├── hline-print-element.js   # 原 33.js → HlinePrintElement
│   │   ├── vline-print-element.js   # 原 33.js → VlinePrintElement
│   │   ├── rect-print-element.js    # 原 33.js → RectPrintElement
│   │   └── oval-print-element.js    # 原 33.js → OvalPrintElement
│   │
│   ├── table/                      # 表格系统层 (Phase 5)
│   │   ├── table-cell.js           # 原 5.js → TableCell 基类
│   │   ├── table-cell-editor.js    # 原 5.js → EditorManager / TextEditor
│   │   ├── table-header-editor.js  # 原 5.js → TableHeaderEditor
│   │   ├── table-column.js         # 原 5.js → PrintElementColumn
│   │   ├── table-cell-selector.js  # 原 10.js → TableCellSelector
│   │   ├── table-row.js            # 原 13.js → TableRow
│   │   ├── merge-rect.js           # 原 14.js → 矩形合并工具
│   │   ├── table-excel-helper.js   # 原 7.js → TableExcelHelper（HTML渲染）
│   │   ├── grid-columns-struct.js  # 原 20.js → GridColumnsStructure
│   │   ├── table-column-option.js  # 原 12.js → PrintTableElementOption
│   │   ├── hi-table.js             # 原 16.js → HiTable（表格交互核心）
│   │   ├── table-print-element.js  # 原 15.js → TablePrintElement
│   │   └── table-custom-element.js # 原 33.js → TableCustomPrintElement
│   │
│   ├── options/                    # 属性配置面板层 (Phase 6)
│   │   ├── option-item-manager.js  # 原 9.js → PrintElementOptionItemManager（注册中心）
│   │   ├── option-items/           # 39 个选项控件，按类别分文件
│   │   │   ├── text-options.js     # title/field/testData/fontFamily/fontSize/... 文本相关
│   │   │   ├── style-options.js    # color/borderWidth/borderColor/... 样式相关
│   │   │   ├── layout-options.js   # left/top/width/height/axis/fixed/... 布局相关
│   │   │   ├── table-options.js    # tableBorder/gridColumns/columns/... 表格相关
│   │   │   └── misc-options.js     # formatter/styler/paperNumber/... 其他
│   │   └── option-setting-panel.js # 原 33.js → 选项面板构建器
│   │
│   ├── template/                   # 模板引擎层 (Phase 7)
│   │   ├── paper.js                # 原 33.js → Paper（纸张类）
│   │   ├── print-panel.js          # 原 33.js → PrintPanel（面板类）
│   │   ├── print-template.js       # 原 33.js → PrintTemplate（核心模板类）
│   │   ├── element-type-manager.js # 原 33.js → PrintElementTypeManager
│   │   └── element-type-group.js   # 原 33.js → PrintElementTypeGroup
│   │
│   └── plugins/                    # jQuery 插件层 (Phase 1)
│       ├── hi-draggable.js         # 原 22.js → $.fn.hidraggable
│       ├── hi-droppable.js         # 原 23.js → $.fn.hidroppable
│       ├── hi-reizeable.js         # 原 25.js → $.fn.hireizeable
│       ├── hi-context-menu.js      # 原 32.js → $.fn.hicontextMenu
│       ├── hi-print-parser.js      # 原 24.js → $.fn.hiprintparser
│       └── hi-web-socket.js        # 原 26.js → hiwebSocket
```

---

## 三、分阶段详细任务

### Phase 1: 工具层 + DTO + jQuery 插件（基础依赖，最先完成）

> **目标**: 建立所有模块的底层依赖，使后续还原的模块可以正常 import

| # | 任务 | 源文件 | 目标文件 | 行数 | 复杂度 | 关键还原点 |
|---|------|--------|---------|------|--------|-----------|
| 1.0 | 创建目录结构 | — | 全部 `src/` 目录 | — | ★ | 按目标结构创建所有文件夹 |
| 1.1 | 还原事件总线 | 0.js (L4-44) | `core/event-bus.js` | ~40 | ★★ | `hinnn.event.on/off/trigger/clear/getId/getNameWithId` |
| 1.2 | 还原单位转换 | 0.js (L63-99) | `core/unit-convert.js` | ~40 | ★★ | `pt↔px↔mm` 互转、DPI 动态检测 |
| 1.3 | 还原通用工具函数 | 0.js (L45-62, L101-277) | `core/utils.js` | ~180 | ★★ | `throttle/debounce/toUtf8/groupBy/orderBy/dateFormat/form.serialize` |
| 1.4 | 还原 GUID 生成器 | 11.js | `core/guid.js` | ~9 | ★ | 自增 ID + UUID 生成 |
| 1.5 | 还原 PaperHtmlResult | 6.js | `dto/paper-html-result.js` | ~7 | ★ | `{printLine, target, referenceElement}` |
| 1.6 | 还原 ReferenceElement | 8.js | `dto/reference-element.js` | ~16 | ★★ | `isPositionLeftOrRight` 判断逻辑 |
| 1.7 | 还原 PrintElementEntity | 17.js | `dto/print-element-entity.js` | ~7 | ★ | `{tid, options, printElementType}` |
| 1.8 | 还原 hidraggable 插件 | 22.js | `plugins/hi-draggable.js` | ~315 | ★★★ | 代理拖拽、轴锁定、revert、moveUnit；**JS→TS类改写**，注意与 hidroppable 联动 |
| 1.9 | 还原 hidroppable 插件 | 23.js | `plugins/hi-droppable.js` | ~66 | ★★ | accept 过滤、onDrop/onDragEnter/onDragLeave |
| 1.10 | 还原 hireizeable 插件 | 25.js | `plugins/hi-reizeable.js` | ~365 | ★★★ | 8方向缩放、minResize、showPoints 配置 |
| 1.11 | 还原 hicontextMenu 插件 | 32.js | `plugins/hi-context-menu.js` | ~96 | ★★ | 多级子菜单、禁用项 |
| 1.12 | 还原 hiprintparser 插件 | 24.js | `plugins/hi-print-parser.js` | ~52 | ★ | `dragLengthC/dragLengthCNum` 拖拽距离取整 |

---

### Phase 2: 配置层

> **目标**: 还原打印元素的默认配置系统和选项基类

| # | 任务 | 源文件 | 目标文件 | 行数 | 复杂度 | 关键还原点 |
|---|------|--------|---------|------|--------|-----------|
| 2.1 | 还原 PrintElementOption 基类 | 3.js | `config/option-base.js` | ~123 | ★★★ | `left/top/width/height` get/set/display、`initSizeByHtml`、`getPrintElementOptionEntity` 序列化 |
| 2.2 | 还原 HiPrintConfig | 1.js | `config/print-config.js` | ~635 | ★★★ | 9种元素类型配置字典：`text/image/longText/table/tableCustom/hline/vline/rect/oval/html` 各自 `supportOptions[]` 和 `default{}`，单例模式，`window.HIPRINT_CONFIG` 全局覆盖 |

---

### Phase 3: 基类层

> **目标**: 还原全局管理类和所有打印元素的抽象父类

| # | 任务 | 源文件 | 目标文件 | 行数 | 复杂度 | 关键还原点 |
|---|------|--------|---------|------|--------|-----------|
| 3.1 | 还原 HiPrintLib | 2.js | `base/print-lib.js` | ~137 | ★★★ | 单例模式、A1-A8/B1-B8 纸张尺寸常量、`guid()`、`imageToBase64`、`dragLengthCNum`、`printTemplateContainer` 管理 |
| 3.2 | 还原 BasePrintElement | 4.js | `base/base-print-element.js` | ~503 | ★★★★★ | **最关键的基类**：`design()` 拖拽+缩放绑定、`getHtml/getHtml2` 分页 HTML 生成、`css()` 样式应用、`getData/getFormatter/getStyler`、`showInPage` 奇偶页判断、`createLineOfPosition` 参考线、`bingKeyboardMoveEvent` 键盘移动、`inRect/multipleSelect` 多选 |

---

### Phase 4: 打印元素层（非表格）

> **目标**: 还原所有非表格的打印元素子类 + 元素类型定义 + 工厂

| # | 任务 | 源文件 | 目标文件 | 行数 | 复杂度 | 关键还原点 |
|---|------|--------|---------|------|--------|-----------|
| 4.1 | 还原 PrintElementType 基类 | 33.js (L99-182) | `elements/print-element-type.js` | ~84 | ★★★ | 字段定义、`createPrintElement`、`getText/getData`、`createTableColumnArray` |
| 4.2 | 还原 TextPrintElement | 33.js (L883-1034) | `elements/text-print-element.js` | ~152 | ★★★★ | 文本渲染、**条形码**（JsBarcode）、**二维码**（QRCode）、`dataType` 日期/布尔格式化 |
| 4.3 | 还原 ImagePrintElement | 33.js (L205-259) | `elements/image-print-element.js` | ~55 | ★★ | 图片 src 更新、只允许se方向缩放 |
| 4.4 | 还原 LongTextPrintElement | 33.js (L589-825) | `elements/long-text-print-element.js` | ~237 | ★★★★★ | **二分搜索分页算法**（`BinarySearch`+`IsPaginationIndex`）、长文本缩进、换行拆分 |
| 4.5 | 还原 HtmlPrintElement | 33.js (L1057-1125) | `elements/html-print-element.js` | ~69 | ★★ | formatter 渲染 HTML 内容 |
| 4.6 | 还原 HlinePrintElement | 33.js (L1199-1223) | `elements/hline-print-element.js` | ~25 | ★ | 水平线，只允许e方向缩放 |
| 4.7 | 还原 VlinePrintElement | 33.js (L1149-1176) | `elements/vline-print-element.js` | ~28 | ★ | 竖直线，只允许s方向缩放 |
| 4.8 | 还原 RectPrintElement | 33.js (L1246-1270) | `elements/rect-print-element.js` | ~25 | ★ | 矩形框 |
| 4.9 | 还原 OvalPrintElement | 33.js (L1293-1317) | `elements/oval-print-element.js` | ~25 | ★ | 椭圆（border-radius:50%） |
| 4.10 | 还原 PrintElementFactory | 33.js (L1318-1344) | `elements/print-element-factory.js` | ~27 | ★★ | 根据 type 字段创建对应的打印元素实例 |

---

### Phase 5: 表格系统层（最复杂子系统）

> **目标**: 还原整个表格编辑和渲染系统

| # | 任务 | 源文件 | 目标文件 | 行数 | 复杂度 | 关键还原点 |
|---|------|--------|---------|------|--------|-----------|
| 5.1 | 还原 TableCell 基类 | 5.js (L132-240) | `table/table-cell.js` | ~109 | ★★★★ | `isXYinCell`、`isOverlap`、`isInRect` 碰撞检测、`beginEdit/endEdit`、行列span |
| 5.2 | 还原 TextEditor + EditorManager | 5.js (L1-49) | `table/table-cell-editor.js` | ~49 | ★★ | 单例编辑器管理器、行内文本编辑 |
| 5.3 | 还原 TableHeaderEditor | 5.js (L50-115) | `table/table-header-editor.js` | ~66 | ★★★ | 表头双击编辑、title#field 格式解析 |
| 5.4 | 还原 PrintElementColumn | 5.js (L262-288) | `table/table-column.js` | ~27 | ★★★ | 继承 TableCell，含 width/title/field/fixed/rowspan/colspan/align/formatter/styler |
| 5.5 | 还原 TableCellSelector | 10.js | `table/table-cell-selector.js` | ~107 | ★★★★ | 单选/多选/框选逻辑、`selectByRect` 递归合并 |
| 5.6 | 还原 mergeRect | 14.js + 19.js | `table/merge-rect.js` | ~28 | ★★ | 矩形合并算法、列结构重组容器 |
| 5.7 | 还原 TableRow | 13.js | `table/table-row.js` | ~75 | ★★★ | 行内单元格插入/删除 `insertToTargetCellLeft/Right`、`removeCell` |
| 5.8 | 还原 TableExcelHelper | 7.js | `table/table-excel-helper.js` | ~289 | ★★★★ | `createTableHead`（多层表头）、`createTableRow/createRowTarget`、列宽自动分配、`reconsitutionTableColumnTree` 列树重组 |
| 5.9 | 还原 GridColumnsStructure | 20.js + 18.js | `table/grid-columns-struct.js` | ~56 | ★★ | 多栏布局结构 `gridColumns` + `getByIndex` |
| 5.10 | 还原 TableColumnOption | 12.js | `table/table-column-option.js` | ~108 | ★★★ | 表格选项扩展，含 columns 序列化 |
| 5.11 | 还原 HiTable | 16.js | `table/hi-table.js` | ~819 | ★★★★★ | **表格交互核心**：插入/删除行、插入/删除列、合并/拆分单元格、列宽拖拽手柄(TableResizer)、右键菜单集成、单元格网格计算 |
| 5.12 | 还原 TablePrintElement | 15.js | `table/table-print-element.js` | ~473 | ★★★★★ | **表格打印核心**：分页截断算法(`getRowsInSpecificHeight`)、多栏布局、表脚重复(`tableFooterRepeat`)、自动补全行、Hitable 集成、列属性编辑 |
| 5.13 | 还原 TableCustomPrintElement | 33.js (L1468-1766) | `table/table-custom-element.js` | ~299 | ★★★★ | 自定义表格（无预设列），设计态表格结构编辑 |

---

### Phase 6: 属性配置面板层

> **目标**: 还原右侧属性面板的 39 个选项控件

| # | 任务 | 源文件 | 目标文件 | 行数 | 复杂度 | 关键还原点 |
|---|------|--------|---------|------|--------|-----------|
| 6.1 | 还原 OptionItemManager | 9.js (L2300-2344) | `options/option-item-manager.js` | ~45 | ★★ | 单例注册中心 `registerItem/getItem/init` |
| 6.2 | 还原文本类选项 | 9.js (L1-1200, 部分) | `options/option-items/text-options.js` | ~400 | ★★★ | `title/field/testData/fontFamily/fontSize/fontWeight/letterSpacing/textAlign/hideTitle/textType/barcodeMode/dataType/longTextIndent/leftSpaceRemoved` 共 ~14 个控件 |
| 6.3 | 还原样式类选项 | 9.js (L1200-1800, 部分) | `options/option-items/style-options.js` | ~350 | ★★★ | `color/textDecoration/lineHeight/borderWidth/borderColor/borderStyle/borderLeft/Top/Right/Bottom/contentPaddingLeft/Top/Right/Bottom/backgroundColor/textContentVerticalAlign` 共 ~17 个控件 |
| 6.4 | 还原布局类选项 | 9.js (L1800-2200, 部分) | `options/option-items/layout-options.js` | ~250 | ★★ | `showInPage/unShowInPage/fixed/axis/transform/optionsGroup` 共 ~6 个控件 |
| 6.5 | 还原表格类选项 | 9.js (各段散布) | `options/option-items/table-options.js` | ~300 | ★★★ | `tableBorder/tableHeaderBorder/tableHeaderCellBorder/tableHeaderRowHeight/tableHeaderFontSize/tableHeaderFontWeight/tableHeaderBackground/tableBodyRowHeight/tableBodyRowBorder/tableBodyCellBorder/gridColumns/gridColumnsGutter/columns/autoCompletion/tableFooterRepeat` 共 ~15 个控件 |
| 6.6 | 还原其他选项 | 9.js (各段散布) | `options/option-items/misc-options.js` | ~300 | ★★ | `formatter/styler/footerFormatter/gridColumnsFooterFormatter/rowStyler/src/paperNumberFormat/paperNumberDisabled/panelPaperRule/firstPaperFooter/lastPaperFooter/evenPaperFooter/oddPaperFooter/lHeight/topOffset/leftOffset/orient/fontFamily(template级)/align/vAlign/halign/styler2/formatter2/paddingLeft/paddingRight` 共 ~24 个控件 |
| 6.7 | 还原属性面板构建器 | 33.js (L2540-2666) | `options/option-setting-panel.js` | ~127 | ★★★ | `buildSetting` 逐个元素渲染面板、`buildSettingByCustomOptions` 自定义选项、提交/删除按钮 |

---

### Phase 7: 模板引擎层

> **目标**: 还原最核心的打印模板、面板、纸张管理类

| # | 任务 | 源文件 | 目标文件 | 行数 | 复杂度 | 关键还原点 |
|---|------|--------|---------|------|--------|-----------|
| 7.1 | 还原 Paper（纸张类） | 33.js (L300-565) | `template/paper.js` | ~266 | ★★★★ | `createHeaderLine/createFooterLine` 页眉页脚拖拽线、`createPaperNumber` 页码、标尺、`dragHeadLineOrFootLine`、`resize`、`getPaperFooter` 奇偶首页尾页逻辑 |
| 7.2 | 还原 PrintPanel（面板类） | 33.js (L1983-2524) | `template/print-panel.js` | ~542 | ★★★★★ | **核心类之一**：`design()` 设计态初始化、`getHtml()` 打印态 HTML 生成（含跨元素分页协调）、`droppablePaper` 拖放接收、`initPrintElements` 元素初始化、`fillPaperHeaderAndFooter` 页眉页脚填充、`bindBatchMoveElement` 框选批量移动、各 `addPrint*` 方法 |
| 7.3 | 还原 PrintElementTypeManager | 33.js (L1855-1907) | `template/element-type-manager.js` | ~53 | ★★★ | `build` 构建左侧元素面板、`enableDrag` 拖拽代理、`getElementType/getElementTypeGroups` |
| 7.4 | 还原 PrintElementTypeGroup | 33.js (L1908-1917) | `template/element-type-group.js` | ~10 | ★ | 元素类型分组容器 |
| 7.5 | 还原 PrintTemplate（模板类） | 33.js (L2705-3157) | `template/print-template.js` | ~453 | ★★★★★ | **最核心类**：`design()` 模板设计入口、`getHtml/getSimpleHtml/getJointHtml` 多模板联合、`print/print2` 打印（浏览器+客户端）、`toPdf` PDF导出、`setPaper/rotatePaper` 纸张设置、`addPrintPanel/deletePanel/selectPanel` 面板管理、`getJson/getJsonTid` 序列化、`autoSave` localStorage 自动保存、`svg2canvas/loadAllImages/transformImg` 图片处理 |
| 7.6 | 还原入口文件 | 33.js (L1-28, L3158-3195) + index.js | `src/index.js` | ~70 | ★★★ | 导出 `print/print2/getHtml/init/PrintTemplate/PrintElementTypeManager/PrintElementTypeGroup`，`$(document).ready` webSocket 启动 |

---

## 四、依赖关系图

```
                    src/index.js
                         │
          ┌──────────────┼──────────────┐
          ▼              ▼              ▼
   Phase 7:          Phase 6:       Phase 4.10:
   PrintTemplate     Options        PrintElementFactory
   PrintPanel        Panel               │
   Paper                    ┌────────────┼────────────┐
          │                 ▼            ▼            ▼
          │          Phase 4:      Phase 5.12:   Phase 5.13:
          │          Text/Image/   TablePrint   TableCustom
          │          LongText/     Element      Element
          │          Html/Line/
          │          Rect/Oval
          │                 │            │
          └─────────────────┼────────────┘
                            ▼
                    Phase 3:
                    BasePrintElement
                    HiPrintLib
                            │
              ┌─────────────┼─────────────┐
              ▼             ▼             ▼
        Phase 5:        Phase 2:       Phase 1:
        TableCell       PrintConfig    EventBus
        HiTable         OptionBase     Utils
        TableHelper                    Plugins
        (15 个子模块)                   DTOs
```

**还原顺序必须严格按 Phase 1 → 2 → 3 → 4/5/6 → 7 执行**，因为后续阶段依赖前一阶段的 export。

Phase 4、5、6 可以部分并行（它们都只依赖 Phase 1-3），但由于 Phase 6 的选项面板引用了 Phase 4 的元素类型配置，建议 Phase 4 和 5 完成后，再做 Phase 6。

---

## 五、每个源文件的还原操作规范

### 通用步骤
1. **读取源文件** → 完整理解类/函数/DTD 结构
2. **识别参数名** → 根据 `this.xxx = t` 赋值推断参数语义（例如 `this.left = t` → 参数为 `left`）
3. **去除 webpack 残留**：删除 `_WEBPACK_IMPORTED_MODULE_X__` 前缀、`_typeof`/`_instanceof` 辅助函数、`__extends` 继承包装
4. **ES5→ES6 转换**：
   - `function t() {}` + `t.prototype.method = function(){}` → `class Xxx { method(){} }`
   - `__extends(A, B)` → `class A extends B {}`
   - `var that = this` → 箭头函数
5. **写目标文件** → 添加 JSDoc 注释
6. **验证对照** → 逐行确认逻辑未被改动

### 注释规范
- 每个文件顶部：`/** 源模块: 原 xx.js → 功能描述 */`
- 每个类/方法：JSDoc `@param/@returns/@description`
- 复杂算法（二分搜索、分页截断、碰撞检测）：行内中文注释解释逻辑
- 保留原始 `hinnn.com` 版权声明

---

## 六、验证方式

| 阶段 | 验证方法 |
|------|---------|
| Phase 1 | 单元测试：事件触发、单位转换精度、GUID 唯一性 |
| Phase 2 | 结构验证：配置字段完整性对比原 1.js |
| Phase 3 | 集成验证：`new BasePrintElement()` 不报错，继承链正确 |
| Phase 4-5 | 对比验证：同一数据输入，新旧代码输出的 HTML 结构一致 |
| Phase 6 | UI 对比：属性面板渲染控件数量和类型一致 |
| Phase 7 | **最终集成测试**：`new PrintTemplate({...}).design('#container')` 完整运行，打印预览与原始 bundle 行为一致 |

---

## 七、总工作量预估

| 阶段 | 文件数 | 总行数 | 复杂度 | 优先级 |
|------|--------|--------|--------|--------|
| Phase 1 | 8 模块 | ~700 行 | ★★ | 🔴 最高 |
| Phase 2 | 2 模块 | ~760 行 | ★★★ | 🔴 最高 |
| Phase 3 | 2 模块 | ~640 行 | ★★★★ | 🔴 最高 |
| Phase 4 | 10 模块 | ~730 行 | ★★★ | 🟡 高 |
| Phase 5 | 13 模块 | ~2560 行 | ★★★★★ | 🟡 高 |
| Phase 6 | 7 模块 | ~1670 行 | ★★★ | 🟢 中 |
| Phase 7 | 6 模块 | ~1400 行 | ★★★★★ | 🟢 中 |
| **总计** | **48 模块** | **~8460 行** | — | — |

---

## 八、风险与注意事项

1. **eval 动态代码**：`4.js` 中 `getFormatter/getStyler` 使用了 `eval(s)` 执行字符串函数体，这是原始设计的安全隐患，还原时需标记但不修改逻辑
2. **全局变量污染**：原插件大量使用 `window.hinnn`、`window.hiwebSocket`、`window.hiLocalStorage`，还原后需保持兼容
3. **jQuery 耦合**：所有 DOM 操作强依赖 jQuery，暂不修改（否则工作量翻倍）
4. **缺失模块 21.js**：bundle.json 中 entry id 指向 21.js（即 index.js），但 index.js 仅 1 行，实际入口逻辑在 33.js，不影响还原
5. **27-31.js 为 webpack style-loader**：不需要还原，样式已通过 `hiprint.config.js` 中的 CSS 内联处理
