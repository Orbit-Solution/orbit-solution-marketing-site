import { createFileRoute } from "@tanstack/react-router";
import {
  Calculator, Boxes, Users, Briefcase, ShoppingCart, FolderKanban, BarChart3,
  Cloud, Layers, Workflow, Settings2, ShieldCheck, LineChart, Cpu, ArrowRight, Check, MousePointer2, Home, Building2, Mail, Database, Printer, Plug, SlidersHorizontal, Factory, Package, BadgeCheck,
} from "lucide-react";

const ERP_URL = "https://erp.orbitsolution.site/";
const DOCS_URL = "https://docs.orbitsolution.site/";
const SITE_URL = "https://www.orbitsolution.site/";
const MARKETING_URL = "https://orbitnext.orbitsolution.site/";


export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "OrbitNext ERP – Smart Cloud ERP & Business Management" },
      { name: "description", content: "Cloud ERP by Orbit Solution: accounting, inventory, CRM, HR, procurement, projects and reporting in one platform." },
      { property: "og:title", content: "OrbitNext ERP – Smart Cloud ERP" },
      { property: "og:description", content: "Simplify operations, automate workflows and accelerate growth with OrbitNext ERP." },
      { property: "og:url", content: MARKETING_URL },
      { name: "twitter:title", content: "OrbitNext ERP | Cloud Business Management" },
      { name: "twitter:description", content: "Bring finance, inventory, sales, HR and projects together with OrbitNext ERP." },
    ],
    links: [{ rel: "canonical", href: MARKETING_URL }],
    scripts: [{ type: "application/ld+json", children: JSON.stringify({
      "@context": "https://schema.org", "@type": "SoftwareApplication", name: "OrbitNext ERP",
      applicationCategory: "BusinessApplication", operatingSystem: "Web", url: MARKETING_URL,
      description: "Cloud ERP for accounting, inventory, sales, human resources, procurement and projects.",
      provider: { "@type": "Organization", name: "Orbit Solution", url: SITE_URL },
    }) }],
  }),
  component: Index,
});

const modules = [
  { icon: Calculator, title: "Accounting & Finance", items: ["General ledger & reports", "Payables & receivables", "Invoicing & expenses", "Budgeting & analytics"] },
  { icon: Boxes, title: "Inventory & Warehouse", items: ["Stock tracking", "Multiple warehouses", "Transfers & adjustments", "Inventory valuation"] },
  { icon: Briefcase, title: "Sales & CRM", items: ["Leads & customers", "Quotations & orders", "Sales pipeline", "Performance reporting"] },
  { icon: Users, title: "Human Resources", items: ["Employee records", "Attendance & leave", "Payroll", "HR workflows"] },
  { icon: ShoppingCart, title: "Procurement", items: ["Supplier management", "Purchase orders", "Material requests", "Purchase analytics"] },
  { icon: FolderKanban, title: "Projects & Tasks", items: ["Project planning", "Task tracking", "Timesheets", "Cost monitoring"] },
  { icon: BarChart3, title: "Business Intelligence", items: ["Interactive dashboards", "Custom reports", "Financial analytics", "Data-driven decisions"] },
];

const reasons = [
  { icon: Layers, title: "Centralized platform", text: "Run every core operation from a single system." },
  { icon: Cloud, title: "Cloud-based", text: "Secure access from any web browser, anywhere." },
  { icon: LineChart, title: "Scalable", text: "Grows with your team, branches and volume." },
  { icon: Workflow, title: "Automation", text: "Cut repetitive manual work across departments." },
  { icon: Settings2, title: "Custom workflows", text: "Shape processes around how you actually work." },
  { icon: ShieldCheck, title: "Role-based access", text: "Fine-grained permissions for every user." },
  { icon: BarChart3, title: "Integrated reporting", text: "Real-time visibility across the business." },
  { icon: Cpu, title: "Modern technology", text: "Built on the proven Frappe & ERPNext ecosystem." },
];

const industries = ["Retail & Wholesale", "Manufacturing", "Information Technology", "Professional Services", "Distribution & Logistics", "E-commerce", "Trading Companies", "SMEs", "Startups"];
const stack = ["Frappe", "ERPNext", "Python", "JavaScript", "MariaDB", "Redis", "Docker", "Nginx", "AWS"];

