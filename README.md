# 中国人民大学·秋日漫游

从东门出发，穿过林荫道，去求是楼、图书馆或田径场。这个个人制作的 Windows 三维漫游应用收录了中关村校区的 202 个可传送地点，安装后可以离线运行。

**[下载 Windows x64 安装包](https://github.com/HOWML-lx/renmin-campus-autumn/releases/download/v1.1.1/renmin-campus-autumn-1.1.1-windows-x64-setup.exe)** · [版本说明与 SHA-256 校验文件](https://github.com/HOWML-lx/renmin-campus-autumn/releases/tag/v1.1.1)

![秋日校园东门](campus/east-gate.webp)

## 开始漫游

使用 64 位 Windows 10 或 11，显卡和驱动需支持 WebGL 2。运行安装包，按提示安装后打开桌面快捷方式。等东门画面下方出现「点击任意键进入」，按键或单击画面即可开始。

| 操作 | 按键 |
| --- | --- |
| 行走、环顾 | W A S D、移动鼠标 |
| 加速、跳跃 | 按住 Shift、按空格 |
| 打开或关闭地图 | M |
| 传送 | 单击地图上的地标或搜索结果 |
| 平移、缩放地图 | 按住左键拖动、滚动滚轮 |
| 暂停、查看说明、调整画质或退出 | Esc |
| 起飞或降落 | G |
| 飞行时上升、下降 | 空格、Q |
| 切换时段、镜头 | L、V |

## 本地开发

在 Windows x64 上安装 Git 和 Node.js 22.18 或更新版本。构建使用系统自带的 `curl.exe` 和 `tar.exe`。首次运行需要联网下载依赖和 Electron，构建安装包还会下载 NSIS。构建脚本会校验两个下载包的 SHA-256。

```powershell
git clone https://github.com/HOWML-lx/renmin-campus-autumn.git
Set-Location renmin-campus-autumn
npm ci --ignore-scripts
npm start
```

`npm start` 打开全屏桌面应用。修改源文件后退出应用，再次运行命令即可查看变化。

| 命令 | 用途 |
| --- | --- |
| `npm run build:app` | 生成可运行的 Windows 应用，终端会打印输出目录 |
| `npm test` | 检查上一次构建的应用，覆盖启动、跳跃、菜单、看台遮挡和全部地点的落地位置 |
| `npm test -- --all` | 额外逐一传送并渲染全部地点，需要可用的图形设备 |
| `npm run build` | 在 `dist/` 生成安装包及同名 `.sha256` 文件 |

中间文件、下载缓存和测试报告默认位于 `.cache/`。可在运行命令前设置 `CAMPUS_BUILD_ROOT` 指向其他工作目录。测试在独立配置目录中运行，默认关闭鼠标锁定。

## 从哪里开始改

- **地图地标**在 [campus/places.js](campus/places.js)。每行依次写入唯一 ID、显示名、相机位置和朝向、地图标点、推荐顺序、搜索词。平面坐标向西和向北为正，单位为米，角度用弧度。标点可以在楼内，传送落点应放在楼前可通行处。增减地点后同步调整 [测试](tools/test.cjs) 中的预期数量。
- **地图绘制与交互**分别在 [plan.js](campus/plan.js) 和 [map.js](campus/map.js)。键盘、菜单和镜头由 [player.js](campus/player.js) 管理，移动、跳跃和碰撞规则见 [roam-core.js](campus/roam-core.js)。
- **三维场景**由 [scene.js](campus/scene.js) 提供坐标和通行区域，[model.js](campus/model.js) 组装模型。分区文件直接生成几何体，例如 [stadium.js](campus/stadium.js)。新增脚本时把文件名放进 [boot.js](campus/boot.js) 的 `scriptFiles` 数组，保持 JSON 格式和依赖顺序。
- **渲染数据**位于 `assets/`，包含预计算的材质、玻璃反射、遮挡、字形和几何裁剪结果。每个文件都是 gzip 压缩的 JSON。[构建工具](tools/common.cjs) 负责解压并生成供应用离线读取的脚本。
- **桌面窗口与安装**见 [main.cjs](main.cjs)、[preload.cjs](preload.cjs) 和 [tools/setup.nsi](tools/setup.nsi)。发布自己的衍生版本时，请为应用、安装目录和卸载注册项设置独立标识，避免覆盖已有安装。

## 许可与署名

原创代码采用 [MIT 许可](LICENSE)。复制或分发时请保留版权和许可声明。地图数据 © [OpenStreetMap contributors](https://www.openstreetmap.org/copyright)，采用 [ODbL 1.0](https://opendatacommons.org/licenses/odbl/1-0/)，校准底图和分区数据在 [map-data](map-data/) 中。Three.js 的许可随 [渲染库](campus/vendor/THREE-LICENSE.txt) 提供。Electron 和 Chromium 的许可随安装包分发，详见 [组件说明](NOTICES.txt)。

本项目由个人独立制作，未经学校官方发布。校名、校徽等标识的权利归各自权利人所有。建筑外观、树木位置和可通行范围包含估计，仅供虚拟漫游。
