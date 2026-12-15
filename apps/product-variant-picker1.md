# 自定义购买选择器1（product-variant-picker1）

::: info 适用范围
**Shopline 应用插件** · 脚本：`product-variant-picker` · 应用块：**自定义购买** · 仓库：shopline-app-script
:::

<div class="ops-callout" role="region" aria-label="运营同学必读">
  <div class="ops-callout__header">
    <span class="ops-callout__eyebrow" aria-hidden="true">👋</span>
    <span class="ops-callout__badge">运营同学看这里</span>
  </div>
  <p class="ops-callout__lead">
    <strong>Shopline 后台怎么装应用、怎么挂到商品页</strong>——请优先打开下方钉钉文档；本页其余章节是<strong>元字段填写</strong>与<strong>折扣对齐</strong>。
  </p>
  <div class="ops-callout__split">
    <p class="ops-callout__hint">与 picker2 共用同一套商品元字段键名；改折扣后两边都要同步改元字段。</p>
    <a
      class="ops-callout__cta"
      href="https://alidocs.dingtalk.com/i/nodes/lyQod3RxJK3X744ks44m3ejdJkb4Mw9r?corpId=ding795387c883ef25ff35c2f4657eb6378f&utm_medium=im_card&iframeQuery=utm_medium%3Dim_card%26utm_source%3Dim&utm_scene=person_space&utm_source=im"
      target="_blank"
      rel="noopener noreferrer"
    >
      <span class="ops-callout__cta-label">打开 Shopline 平台配置文档</span>
      <span class="ops-callout__cta-arrow" aria-hidden="true">→</span>
    </a>
  </div>
</div>

## 前台效果

商品详情页**内嵌**购买区：上方是件数档位（含现价 / 划线价），下方按「第 N 点目」展开规格图宫格，底部是结账 / 加购按钮。

![自定义购买选择器1：档位（1点 / 2点 / 3点）+ 规格图宫格](./images/product-variant-picker1.jpg)

配图对应关系：

| 画面 | 由什么驱动 |
|------|------------|
| `1点` / `2点` / `3点` 文案 | 元字段 `customDiscountTitle`（无元字段时用应用块「优惠文案」） |
| 各档件数（选 1 / 2 / 3 件规格） | 元字段 `custom_discount_variant_num` |
| `5,480円`、`6,980円` 与划线价 | 商品售价 × 件数，再按 `discountQuotas` 或 `fixedDiscountAmounts` 减价（仅展示；结账减价仍靠后台折扣） |
| 规格图宫格、选中外框 | 商品 SKU 图 + 应用块配色 / 每行列数 |
| 「ご注文手続きへ」 | 应用块购买按钮；可隐藏加购或结账 |

::: tip 配图里其它模块不是本插件
顶部「3,440件以上」、Trustpilot、倒计时条、`まとめ買いでさらにお得` 滚动条，属于主题分区或其它应用块，不要写进本插件元字段。
:::

## 这是什么组件

**product-variant-picker1** 挂在商品详情页，顾客先选优惠档位，再为每一件选规格，最后加购或结账。

| | 主题规格选择器 | 本插件（picker1） | [picker2](/apps/product-variant-picker2) |
|---|----------------|-------------------|------------------------------------------|
| 后台入口 | 主题商品信息区块 | 应用块「自定义购买」 | 应用块「自定义购买2」 |
| 脚本 | — | `product-variant-picker` | `product-variant-picker2` |
| 典型画面 | 单件选色选码 | 页内档位条 + 规格图宫格（见上图） | 同家族，角标展示更完整 |
| 档位标题 / 件数 / 展示价 | 主题设置 | **商品元字段**（覆盖应用块默认文案） | 同一套元字段键 |
| 角标 `custom_discount_badge_labels` | — | 脚本会读取，**当前不渲染** | 会显示在档位上 |
| 结账减价 | 常规价 / 店铺折扣 | **须配合 Shopline 多件折扣** | 同左 |

