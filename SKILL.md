---
name: flowlab
description: 在 FlowLab 中替用户搭建可编辑三维水域、进排水和设备，运行仿真，比较布局并交付网页与数据。
---

# FlowLab Agent 操作指南

工作目录为本文件所在目录。用户不需要逐个手动放置物体。按实际目标选模板或新建水域，给每个物体稳定的英文 ID。先检查几何、流量和连通性，再运行仿真。将未确认的尺寸、布局和边界假设列在交付说明中。保留原项目，另存变体。

## 通用项目定义

优先阅读 PROJECTS.md。新结构只交付完整 JSON 或项目增量，复用同一份 dist/index.html。几何、运动、控件和测量按项目定义。不要为项目新增专用网页逻辑。优先用 values 调整控件，保留联动。可用 projects/five.json 或 studio/projects/split.json 作例子。除非任务明确需要，避免修改应用源码和覆盖已有项目。

## 非标设备先按水路建模

1. 按实物追踪水从哪里来、经过哪些开口、到哪里去。先确认净尺寸、朝向、实际流量，以及缝后是集水仓还是管腔。只知道长条口长度时要问缝高。用户允许估算时列出假设，说明仓体是否占用缸内空间。
2. 组件库里找不到设备时，用 box、polygon 或封闭 mesh 搭出壁板和水路。用 solid 留缝或在实体之后用 void 开孔。reference 只显示外观。把 inlet 和 outlet 放在实际驱动位置，避免在被动开口重复施加流量。连续缝保留为一个连通开口。分布圆口仅在说明近似限制并获同意后使用，不能据此判断缝口局部吸力或鱼便捕获率。
3. 检查水口浸没、通路、旁路及最小缝高。最窄处尽量留至少 3 格，并加密对照。用 flowSection 核对有效过水面积、净流量和方向。单路径固定水位时，比较启动后多个时刻的净流量和泵流量。未试算时明确说明。
4. 参考 [双回水和连续底缝](studio/examples/slot-intake.json)。plant 的 position 是根部，放在床面。需要水草阻力时设置正的 drag（s⁻¹），省略或填 0 都没有阻力。标明未标定的假设值。

## 水位与管路

用户要检查停电溢水或来电自恢复时，用 `flow_outage` 或 `node dist/agent.mjs outage case.json`。例 `{"template":"overflow","outage":{"links":{"down":{"crest":37}}}}`。优先读现有项目，用 levels 核实连接和仓位 ID，只覆盖已知参数。标明沿用的模板参数或自动补齐的时间。分别回答停电时有无溢水、复电后有无溢水、泵是否出流、回路是否持续恢复。列出最小安全余量、溢水位置和体积、故障时间。仅 circulation.status 为 restored 时报告模拟循环持续恢复，泵控制器自动上电是模型假设。详见 WATER.md。

传统穿底溢流用 `overflow` 模板，U 管背包用 `backpack`。两者独立。前者可用 values 调 flow、angle、gap、valve、clog、break。自定义水路可用 path 指定管道或开放水道的折点，位置按水路公共标高填写。外仓滤材用 networkOnly 并在 opening.media 显式引用。详见 WATER.md。

草缸可以保留现有进出水口。需要独立注水或抽水时用 water.preset 为 ports。背滤、侧滤、周转箱、虹吸背包分别参考 filtered 配合 water.preset 为 rear、side、tote、backpack 示例。给每个自定义水仓提供 rect [左后角 X, 左后角 Z, 长, 宽] 和底标高 base，让回放水面与隔板对齐。阅读 WATER.md，用 node dist/agent.mjs levels 项目文件.json 或 flow_levels 计算停电、复电、溢水和吸口风险。water.warnCm 默认 1 cm，填 0 时关闭提前预警。一起检查报告 alerts 的高低水位预警及 events 的停电、复电和故障。用户可在主工作台点「测试」，点右侧事件同步查看模型和曲线。联算设 water.coupled 为 true，流场用 fixed 或静置 auto。简易模块有 loop、hob、tray、sidebox、rearbox、sump、siphon、backpack。自定义水路按实际支路绑定 intake、returnId、reverseId。用 node dist/agent.mjs run 项目文件.json - 目标秒数 核对 report.coupling 和各口有符号流量。动态鱼便另设 water.particles 为 true。向用户说明水量驱动三维边界，局部压力不回传，等效外仓不解三维速度。

