# FlowLab 通用项目

使用同一份 dist/index.html 打开不同的项目。顶部「导入」接受完整 JSON。「模板与外部 Agent → 项目 JSON → 编辑当前项目」会填入当前项目，可直接修改。页面也可以接收 Agent 生成的部分修改。顶部「导出 → 项目 JSON」保存几何、设置、控件与测量定义，不保存流场快照。仿真结果另选「仿真指标 JSON」或「流场 CSV」。

## 快速验收

1. 打开「测量」，选择「最高速」或「最低速」。彩色标记随当前时间步移动。相同速度有多个网格时取第一个。统计覆盖全部水格，包括近壁水格、泵口附近，排除实体和空气。最低值是一个单元的瞬时速率，不能单独判定长期死水区。
2. 点击「手动选点」，切换 XY、XZ、ZY 或自由切面，拖动滑块，再点击水域。坐标取采样网格的中心。可暂停后连续比较。「保存为固定测点」把当前坐标写入对象列表，保持当前时间。用对象属性输入具体坐标可重新定位。Esc 清除临时定位。
3. 在「测量」下方的「测量工具」添加、修改或删除断面和区域。测量定义变动会重新计算。通过「对象属性」中的项目控件调参数，使用相同定时时长对比。
4. 导入 projects/five.json。项目有 5 个仓、4 个断面、一个区域和一个测点。选择「五仓剖面」，从静水计算到 5 秒。将悬空高度从 3 改为 5 cm，比较第 1 和第 3 个断面的速度。这个文件不在内置项目菜单中，可独立替换。目录中的 five-report.json 为出厂参数的计算摘要。

## 项目格式

完整文件使用 version 1。domain.size 按 [长, 高, 前后宽] 填写，单位厘米，原点在左后下角。X 向右、Y 向上、Z 向前。domain.level 为距底水位。objects 为几何、水口和固定测点，几何参数详见 SKILL.md。可组合基本体、布尔切除、封闭三角网格和自定义流体区。每个对象使用唯一的稳定 ID，避免通过名称定位。参考文件如下。

|文件|用途|
|---|---|
|studio/projects/side.json|侧滤水仓联动与开孔阻力|
|studio/projects/tote.json|周转箱上滤及停电倒流|
|studio/projects/overflow.json|传统底滤、上下双进水、穿底下水和分仓滤材压降|
|studio/projects/backpack.json|虹吸背包内外盒与保水堰|
|studio/projects/rear.json|三仓背滤，两组底缝和板高联动|
|studio/projects/filtered.json|三仓背滤、滤材阻力、鱼便追踪与截留|
|studio/projects/mytank.json|照片草缸，雨淋管、双吸口和植被|
|studio/projects/split.json|双支路，B 的流量自动取总量减 A|
|studio/projects/waves.json|用关键帧给出水平加速度，并用控件调幅|
|projects/five.json|独立五仓文件，任意 ID，网页无专属代码|

### 连续开口与自定义设备

[长条吸水口示例](studio/examples/slot-intake.json) 用三块实体在右侧隔板上留出一条连续底缝。主缸水从缝流进集水仓，仓内单个 outlet 吸走 2400 L/h，左侧两个 inlet 各回水 1200 L/h。隔板占 X=72–74 cm，缝占 Y=0–3、Z=12–27 cm，缸内集水仓净深 6 cm。缝高与仓深是示例假设。实物若为开槽吸管，应按实际管腔留缝。

在 X=73 cm 用法向 +X 的 flowSection 覆盖整块隔板，便于发现意外旁路。实体裁剪后应剩 45 cm²。固定流量下按 Q/A 估算的断面平均法向速度约 14.8 cm/s，局部速度需查看流场。可执行 `node dist/agent.mjs run studio/examples/slot-intake.json - 5` 检查 `sections`。改变网格后重新核对开口尺寸和净流量。

### 过滤与颗粒

自定义水仓可用 `rect: [X, Z, 长, 宽]` 与 `base` 确定 3D 位置和底标高，水深来自水路求解结果。留空则用等面积示意仓。可选顶层 `water` 定义水路，`settings.surface` 独立设置三维水面。控件可用 `scope: "link"` 绑定自定义连接的 flow、crest、area、limitArea、cutoff 等字段。设置 `water.coupled: true` 使分仓水深和支路流量驱动三维求解，另加 `water.particles: true` 追踪动态颗粒。自定义水口用 `intake`、`returnId` 和 `reverseId` 绑定，支持绑定管长、摩阻与局部损失系数。详见[水位与管路](WATER.md)。

对象类型 `media` 表示多孔滤材。可将 `resistance`、`clogging`、`capturePct` 绑定到项目控件。顶层 `tracking` 配置鱼便投放，`hydraulics` 配置单回路泵曲线。增量指令会合并这两项各自的一级字段，显式传 null 可删除对应配置。下例保留模板的入滤断面和回水口，改为底面投放。

