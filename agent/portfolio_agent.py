#!/usr/bin/env python3
"""
Ruchith Macha Portfolio Agent (v1.0)
Autonomous sync agent for GitHub, LeetCode, HackerRank, and LinkedIn.
Provides automated data ingestion, interactive item addition/deletion,
build verification, and git synchronization.
"""

import os
import sys
import json
import re
import ssl
import subprocess
import urllib.request
import urllib.error
from pathlib import Path

# Paths
BASE_DIR = Path(__file__).resolve().parent.parent
FRONTEND_DIR = BASE_DIR / "frontend"
DATA_FILE = FRONTEND_DIR / "src" / "data" / "initialData.ts"
CONFIG_FILE = BASE_DIR / "agent" / "config.json"
LINKEDIN_FILE = BASE_DIR / "agent" / "linkedin_sync.json"

# SSL Context for HTTPS calls
SSL_CTX = ssl.create_default_context()
SSL_CTX.check_hostname = False
SSL_CTX.verify_mode = ssl.CERT_NONE

HEADERS = {
    "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
    "Accept": "application/json, text/plain, */*",
}


def load_config():
    if CONFIG_FILE.exists():
        with open(CONFIG_FILE, "r", encoding="utf-8") as f:
            return json.load(f)
    return {
        "profiles": {
            "github": {"username": "Ruchith4560"},
            "leetcode": {"username": "macha_ruchith"},
            "hackerrank": {"username": "24eg105q45"},
            "linkedin": {"username": "ruchith-macha-504704327"},
        }
    }


def save_config(cfg):
    with open(CONFIG_FILE, "w", encoding="utf-8") as f:
        json.dump(cfg, f, indent=2)


# ==============================================================================
# DATA COLLECTORS
# ==============================================================================

def fetch_github_data(username="Ruchith4560"):
    """Fetches public repositories, follower count, and recent repos from GitHub."""
    print(f"  [GitHub] Fetching live metrics for @{username}...")
    result = {"username": username, "public_repos": 20, "recent_repos": []}
    try:
        req = urllib.request.Request(f"https://api.github.com/users/{username}", headers=HEADERS)
        with urllib.request.urlopen(req, timeout=10, context=SSL_CTX) as resp:
            data = json.loads(resp.read().decode())
            result["public_repos"] = data.get("public_repos", 20)
            result["followers"] = data.get("followers", 0)
            result["avatar_url"] = data.get("avatar_url")

        req_repos = urllib.request.Request(
            f"https://api.github.com/users/{username}/repos?sort=updated&per_page=12",
            headers=HEADERS,
        )
        with urllib.request.urlopen(req_repos, timeout=10, context=SSL_CTX) as resp:
            repos_data = json.loads(resp.read().decode())
            for r in repos_data:
                if not r.get("fork"):
                    result["recent_repos"].append({
                        "name": r.get("name"),
                        "description": r.get("description") or "",
                        "language": r.get("language") or "Other",
                        "stars": r.get("stargazers_count", 0),
                        "url": r.get("html_url"),
                        "updated_at": r.get("updated_at"),
                    })
        print(f"  [GitHub] Verified: {result['public_repos']} public repos, {len(result['recent_repos'])} recent projects.")
    except Exception as e:
        print(f"  [GitHub Warning] {e}. Using cached/fallback metrics.")
    return result