## 无需安装依赖的命令行

使用 Node.js 22 或以上。命令成功输出 JSON，失败有非零退出码。除了模板名，输入都是 JSON 文件名，也可用 - 从 stdin 读取。每条建模请求可包含场景、设置和多条操作。先读 studio/examples 中与需求相近的例子。

```bash
node dist/agent.mjs schema
node dist/agent.mjs schema --json
node dist/agent.mjs diagnose studio/examples/freeform.json
node dist/agent.mjs template tank
node dist/agent.mjs validate studio/examples/freeform.json
node dist/agent.mjs build studio/examples/two-inlets.json aquarium.json
node dist/agent.mjs run aquarium.json velocity.csv 5
node dist/agent.mjs page aquarium.json aquarium.html
node dist/agent.mjs publish aquarium.json
node dist/agent.mjs get
```

- 先用 diagnose 检查项目，退出码 2 表示需核对可选修复，1 表示阻断或运行错误。可用 `node dist/agent.mjs repair draft.json candidate.json` 另存待核对的副本，严禁用删改实体或水口规避检查。核对 issues 和设计意图后再诊断、验证并短试算。不能运行时标明未验证。见 PROJECTS.md 的「导入诊断与修复」。
- build 输出标准化的完整场景 JSON。validate 和 build 只检查网格与边界，time=0 的速度和散度不是计算结果。run 会从静水启动，最后一列参数是秒数。只需要指标时用 - 代替 CSV 输出路径。输出体积 L、网格、步数、流速 cm/s、低速体积百分数、散度残差、有效流量、测点和警告。
- page 将场景打包进独立可编辑 HTML，打开后自动求解。对用户交付此文件和完整场景 JSON。publish 更新同目录的本地网页，get 读取发布的场景。未发布时默认使用 tank。请在用户希望更新工作台时使用 publish。
- 网格转换示例为 `node dist/agent.mjs mesh cavity.stl cavity.json 0.1`。最后是原始单位到 cm 的倍数。此命令将封闭液体内腔居中作为自定义水域。若输入的是固体，请将输出的 objects[0] 放到目标项目，改 role 为 solid，重新设定 position 和唯一 id。支持 STL、OBJ，GLB 建议通过浏览器导入。Blender 原件需先导出三角网格。
- 快速布局用 design，见 two-inlets.json。可指定 preset 为 tank、blank、no3 或 channel。tank 支持 length、width、height、level、flow、diameter、bare、probes、inlet 和 outlet。位置选 left-high、left-low、right-high、right-low。no3 支持 volumeMl、angle、radius、frequency、duration。

## 场景协议

坐标原点在左后下角。长度 cm，流量 L/h，时间 s，角度 °。X 向右、Y 向上、Z 朝前。size 为 [长,高,宽]，position 为几何中心，水草用根部。水口 +X 为默认流向。rotation 为 [绕X,绕Y,绕Z]，欧拉顺序 YXZ。绕 Y 为 −90° 时指向 +Z。绕 Z 为 +30° 时向上仰 30°。进水箭头从管口射入水域，出水箭头从水中指向管内。

下例从空白域添加一进一出和两个测点。

```json
{
  "template":"blank","name":"循环测试",
  "domain":{"shape":"box","size":[80,40,35],"level":34},
  "settings":{"resolution":48,"motion":"none"},
  "ops":[
    {"op":"add","object":{"id":"in","type":"inlet","position":[5,28,8],"rotation":[0,-8,-5],"diameter":4,"flow":1200}},
    {"op":"add","object":{"id":"out","type":"outlet","position":[75,8,25],"diameter":4,"flow":1200}},
    {"op":"add","object":{"id":"probe","type":"probe","position":[25,12,18]}},
    {"op":"array","id":"probe","count":2,"step":[30,0,0]}
  ]
}
```