```json
{"template":"filtered","values":{"clog":85},"tracking":{"release":"bottom","count":500,"seconds":90}}
```

浏览器底部显示菜单的「示踪点」只画流向。颗粒投放、回放和积污热力图在「过滤」页签。详见[过滤实验说明](FILTRATION.md)。

### 采样与测量

固定点使用 objects 中的 probe，隐藏标记不会禁用采样。全场 extrema 自动输出。断面和区域放在 measurements 数组。下例展示两种测量，可独立复制进项目。

```json
{
  "measurements": [
    {"id":"gap","name":"底缝","type":"flowSection","center":[16,2,7.5],"normal":[1,0,0],"width":15,"height":4},
    {"id":"pool","name":"缓流区","type":"speedRegion","center":[8,12,8],"size":[8,10,8]}
  ]
}
```

- 断面目前支持沿坐标轴的矩形，normal 只取 ±X、±Y 或 ±Z 单位向量。X 法向时宽高沿 Z、Y，Y 法向时沿 X、Z，Z 法向时沿 X、Y。可选 track 填对象 ID，仅跟随其中心的法向坐标。中心吸附到最近计算面，按格面中心是否落入矩形取舍，仅计两侧均为水的格面。若开口形状会变，优先用覆盖整个通道的断面，由固体自动裁掉封闭部分。
- sections 输出面积 areaCm2、净流量 netLh、反向流量绝对值 reverseLh、平均法向速度 meanNormalCms 和吸附后的中心。沿法向为正。零有效面积时平均速度为空。净流量为面速度乘面积后求和再乘 3.6。流场 CSV 使用单元中心速度，不能代替上述面通量。
- regions 为轴对齐长方体内水格的 count、minCms、meanCms、maxCms。空区返回空值。probes 是固定点速度分量，extrema.min 和 extrema.max 包含 position、velocity 和 speedCms。单位分别为 cm、cm/s 和 cm/s。

### 矢量场与自由切面

底部显示菜单的「矢量场」和「切片」共用切面控制器。切换显示方式或暂停后调切面不消耗模拟时间。「自由切面」支持双角度和偏移。「按视角切」用相机朝向确定切面，先穿过计算域中心，再调偏移。「正对」沿法线查看。选择「测量」→「手动选点」可从切面选取对应水格。全水深平均没有唯一取样高度，手动选点时改用水平切面。

```json
{"ui":{"display":"vectors","plane":{"axis":"free","at":50,"yaw":35,"tilt":20,"density":18,"length":1,"heat":"speed"}}}
```

- `axis` 取 x、y、z 时分别垂直于 X、Y、Z 轴。取 free 时，法线方位角 yaw 从 +Z 朝 +X 旋转，范围 −180° 到 180°，仰角 tilt 从水平面朝 +Y 旋转，范围 −90° 到 90°。位置 at 取 0 到 100，指沿法线从计算域包围盒最小投影到最大投影的百分比。50 穿过包围盒中心。UI 也可输入厘米，斜面以中心为零点。
- 切面和湿网格相交后逐格着色，水格中的三维速率用于底色，箭头仅表示速度在面内的投影。垂直穿过切面的水流可能有颜色却没有箭头。箭头随弱流缩短，强流限长，靠近边缘可能缩短或省略。用手动选点读准确数值。自由切面只影响显示和选点，`flowSection` 仍为沿坐标轴的测流断面。
- `axis: "average"` 仅适用于 vectors。逐列排除固体与空气，水平速度分量分别带符号平均。相反的流动会抵消。默认底色 slow 表示本列三维速率低于 1 cm/s 的水格比例。speed 显示三维速率大小的算术平均，none 隐藏底色。普通平面上 slow 按 speed 显示。所有值来自当前帧，未做时间平均。
- `density` 取 6 至 45 的整数，代表长边的采样密度，`length` 是 0.5 至 1.6 的箭长倍数。浏览器可以调用 `FlowLab.setDisplay('vectors',{axis:'average',heat:'slow'})`，也可调用 `FlowLab.setDisplay('slice',{axis:'free',yaw:60,tilt:35,at:40})`。点「设为默认」会把当前显示模式、切面参数和相机方向写入项目。用 `/?project=pond4&display=vectors` 可直接进入第四种裸缸的矢量图。

### 可复用面板

controls 数组中的每个数字控件声明 id、label、unit、可选 min 与 max、targets 数组。取第一个目标反算面板初值。一个控件可同时驱动多个数值字段。每个目标写入「控件值 × scale + offset」，默认系数为 1 和 0。使用已有数字字段，禁止脚本和任意属性访问。

```json
{"controls":[{"id":"split","label":"A 支路设定","unit":"L/h","min":0,"max":720,"targets":[{"id":"a","field":"flow"},{"id":"b","field":"flow","scale":-1,"offset":720}]}]}
```