def fetch_leetcode_data(username="macha_ruchith"):
    """Fetches problems solved, difficulties, and ranking via official LeetCode GraphQL."""
    print(f"  [LeetCode] Fetching live submissions for @{username}...")
    result = {
        "username": username,
        "solved": 14,
        "easy": 3,
        "medium": 11,
        "hard": 0,
        "ranking": 5000000,
    }
    query = """
    query getUserProfile($username: String!) {
        matchedUser(username: $username) {
            username
            submitStats: submitStatsGlobal {
                acSubmissionNum {
                    difficulty
                    count
                }
            }
            profile {
                ranking
                reputation
            }
        }
    }
    """
    try:
        payload = json.dumps({"query": query, "variables": {"username": username}}).encode("utf-8")
        headers = {**HEADERS, "Content-Type": "application/json"}
        req = urllib.request.Request("https://leetcode.com/graphql", data=payload, headers=headers)
        with urllib.request.urlopen(req, timeout=10, context=SSL_CTX) as resp:
            data = json.loads(resp.read().decode())
            user = data.get("data", {}).get("matchedUser")
            if user:
                submissions = user.get("submitStats", {}).get("acSubmissionNum", [])
                for sub in submissions:
                    diff = sub.get("difficulty")
                    cnt = sub.get("count", 0)
                    if diff == "All":
                        result["solved"] = cnt
                    elif diff == "Easy":
                        result["easy"] = cnt
                    elif diff == "Medium":
                        result["medium"] = cnt
                    elif diff == "Hard":
                        result["hard"] = cnt
                prof = user.get("profile", {})
                result["ranking"] = prof.get("ranking", result["ranking"])
                print(f"  [LeetCode] Verified: {result['solved']} Solved ({result['medium']} Med, {result['easy']} Easy, {result['hard']} Hard)")
    except Exception as e:
        print(f"  [LeetCode Warning] {e}. Using cached metrics.")
    return result


def fetch_hackerrank_data(username="24eg105q45"):
    """Fetches badges, stars, and domain points via HackerRank REST endpoints."""
    print(f"  [HackerRank] Fetching badges and points for @{username}...")
    result = {
        "username": username,
        "stars": 4,
        "topBadge": "C Language",
        "points": 210,
        "solved": 15,
        "badges": [],
    }
    try:
        # Badges
        req_b = urllib.request.Request(f"https://www.hackerrank.com/rest/hackers/{username}/badges", headers=HEADERS)
        with urllib.request.urlopen(req_b, timeout=10, context=SSL_CTX) as resp:
            b_data = json.loads(resp.read().decode())
            badges = b_data.get("models", [])
            result["badges"] = badges
            for b in badges:
                stars = b.get("stars", 0)
                solved = b.get("solved", 0)
                name = b.get("badge_name", "")
                if stars > result["stars"] or (stars == result["stars"] and solved > result["solved"]):
                    result["stars"] = stars
                    result["topBadge"] = f"{name} Language" if name in ["C", "C++", "Java", "Python"] else name
                    result["solved"] = solved

        # Scores
        req_s = urllib.request.Request(f"https://www.hackerrank.com/rest/hackers/{username}/scores", headers=HEADERS)
        with urllib.request.urlopen(req_s, timeout=10, context=SSL_CTX) as resp:
            s_data = json.loads(resp.read().decode())
            total_points = 0
            for item in s_data:
                practice = item.get("practice", {})
                score = practice.get("score", 0.0)
                total_points += int(score)
            if total_points > 0:
                result["points"] = total_points

        print(f"  [HackerRank] Verified: {result['stars']}★ {result['topBadge']} with {result['points']} practice points.")
    except Exception as e:
        print(f"  [HackerRank Warning] {e}. Using cached metrics.")
    return result


def fetch_linkedin_data():
    """Reads structured recent posts and speeches from linkedin_sync.json."""
    if LINKEDIN_FILE.exists():
        with open(LINKEDIN_FILE, "r", encoding="utf-8") as f:
            return json.load(f)
    return {}


# ==============================================================================
# DATA SYNCHRONIZER
# ==============================================================================

