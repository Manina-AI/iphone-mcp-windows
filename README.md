<div align="center">

# iphone-mcp-windows

**An iPhone MCP server for Windows.** Control a real iPhone from a Windows PC with Claude Code, Cursor or any MCP client, through [Manina](https://github.com/Manina-AI/manina). No Mac, no jailbreak, no Developer Mode, nothing to add to a PC with Bluetooth.

English · [简体中文](README.zh-CN.md)

<img src="assets/demo.gif" width="100%" alt="Manina working out 12 × 34 in the Calculator on a real iPhone, its plan and each step beside the phone's screen">
<sub>Manina on our test iPhone: its plan and each step beside the phone. MCP clients call the same model through the tools below.</sub>

</div>

## Quick start

Windows 10 or 11 (x64), in PowerShell:

```powershell
irm https://manina.ai/install.ps1 | iex; manina login; manina iphone pair
```

Windows asks once for an administrator, to let the iPhone's screen in through the firewall. `manina iphone pair` shows each step: on the iPhone, Settings → Bluetooth → your PC → Pair (nothing to click on the PC), turn on AssistiveTouch, then Control Centre → Screen Mirroring → Manina. `manina doctor` says what is still missing.

Then add the MCP server. Claude Code:

```powershell
claude mcp add -s user manina -- cmd /c manina mcp
```

Cursor, Claude Desktop and other clients take [`mcp.json`](mcp.json):

```json
{
  "mcpServers": {
    "manina": { "command": "cmd", "args": ["/c", "manina", "mcp"] }
  }
}
```

On Windows `manina` is a `.cmd` launcher, so it starts through `cmd /c`; a client that starts `manina` directly may not find it.

## Check it works

```powershell
git clone https://github.com/Manina-AI/iphone-mcp-windows; cd iphone-mcp-windows; node examples/smoke.mjs
```

[`examples/smoke.mjs`](examples/smoke.mjs) is a 40-line MCP client with no packages (Node.js 18+): it starts the server, lists its tools and calls `devices`. On our Windows test PC:

```
tools: run, find_tap, screen, type, swipe, back, home, wait, find, tap, press, drag, push, devices, runs, stop
iphone    iphone               not mirroring
```

`not mirroring` turns into a ready iPhone once Screen Mirroring → Manina is on. Then ask your agent: *"Use the manina tools: open Settings on my iPhone and go to Wi-Fi."*

## The tools

| Tool | What it does |
|---|---|
| `run` | A whole goal in phone apps ("Open Settings > General > About"); Manina's phone model plans and acts until the end state |
| `find_tap` | Taps one thing described in words: "the blue Continue button" |
| `screen` | Where the phone is now, as text (and the picture when asked) |
| `type`, `swipe`, `back`, `home`, `wait` | Direct actions |
| `tap`, `press`, `drag` | At x, y, as a fallback |
| `push`, `devices`, `runs`, `stop` | A file onto the phone, the phones here, runs, stop a run |

Every argument: [docs/mcp.md](https://github.com/Manina-AI/manina/blob/main/docs/mcp.md).

## How it works without a Mac

The PC's own Bluetooth acts as the iPhone's keyboard and pointer, and the iPhone mirrors its screen to the PC over AirPlay on the same Wi-Fi. Manina's phone model reads the live screen and picks each action. Nothing is installed on the iPhone.

## Requirements

- Windows 10 or 11 (x64) with Bluetooth; iPhone X or later; both on the same Wi-Fi.
- Android phones work too, over adb.
- Tasks run on Manina's own phone model, billed to your Manina account: [prices and a browser playground at manina.ai/llm](https://manina.ai/llm?utm_source=github&utm_medium=readme&utm_content=iphone-mcp-windows). Eligible new accounts get $0.10 signup credit.
- On a Mac: [claude-code-iphone](https://github.com/Manina-AI/claude-code-iphone).

## Links

- Main repository: [Manina-AI/manina](https://github.com/Manina-AI/manina)
- Hosted model API: [manina.ai/llm](https://manina.ai/llm?utm_source=github&utm_medium=readme&utm_content=iphone-mcp-windows)
- Website: [manina.ai](https://manina.ai)

## License

[MIT](LICENSE)
