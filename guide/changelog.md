# 更新日志

记录手册（**不是主题代码**）的内容变更。新加 / 改 / 删一篇组件文档、一段片段、改版结构都登记在这里。

::: tip 自动化
绝大多数变更由 Cursor Agent Skill 自动生成草稿；如果你的改动是手写的，**请回来这里追加一条**。
:::

## 2026-12

<div class="changelog-item">
<time>2026-12-15</time>

**新增应用插件文档**：[自定义购买选择器1](/apps/product-variant-picker1)（脚本 `product-variant-picker`，应用块「自定义购买」）。元字段与 picker2 相同 5 键（`customDiscountTitle` / `custom_discount_variant_num` / `discountQuotas` / `fixedDiscountAmounts` / `custom_discount_badge_labels`）；picker1 读取角标但不展示。附前台配图与一键安装。

</div>

<div class="changelog-item">
<time>2026-12-10</time>

**一键安装**：确认 Shopline「创建元字段定义」REST 文档漏列 `rich_text_field`，吉印客 create 白名单已补齐。自定义摘要 `goods-summary-doc` 继续提交该 type，实测通过。勿改成 `multi_line_text_field`。

</div>

<div class="changelog-item">
<time>2026-12-09</time>

**一键安装**：schema 补上 `rich_text_field` 枚举。当时吉印客 create 因官方 REST 文档漏列该 type 而拒绝；次日白名单补齐后通过。

</div>

<div class="changelog-item">
<time>2026-12-04</time>

**模板巡检**：kenpogen 当日新增 [人气两件组合](/components/kpg-best-pairs)、[自定义倒计时](/components/kpg-countdown)、[商品促销卡片](/components/kenpogen-sale-promotion)；同步 [倒计时公告条](/components/oakln-countdown-bar)、[特惠优惠券](/components/special-coupon)、[热销商品](/components/best-sellers)、[图片优惠券](/components/kpg-offer-coupon)。sosove-jp / oakln / pettena-jp / daramiyo 自上次巡检后无新的自定义分区提交。

</div>

<div class="changelog-item">
<time>2026-12-01</time>

**新增组件文档**（对照 kenpogen 近期分区）：[新分类商品](/components/kenpogen-category-showcase)、[分类导航商品](/components/kenpogen-category)、[SKU 图文切换](/components/sku-tab-showcase)、[可选促销商品](/components/selectable-products-lite)、[商品排行 6–10](/components/kenpogen-product-rank)、[月间排行导航](/components/kpg-monthly-hero)、[月间排行榜](/components/kpg-monthly-ranking)、[图片优惠券](/components/kpg-offer-coupon)、[特惠优惠券](/components/special-coupon)、[倒计时条](/components/oakln-countdown-bar)。

</div>

<div class="changelog-item">
<time>2026-12-01</time>

**元字段一键安装**：改走吉印客 `POST /product/metafield/definition/create`（应用 Bearer token）；普通命名空间 `my_fields` 不再传 `access`（Shopline 要求有 `access.admin` 时 namespace 必须是 `$app:`）。

</div>

## 2026-06

<div class="changelog-item">
<time>2026-06-26</time>

**新增代码片段（Shopline 2.0）**：[评论日期自动更新（多列）](/snippets/comment-date-auto-update) — 商品评论插件近 7 天加权日期、分页与插件回写对抗。

</div>

<div class="changelog-item">
<time>2026-06-12</time>

**新增代码片段（Shopline 3.0）**：[详情页视频自动播放](/snippets/video-autoplay)、[结账页加购埋点](/snippets/checkout-addtocart-tracking)、[选中规格外框高亮](/snippets/selected-variant-border)、[轮播默认显示第 N 张](/snippets/carousel-default-slide)、[多件捆绑默认选最后一项](/snippets/bundle-default-last)。

</div>

<div class="changelog-item">
<time>2026-06-04</time>

**代码片段**：[修改 DOM 文字](/snippets/update-dom-text) — `whenBodyReady` 修复 body 未就绪报错；更新 `lockText` / `updateText` 与结账支付完整示例。

</div>

<div class="changelog-item">
<time>2026-06-04</time>

**新增组件文档**：客户评价（已下线，本手册仅保留 Shopline）。

</div>

## 2026-05

<div class="changelog-item">
<time>2026-05-29</time>

**应用插件**：[自定义购买选择器](/apps/product-variant-picker2) 页顶新增「运营同学看这里」醒目引导条，链至 Shopline 平台配置钉钉文档。

</div>

<div class="changelog-item">
<time>2026-05-29</time>

**应用插件**：[自定义购买选择器](/apps/product-variant-picker2) 补充 Shopline 平台配置钉钉文档链接；统一称为「应用组件」，不再使用「弹层」表述。

</div>

<div class="changelog-item">
<time>2026-05-29</time>

