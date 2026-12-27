<div align="center">

# iphone-mcp-windows

**Windows 上的 iPhone MCP 服务器。** 通过 [Manina](https://github.com/Manina-AI/manina)，在 Windows 电脑上用 Claude Code、Cursor 或任何 MCP 客户端控制一台真 iPhone。不需要 Mac、不越狱、不开开发者模式，带蓝牙的电脑不用加任何硬件。

[English](README.md) · 简体中文

<img src="assets/demo.gif" width="100%" alt="Manina 在真 iPhone 的计算器里算 12 × 34，计划和每一步显示在手机画面旁边">
<sub>Manina 在我们的测试 iPhone 上运行：计划和每一步在手机画面旁边。MCP 客户端通过下面的工具调用的是同一个模型。</sub>

</div>

## 快速上手

Windows 10 或 11（x64），在 PowerShell 里：

```powershell
irm https://manina.ai/install.ps1 | iex; manina login; manina iphone pair
```

Windows 会请求一次管理员权限，让 iPhone 的画面通过防火墙。`manina iphone pair` 会逐步提示：在 iPhone 上 设置 → 蓝牙 → 你的电脑 → 配对（电脑上不用点），打开辅助触控（AssistiveTouch），再在控制中心 → 屏幕镜像 → 选 Manina。`manina doctor` 会告诉你还缺什么。

然后添加 MCP 服务器。Claude Code：

```powershell
claude mcp add -s user manina -- cmd /c manina mcp
```

Cursor、Claude Desktop 等客户端用 [`mcp.json`](mcp.json)：

```json
{
  "mcpServers": {
    "manina": { "command": "cmd", "args": ["/c", "manina", "mcp"] }
  }
}
```

Windows 上 `manina` 是一个 `.cmd` 启动器，所以要经 `cmd /c` 启动；直接启动 `manina` 的客户端可能找不到它。

## 验证能用

```powershell
git clone https://github.com/Manina-AI/iphone-mcp-windows; cd iphone-mcp-windows; node examples/smoke.mjs
```

[`examples/smoke.mjs`](examples/smoke.mjs) 是一个 40 行、不依赖任何包的 MCP 客户端（Node.js 18+）：启动服务器、列出工具、调用 `devices`。在我们的 Windows 测试电脑上：

```
tools: run, find_tap, screen, type, swipe, back, home, wait, find, tap, press, drag, push, devices, runs, stop
iphone    iphone               not mirroring
```

打开 屏幕镜像 → Manina 后，`not mirroring` 就会变成可用的 iPhone。然后对你的 Agent 说：*"Use the manina tools: open Settings on my iPhone and go to Wi-Fi."*

## 工具

| 工具 | 作用 |
|---|---|
| `run` | 在手机 App 里完成一个目标（"Open Settings > General > About"），Manina 的手机模型自己规划并操作到最终状态 |
| `find_tap` | 用文字描述点一个东西："the blue Continue button" |
| `screen` | 手机当前在哪个页面，以文字返回（需要时附截图） |
| `type`、`swipe`、`back`、`home`、`wait` | 直接操作 |
| `tap`、`press`、`drag` | 按坐标操作，作为兜底 |
| `push`、`devices`、`runs`、`stop` | 把文件传到手机、列出手机、查看运行、停止运行 |

每个参数：[docs/mcp.md](https://github.com/Manina-AI/manina/blob/main/docs/mcp.md)。

## 没有 Mac 怎么做到的

电脑自带的蓝牙充当 iPhone 的键盘和指针，iPhone 在同一 Wi-Fi 下用 AirPlay 把屏幕镜像到电脑。Manina 的手机模型看实时画面，决定每一步操作。iPhone 上什么都不用装。

## 需要什么

- 带蓝牙的 Windows 10 或 11（x64）；iPhone X 或更新机型；两者连同一个 Wi-Fi。
- 也支持安卓手机（adb）。
- 任务跑在 Manina 自己的手机模型上，费用记在你的 Manina 账号：[价格和浏览器试用见 manina.ai/llm](https://manina.ai/llm?utm_source=github&utm_medium=readme&utm_content=iphone-mcp-windows-zh)。符合条件的新账号有 $0.10 注册额度。
- 用 Mac：[claude-code-iphone](https://github.com/Manina-AI/claude-code-iphone)。

## 链接

- 主仓库：[Manina-AI/manina](https://github.com/Manina-AI/manina)
- 托管模型 API：[manina.ai/llm](https://manina.ai/llm?utm_source=github&utm_medium=readme&utm_content=iphone-mcp-windows-zh)
- 官网：[manina.ai](https://manina.ai)

## 许可

[MIT](LICENSE)
