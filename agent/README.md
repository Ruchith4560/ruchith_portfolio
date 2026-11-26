# 🤖 Ruchith Macha — Portfolio Autonomous Agent

An intelligent, autonomous synchronization agent and content manager designed specifically for **Ruchith Macha's Developer Portfolio**.

---

## ⚡ What This Agent Does

1. **Auto-Syncs Coding Platforms in Real Time**:
   - **GitHub (`@Ruchith4560`)**: Tracks public repository count (currently **20+ Repos**), active projects, languages, and star activity.
   - **LeetCode (`@macha_ruchith`)**: Queries LeetCode's official GraphQL endpoint for solved problem counts (**14 Solved: 11 Medium, 3 Easy**), global rankings, and submission statistics.
   - **HackerRank (`@24eg105q45`)**: Retrieves verified badges and score metrics (**4★ C Language**, **220 practice points**).
   - **LinkedIn (`@ruchith-macha-504704327`)**: Syncs speech milestones (e.g., keynote before 3000+ students), IEEE leadership appointments, and certified achievements.

2. **100% Public Portfolio Experience**:
   - The public portfolio website (`/`) has **zero login walls or barriers** for recruiters, engineering managers, and visitors.
   - Live metrics are directly injected into the client bundle (`initialData.ts`) and dynamically rendered in real time.

3. **Full Add & Delete Control**:
   - Gives you complete flexibility to **add or delete any project, skill, certification, or achievement** either via the **Terminal CLI agent** or the **Portfolio Management Console**.

4. **Automated Scheduled Sync via GitHub Actions**:
   - The `.github/workflows/portfolio-agent-sync.yml` workflow automatically runs **every day at 00:00 UTC** (and on manual trigger).
   - If your problem count on LeetCode increases, you push a new GitHub repo, or you earn a new HackerRank badge, the action runs the agent, updates `initialData.ts`, and pushes the update automatically!

---

## 🚀 How to Use the Agent CLI

Run the agent from the project root:

### 1. Interactive Menu (Recommended)
```powershell
python agent/portfolio_agent.py
```
Presents a clear numbered menu:
- `[1]` 🔄 Auto-Sync All Platforms
- `[2]` 📋 List Projects / Skills / Certifications / Achievements
- `[3]` ➕ Add a Project
- `[4]` ➕ Add a Skill
- `[5]` ➕ Add a Certification
- `[6]` ❌ Delete a Project
- `[7]` ❌ Delete a Skill
- `[8]` ❌ Delete a Certification
- `[9]` 🛠️ Verify Frontend Build
- `[10]` 🚀 Commit & Push to GitHub

### 2. One-Command Sync
```powershell
python agent/portfolio_agent.py --sync
```

### 3. List Items
```powershell
python agent/portfolio_agent.py --list projects
python agent/portfolio_agent.py --list skills
python agent/portfolio_agent.py --list certs
```

### 4. Delete an Item
```powershell
python agent/portfolio_agent.py --delete-skill "Old Skill"
python agent/portfolio_agent.py --delete-project "old-project-slug"
```

---

## 🌐 In-Browser Management Console

- Access directly from any browser at `/admin` (or by clicking the subtle **"Agent Active"** indicator in the footer, or pressing **`Ctrl + Shift + E`** from anywhere on the portfolio).
- Includes one-click **"Sync Live Stats"** button, visual project/skill/certification editor, and message viewer.