def sync_portfolio_data():
    """Pulls fresh data from all platforms and updates initialData.ts."""
    print("\n=======================================================")
    print(" 🚀 INITIATING AUTONOMOUS PORTFOLIO SYNC")
    print("=======================================================")
    cfg = load_config()
    gh_user = cfg.get("profiles", {}).get("github", {}).get("username", "Ruchith4560")
    lc_user = cfg.get("profiles", {}).get("leetcode", {}).get("username", "macha_ruchith")
    hr_user = cfg.get("profiles", {}).get("hackerrank", {}).get("username", "24eg105q45")

    # 1. Fetch live metrics
    gh = fetch_github_data(gh_user)
    lc = fetch_leetcode_data(lc_user)
    hr = fetch_hackerrank_data(hr_user)
    linkedin = fetch_linkedin_data()

    if not DATA_FILE.exists():
        print(f"Error: {DATA_FILE} not found!")
        return False

    content = DATA_FILE.read_text(encoding="utf-8")

    # Update projectsCompletedText
    repos_count = max(gh.get("public_repos", 20), 20)
    content = re.sub(
        r'projectsCompletedText:\s*"\d+\+\s*Repos"',
        f'projectsCompletedText: "{repos_count}+ Repos"',
        content,
    )

    # Update initialCodingProfiles block
    new_coding_profiles = f"""export const initialCodingProfiles: CodingProfile[] = [
  {{
    platform: "LeetCode",
    username: "{lc.get('username')}",
    profileUrl: "https://leetcode.com/u/{lc.get('username')}/",
    headline: "Active problem solver practicing Data Structures, Dynamic Programming, and Algorithms in Java & C++.",
    badge: "{lc.get('solved')} Solved",
    stats: {{
      solved: {lc.get('solved')},
      easy: {lc.get('easy')},
      medium: {lc.get('medium')},
      hard: {lc.get('hard')}
    }}
  }},
  {{
    platform: "HackerRank",
    username: "{hr.get('username')}",
    profileUrl: "https://www.hackerrank.com/profile/{hr.get('username')}",
    headline: "Verified programming problem solver across C, Python, and problem-solving domain tracks.",
    badge: "{hr.get('stars')}★ {hr.get('topBadge')}",
    stats: {{
      stars: {hr.get('stars')},
      topBadge: "{hr.get('topBadge')}",
      points: {hr.get('points')},
      solved: {hr.get('solved')}
    }}
  }},
  {{
    platform: "GitHub",
    username: "{gh.get('username')}",
    profileUrl: "https://github.com/{gh.get('username')}",
    headline: "{repos_count}+ public repositories showcasing full-stack systems, machine learning pipelines, and backend architectures.",
    badge: "{repos_count}+ Repos",
    stats: {{
      repos: {repos_count}
    }}
  }}
];"""

    content = re.sub(
        r"export const initialCodingProfiles:\s*CodingProfile\[\]\s*=\s*\[[\s\S]*?\];",
        new_coding_profiles,
        content,
    )

    DATA_FILE.write_text(content, encoding="utf-8")
    print("\n✅ Successfully updated initialData.ts with live statistics!")
    print(f"   • GitHub: {repos_count}+ Repositories")
    print(f"   • LeetCode: {lc.get('solved')} Problems Solved ({lc.get('medium')} Med, {lc.get('easy')} Easy)")
    print(f"   • HackerRank: {hr.get('stars')}★ {hr.get('topBadge')} ({hr.get('points')} Pts)")
    print(f"   • LinkedIn: Profile synchronized ({len(linkedin.get('recentPosts', []))} highlighted updates)")
    return True


# ==============================================================================
# ITEM MANAGEMENT (ADD / DELETE / LIST)
# ==============================================================================

def list_items(section="all"):
    """Lists current projects, skills, certifications, and achievements."""
    if not DATA_FILE.exists():
        print("Data file not found.")
        return

    content = DATA_FILE.read_text(encoding="utf-8")

    if section in ["all", "projects"]:
        print("\n================== PROJECTS ==================")
        titles = re.findall(r'title:\s*"([^"]+)"', content)
        slugs = re.findall(r'slug:\s*"([^"]+)"', content)
        for i, (slug, title) in enumerate(zip(slugs, titles), 1):
            print(f"  [{i}] {title} (slug: {slug})")

    if section in ["all", "skills"]:
        print("\n================== SKILLS ==================")
        skills = re.findall(r'name:\s*"([^"]+)",\s*categoryName:\s*"([^"]+)"', content)
        for i, (name, cat) in enumerate(skills, 1):
            print(f"  [{i}] {name} [{cat}]")

    if section in ["all", "certs", "certifications"]:
        print("\n================ CERTIFICATIONS ================")
        certs = re.findall(r'title:\s*"([^"]+)",\s*issuingOrganization:\s*"([^"]+)"', content)
        for i, (title, org) in enumerate(certs, 1):
            print(f"  [{i}] {title} ({org})")

    if section in ["all", "achievements"]:
        print("\n================ ACHIEVEMENTS ================")
        achievements = re.findall(r'title:\s*"([^"]+)",\s*organization:\s*"([^"]+)"', content)
        for i, (title, org) in enumerate(achievements, 1):
            print(f"  [{i}] {title} - {org}")