目标 scope 默认 object，另支持 domain、settings、measurement。对象和测量需要 id。field 支持位置、尺寸、角度分量如 position.1，或 flow、diameter、spray.holes、drag、level、frequency、keyframes.1.ax、width 等。使用 values 发送增量可以联动全部目标。直接用 ops 改对象只修改指定字段，需自行维护约束。改变几何时检查断面是否仍覆盖通道。

ui.title、hint、seconds 定义参数区标题、说明和定时按钮。ui.camera 可给相机方向，display 取 lines、particles、slice、vectors、off，locate 可取 max 或 min。ui.profile.z 必须是恰好两个有限数字组成的递增数组 [起点, 终点]，单位 cm，表示沿前后方向取平均的范围。区间须与水域相交，name 是按钮标题，labels 中提供 x 与 text 用作顶部标注，另给 y 则为水域内标注。ui.referenceFlow 只用于所有断面串联的场景，填入参考水口 ID。分支结构不要启用串联流量校验。

### 运动

settings.motion 可选 none、x、z、orbit、rotary、timeline。timeline 指定 keyframes，首帧 time 为 0 秒，之后严格递增。ax、az 单位 cm/s²，表示作用于液体的水平等效加速度。omega、alpha 是绕竖轴的角速度和角加速度，单位 rad/s、rad/s²，radius 为偏心半径 cm。缺失分量取 0，帧间线性插值，末帧后驱动归零，loop 为 true 时循环。角速度和角加速度须自行保证一致。运动作用于整体容器，采用小幅自由面近似。独立运动的叶轮、任意变形边界、新物理过程仍需扩展求解器。

### Agent 调用

```bash
node dist/agent.mjs schema
node dist/agent.mjs validate projects/five.json
node dist/agent.mjs run projects/five.json field.csv 5
node dist/agent.mjs mcp
```

MCP 的 flow_simulate 可传 scene 与 seconds，或 template、values、seconds。浏览器也可以调用如下接口。

```js
FlowLab.apply({template:'split',values:{split:300}})
const report = await FlowLab.run(3)
console.log(report.extrema, report.sections, report.regions)
console.log(FlowLab.sample([12,10,6]))
```

新增结构只需生成项目 JSON，再导入或用 flow_publish 发布。无需加入内置菜单或修改 HTML。项目参考数据在 studio/projects，旧版 rear、photo 标记只用作一次性兼容迁移。内置整机参照和早期 NO₃ 回放保留旧功能。

## 导入诊断与修复

[完整项目 Schema](dist/project.schema.json) 采用 JSON Schema 2020-12。它描述完整场景，允许额外的扩展字段。命令行、MCP 或网页中的局部指令先展开为场景再检查。额外字段未必会参与计算。对象引用、区间顺序、连通性与实际体素覆盖由运行时复核。

```bash
node dist/agent.mjs schema --json
node dist/agent.mjs diagnose draft.json
node dist/agent.mjs repair draft.json candidate.json
node dist/agent.mjs diagnose candidate.json
node dist/agent.mjs validate candidate.json
node dist/agent.mjs run candidate.json - 0.2
```

- `diagnose` 不发布、不更改文件。支持用 `-` 从标准输入读取。退出码 0 对应 `ok`，可带警告。退出码 2 对应 `review`，有待确认的可选修复。退出码 1 表示 `blocked` 或命令执行失败。文件读取失败等运行错误见标准错误流。
- 报告的 `issues` 逐条提供 `severity`、`code`、`path`、`message`，适用时附 `id`、`actual`、`suggested` 或 `action`。路径按 JSON Pointer 定位展开后的项目，`/` 表示整个请求。长内容仅给摘要。`summary` 是候选场景的网格和流量检查结果，未进行时间推进。
- 显式执行 `repair` 会把全部建议写到新文件，包含归一化后的默认字段。若需要放弃有端点歧义的剖面，可追加 `--omit-profile`。原文件和已有目标文件不会被覆盖。阻断错误不能自动修复。输出报告保留修复前的状态，`saved` 和 `rechecked` 表示写入结果及复查状态。请核对被省略的可选项。
- 单独使用通用 ZIP 时，解压后把命令中的 `dist/agent.mjs` 换成 `agent.mjs`。独立包不含工作台 HTML，`page` 需在完整工程中运行。只有网页导出的项目包带 `current.json`。
- 浏览器调用 `FlowLab.diagnose(input)` 可检查文本、完整项目或修改指令。不传参数时检查当前项目。`FlowLab.apply` 不自动接受修复，失败时可读取异常的 `diagnostics`。MCP 使用 `flow_diagnose`，参数为 `{"scene":完整项目}`。这两类诊断均不更改当前场景。

### 参数化出水