function Logo() {
  return (
   <a href="#top" className="flex items-center gap-2 font-display text-lg font-bold">
  <img
    src="/logo.png"
    alt="OrbitNext ERP Logo"
    className="brand-logo h-8 w-8 object-contain"
  />
  OrbitNext <span className="text-sky">ERP</span>
</a>
  );
}

function DashboardPreview() {
  const navigation = [
    { icon: Home, label: "Home" }, { icon: Building2, label: "Company" },
    { icon: Users, label: "Users" }, { icon: Building2, label: "Organization" },
    { icon: ShieldCheck, label: "Access" }, { icon: Printer, label: "Printing" },
    { icon: Mail, label: "Email" }, { icon: Database, label: "Data" },
    { icon: Plug, label: "Integrations" }, { icon: Settings2, label: "Settings" },
  ];
  const steps = [
    { icon: Calculator, title: "Accounts", description: "Get your books ready" },
    { icon: Briefcase, title: "Selling", description: "Make your first sale" },
    { icon: ShoppingCart, title: "Buying", description: "Order from your suppliers" },
    { icon: Package, title: "Stock", description: "Keep track of your stock" },
    { icon: Factory, title: "Manufacturing", description: "Plan and run production" },
    { icon: FolderKanban, title: "Projects", description: "Plan and deliver projects" },
    { icon: BadgeCheck, title: "Quality", description: "Keep quality in check" },
  ];
  return (
    <div className="erp-preview" role="img" aria-label="Illustrative OrbitNext dashboard showing setup navigation and getting started tasks">
      <div className="erp-sidebar">
        <div className="erp-sidebar-heading">Setup <span>⌄</span></div>
        <div className="erp-nav">{navigation.map(({ icon: Icon, label }, index) => (
          <div className={`erp-nav-item ${index === 0 ? "erp-nav-active" : ""}`} key={label}><Icon aria-hidden="true" /><span>{label}</span></div>
        ))}</div>
      </div>
      <div className="erp-main">
        <div className="erp-topbar"><strong>Home</strong><span>•••</span></div>
        <div className="erp-content">
          <div className="erp-welcome">
            <div className="erp-welcome-header"><div><h3>Welcome to OrbitNext</h3><p>Get to know your workspace</p></div><span>Dismiss</span></div>
            <div className="erp-progress"><i /><i /><i /><i /><i /><i /></div>
            <div className="erp-invite"><div className="erp-invite-title"><span className="erp-circle" />Invite your team</div><p>Add the people you work with and choose what they can see.</p><span className="erp-add-user">Add User <span>→</span></span><span className="erp-import">Import</span></div>
            <div className="erp-steps">{steps.map(({ icon: Icon, title, description }) => <div className="erp-step" key={title}><Icon aria-hidden="true" /><strong>{title}</strong><span>{description}</span></div>)}</div>
          </div>
          <div className="erp-chart"><span>Profit and Loss</span><div className="erp-chart-lines" /></div>
        </div>
      </div>
      <span className="demo-cursor" aria-hidden="true"><MousePointer2 fill="white" strokeWidth={1.5} /></span>
    </div>
  );
}

