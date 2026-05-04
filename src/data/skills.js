// ═══════════════════════════════════════════════
//  SKILLS.JS  —  Edit to add/remove skills
// ═══════════════════════════════════════════════

export const skillCategories = [
  {
    id: "frontend",
    label: "Frontend",
    icon: "fa-solid fa-code",
    color: "#00c8f0",
    skills: ["HTML5", "CSS3", "JavaScript", "React", "Tailwind CSS", "Responsive Design"],
  },
  {
    id: "backend",
    label: "Backend",
    icon: "fa-solid fa-server",
    color: "#a78bfa",
    skills: ["Node.js", "Python", "PHP", "REST APIs", "MySQL", "MongoDB"],
  },
  {
    id: "security",
    label: "Cybersecurity",
    icon: "fa-solid fa-shield-halved",
    color: "#ff5f2e",
    skills: ["Ethical Hacking", "Penetration Testing", "Network Security", "Kali Linux", "Wireshark", "OSINT"],
  },
  {
    id: "tools",
    label: "Tools & Workflow",
    icon: "fa-brands fa-git-alt",
    color: "#6fffa0",
    skills: ["Git", "VS Code", "Linux", "Figma", "npm", "Docker"],
  },
  {
    id: "learning",
    label: "Currently Learning",
    icon: "fa-solid fa-graduation-cap",
    color: "#f0c040",
    skills: ["TypeScript", "Next.js", "Firebase", "Cloud Security", "Rust"],
  },
];

export const codeShowcase = [
  {
    id: 1,
    filename: "port-scanner.py",
    language: "python",
    badge: "Python",
    code: `# Simple TCP port scanner
import socket

def scan_ports(host, ports):
    open_ports = []
    for port in ports:
        s = socket.socket(
            socket.AF_INET,
            socket.SOCK_STREAM
        )
        s.settimeout(1)
        result = s.connect_ex(
            (host, port)
        )
        if result == 0:
            open_ports.append(port)
            print(f"[OPEN] Port {port}")
        s.close()
    return open_ports`,
  },
  {
    id: 2,
    filename: "auth-middleware.js",
    language: "javascript",
    badge: "Node.js",
    code: `// JWT route protection middleware
const jwt = require('jsonwebtoken');

const protect = (req, res, next) => {
  const token = req.headers
    .authorization?.split(' ')[1];

  if (!token) return
    res.status(401).json({
      error: 'Unauthorized'
    });
  try {
    req.user = jwt.verify(
      token, process.env.SECRET
    );
    next();
  } catch {
    res.status(403).json({
      error: 'Invalid token'
    });
  }
};`,
  },
  {
    id: 3,
    filename: "fetch-data.js",
    language: "javascript",
    badge: "JavaScript",
    code: `// Async fetch with error handling
const fetchData = async (url) => {
  try {
    const res = await fetch(url, {
      headers: {
        'Content-Type':
          'application/json'
      }
    });
    if (!res.ok) throw new
      Error(\`HTTP \${res.status}\`);
    return await res.json();
  } catch (err) {
    console.error(
      'Fetch failed:', err
    );
    return null;
  }
};`,
  },
  {
    id: 4,
    filename: "ProjectCard.jsx",
    language: "jsx",
    badge: "React",
    code: `// Reusable project card component
import { useState } from 'react';

export default function ProjectCard(
  { title, desc, tech, url }
) {
  const [hov, setHov] =
    useState(false);

  return (
    <div
      className={hov
        ? 'card card--hov'
        : 'card'}
      onMouseEnter={() =>
        setHov(true)}
      onMouseLeave={() =>
        setHov(false)}
    >
      <h3>{title}</h3>
      <p>{desc}</p>
    </div>
  );
}`,
  },
];