同一店铺可以两种选择器都装元字段定义（键名相同，一键安装会跳过已存在项），但商品页只挂其中一个应用块，避免两套购买区叠在一起。

## 必读：须配合 Shopline 折扣，并与元字段一致

| 配置位置 | 管什么 | 不管什么 |
|----------|--------|----------|
| **Shopline 营销 → 折扣** | 购物车、结账时真正生效的件数门槛与减免 | 组件上的档位标题 |
| **商品元字段**（下表 5 个键） | 档位标题、件数、组件上的折后展示价 | 结账是否减价 |
| **应用块设置** | 默认选中第几档、规格列数、隐藏 SKU 图、按钮配色；无元字段时的档数和标题兜底 | 各档折扣力度（块设置里没有百分比/固定金额） |

::: warning 只填元字段、不建后台折扣时
组件里可能显示「优惠价」，加购后购物车**不会自动减价**。先配 Shopline 折扣，再按同一套件数和减免填元字段。
:::

```mermaid
flowchart LR
  A[Shopline 自动折扣<br/>多件阶梯] --> B[商品元字段<br/>与折扣逐档对齐]
  B --> C[应用块「自定义购买」挂到商品页]
  C --> D[顾客选档 + 选规格图]
  D --> E[加购 / 结账<br/>由后台折扣结算]
```

---

## Shopline 后台：商品元字段

<MetafieldInstallerButton id="product-variant-picker1" />

::: tip 一键安装
点击上方按钮，输入店铺 handle，把下表 5 个字段写入该店铺。已存在的（含 picker2 装过的同名键）会自动跳过。命名空间一律 `my_fields`。
:::

脚本打开商品时会按 **key** 读取以下字段（不看 namespace 名称，但店铺定义请用 `my_fields`，与 picker2 一致）。全部「多档」字段用**英文逗号 `,`** 分隔，**段数必须一致**。

| 键名 | 后台字段名称 | 类型 | 必填 | picker1 是否生效 | 说明 |
|------|-------------|------|------|------------------|------|
| `customDiscountTitle` | 自定义购买标题 | 单行文本 | 是 | 是 | 各档标题。配图：`1点,2点,3点` |
| `custom_discount_variant_num` | 自定义购买件数 | 单行文本 | 是 | 是 | 各档要选几件规格，须与后台折扣件数一致。配图：`1,2,3` |
| `discountQuotas` | 优惠档位折扣百分比 | 单行文本 | 否* | 是 | 整数百分比，与后台「减 X%」一致。例：`0,10,20`。有值时优先于固定金额 |
| `fixedDiscountAmounts` | 优惠档位固定减免金额 | 单行文本 | 否* | 是 | 主货币整数，与后台「减 X 元」一致。配图可按「件数×售价 − 展示价」反推 |
| `custom_discount_badge_labels` | 自定义购买优惠角标 | 单行文本 | 否 | **读取但不展示** | 与 picker2 共用定义；本插件画面上没有角标 |

\* 要做出配图那种「现价 + 划线原价」，**百分比、固定金额至少填一种**；两种都空则每档只显示「售价 × 件数」，没有划线价。

未配元字段时的兜底（仅本插件）：

- 应用块「默认选项数量」= N → 件数固定为 `1,2,…,N`
- 应用块「优惠文案」→ 当作标题（逗号分隔）
- **没有**块级折扣力度，展示价不会出现阶梯减免

### 配图对应填写示例

画面：1 件 5,480 / 2 件 6,980（划线 10,980）/ 3 件 7,980（划线 16,440），售价按 5,480 计。

| 键名 | 值 |
|------|-----|
| `customDiscountTitle` | `1点,2点,3点` |
| `custom_discount_variant_num` | `1,2,3` |
| `custom_discount_badge_labels` | （留空） |
| `discountQuotas` | （留空，本例用固定减免） |
| `fixedDiscountAmounts` | `0,4000,8460` |