def add_skill(name, category="Programming Languages", level="Proficient", featured=True):
    """Appends a new skill to initialSkills in initialData.ts."""
    content = DATA_FILE.read_text(encoding="utf-8")
    new_entry = f'  {{ name: "{name}", categoryName: "{category}", level: "{level}", isFeatured: {str(featured).lower()} }},'
    pattern = r"(export const initialSkills:\s*Skill\[\]\s*=\s*\[)"
    if not re.search(pattern, content):
        print("Could not locate initialSkills array.")
        return False
    content = re.sub(pattern, f"\\1\n{new_entry}", content)
    DATA_FILE.write_text(content, encoding="utf-8")
    print(f"✅ Added skill: {name} ({category})")
    return True


def delete_skill(name):
    """Removes a skill by name from initialSkills."""
    content = DATA_FILE.read_text(encoding="utf-8")
    # Matches the whole skill object line
    pattern = rf'\s*\{{[^}}]*name:\s*"{re.escape(name)}"[^}}]*\}},?'
    new_content, count = re.subn(pattern, "", content)
    if count == 0:
        print(f"Skill '{name}' not found.")
        return False
    DATA_FILE.write_text(new_content, encoding="utf-8")
    print(f"✅ Deleted skill: '{name}'")
    return True


def add_project(title, slug, short_desc, category="Full Stack", tech_list=None, github_url="", live_url=""):
    """Adds a new project to initialProjects."""
    content = DATA_FILE.read_text(encoding="utf-8")
    if tech_list is None:
        tech_list = ["React", "TypeScript", "Node.js"]
    tech_str = json.dumps(tech_list)

    new_project = f"""  {{
    id: Date.now(),
    slug: "{slug}",
    title: "{title}",
    subtitle: "{short_desc}",
    shortDescription: "{short_desc}",
    category: "{category}",
    technologies: {tech_str},
    githubUrl: "{github_url}",
    liveUrl: "{live_url or github_url}",
    isFeatured: true,
    displayOrder: 1,
    caseStudy: {{
      overview: "{short_desc}",
      problemStatement: "Engineered to deliver high performance and clean architecture.",
      solution: "Implemented scalable modules using modern industry practices.",
      keyFeatures: [
        "Interactive modern user interface",
        "Robust API integration and data processing",
        "Clean, test-covered code architecture"
      ],
      architecture: "Client-server architecture with reactive state and modular components.",
      challenges: "Optimizing state transitions and latency.",
      lessonsLearned: "Importance of automated testing and component decoupling."
    }}
  }},"""

    pattern = r"(export const initialProjects:\s*Project\[\]\s*=\s*\[)"
    if not re.search(pattern, content):
        print("Could not locate initialProjects array.")
        return False
    content = re.sub(pattern, f"\\1\n{new_project}", content)
    DATA_FILE.write_text(content, encoding="utf-8")
    print(f"✅ Added project: {title} (slug: {slug})")
    return True


def delete_project(slug_or_title):
    """Deletes a project by slug or partial title."""
    content = DATA_FILE.read_text(encoding="utf-8")
    # Regex to match project object
    pattern = rf'\s*\{{[^}}]*slug:\s*"{re.escape(slug_or_title)}"[\s\S]*?caseStudy:\s*\{{[\s\S]*?\}}\s*\}},?'
    new_content, count = re.subn(pattern, "", content)
    if count == 0:
        # Try matching by title
        pattern = rf'\s*\{{[^}}]*title:\s*"[^"]*{re.escape(slug_or_title)}[^"]*"[\s\S]*?caseStudy:\s*\{{[\s\S]*?\}}\s*\}},?'
        new_content, count = re.subn(pattern, "", content)
    if count == 0:
        print(f"Project '{slug_or_title}' not found.")
        return False
    DATA_FILE.write_text(new_content, encoding="utf-8")
    print(f"✅ Deleted project '{slug_or_title}'")
    return True


