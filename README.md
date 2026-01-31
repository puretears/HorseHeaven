# HorseHeave

A horse ranch simulation management Web game.

## About

In HorseHeave, you will manage your own horse ranch. Breed excellent horses, train them for races, and expand your ranch empire!

## 核心玩法

- 🐴 **马匹养成**: 收集、繁殖、训练各种品种的马匹
- 🏗️ **马场建设**: 建造和升级各种设施
- 🏆 **赛马比赛**: 参加各级别比赛赢取奖励
- 📈 **经营管理**: 平衡收支，发展壮大

## 技术栈

- React 18 + TypeScript
- Phaser 3 / PixiJS (游戏引擎)
- Zustand (状态管理)
- Tailwind CSS (样式)
- Vite (构建工具)

## 开发指南

### 安装依赖

```bash
npm install
```

### 启动开发服务器

```bash
npm run dev
```

### 构建生产版本

```bash
npm run build
```

## 项目结构

```
├── .cursor/rules/       # AI Agent 规则
│   ├── art-asset-generator.mdc   # 美术资产生成 Agent
│   ├── game-designer.mdc         # 游戏策划 Agent
│   └── programmer.mdc            # 编程 Agent
├── src/
│   ├── assets/          # 静态资源
│   ├── components/      # React 组件
│   ├── game/            # 游戏核心逻辑
│   ├── stores/          # 状态管理
│   └── types/           # 类型定义
└── public/              # 公共资源
```

## Agent 使用说明

本项目配置了三个专门的 AI Agent：

1. **美术资产生成 Agent** (`@art-asset-generator.mdc`)
   - 生成游戏所需的美术资源描述
   - 输出 AI 绘图工具可用的 prompt

2. **游戏策划 Agent** (`@game-designer.mdc`)
   - 设计游戏系统和数值
   - 输出标准化的策划文档

3. **编程 Agent** (`@programmer.mdc`)
   - 实现游戏功能代码
   - 遵循项目技术规范

## License

MIT
