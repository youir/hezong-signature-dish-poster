---
name: hezong-signature-dish-poster
description: Produce, revise, visually QA, and package 观江澜 55×80cm vertical healthy signature-dish KT-board posters. Use for 观江澜招牌菜、健康菜海报、55×80 KT板、单张菜品返修、菜品换原图或该系列批量续作；do not route ordinary OTA 4:3/16:9/1:1 food-image work here.
---

# 观江澜招牌菜海报

把菜品摄影底图与固定品牌版式分开处理：ImageGen 只负责无字摄影底图，中文、Logo、印章和印刷尺寸由脚本确定性合成。

## 开始前

1. 读取 [references/production-spec.md](references/production-spec.md)。它是本系列的内容、版式、ImageGen 和质检标准。
2. 确认目标项目根目录。优先使用当前工作目录；如果当前目录不是观江澜项目，先定位或向用户确认项目路径。
3. 把用户本轮指定的菜品原图视为唯一菜品内容依据；版式参考图只控制光影、绿色氛围和留白，不控制菜品。
4. 如果原图来自 `RWTemp`、剪贴板或其他临时目录，先复制到项目的 `打印招牌菜/输入归档/<菜名>/`，原文件不改动。

## 选择处理模式

- 新做或更换菜品原图：先归档原图，再用内置 ImageGen 生成无字绿色摄影底图；通过菜品保真检查后再排版。
- 仅改文字、Logo 或位置：跳过 ImageGen，直接对现有无字底图重新合成。
- 单张返修：只处理用户点名的菜；其他正式成品不得重写。
- 批量制作：逐张生成、逐张检查，全部通过后再交付整套文件。

正式文件已存在时，先复制到同目录的 `返修备份/`，文件名说明返修原因和日期。未通过视觉检查的新版本不得覆盖正式文件。

## 生成无字摄影底图

使用内置 ImageGen，并按生产规范中的提示词模板填写菜品事实。必须满足：

- 原图是菜品、器皿、份量、食材、数量、角度和摆盘的唯一依据。
- 统一浅绿色健康菜背景，左侧约 34% 为干净排版留白，菜品主体位于中右或右下。
- 只增加少量与菜品直接相关的场景元素，不遮挡菜品，不擅自增加食材。
- 无文字、无 Logo、无印章、无水印、无边框。
- 如果生成结果改变了菜品本体、器皿、数量或做法，定向修正一次；仍不合格时保留旧正式版并说明问题，不强行交付。

每次 ImageGen 后都用图像查看工具检查原尺寸结果，不以缩略图代替。

## 确定性排版

使用 [scripts/compose_poster.mjs](scripts/compose_poster.mjs)。脚本默认使用 Skill 内置的透明底深绿色观江澜 Logo，并输出固定 6496×9449 px、300 dpi PNG。

```bash
node <skill-directory>/scripts/compose_poster.mjs \
  --input "/绝对路径/菜品无字底图.png" \
  --dish-name "椰风翠绿狮子头" \
  --dish-copy "椰盅手打，马蹄入馅；" \
  --output "/绝对路径/椰风翠绿狮子头_55x80cm_300dpi.png" \
  --preview "/绝对路径/椰风翠绿狮子头_11x16_preview.png"
```

常用可选参数：

- `--fit contain|cover`：默认 `contain`；只有底图构图明确需要裁切时才用 `cover`。
- `--position right|bottom|center`：默认 `right`。
- `--title-mode auto|single|double`：默认 `auto`；长菜名若发生换列或压文案，明确改为 `single` 并复核。
- `--title-size`、`--body-start-ratio`、`--body-step`：只在单张视觉返修时调整。
- `--module-root`：Sharp 不在当前项目依赖中时，传入可解析 `sharp` 的 Node 项目目录。

不要把中文交给 ImageGen 渲染，也不要重新从黑底 JPG 抠 Logo；使用 Skill 内置透明 Logo。

## 交付前检查

1. 查看脚本生成的预览图，逐字核对品牌名、菜名、副文案、`招牌` 印章和底部口号。
2. 确认 Logo 位于左上、清晰无黑边；菜名不意外换列；标题、副文案、菜品和印章不重叠。
3. 确认菜品本体没有模糊、噪点、塑料感、器皿变形、增减食材或改变做法。
4. 运行 [scripts/verify_poster.mjs](scripts/verify_poster.mjs) 检查 PNG、6496×9449 px 和 300 dpi。
5. 交付时报告：处理了哪些菜、正式文件路径、规格、原图归档位置、旧版备份位置以及是否存在未解决问题。