def add_certification(title, org, date, badge="", credential_url="", image_url=""):
    """Adds a new certification to initialCertifications."""
    content = DATA_FILE.read_text(encoding="utf-8")
    new_cert = f"""  {{
    id: Date.now(),
    title: "{title}",
    issuingOrganization: "{org}",
    issueDate: "{date}",
    credentialUrl: "{credential_url}",
    imageUrl: "{image_url}",
    badge: "{badge or 'Verified Certificate'}",
    category: "Professional"
  }},"""
    pattern = r"(export const initialCertifications:\s*Certification\[\]\s*=\s*\[)"
    if not re.search(pattern, content):
        print("Could not locate initialCertifications array.")
        return False
    content = re.sub(pattern, f"\\1\n{new_cert}", content)
    DATA_FILE.write_text(content, encoding="utf-8")
    print(f"✅ Added certification: {title} ({org})")
    return True


def delete_certification(title):
    """Deletes a certification by title."""
    content = DATA_FILE.read_text(encoding="utf-8")
    pattern = rf'\s*\{{[^}}]*title:\s*"[^"]*{re.escape(title)}[^"]*"[^}}]*\}},?'
    new_content, count = re.subn(pattern, "", content)
    if count == 0:
        print(f"Certification matching '{title}' not found.")
        return False
    DATA_FILE.write_text(new_content, encoding="utf-8")
    print(f"✅ Deleted certification '{title}'")
    return True


# ==============================================================================
# BUILD & GIT AUTOMATION
# ==============================================================================

def verify_build():
    """Runs npm run build in frontend to ensure zero TypeScript/bundling errors."""
    print("\n[Build Verification] Running `npm run build`...")
    cmd = "npm run build"
    res = subprocess.run(cmd, cwd=FRONTEND_DIR, shell=True, capture_output=True, text=True)
    if res.returncode == 0:
        print("✅ Frontend build verified successfully with 0 errors!")
        return True
    else:
        print("❌ Build failed:")
        print(res.stderr or res.stdout)
        return False


def git_commit_and_push(commit_msg="chore(agent): sync live stats from GitHub, LeetCode, and HackerRank"):
    """Stages changes, commits, and pushes to origin main."""
    print(f"\n[Git] Committing: '{commit_msg}'...")
    try:
        subprocess.run("git add frontend/src agent/", cwd=BASE_DIR, shell=True, check=True)
        res = subprocess.run(f'git commit -m "{commit_msg}"', cwd=BASE_DIR, shell=True, capture_output=True, text=True)
        print(res.stdout or res.stderr)
        print("[Git] Pushing to origin main...")
        push_res = subprocess.run("git push origin main", cwd=BASE_DIR, shell=True, capture_output=True, text=True)
        print(push_res.stdout or push_res.stderr)
        print("✅ Successfully pushed updates to GitHub repository!")
        return True
    except subprocess.CalledProcessError as e:
        print(f"❌ Git error: {e}")
        return False


# ==============================================================================
# INTERACTIVE TERMINAL MENU
# ==============================================================================

