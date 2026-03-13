# Figma MCP Server Setup Guide

## Prerequisites

- Claude Code CLI installed
- A Figma account

## 1. Get a Figma Access Token

1. Go to your [Figma settings](https://www.figma.com/settings/profile)
2. Under **Personal access tokens**, click **Create a new token**
3. Give it a descriptive name (e.g., "Claude Code Integration")
4. Copy and save the token immediately (it's only shown once)

## 2. Add the Figma MCP Server

Run the following in your terminal:

```bash
claude mcp add --transport http figma https://mcp.figma.com/mcp \
  --header "Authorization: Bearer YOUR_FIGMA_TOKEN"
```

Replace `YOUR_FIGMA_TOKEN` with your actual token.

### Scope Options

- `--scope local` (default) - Available only in this project
- `--scope project` - Shared with your team via `.mcp.json` (checked into version control)
- `--scope user` - Available across all projects on your machine

## 3. Verify the Connection

```bash
claude mcp list
```

You should see `figma` in the list. You can also run `/mcp` inside Claude Code to check the connection status.

## 4. Available Commands

Once connected, the following slash commands are available inside Claude Code:

| Command                            | Description                                         |
| ---------------------------------- | --------------------------------------------------- |
| `/figma:implement-design`          | Generate production-ready code from a Figma URL     |
| `/figma:code-connect-components`   | Link Figma design components to your code           |
| `/figma:create-design-system-rules`| Generate design system conventions for your project |

## Troubleshooting

- **Verify token**: Ensure your Figma access token is correct and hasn't expired
- **Check connection**: Run `/mcp` inside Claude Code to see server status
- **Reset auth**: In the `/mcp` menu, select "Clear authentication" for Figma, then re-authenticate

### Useful MCP Commands

```bash
claude mcp list              # List all MCP servers
claude mcp get figma         # Get details about the Figma server
claude mcp remove figma      # Remove the Figma server
```
