# 观江澜 55×80 招牌菜海报生产规范

## 1. 固定成品规格

- 用途：室内 KT 板印刷。
- 方向：竖版。
- 物理尺寸：55×80 cm。
- 比例：11:16。
- 正式文件：PNG，6496×9449 px，300 dpi。
- 工作预览：1624×2362 px。
- 建议正式命名：`<菜名>_55x80cm_300dpi.png`。
- 建议预览命名：`<菜名>_11x16_preview.png`。

## 2. 固定品牌信息与文案

所有文字必须由排版脚本生成，不交给 ImageGen。

- 左上品牌名：`观江澜·江景轻养中餐`
- 系列名：`江畔食笺·健康菜`
- 红色印章：`招牌`
- 底部口号：`清爽不油腻，好吃没负担。`

已确认菜名与副文案：

| 菜名 | 副文案 |
|---|---|
| 椰风翠绿狮子头 | 椰盅手打，马蹄入馅； |
| 虾滑妃子笑 | 虾滑鲜嫩，妃子含笑。 |
| 生态鮰鱼 | 一鱼两吃，鲜味各成。 |
| 花雕鸡 | 花雕入味，酒香润鸡； |
| 徽式臭鳜鱼 | 闻臭识徽，入口生香。 |
| 蝶鱼花胶 | 蝶鲜胶润，醇香入味。 |

用户本轮若明确改文案，以本轮要求为准；不要擅自把 `徽式` 改成 `徽州`，也不要把 `蝶鱼` 改成其他鱼名。

## 3. 视觉方向

- 总体气质：健康、清爽、自然、轻中式、高级餐饮摄影。
- 主色：浅奶绿、嫩叶绿、深墨绿；少量印章朱红作为强调。
- 光线：柔和自然日光，通透但不过曝。
- 背景：浅绿色景深、轻柔枝叶或食材影子；避免密集装饰和廉价棚拍感。
- 菜品：画面视觉主角，位于中右或右下；左侧保留约 34% 干净区域排文字。
- 场景元素：只能使用与当前菜品有直接关系的少量元素，例如椰叶、酒坛投影、鱼形水纹或食材叶片。不得喧宾夺主。
- 禁止：纯色硬竖条、脏抠图边缘、黑底残留、Logo 置于右侧低对比区域、底部口号放在顶部。

## 4. ImageGen 输入角色

当有多张参考图时，必须在提示词中明确角色：

1. 菜品原图：唯一内容依据。
2. 系列参考图或已确认底图：只控制浅绿色氛围、自然光、构图与留白。
3. Logo：不参与 ImageGen；后期脚本合成。

不要把参考图中的菜品、器皿、配菜、文字或 Logo 复制到新菜。

## 5. ImageGen 提示词模板

把方括号内容替换为当前菜品事实。若有两张原图，逐张说明各自对应的做法和画面位置。

```text
Use case: food-photo style transfer for a 55×80cm vertical restaurant KT-board poster, final aspect ratio 11:16.

Image 1 [and Image 2 if supplied] is the sole dish-content authority. Any additional image is style and negative-space reference only; do not copy its dish, vessel, garnish, text, logo, or stamp.

Create a premium, photorealistic healthy Chinese food scene for [菜名]. Strictly preserve the source dish: [逐项描述主菜、器皿、数量、份量、食材、摆盘、角度、关键动作]. Keep the original dish identity, vessel geometry, ingredient count, portion, texture, color, and camera perspective. Do not replace the vessel, invent ingredients, remove ingredients, merge dishes, change cooking method, or beautify the dish into a different recipe.

Replace only the unsuitable background with a luminous pale-green natural setting: soft daylight, gentle green foliage or subtle shadows related to [菜品相关元素], clean high-end restaurant photography. Reserve about 34% clean pale-green negative space on the left for later typography. Keep the complete dish prominent in the middle-right or lower-right, with every essential object fully visible.

Photorealistic, sharp edible texture, clean edges, no noise, no blur, no plastic look, no warped plate, bowl, pot, utensils, fish, meat, or garnish. Generate a text-free photographic base only: no Chinese, no English, no logo, no stamp, no watermark, no border, no UI.
```

### 生态鮰鱼特殊约束

- 两张原图代表两种做法，必须在同一张海报底图中分别完整出现。
- 保持两盘各自的器皿、做法、食材和份量，不融合成一盘，不复制成第三盘。
- 两盘形成清楚的主次或对角关系，仍为左侧文字留出空间。

### 换原图返修特殊约束

- 新原图立即替代旧图，旧菜品底图只可作为风格参考。
- 提示词要逐项列出新原图中必须保留的对象、数量和方向。
- 生成后用新原图逐项核对，不因“更好看”接受形状或摆盘变化。

## 6. 固定排版比例

以下坐标均相对 1624×2362 工作画布：

- Logo：左上，左边距约 3%，宽约 7.5%。
- 品牌名：x≈13%，基线 y≈6.6%。
- 系列名：x≈6.8%，基线 y≈13.2%。
- 竖排主菜名：x≈9.5%，起始 y≈28.5%。
- 分隔竖线：x≈28.5%，y≈27.5%–60%。
- 竖排副文案：x≈32%，起始 y≈30%–32%。
- `招牌` 印章：x≈9.5%，y≈62%。
- 底部浅绿渐变：y≈88.5%–100%。
- 底部口号：水平居中，基线 y≈96.8%。

主菜名单列优先。7 字左右的长菜名使用较小字号和紧凑行距；只有菜名明显超过单列可用高度时才使用双列。任何自动换列、压文案或盖住印章都视为失败。

## 7. 文件与版本规则

- 临时原图归档：`打印招牌菜/输入归档/<菜名>/菜品原图_vNN.<ext>`。
- 无字底图可存：`tmp/打印招牌菜_vNN/<菜名>_imagegen原始底图.png`。
- 正式目录：`打印招牌菜/55x80_KT板_健康菜_<日期>/`。
- 替换正式文件前备份：`正式目录/返修备份/<菜名>_<原因>_<日期>.png`。
- 单张返修不得重新生成或改写其他菜品。
- 用户原图、参考图和既有正式文件都不得删除。

## 8. 视觉质检清单

### 菜品保真

- 主菜、器皿、数量、份量、配菜和做法与原图一致。
- 没有凭空增加或删除食材。
- 没有器皿变形、勺筷弯曲、食物复制、漂浮或融合。
- 细节清晰，无噪点、糊边、过度锐化和塑料质感。

### 排版与品牌

- Logo 在左上，透明边缘干净，深绿色在浅底上可读。
- 品牌名必须是 `观江澜·江景轻养中餐`。
- 菜名逐字正确，不意外换列。
- 副文案逐字正确，不与菜名、分隔线、印章或菜品重叠。
- 红章文字为 `招牌`。
- `清爽不油腻，好吃没负担。` 位于最下方。
- 画面不存在突兀纯色竖条或不自然拼接边界。

### 文件

- PNG。
- 6496×9449 px。
- 300×300 dpi。
- 文件名与菜名一致。
- 预览和正式文件均能正常打开。
