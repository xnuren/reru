import { useState, type FormEvent } from "react";
import {
  Accordion,
  AccordionItem,
  Button,
  Column,
  Content,
  Grid,
  Header,
  HeaderGlobalBar,
  HeaderMenuItem,
  HeaderName,
  HeaderNavigation,
  InlineNotification,
  SkipToContent,
  Tag,
  TextInput,
  Theme,
  Tile,
  Toggle,
} from "@carbon/react";
import { Activity, ArrowRight, CloudMonitoring, Dashboard } from "@carbon/icons-react";
import { PlacementDonut } from "./components/PlacementDonut";
import { WarmupChart } from "./components/WarmupChart";

const NAV_ITEMS = [
  { label: "Features", href: "#features" },
  { label: "How it works", href: "#how" },
  { label: "Demo", href: "#demo" },
  { label: "Pricing", href: "#pricing" },
  { label: "FAQ", href: "#faq" },
] as const;

const LOGOS = ["Northline", "Parcelstack", "Coledger", "Harbor Health"] as const;

const FEATURES = [
  {
    Icon: Dashboard,
    title: "Validate every list",
    body: "Syntax, MX, disposable and catch-all checks in a single pass, so bad addresses never reach your sending domain.",
  },
  {
    Icon: Activity,
    title: "Warmup that builds trust",
    body: "New domains ramp from cold to trusted with paced sends and engaged replies — no manual schedules to babysit.",
  },
  {
    Icon: CloudMonitoring,
    title: "Placement you can see",
    body: "Seed tests across providers show exactly where mail lands: primary inbox, promotions, or spam.",
  },
] as const;

const STEPS = [
  {
    step: "01",
    title: "Upload your list",
    body: "Drop a CSV. We parse and normalize every address before a single check runs.",
  },
  {
    step: "02",
    title: "We run the checks",
    body: "Syntax, MX, disposable and catch-all detection run together, with risk flags on anything borderline.",
  },
  {
    step: "03",
    title: "Export the clean list",
    body: "Download only the addresses worth sending to, and send with your domain reputation intact.",
  },
] as const;

const PLANS = [
  {
    name: "Starter",
    price: "$1",
    unit: "per check run",
    features: ["Syntax + MX checks", "Disposable detection", "Catch-all flagging", "CSV export"],
    cta: "Try a check",
    featured: false,
  },
  {
    name: "Growth",
    price: "Volume",
    unit: "usage pricing",
    features: ["Everything in Starter", "Placement tests", "Domain warmup scheduling", "API + MCP access"],
    cta: "Start with $1",
    featured: true,
  },
  {
    name: "Scale",
    price: "Custom",
    unit: "annual agreement",
    features: ["Pre-warmed inboxes", "Reputation monitoring", "Priority support"],
    cta: "Talk to sales",
    featured: false,
  },
] as const;

const TESTIMONIALS = [
  {
    quote: "We cut bounces under 1.2% and stopped guessing about spam-folder placement.",
    name: "Lena Voss",
    role: "Head of Lifecycle, Northline",
  },
  {
    quote: "Our fresh subdomain reached steady volume without a single provider block.",
    name: "Marcus Iqbal",
    role: "Founder, Parcelstack",
  },
  {
    quote: "The API drops cleanly into our existing send pipeline. Boring in the best way.",
    name: "Priya Nandakumar",
    role: "Engineering, Coledger",
  },
] as const;

const FAQS = [
  {
    q: "What does a validation check actually cover?",
    a: "Every run checks syntax, MX records, disposable domains and catch-all handling in one pass. You export only the addresses that pass, so bad mail never reaches your sending domain.",
  },
  {
    q: "How is catch-all different from valid?",
    a: "A catch-all domain accepts mail for every address, including ones that do not exist. We flag catch-all results separately so you can decide how much risk to keep.",
  },
  {
    q: "How long does domain warmup take?",
    a: "Warmup ramps a fresh domain from cold to trusted with paced, engaged traffic. Most domains reach steady sending volume over several weeks, and placement tests show reputation as it builds.",
  },
  {
    q: "Can I validate from code or my AI assistant?",
    a: "Yes. The API and MCP server run the same checks from your pipeline, terminal or assistant — no dashboard clicking required.",
  },
  {
    q: "How does pricing work?",
    a: "Run validation checks for just $1 each run, with no subscription required. Volume pricing kicks in automatically as runs grow.",
  },
] as const;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function scrollToId(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
}

