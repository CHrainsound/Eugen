# Eugen - Zepp OS 表盘

动漫风格表盘，适用于 Amazfit 智能手表。包含动画背景、时间显示、星期和弧形日期。

## 支持设备（480x480）

- Amazfit Balance / Balance 2 / Balance 2 XT / Balance 3 / Balance 3 Ti
- Amazfit Balance Ultra
- Amazfit Cheetah 2 Ultra
- Amazfit T-Rex 3 Pro（48mm）

## 功能特性

- 93 帧动画背景（40fps）
- 堆叠时间显示（小时在上，分钟在下）
- 星期显示（左上角）
- 弧形月日显示（右上角）
- 每分钟自动更新日期

## 技术栈

- Zepp OS v3 API（ES Module 导入）
- Zeus CLI 开发与构建
- `configVersion: "v3"`，`apiVersion: "3.0.0"`

## 项目结构

```
├── app.json                 # 应用配置（设备目标、权限、API 版本）
├── app.js                   # 应用生命周期
├── icon.png                 # 应用图标
├── watchface/
│   └── index.js             # 表盘逻辑
├── assets/
│   └── 480x480-amazfit-*    # 设备资源目录（8 个）
│       ├── anim/            # 背景动画帧（93 张 PNG）
│       ├── imagelist_0001_* # 星期图片（周日~周六）
│       ├── imagelist_0002_* # 时间数字图片（0-9）
│       ├── imagelist_0003_* # 日期个位数字（0-9）
│       ├── day_0001_*       # 日期十位数字（0-3）
│       ├── month_0000_*     # 月份图片（01-12）
│       └── image_sepret.png # 日期分隔符 "/"
└── dist/                    # 构建输出
```

## 开发

```bash
# 启动开发服务器（模拟器）
zeus dev

# 构建发布包
zeus build
```

## 素材命名规范

- 动画：`anim_0.png` ~ `anim_92.png`（前缀 + 下划线 + 序号）
- 星期：`imagelist_0001_0000.png` ~ `imagelist_0001_0006.png`
- 时间数字：`imagelist_0002_0000.png` ~ `imagelist_0002_0009.png`
- 日期个位：`imagelist_0003_0000.png` ~ `imagelist_0003_0009.png`
- 日期十位：`day_0001_0000.png` ~ `day_0001_0003.png`
- 月份：`month_0000_0000.png` ~ `month_0000_0011.png`

## API 说明

```javascript
// UI 控件
import * as hmUI from '@zos/ui'

// 时间传感器（v3 类实例化 API）
import { Time } from '@zos/sensor'
const time = new Time()
time.getMonth()    // 1-12
time.getDate()     // 1-31
time.onPerMinute(callback)
```

v3 中全局 `hmUI` 和 `hmSensor` **不可用**，必须使用 ES Module 导入。