**组件移植**：产品排行榜 section 同步至 **主题仓库** 主题；[文档适用范围](/components/product-ranking) 已更新。

</div>

<div class="changelog-item">
<time>2026-05-19</time>

**应用插件**：[自定义购买选择器](/apps/product-variant-picker2) 补充「须配合 Shopline 自动折扣、元字段与后台折扣逐档对齐」说明及对照表。

</div>

<div class="changelog-item">
<time>2026-05-19</time>

**组件文档同步（schema 更新）**：[产品排行榜](/components/product-ranking)、[红人模块（图文）](/components/text-columns-renman)、[红人模块（视频）](/components/text-columns-renman2) — 标题/副标题字号改为主题 typography 下拉选项说明；新增 [热门标签](/components/hot-tags)、[通知消息](/components/notice) 文档。

</div>

<div class="changelog-item">
<time>2026-05-19</time>

**组件更新**：[热销商品](/components/best-sellers) 新文档 + 前台截图；[移动端悬浮购买条](/components/sticky-purchase) 商品详情 block 说明。

</div>

<div class="changelog-item">
<time>2026-05-19</time>

**新增板块**： [Shopline 应用插件](/apps/)，与主题组件分开；首篇 [自定义购买选择器 product-variant-picker2](/apps/product-variant-picker2)（商品元字段 + Shopline 应用配置）。

</div>

<div class="changelog-item">
<time>2026-05-13</time>

**重要事实修正**：之前把 Shopline 主题统一称为 "Slate 2.x / 3.x"（错——Slate 是 Shopify 工具链术语），且把模板语言归属写反了。本次按 [Shopline 官方文档](https://developer.shopline.com/zh-hans-cn/docs/online-store-3-0-themes/bottle) 全部修正：

- 「Slate 3.x」→ **Shopline 3.x · Sline**（Shopline 主题 用的是 Sline，不是"Handlebars-like"）
- 「Slate 2.x（Liquid）」→ 这个其实是 **Shopify Liquid**（主题仓库），跟 Shopline 不是一回事
- 新增 **Shopline 2.x · Handlebars** 分组占位（目前未使用）
- 重写 [主题版本与模板语言差异](/guide/version-difference)：现在三栏并排（Sline / Handlebars / Liquid），含官方文档链接和跨语言迁移对照表
- 侧边栏分组按平台/语言重命名
- 6 篇组件文档顶部徽章 + 维护者参考块同步更新
- snippets/template 由"两版"扩展为"三种平台/语言"

</div>

<div class="changelog-item">
<time>2026-05-12</time>

**重大改版**：

- 全站按主题版本分组（侧边栏、组件总览表）
- 新增 [自定义代码片段库](/snippets/)（技术向，按场景组织）
- 新增 [版本差异说明](/guide/version-difference)
- 每页底部加「反馈这一页」按钮，一键到 GitHub Issue
- 首页改为「角色入口」卡片：运营 / 技术 / 客户 三条路径
- 加品牌色（蓝紫渐变）+ logo + 中文优先字体（PingFang / Noto Sans SC）
- 中文搜索改为 bi-gram 分词（搜「红人」也能命中「红人模块」）
- 加 sitemap.xml + robots.txt + OG / Twitter Card meta
- 加 Markdown lint（pre-commit）+ PR CI（lint + build）
- 加 Dependabot（每周自动升 VitePress 等依赖）

新增 / 改写的组件文档：

- [产品排行榜](/components/product-ranking) — Tab 切换 + 排名徽章 + 滚动置顶
- [Tab 切换图文](/components/tab-switcher) — 顶部 Tab + 大图 + 3 商品卡
- [图片轮播 Plus](/components/image-swiper-more) — 自定义每屏数量、支持小数
- [人气视频](/components/kol-recommend) / [红人模块（图文）](/components/text-columns-renman) / [红人模块（视频轮播）](/components/text-columns-renman2) — 加版本徽章 + 维护者参考块

</div>

<div class="changelog-item">
<time>2026-05-12（早前）</time>

- 首次将 handbook 从主题仓库抽离出来，独立成 GitHub 仓库 `theme-component-docs`
- 上线 GitHub Pages 公开访问链接
- 配齐 Actions 自动部署（push main → 1-2 分钟后更新）
- 收录最早 3 个组件：人气视频、红人模块（图文）、红人模块（视频轮播）

</div>

---

## 怎么读这个页

- **2026-05-12 < 早前**：是历史时间线倒序
- 链接全部用站内绝对路径，方便链接打到聊天工具时仍然能打开
- 每条只列**对运营有影响的改动**；如果只是改了 CSS 颜色这种没改语义的，可不登记

## 想看主题代码改动？

那不在本手册范围。各主题仓库（[主题仓库](https://github.com/...) 等）有自己的 git history。
