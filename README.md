# RoadWatch AI - Road Infrastructure Assessment Platform

RoadWatch AI is an AI-powered road assessment and health scoring platform built for infrastructure monitoring, damage detection, and smart maintenance planning.

---

## 📁 Repository Structure

```
PBL/
├── frontend/                # Next.js 15 + TypeScript Frontend Application
│   ├── public/              # Static media & demonstration road imagery
│   └── src/
│       ├── app/             # App Router pages (Dashboard, Assess, Reports, Analytics, Settings)
│       ├── components/      # UI components, visualizers, half gauges, charts & layouts
│       ├── context/         # Assessment & Sidebar state providers
│       ├── lib/             # Health score engine, damage detection simulator & animation system
│       └── types/           # Strongly-typed TypeScript interfaces & definitions
│
└── backend/                 # Backend / ML Services (Coming soon)
```

---

## 🚀 Getting Started with Frontend

### 1. Prerequisites
- Node.js (v18.17+ or v20+)
- npm or yarn

### 2. Installation & Running
```bash
# Navigate to the frontend directory
cd frontend

# Install dependencies
npm install

# Start the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 🛠️ Key Frontend Features
- **AI Damage Detection**: Interactive bounding boxes for Potholes, Cracks, Surface Wear, Edge Damage, and Patch Repairs.
- **Road Health Score Engine (`0–100`)**: Standardized penalty deductions and health categorization (*Excellent*, *Good*, *Moderate*, *Poor*, *Critical*).
- **Interactive Analytics & Dashboards**: Built with Recharts with custom SVG slices, distribution breakdowns, and trend monitoring.
- **Smart Report Generation**: Comprehensive assessment summaries with CSV export and historical log filters.
- **Enterprise-Grade UI**: Responsive design with collapsible icon sidebar and subtle viewport entrance animations.