在工作台选择单个进水口或造流泵，打开「属性 → 水流参数 → 出水形态」。[鸭嘴对照项目](studio/examples/duckbill.json) 使用 16 × 8 × 9 cm 测试槽、水深 8 cm、120 L/h。把同一个口切回圆口即可比较同名义面积。普通鱼缸请填写实际尺寸和实流量。

| 出水形态 | 对象上的 nozzle | 参数含义 |
|---|---|---|
| 圆口直流 | 省略，局部 set 补丁可用 `"nozzle":null` 清除 | 沿用原来的圆口和 diameter |
| 鸭嘴扇流 | `{"kind":"duckbill","width":2.4,"height":0.4,"spread":25}` | 净宽沿局部 Z，净高沿局部 Y，单位 cm。流量按矩形分布，diameter 不决定扁口面积 |
| 喇叭扩散 | `{"kind":"diffuser","spread":36}` | diameter 为出口内径，径向扩散 |
| 叶片旋流 | `{"kind":"swirl","angle":30}` | diameter 为出口内径，边缘切向偏角 −70° 到 70°，反号反转 |

仅支持 inlet 和 pump，与 spray 互斥。position 在开口中心，默认指向 +X，旋转 [90,0,0] 可把水平鸭嘴转为竖直。spread 是两侧合计的设定角（0° 到 140°）。径向或横向分量从中心向边缘线性增加到轴向分量乘以半角正切，旋流按边缘偏角正切增加。项目控件可绑定 nozzle.width、nozzle.height、nozzle.spread、nozzle.angle 等已有数字。

名义轴向速度取设定流量除以开口面积。实际三维场受压力投影、网格和邻近障碍影响。小开口在计算时会展宽至约 2.12 格，过细时请缩小计算水域或加密对照。造流泵只施加动量，进水口的体积源按有效网格权重分配。箭头表示给定方向，流线来自求解结果。扩散角和旋流角需要实测校准。当前不从 STL 自动推算出流、管损或叶轮运动。

可选的 nozzleMesh 仅供鸭嘴展示。width、height 填对应净尺寸，vertices 为附件三角面展开坐标（cm，局部原点在嘴端中心，朝 +X）。尺寸匹配时随水口移动和旋转，变更尺寸后显示简化截面。外壳不作为流体障碍。模板、出水参数与外观文件可独立使用。

万向头调好后保持固定朝向，直接设置水口的 rotation。讨论风火轮、旋转扇叶头或自动扫流时，先确认喷射轴是否随时间改变，并提醒用户当前旋流选项只给水流增加切向速度。随时间画圈的喷射需要另行支持转轴、转速和偏角。


### 局部网格加密

主工作台和 Agent 支持相同的选项。选择单个「进水口」（往缸里喷水）或「造流泵」，从「属性 → 水流参数 → 出水形态」选择鸭嘴、喇叭或旋流，再设置「局部加密」。圆口和雨淋管暂时没有这个选项。示例为 `{"kind":"duckbill","width":2.4,"height":0.4,"spread":25,"refine":4}`，放到水口对象的 `nozzle` 中。

- `refine` 表示每个方向的细分倍率，省略或填 1 关闭，也可填 2、4、8。先用均匀网格看全缸，再以 2 倍或 4 倍检查喷口。8 倍适合短时对照。倍率越大，每步网格越多，允许的时间步也会缩小。界面标出最细格宽和有效格数。
- 加密区根据位置、朝向、开口尺寸和下游方向生成。移动或旋转后重新计算，重叠区域取较细一级，相邻湿格间每轴最多相差 2 倍。每次模拟期间网格固定。只有静止固定水面、没有 `water` 水路的场景启用。若不支持或预计超过 12 万有效格，将提示并使用原均匀网格。
- 开启后全缸切换到与[独立实验](study/refinement/README.md)共用的有限体积推进和统一压力投影。工作台按有效格分配进排水和入口动量，造流泵只施加动量。实验槽使用端面边界，工作台使用可移动的体积源，两者近场并不相同。关闭加密时使用原 WASM 求解器。比较两种模式时，离散算法也会影响结果。
- 流线、非平均切片、点测、区域统计、极值和 CSV 使用有效细格。区域平均按体积加权。切片和矢量图上用视角旁的网格按钮显示或隐藏单元边线。断面、示踪剂、鱼便按基础格汇总后的面通量计算。全深平均图和剖面沿用基础格。障碍物、植被及滤材沿用基础格的几何和阻力分布。请勿用喷口加密替代隔板、窄缝的几何分辨率。
- `report.grid` 为基础尺寸，`fluidCells` 为实际参与计算的格数，`report.refinement` 记录启用时的最大倍率、最细格宽（cm）、各级格数和喷口 ID。细射流进入粗格会被平滑，峰值可能偏低。结果适合观察趋势，未经实缸标定。
