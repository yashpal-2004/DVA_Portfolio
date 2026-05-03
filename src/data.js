const base = import.meta.env.BASE_URL

const projects = [
  {
    name: "Global AQI Analytics Suite",
    description: "A sophisticated Tableau-based environmental intelligence platform providing granular insights into global Air Quality Index (AQI) trends, mitigation strategies, and cross-regional comparative analytics.",
    image: `${base}aqi_project.png`,
    tags: ["tableau", "dashboard", "data-viz", "environment"],
    github: "#",
    live: "https://public.tableau.com/app/profile/mausam.kumar8507/viz/Tableau_Dashboard_Final/DB-3Solutions?publish=yes"
  },
  {
    name: "Strategic Financial Valuation Model",
    description: "Comprehensive equity valuation and financial modeling for BEL and HAL. This project leverages Earnings Per Share (EPS), Price-to-Earnings (P/E), and Price-to-Sales (P/S) ratios to deliver deep-dive corporate fundamental analysis.",
    image: `${base}project1.png`,
    tags: ["excel", "finance", "data-analysis"],
    github: "#",
    live: "https://rishihoodeduin-my.sharepoint.com/:x:/g/personal/ash_2024_rishihood_edu_in/IQBbGoQPq5u0SLtJhKmqlhSQAcHgr4ppBbgscZXhsJnJb5o?e=wZgwOu"
  },
  {
    name: "Advanced DuPont Performance Matrix",
    description: "A 3-stage and 5-stage DuPont analysis dashboard designed to evaluate corporate profitability. It provides a detailed breakdown of ROA and ROE metrics, enabling precise assessment of operational leverage and asset efficiency.",
    image: `${base}project2.png`,
    tags: ["excel", "finance", "dashboard"],
    github: "#",
    live: "https://rishihoodeduin-my.sharepoint.com/:x:/g/personal/ash_2024_rishihood_edu_in/IQAL6yxnUDqJQYb0YDBQXqfWAWRR0ethlFhi_n2mPbYjHZw?e=gOOFzF"
  },
  {
    name: "AI Transformation & Workforce Sustainability Analytics",
    description: "A data-driven exploration into the impact of AI adoption on corporate ecosystems. This dashboard analyzes the equilibrium between productivity gains and workforce stability, focusing on burnout risk and long-term organizational health.",
    image: `${base}project3.png`,
    tags: ["dashboard", "data-viz", "analytics"],
    github: "#",
    live: "https://docs.google.com/spreadsheets/d/1hXWgkVV1PRSaZfl86P68GkNQflubBdjYmwfvNE2n8Pk/edit?gid=1369173376#gid=1369173376"
  }
]

export default projects