function Index() {
  return (
    <div id="top" className="min-h-screen bg-background text-foreground">
      {/* Header */}
      <header className="sticky top-0 z-50 border-b border-white/10 bg-navy/90 text-navy-foreground backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
          <Logo />
          <nav className="hidden items-center gap-8 text-sm text-navy-foreground/75 md:flex">
            <a href="#modules" className="hover:text-navy-foreground">Modules</a>
            <a href="#product" className="hover:text-navy-foreground">Product</a>
            <a href="#why" className="hover:text-navy-foreground">Why OrbitNext</a>
            <a href="#industries" className="hover:text-navy-foreground">Industries</a>
            <a href="#contact" className="hover:text-navy-foreground">Contact</a>
            <a href={DOCS_URL} className="hover:text-navy-foreground">Docs</a>
          </nav>
          <a href={ERP_URL} className="rounded-md bg-white px-4 py-2 text-sm font-semibold text-navy transition hover:bg-neutral-200 hover:text-navy">
            Sign in
          </a>
        </div>
      </header>

      {/* Hero */}
      <section className="relative overflow-hidden bg-navy text-navy-foreground">
        <div className="orbit-grid hero-grid absolute inset-0 opacity-40" />
        <div className="orbit-ring absolute -right-40 -top-40 h-[560px] w-[560px] rounded-full border border-white/10" />
        <div className="orbit-ring orbit-ring-inner absolute -right-16 -top-16 h-[320px] w-[320px] rounded-full border border-sky/30" />
        <div className="hero-entrance relative mx-auto grid max-w-6xl gap-14 px-6 py-24 md:grid-cols-[1.1fr_1fr] md:py-32">
          <div>
            <p className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/15 px-3 py-1 text-xs uppercase tracking-[0.2em] text-sky">
              Smart Cloud ERP
            </p>
            <h1 className="font-display text-5xl font-bold leading-[1.05] md:text-6xl">
              Simplify operations.<br />Automate workflows.<br />
              <span className="text-sky">Accelerate growth.</span>
            </h1>
            <p className="mt-6 max-w-lg text-lg text-navy-foreground/70">
              OrbitNext ERP brings finance, inventory, sales, HR, procurement and projects together in one cloud platform built for growing businesses.
            </p>
            <div className="mt-10 flex flex-wrap gap-4">
              <a href={ERP_URL} className="inline-flex items-center gap-2 rounded-md bg-white px-6 py-3 font-semibold text-navy transition hover:bg-neutral-200 hover:text-navy">
                Access OrbitNext ERP <ArrowRight className="h-4 w-4" />
              </a>
              <a href="#contact" className="inline-flex items-center rounded-md border border-white/25 px-6 py-3 font-semibold transition hover:bg-white/10">
                Book a demo
              </a>
            </div>
          </div>
          {/* Illustrative dashboard */}
          <div className="dashboard-float relative self-center rounded-xl border border-white/10 bg-white/5 p-5 shadow-2xl backdrop-blur-sm">
            <div className="mb-4 flex items-center justify-between text-xs text-navy-foreground/60">
              <span>Business overview</span><span>Illustrative preview</span>
            </div>
            <div className="grid grid-cols-3 gap-3">
              {[["Revenue", "LKR 4.2M", "+12%"], ["Orders", "1,284", "+8%"], ["Stock value", "LKR 9.6M", "+3%"]].map(([l, v, d]) => (
                <div key={l} className="rounded-lg bg-white/5 p-3">
                  <p className="text-[11px] text-navy-foreground/60">{l}</p>
                  <p className="mt-1 font-display text-lg font-semibold">{v}</p>
                  <p className="text-[11px] text-sky">{d}</p>
                </div>
              ))}
            </div>
            <div className="dashboard-bars mt-4 flex h-36 items-end gap-2 rounded-lg bg-white/5 p-4">
              {[40, 55, 35, 70, 60, 85, 75, 95, 80, 100, 90, 110].map((h, i) => (
                <div key={i} className="flex-1 rounded-t bg-sky/80" style={{ height: `${(h / 110) * 100}%` }} />
              ))}
            </div>
            <div className="mt-4 space-y-2 text-sm">
              {["Invoice INV-0482 paid", "Stock transfer to Colombo WH", "Payroll processed for 64 staff"].map((t) => (
                <div key={t} className="flex items-center gap-2 rounded-md bg-white/5 px-3 py-2 text-navy-foreground/80">
                  <Check className="h-4 w-4 text-sky" /> {t}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Stack strip */}
      <section className="border-b border-border bg-secondary">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-center gap-x-10 gap-y-3 px-6 py-6 text-sm font-semibold uppercase tracking-widest text-muted-foreground">
          {stack.map((s) => <span key={s}>{s}</span>)}
        </div>
      </section>

      {/* Modules */}
      <section id="modules" className="mx-auto max-w-6xl px-6 py-24">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-primary">Modules</p>
          <h2 className="mt-3 font-display text-4xl font-bold text-navy">Everything your business runs on, in one place.</h2>
        </div>
        <div className="mt-14 grid gap-px overflow-hidden rounded-xl border border-border bg-border sm:grid-cols-2 lg:grid-cols-4">
          {modules.map(({ icon: Icon, title, items }) => (
            <div key={title} className="module-card bg-background p-7">
              <Icon className="h-7 w-7 text-primary" />
              <h3 className="mt-5 font-display text-lg font-semibold text-navy">{title}</h3>
              <ul className="mt-3 space-y-1.5 text-sm text-muted-foreground">
                {items.map((i) => <li key={i}>{i}</li>)}
              </ul>
            </div>
          ))}
          <div className="module-card module-card-cta flex flex-col justify-between bg-navy p-7 text-navy-foreground">
            <p className="font-display text-lg font-semibold">Need something specific?</p>
            <p className="text-sm text-navy-foreground/70">We customize OrbitNext to fit your workflows.</p>
            <a href="#contact" className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-sky">Talk to us <ArrowRight className="h-4 w-4" /></a>
          </div>
        </div>
      </section>

      {/* Product screenshots can be replaced using productImages above. */}
      <section id="product" className="product-section overflow-hidden border-t border-border bg-secondary">
        <div className="mx-auto max-w-6xl px-6 py-24">
          <div className="grid items-end gap-6 md:grid-cols-2">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-primary">A closer look</p>
              <h2 className="mt-3 font-display text-4xl font-bold text-navy">Your whole business, in view.</h2>
            </div>
            <p className="max-w-lg text-muted-foreground">Explore the OrbitNext dashboard and see how your business tools come together in one workspace.</p>
          </div>
          <div className="product-gallery mt-12">
            <DashboardPreview />
          </div>
        </div>
      </section>

      {/* Why */}
      <section id="why" className="bg-navy text-navy-foreground">
        <div className="mx-auto max-w-6xl px-6 py-24">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-sky">Why OrbitNext</p>
          <h2 className="mt-3 max-w-2xl font-display text-4xl font-bold">Built to make complex operations feel simple.</h2>
          <div className="mt-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
            {reasons.map(({ icon: Icon, title, text }) => (
              <div key={title} className="reason-card">
                <div className="grid h-11 w-11 place-items-center rounded-lg border border-white/15"><Icon className="h-5 w-5 text-sky" /></div>
                <h3 className="mt-4 font-semibold">{title}</h3>
                <p className="mt-1 text-sm text-navy-foreground/65">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Industries */}
      <section id="industries" className="mx-auto max-w-6xl px-6 py-24">
        <div className="grid gap-12 md:grid-cols-2">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-primary">Industries</p>
            <h2 className="mt-3 font-display text-4xl font-bold text-navy">For businesses in Sri Lanka, Australia and beyond.</h2>
            <p className="mt-5 text-muted-foreground">From small teams to scaling enterprises, OrbitNext gives you a flexible foundation for digital transformation.</p>
          </div>
          <div className="flex flex-wrap content-start gap-3">
            {industries.map((i) => (
              <span key={i} className="rounded-full border border-border px-4 py-2 text-sm font-medium text-navy">{i}</span>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section id="contact" className="px-6 pb-24">
        <div className="relative mx-auto max-w-6xl overflow-hidden rounded-2xl bg-navy px-8 py-16 text-center text-navy-foreground md:px-16">
          <div className="orbit-grid absolute inset-0 opacity-30" />
          <div className="relative">
            <h2 className="font-display text-4xl font-bold">Ready to put your business in orbit?</h2>
            <p className="mx-auto mt-4 max-w-xl text-navy-foreground/70">Get in touch for ERP implementation, customization and technology solutions.</p>
            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <a href={ERP_URL} className="rounded-md bg-white px-6 py-3 font-semibold text-navy transition hover:bg-neutral-200 hover:text-navy">Access OrbitNext ERP</a>
              <a href={DOCS_URL} className="rounded-md border border-white/25 px-6 py-3 font-semibold transition hover:bg-white/10">Read the docs</a>
              <a href={SITE_URL} className="rounded-md border border-white/25 px-6 py-3 font-semibold transition hover:bg-white/10">Visit Orbit Solution</a>
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-border">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 py-8 text-sm text-muted-foreground md:flex-row">
          <div className="text-navy"><Logo /></div>
          <p>© {new Date().getFullYear()} Orbit Solution. Built on Frappe & ERPNext.</p>
        </div>
      </footer>
    </div>
  );
}
