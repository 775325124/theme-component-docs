# M 件 N 元折扣直接结账

::: info 元信息

- **适用平台 / 语言**　Shopline 3.0 · Sline / Shopline 2.0 · Handlebars
- **依赖**　商品详情页的 M 件 N 元多件折扣组件、脚本 CDN
- **放置位置**　商品详情页主题模板，或店铺后台「自定义代码」的详情页注入位置

:::

商品详情页加载 M 件 N 元折扣组件后，脚本会隐藏主题原有的单件规格选择器、数量选择器和购买按钮。折扣组件内的规格仍可选择。组件的 **Add to Cart** 会改为 **Buy Now**，点击后按所选规格和件数直接进入结账流程。

## 按主题版本引入

按店铺的主题版本选用一段代码。以下示例启用多语言文案，并保留单独显示的主题规格图。如果要隐藏单件规格，删掉 `data-show-variant-radios` 一行。

::: code-group

```html [Shopline 3.0 · Sline]
<script
  src="https://shopline-scripts-cdn.qgergdv.com/scripts/product/discount_hide_add_to_cart_3.0.js"
  data-buy-now="{{t 'cart.cart.buy_now'}}"
  data-show-variant-radios="true"
  data-default-bundle-index="2"
></script>
```

```html [Shopline 2.0 · Handlebars]
<script
  src="https://shopline-scripts-cdn.qgergdv.com/scripts/product/discount_hide_add_to_cart.js"
  data-buy-now="{{t 'cart.cart.buy_now'}}"
  data-show-variant-radios="true"
></script>
```

:::

## 参数

| 属性 | 用法 |
| --- | --- |
| `data-buy-now` | 多语言店铺使用上方示例中的翻译表达式，并在能解析该表达式的主题模板中引入脚本，按钮会使用当前语言的译文。若后台注入位置只接收 HTML，可填 `data-buy-now="Buy Now"` 或对应语言的实际文案。两版脚本都会忽略未渲染的翻译占位符。 |
| `data-show-variant-radios="true"` | 保留主题原有的规格选择器，用于单独显示规格图。省略该属性即可隐藏。 |
| `data-default-bundle-index="2"` | 默认选中第 2 个捆绑促销档位，从 `1` 开始计数。两版均支持。省略时沿用折扣组件自己的默认选择。 |
