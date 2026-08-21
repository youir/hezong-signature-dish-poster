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

## 输出标准

- 55×80cm，11:16 竖版
- PNG，6496×9449px，300dpi
- Logo 固定在左上
- 菜名与副文案竖排
- 红色“招牌”印章
- 底部口号：`清爽不油腻，好吃没负担。`

## 仓库范围

仓库只包含 Skill 流程、排版与校验脚本、透明底品牌 Logo；不包含菜品原图、生成底图、印刷成品或酒店项目文件。品牌资产应仅在获得授权的项目中使用。