完整项目使用 version=1、name、domain、settings、objects。构建指令用 template 或 design 或 scene 中的一种作为基础。修改完整文件可直接编辑 JSON，或将原文件内容作为 scene，再附上 ops。不要同时给 template 和 scene。省略基础时，网页编辑当前场景，CLI 与 MCP 编辑上次发布的场景。

- 每条操作可为 add object、delete id、set id patch、array id count step 或 clear。阵列数量包含原物，自动生成 ID 后缀 -1、-2 等。ID 使用字母、数字、点、短线或下划线，名称可中文。
- domain.shape 为 box、cylinder 或 custom。容器内尺寸 size 与水深 level 需为正。custom 须提供 role 为 water 的闭合模型。先选包围盒，再放置多块有效水体。water 水域取并集。solid 体素阻挡水流，void 在已有固体上开孔。reference 仅显示。见 freeform.json 的 L 形通道和圆孔隔板。
- 可用 box、sphere、cylinder、cone、pipe、rock、polygon、mesh。默认圆柱轴沿 Y。pipe.inner 为内径与外径之比。polygon.points 按序列出不自交的 XZ 平面二维点，自动闭合并归一化到 size 后沿 Y 拉伸。mesh.vertices 为展开三角形的扁平坐标数组，九个数字一面，归一化至 size。最多 350 个对象和 30 万个导入三角面。plant 可指定 drag（每秒阻尼系数，默认为零），probe 是测点。hidden 只控制外观，disabled 禁用求解。
- inlet、outlet、pump 的口径 diameter 和流量 flow 需显式确认。每个连通水域需同时有进水和出水，或仅用 pump 造流。流量不等时出水按比例校正。水口中心应在水内，避开实体。方向要结合入口和出口分别确认。probe 返回 null 表示采样点落在水域外。优先让口径和重要空隙横跨三格以上。
- settings.resolution 指最长湿边上的格数，允许 16 至 90。motion 可用 none、x、z、orbit、rotary。偏心转动用 radius、angle、frequency、duration，平移振荡用 amplitude、frequency、duration。注意转盘半径和反应管半径的区别。

## MCP 和浏览器 API

在支持 MCP 的客户端，使用下列配置示例。将路径替换为解压后的实际绝对路径。无需另行启动 HTTP 服务即可算数值，需要网页联动时运行 node serve.mjs。

```json
{"mcpServers":{"flowlab":{"command":"node","args":["C:/Projects/FlowLab/dist/agent.mjs","mcp"]}}}
```

标准输入输出 MCP 工具为 flow_schema、flow_diagnose、flow_get、flow_simulate、flow_publish。参数是上面的构建指令对象。flow_diagnose 可用 scene 传入完整项目并获取结构化报告。flow_get 可以生成并返回场景，flow_simulate 可加 seconds，默认 3 秒，返回计算指标，flow_publish 验证并发布项目。MCP 不直接接收任意主机文件路径。大网格先用 CLI 转换。网页手动编辑只保存在浏览器中，若需当前手动改动请用导出的项目 JSON 或浏览器 API。

网页加载后可调用 `window.FlowLab.schema()`、`getScene()`、`diagnose(request)`、`apply(request)`、`await run(5)`、`report()`、`field()`、`pause()` 和 `setDisplay('lines'|'particles'|'slice'|'vectors'|'off')`。这些方法均属于 window.FlowLab。field() 返回 CSV 字符串。可用 `window.FlowLab.apply({ops:[{op:'set',id:'in',patch:{flow:1600}}]})` 做局部修改。

要展示方向时可调用 `FlowLab.setDisplay('vectors',{axis:'average',heat:'slow',density:18})`。要保存斜切面到项目，可用 `ui.display` 为 `vectors` 或 `slice` 并设置 `ui.plane`。参数见 PROJECTS.md。注意区分全水深平均和时间平均，区分可视化切片和测流断面。

