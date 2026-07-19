const projects = [
  {
    id: 1,
    featured: true,
    title: "Coffee Sales Business Analysis",
    image: "/projects/coffee-dashboard.png",

    problem:
      "The company lacked visibility into sales performance, regional trends, and product profitability.",

    solution:
      "Developed an interactive Power BI dashboard integrated with SQL data to monitor KPIs, regional sales, and product performance.",
    
    insights: [
      "Identified top-performing products and regions",
      "Tracked monthly sales trends",
      "Built KPI cards for revenue and profit",
    ],

    tools: ["Power BI", "SQL", "Excel"],

    github: "https://github.com/JYOTHI-SRINIVAS-MANCHI",
    demo: "",
    accent: "amber",
    stats: {
    dataset: "50K+ Rows",
    visuals: "12",
    kpis: "8",
},
  },

  {
    id: 2,
    featured: false ,
    title: "HR Workforce Dashboard",
    image: "/projects/hr-dashboard.png",

    problem:
      "HR lacked a centralized view of employee demographics, attrition, and department performance.",

    solution:
      "Designed an interactive HR dashboard using Power BI and Excel to monitor workforce metrics.",

    insights: [
      "Department-wise employee distribution",
      "Attrition analysis",
      "Gender and age insights",
    ],

    tools: ["Power BI", "Excel", "Power Query"],

    github: "https://github.com/JYOTHI-SRINIVAS-MANCHI",
    demo: "",
    accent: "emerald",
    stats: {
    dataset: "1,470 Employees",
    visuals: "10",
    kpis: "7",
},
  },

  {
    id: 3,
    featured: true,
    title: "Amazon Sales Dashboard",
    image: "/projects/amazon-dashboard.png",

    problem:
      "Analyzed Amazon sales data to uncover sales trends and customer purchasing behavior.",

    solution:
      "Created a Power BI dashboard with interactive filtering and KPI visualizations.",

    insights: [
      "Top-selling categories",
      "Sales trends over time",
      "Regional performance",
    ],

    tools: ["Power BI"],

    github: "https://github.com/JYOTHI-SRINIVAS-MANCHI",
    demo: "",
    accent: "orange",

    stats: {
    dataset: "120K Orders",
    visuals: "15",
    kpis: "10",
},
  },

  {
    id: 4,
    featured: false,
    title: "Blinkit Dashboard",
    image: "/projects/blinkit-dashboard.png",

    problem:
      "Evaluated grocery sales performance and customer purchasing patterns.",

    solution:
      "Built an analytical dashboard highlighting outlet performance and product insights.",

    insights: [
      "Outlet comparison",
      "Product category performance",
      "Revenue distribution",
    ],

    tools: ["Power BI"],

    github: "https://github.com/JYOTHI-SRINIVAS-MANCHI",
    demo: "",
    accent: "lime",

    stats: {
    dataset: "8,500 Products",
    visuals: "11",
    kpis: "9",
},
  },

  {
    id: 5,
    featured: true,
    title: "PhonePe Transaction Insights",
    image: "/projects/phonepe-dashboard.png",

    problem:
      "Explored digital payment transactions across different states and years.",

    solution:
      "Developed an interactive Power BI dashboard to analyze transaction growth and user adoption.",

    insights: [
      "State-wise transaction trends",
      "Growth over time",
      "User adoption patterns",
    ],

    tools: ["Power BI"],

    github: "https://github.com/JYOTHI-SRINIVAS-MANCHI",
    demo: "",
    accent: "purple",

    stats: {
    dataset: "1M+ Transactions",
    visuals: "14",
    kpis: "11",
},
  },
];

export default projects;