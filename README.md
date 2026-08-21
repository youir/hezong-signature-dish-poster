# 观江澜招牌菜海报 Skill

用于制作、返修和质检观江澜 55×80cm 竖版健康招牌菜 KT 板海报。

核心方法是把生成与排版拆开：ImageGen 只生成无字菜品摄影底图，中文、Logo、招牌印章和印刷尺寸由脚本确定性合成，从而减少中文错字、Logo 脏边、标题换行和文案重叠。

## 安装

```bash
git clone https://github.com/youir/hezong-signature-dish-poster.git ~/.codex/skills/hezong-signature-dish-poster
cd ~/.codex/skills/hezong-signature-dish-poster
npm install
```

## 调用

在 Codex 中使用：

```text
使用 $hezong-signature-dish-poster 制作或返修观江澜55×80招牌菜海报。
```

完整流程见 [`SKILL.md`](SKILL.md)，固定规格和 ImageGen 提示词见 [`references/production-spec.md`](references/production-spec.md)。

## 示例素材

| 菜品 | 菜品原图 | ImageGen 无字底图 |
|---|---|---|
| 椰风翠绿狮子头 | [原图](examples/source-images/椰风翠绿狮子头.jpg) | [生成图](examples/generated-images/椰风翠绿狮子头_无字生成底图.png) |
| 虾滑妃子笑 | [原图](examples/source-images/虾滑妃子笑.jpg) | [生成图](examples/generated-images/虾滑妃子笑_无字生成底图.png) |
| 生态鮰鱼 | [做法一](examples/source-images/生态鮰鱼_做法一.jpg) · [做法二](examples/source-images/生态鮰鱼_做法二.jpg) | [生成图](examples/generated-images/生态鮰鱼_无字生成底图.png) |
| 花雕鸡 | [原图](examples/source-images/花雕鸡.jpg) | [生成图](examples/generated-images/花雕鸡_无字生成底图.png) |
| 徽式臭鳜鱼 | [原图](examples/source-images/徽式臭鳜鱼.png) | [生成图](examples/generated-images/徽式臭鳜鱼_无字生成底图.png) |
| 蝶鱼花胶 | [原图](examples/source-images/蝶鱼花胶.png) | [生成图](examples/generated-images/蝶鱼花胶_无字生成底图.png) |

透明底 Logo：

- [原色透明底](assets/观江澜_logo_透明底原色.png)
- [浅色背景用深绿色透明底](assets/观江澜_logo_透明底深绿.png)

## 输出标准

- 55×80cm，11:16 竖版
- PNG，6496×9449px，300dpi
- Logo 固定在左上
- 菜名与副文案竖排
- 红色“招牌”印章
- 底部口号：`清爽不油腻，好吃没负担。`

## 仓库范围

仓库包含 Skill 流程、排版与校验脚本、透明底品牌 Logo，以及本系列对应的菜品原图和 ImageGen 无字底图；不包含 300dpi 印刷成品或酒店其他项目文件。品牌与菜品资产应仅在获得授权的项目中使用。