计算：2 件划线 ≈ 5480×2，现价 6980 → 约减 4000；3 件划线 = 5480×3 = 16440，现价 7980 → 减 8460。后台折扣的件数和减免必须与这三档一致，否则组件价和购物车价会对不上。

若改用百分比，则 `fixedDiscountAmounts` 留空，`discountQuotas` 填整数（如 `0,10,20`）；插件**有百分比就优先用百分比**。

::: details 元字段 JSON 对照

```json
{
  "customDiscountTitle": "1点,2点,3点",
  "custom_discount_variant_num": "1,2,3",
  "custom_discount_badge_labels": "",
  "discountQuotas": "",
  "fixedDiscountAmounts": "0,4000,8460"
}
```

:::

---

## 应用块设置（主题自定义里）

在「在线商店 → 主题 → 自定义 → 商品详情」添加应用块 **自定义购买**。这些是样式和兜底，**不能替代**上面的折扣元字段。

| 设置项 | 作用 |
|--------|------|
| 默认选项数量 | 无 `custom_discount_variant_num` 时的档位数（1–5），件数按 1 起连号 |
| 优惠文案 | 无 `customDiscountTitle` 时的档位标题，逗号分隔，须对应档数 |
| 默认选中 | 进入页面默认第几档（配图是第 1 档） |
| 规格每行展示数量 | 宫格列数，3 / 4 / 5（配图为 4） |
| 购物按钮悬浮 | 移动端底部悬浮购买条 |
| 隐藏 sku 图片 | 规格只留文字，不显示缩略图 |
| 隐藏加入购物车 / 隐藏结账 | 配图只留结账按钮时，打开「隐藏加入购物车」 |
| 折扣按钮 / 规格选中 / 选项 / 购买按钮颜色 | 档位高亮与按钮配色 |

## 顾客侧操作

1. 在档位条点选 1点 / 2点 / 3点（单选）。
2. 在下方为**每一件**点选规格图（选中外框高亮）。
3. 点结账或加入购物车。

## 常见疑问

| 现象 | 原因 / 处理 |
|------|------------|
| 页面没有档位 / 选择器 | 应用块未挂到商品详情模板，或脚本未加载 |
| 有档位但价格都是「售价 × 件数」、没有划线 | 未填 `discountQuotas` 且未填 `fixedDiscountAmounts` |
| 标题不是「1点,2点」而是「优惠1」 | 该商品没填 `customDiscountTitle`，落到了应用块默认文案 |
| 组件价对、购物车不减价 | 未配或未启用 Shopline 自动折扣，或件数与元字段不一致 |
| 想显示「最划算」角标 | picker1 **不展示**角标；改用 [picker2](/apps/product-variant-picker2)，或接受无角标 |
| 规格图和主题选色区重复 | 可隐藏主题规格区，只留本插件宫格；或打开「隐藏 sku 图片」 |

## 实施参考

| 项目 | 说明 |
|------|------|
| 脚本 | `https://shopline-scripts-cdn.qgergdv.com/scripts/product-variant-picker/main.js` |
| 应用块源文件 | `shopline-blocks/.../blocks/custom-product-variant.html` |
| 全局对象 | `window.BundleProductVariantPicker` |
| 打开 | `picker.open(商品ID)` 后拉取商品与元字段再渲染 |

## 相关文档

- [自定义购买选择器2（product-variant-picker2）](/apps/product-variant-picker2)
- [应用插件总览](/apps/)
- [Shopline 平台配置说明（钉钉文档）](https://alidocs.dingtalk.com/i/nodes/lyQod3RxJK3X744ks44m3ejdJkb4Mw9r?corpId=ding795387c883ef25ff35c2f4657eb6378f&utm_medium=im_card&iframeQuery=utm_medium%3Dim_card%26utm_source%3Dim&utm_scene=person_space&utm_source=im)