export default function App() {
  const [dark, setDark] = useState(false);
  const [openFaqs, setOpenFaqs] = useState<ReadonlySet<number>>(new Set([0]));
  const [email, setEmail] = useState("");
  const [emailInvalid, setEmailInvalid] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const toggleFaq = (index: number) => {
    setOpenFaqs((current) => {
      const next = new Set(current);
      if (next.has(index)) {
        next.delete(index);
      } else {
        next.add(index);
      }
      return next;
    });
  };

  const onGetStarted = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!EMAIL_RE.test(email.trim())) {
      setEmailInvalid(true);
      return;
    }
    setEmailInvalid(false);
    setSubmitted(true);
  };

  return (
    <Theme theme={dark ? "g100" : "white"}>
      <Header aria-label="reru">
        <SkipToContent href="#main-content" />
        <HeaderName href="#main-content" prefix="reru">
          Email Deliverability Solutions
        </HeaderName>
        <HeaderNavigation aria-label="reru">
          {NAV_ITEMS.map((item) => (
            <HeaderMenuItem key={item.href} href={item.href}>
              {item.label}
            </HeaderMenuItem>
          ))}
        </HeaderNavigation>
        <HeaderGlobalBar>
          <Toggle
            id="theme-toggle"
            size="sm"
            labelText="Theme"
            labelA="Light"
            labelB="Dark"
            toggled={dark}
            onToggle={(checked) => setDark(checked)}
          />
        </HeaderGlobalBar>
      </Header>

      <Content id="main-content" className="page-content">
        <div className="page-stack">
          {/* Hero */}
          <Grid>
            <Column sm={4} md={8} lg={8}>
              <div className="hero-stack">
                <p className="cds--label-01 tile-label">Email Deliverability Solutions</p>
                <h1 className="cds--productive-heading-06">Know where your email lands.</h1>
                <p className="cds--body-long-01">
                  reru validates every address, warms every domain, and shows exactly where your
                  mail lands — before you press send.
                </p>
                <div className="btn-row">
                  <Button kind="primary" size="lg" renderIcon={ArrowRight} onClick={() => scrollToId("get-started")}>
                    Start validating
                  </Button>
                  <Button kind="tertiary" size="lg" onClick={() => scrollToId("demo")}>
                    See the demo
                  </Button>
                </div>
              </div>
            </Column>
            <Column sm={4} md={8} lg={8}>
              <Tile className="surface-tile chart-frame">
                <PlacementDonut />
              </Tile>
            </Column>
          </Grid>

          {/* Logo strip */}
          <Grid withRowGap>
            <Column sm={4} md={8} lg={16}>
              <p className="cds--body-short-01 tile-helper">Trusted by sending teams at</p>
            </Column>
            {LOGOS.map((logo) => (
              <Column key={logo} sm={2} md={2} lg={4}>
                <p className="cds--productive-heading-03">{logo}</p>
              </Column>
            ))}
          </Grid>

          {/* Features */}
          <section id="features" className="anchor-offset section-stack">
            <Grid>
              <Column sm={4} md={8} lg={16}>
                <div className="heading-stack">
                  <p className="cds--label-01 tile-label">Platform</p>
                  <h2 className="cds--productive-heading-04">Everything between you and the inbox</h2>
                  <p className="cds--body-long-01">
                    Three tools, one workflow: clean the list, warm the domain, watch the placement.
                  </p>
                </div>
              </Column>
            </Grid>
            <Grid narrow className="tile-grid">
              {FEATURES.map((feature) => (
                <Column key={feature.title} sm={4} md={4} lg={4}>
                  <Tile className="surface-tile">
                    <div className="tile-stack">
                      <feature.Icon size={32} aria-hidden />
                      <h3 className="cds--productive-heading-03">{feature.title}</h3>
                      <p className="cds--body-short-01">{feature.body}</p>
                    </div>
                  </Tile>
                </Column>
              ))}
            </Grid>
          </section>

          {/* How it works */}
          <section id="how" className="anchor-offset section-stack">
            <Grid>
              <Column sm={4} md={8} lg={16}>
                <div className="heading-stack">
                  <p className="cds--label-01 tile-label">How it works</p>
                  <h2 className="cds--productive-heading-04">From messy list to clean send</h2>
                </div>
              </Column>
            </Grid>
            <Grid narrow className="tile-grid">
              {STEPS.map((step) => (
                <Column key={step.step} sm={4} md={4} lg={4}>
                  <Tile className="surface-tile">
                    <div className="tile-stack">
                      <p className="cds--productive-heading-04 tile-label">{step.step}</p>
                      <h3 className="cds--productive-heading-03">{step.title}</h3>
                      <p className="cds--body-short-01">{step.body}</p>
                    </div>
                  </Tile>
                </Column>
              ))}
            </Grid>
          </section>

          {/* Demo / showcase */}
          <section id="demo" className="anchor-offset section-stack">
            <Grid>
              <Column sm={4} md={8} lg={16}>
                <div className="heading-stack">
                  <p className="cds--label-01 tile-label">Live demo</p>
                  <h2 className="cds--productive-heading-04">Reputation, plotted daily</h2>
                  <p className="cds--body-long-01">
                    Warmup sends and engaged replies, side by side — the signal providers actually
                    reward.
                  </p>
                </div>
              </Column>
            </Grid>
            <Grid>
              <Column sm={4} md={8} lg={8}>
                <Tile className="surface-tile chart-frame">
                  <WarmupChart />
                </Tile>
              </Column>
              <Column sm={4} md={8} lg={8}>
                <div className="hero-stack">
                  <h3 className="cds--productive-heading-03">Steady volume, no blocks</h3>
                  <p className="cds--body-long-01">
                    Sends ramp gradually while replies prove real engagement. Placement tests run
                    alongside, so you see reputation land in the inbox — not just in a report.
                  </p>
                  <div className="btn-row">
                    <Button kind="secondary" size="md" onClick={() => scrollToId("get-started")}>
                      Start a check run
                    </Button>
                  </div>
                </div>
              </Column>
            </Grid>
          </section>

          {/* Pricing */}
          <section id="pricing" className="anchor-offset section-stack">
            <Grid>
              <Column sm={4} md={8} lg={16}>
                <div className="heading-stack">
                  <p className="cds--label-01 tile-label">Pricing</p>
                  <h2 className="cds--productive-heading-04">Pay per check run. Start with $1.</h2>
                  <p className="cds--body-long-01">
                    Run validation checks for just $1 each run — no subscription required.
                  </p>
                </div>
              </Column>
            </Grid>
            <Grid narrow className="tile-grid">
              {PLANS.map((plan) => (
                <Column key={plan.name} sm={4} md={4} lg={4}>
                  <Tile className="surface-tile">
                    <div className="tile-stack">
                      <p className="cds--label-01 tile-label">{plan.name}</p>
                      {plan.featured ? <Tag type="blue">Most popular</Tag> : null}
                      <p className="cds--productive-heading-05">
                        {plan.price}
                        <span className="cds--body-short-01 tile-helper"> {plan.unit}</span>
                      </p>
                      <ul className="cds--body-short-01 feature-list">
                        {plan.features.map((feature) => (
                          <li key={feature}>{feature}</li>
                        ))}
                      </ul>
                      <div className="btn-row tile-cta">
                        <Button
                          kind={plan.featured ? "primary" : "tertiary"}
                          size="md"
                          onClick={() => scrollToId("get-started")}
                        >
                          {plan.cta}
                        </Button>
                      </div>
                    </div>
                  </Tile>
                </Column>
              ))}
            </Grid>
          </section>

          {/* Testimonials */}
          <section className="section-stack">
            <Grid>
              <Column sm={4} md={8} lg={16}>
                <div className="heading-stack">
                  <p className="cds--label-01 tile-label">Customers</p>
                  <h2 className="cds--productive-heading-04">Teams that stopped guessing</h2>
                </div>
              </Column>
            </Grid>
            <Grid narrow className="tile-grid">
              {TESTIMONIALS.map((testimonial) => (
                <Column key={testimonial.name} sm={4} md={4} lg={4}>
                  <Tile className="surface-tile">
                    <div className="tile-stack">
                      <p className="cds--body-long-01">&ldquo;{testimonial.quote}&rdquo;</p>
                      <p className="cds--body-short-01">{testimonial.name}</p>
                      <p className="cds--helper-text-01 tile-helper">{testimonial.role}</p>
                    </div>
                  </Tile>
                </Column>
              ))}
            </Grid>
          </section>

          {/* FAQ */}
          <section id="faq" className="anchor-offset section-stack">
            <Grid>
              <Column sm={4} md={8} lg={16}>
                <div className="heading-stack">
                  <p className="cds--label-01 tile-label">FAQ</p>
                  <h2 className="cds--productive-heading-04">Questions, answered</h2>
                </div>
              </Column>
            </Grid>
            <Grid>
              <Column sm={4} md={8} lg={16}>
                <Accordion size="lg">
                  {FAQS.map((faq, index) => (
                    <AccordionItem
                      key={faq.q}
                      title={faq.q}
                      open={openFaqs.has(index)}
                      onHeadingClick={() => toggleFaq(index)}
                    >
                      <p className="cds--body-long-01">{faq.a}</p>
                    </AccordionItem>
                  ))}
                </Accordion>
              </Column>
            </Grid>
          </section>

          {/* Final CTA */}
          <section id="get-started" className="anchor-offset">
            <Grid>
              <Column sm={4} md={8} lg={8}>
                <div className="hero-stack">
                  <h2 className="cds--productive-heading-04">Run your first check for $1</h2>
                  <p className="cds--body-long-01">
                    Join the launch list and we will email your first check-run credit. No spam —
                    one useful email a month.
                  </p>
                </div>
              </Column>
              <Column sm={4} md={8} lg={8}>
                {submitted ? (
                  <InlineNotification
                    kind="success"
                    title="You are on the list"
                    subtitle="Your first check-run credit is on its way to your inbox."
                    onCloseButtonClick={() => setSubmitted(false)}
                  />
                ) : (
                  <form className="form-stack" onSubmit={onGetStarted} noValidate>
                    <TextInput
                      id="cta-email"
                      labelText="Work email"
                      placeholder="you@company.com"
                      type="email"
                      autoComplete="email"
                      value={email}
                      onChange={(event) => {
                        setEmail(event.target.value);
                        if (emailInvalid) setEmailInvalid(false);
                      }}
                      invalid={emailInvalid}
                      invalidText="Enter a valid work email."
                    />
                    <Button type="submit" kind="primary" size="md" renderIcon={ArrowRight}>
                      Get started
                    </Button>
                  </form>
                )}
              </Column>
            </Grid>
          </section>

          {/* Footer */}
          <footer className="footer-bar">
            <Grid>
              <Column sm={4} md={4} lg={8}>
                <div className="hero-stack">
                  <p className="cds--productive-heading-04">reru</p>
                  <p className="cds--label-01 tile-label">Email Deliverability Solutions</p>
                  <p className="cds--body-short-01 tile-helper">
                    Email validation, warmup and placement — in one console.
                  </p>
                </div>
              </Column>
              <Column sm={2} md={2} lg={4}>
                <div className="hero-stack">
                  <p className="cds--label-01 tile-label">Product</p>
                  <p className="cds--body-short-01"><a href="#features">Features</a></p>
                  <p className="cds--body-short-01"><a href="#how">How it works</a></p>
                  <p className="cds--body-short-01"><a href="#demo">Demo</a></p>
                </div>
              </Column>
              <Column sm={2} md={2} lg={4}>
                <div className="hero-stack">
                  <p className="cds--label-01 tile-label">Company</p>
                  <p className="cds--body-short-01"><a href="#pricing">Pricing</a></p>
                  <p className="cds--body-short-01"><a href="#faq">FAQ</a></p>
                  <p className="cds--body-short-01"><a href="#main-content">Back to top</a></p>
                </div>
              </Column>
            </Grid>
            <p className="cds--helper-text-01 tile-helper">
              © reru — Email Deliverability Solutions. Built with IBM Carbon. All data shown is
              illustrative.
            </p>
          </footer>
        </div>
      </Content>
    </Theme>
  );
}