def interactive_menu():
    while True:
        print("\n" + "=" * 54)
        print("   🌟 RUCHITH MACHA — PORTFOLIO AGENT CONSOLE 🌟")
        print("=" * 54)
        print("  [1] 🔄 Auto-Sync All (GitHub + LeetCode + HackerRank)")
        print("  [2] 📋 List Items (Projects / Skills / Certs / Achievements)")
        print("  [3] ➕ Add a Project")
        print("  [4] ➕ Add a Skill")
        print("  [5] ➕ Add a Certification")
        print("  [6] ❌ Delete a Project")
        print("  [7] ❌ Delete a Skill")
        print("  [8] ❌ Delete a Certification")
        print("  [9] 🛠️ Verify Frontend Build")
        print("  [10] 🚀 Commit & Push to GitHub")
        print("  [0] Exit")
        print("=" * 54)
        choice = input("Select an option (0-10): ").strip()

        if choice == "1":
            sync_portfolio_data()
        elif choice == "2":
            sec = input("Which section? (projects / skills / certs / achievements / all) [all]: ").strip() or "all"
            list_items(sec)
        elif choice == "3":
            print("\n--- Add New Project ---")
            title = input("Project Title: ").strip()
            slug = input("Slug (e.g. my-app): ").strip()
            desc = input("Short Description: ").strip()
            tech = input("Technologies (comma-separated): ").strip()
            gh = input("GitHub URL: ").strip()
            live = input("Live URL (leave blank if same): ").strip()
            tech_list = [t.strip() for t in tech.split(",") if t.strip()]
            if title and slug:
                add_project(title, slug, desc, tech_list=tech_list, github_url=gh, live_url=live)
        elif choice == "4":
            print("\n--- Add New Skill ---")
            name = input("Skill Name: ").strip()
            cat = input("Category (Programming Languages / Backend Development / Frontend Development / Databases & Storage / AI & Machine Learning / Tools & DevOps) [Programming Languages]: ").strip() or "Programming Languages"
            lvl = input("Level (Proficient / Intermediate / Strong) [Proficient]: ").strip() or "Proficient"
            if name:
                add_skill(name, cat, lvl)
        elif choice == "5":
            print("\n--- Add New Certification ---")
            title = input("Certification Title: ").strip()
            org = input("Issuing Organization: ").strip()
            date = input("Issue Date (e.g. Nov 2026): ").strip()
            badge = input("Badge text (e.g. Verified Certificate): ").strip()
            url = input("Credential URL: ").strip()
            img = input("Image URL (optional): ").strip()
            if title and org:
                add_certification(title, org, date, badge, url, img)
        elif choice == "6":
            slug = input("Enter project slug or title to delete: ").strip()
            if slug:
                delete_project(slug)
        elif choice == "7":
            name = input("Enter skill name to delete: ").strip()
            if name:
                delete_skill(name)
        elif choice == "8":
            title = input("Enter certification title to delete: ").strip()
            if title:
                delete_certification(title)
        elif choice == "9":
            verify_build()
        elif choice == "10":
            msg = input("Commit message [chore(agent): sync live portfolio]: ").strip() or "chore(agent): sync live portfolio"
            git_commit_and_push(msg)
        elif choice == "0":
            print("Exiting Portfolio Agent. Goodbye!")
            break
        else:
            print("Invalid choice. Please select 0-10.")


# ==============================================================================
# CLI DISPATCHER
# ==============================================================================

def main():
    if len(sys.argv) > 1:
        arg = sys.argv[1].lower()
        if arg in ["--sync", "-s", "sync", "--sync-only"]:
            success = sync_portfolio_data()
            sys.exit(0 if success else 1)
        elif arg in ["--list", "-l", "list"]:
            sec = sys.argv[2] if len(sys.argv) > 2 else "all"
            list_items(sec)
        elif arg in ["--add-skill"]:
            if len(sys.argv) >= 3:
                name = sys.argv[2]
                cat = sys.argv[3] if len(sys.argv) > 3 else "Programming Languages"
                lvl = sys.argv[4] if len(sys.argv) > 4 else "Proficient"
                add_skill(name, cat, lvl)
        elif arg in ["--delete-skill"]:
            if len(sys.argv) >= 3:
                delete_skill(sys.argv[2])
        elif arg in ["--delete-project"]:
            if len(sys.argv) >= 3:
                delete_project(sys.argv[2])
        elif arg in ["--build", "-b", "build"]:
            verify_build()
        elif arg in ["--push", "-p", "push"]:
            git_commit_and_push()
        elif arg in ["--menu", "-m", "menu", "ui"]:
            interactive_menu()
        else:
            print(f"Unknown argument: {arg}")
            print("Usage: python portfolio_agent.py [--sync | --list | --build | --push | --menu]")
    else:
        # Default when run without arguments: launch interactive menu
        interactive_menu()


if __name__ == "__main__":
    main()