## 验证与交付

检查 warnings、有效进排水量、流速、残差、测点是否落在水中。对比使用相同的物理时刻，至少再加密一档，避免把低速区单帧比例当成长时间滞水率。不要以颜色自动缩放的截图比较绝对速度。报告中说明体素化、固定水量、边界近似及未建模过程。NO₃ 预设只计算单管流场，既有混合回放不能作为改动参数后的新结果。

## 用户的尼特利 2 号草缸

使用 mytank 模板可复用照片重建的草缸。以下 JSON 可传给命令行或 MCP 工具 flow_simulate。场景大小按长、宽、高分别传入，单位为厘米。template 或 design 会从原始模板重新生成模型。要保留用户最近的微调，改用 scene 传入其最新 JSON，再以 ops 更新目标 ID。

```json
{"design":{"preset":"mytank","length":60,"width":30,"height":35,"level":32,"flow":450,"elevation":0,"skimmer":15,"holes":12,"holeDiameter":0.3,"span":12.4,"drag":1.5},"settings":{"resolution":48},"seconds":20}
```

- bar 为进缸回水，flow 是全管总量 L/h，diameter 是单孔直径。喷孔在局部 −Z 轴上等距排列，局部 +X 方向出水。spray.length 是首尾孔中心距。rotation 取 [0,-90,22] 表示朝前上仰 22°。
- suction 是滤器吸水，skimmer 是表面吸口占总量的百分数，取 0 表示关闭表吸。改总量时同步修改 bar 和 suction。
- plant0 至 plant13 是水草，slate0 至 slate6 是层石。p0 至 p4 为五个测点，默认隐藏标记，仍参与采样。
- 用户已确认缸体长 60、宽 30、高 35 cm，场景坐标顺序为 [60,35,30]。默认水位、流量、角度、阻力和孔位仍为待校准的初始值。参考 study/说明.md 了解计算条件和局限。

## 独立三仓背滤缸

使用 rear 模板，避免覆盖 mytank。尺寸固定为长 60、前后宽 40、高 40 cm。背滤净深 15 cm，主隔板另占 1 cm。通过 design 传入参数，或用 scene 和 ops 修改现有物体。不要将模板默认值当作实测值。

```json
{"design":{"preset":"rear","depth":15,"level":36,"gap":4,"crest":32,"flow":600,"angle":-12},"settings":{"resolution":60},"seconds":8}
```

gap 为下通板的底部净空，crest 为上翻板距底高度。flow 为回水量 L/h。回水出口 return 与泵吸口 pickup 需同步修改。使用 measurements 声明任意数量的断面，在 report.sections 读取有符号净流量。重命名物体时同步修改控件和测量的引用。选用 60 或 90 格，低分辨率可能漏掉板材。固定液位无法验证自动溢流、水位差、断电倒灌与泵匹配。复现工况见 rear/说明.md。

## 鱼便、滤材与泵曲线

- 读取 [过滤实验说明](FILTRATION.md)。优先用 `filtered` 模板快速搭一套带物理棉和陶瓷环的背滤。保留 `rear` 作为空仓。由项目指定的入滤断面必须朝向过滤区。只要到达吸口就算排出时，将 tracking.returnId 留空。
- 使用 `node dist/agent.mjs run studio/projects/filtered.json - 8` 或 MCP `flow_simulate`。分别报告水流时刻和颗粒时长。检查 tracking 中 entered、captured、settled、moving、returned、exited。用 heatmap 的 XYZ 坐标区分主缸与滤仓积污。附带入滤统计口径，注明沉速和截留率是实测还是试算。
- 只对单回路串联滤材使用 hydraulics。明显绕流时使用实测固定流量，核对每层的 media.flowLh 与断面净流量。不要把截留当成生化净化能力。
- 命令行末尾可追加新文件路径保存轨迹，例如 `node dist/agent.mjs run scene.json - 8 traces.json`。对照组保持颗粒随机种子、投放区域、网格、求解和追踪时长相同。
