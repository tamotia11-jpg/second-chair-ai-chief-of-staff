import { useState } from "react";
import { PilotConversation } from "./components/pilot-conversation";
import { header } from "../navigation.mjs";
function Arrow() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 18 18"
      width="17"
      height="17"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M3 9h11M9 4l5 5-5 5" />
    </svg>
  );
}
function Chevron() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 16 16"
      width="13"
      height="13"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="m4 6 4 4 4-4" />
    </svg>
  );
}
function CasePanel() {
  const [selected, select] = useState(0);
  function navigate(event) {
    const next = {
      ArrowLeft: 1 - selected,
      ArrowRight: 1 - selected,
      Home: 0,
      End: 1,
    }[event.key];
    if (typeof next !== "number") return;
    event.preventDefault();
    select(next);
    event.currentTarget.children[next].focus();
  }
  return (
    <div className="case-panel">
      <header>
        <strong>2. Prepare the next action</strong>
        <div
          className="case-tabs"
          role="tablist"
          onKeyDown={navigate}
          aria-label="Prepared action details"
        >
          <button
            type="button"
            role="tab"
            id="tab-evidence"
            aria-controls="case-body"
            aria-selected={selected === 0}
            tabIndex={selected === 0 ? 0 : -1}
            onClick={() => select(0)}
          >
            Recommendation
          </button>
          <button
            type="button"
            role="tab"
            id="tab-reply"
            aria-controls="case-body"
            aria-selected={selected === 1}
            tabIndex={selected === 1 ? 0 : -1}
            onClick={() => select(1)}
          >
            Draft reply
          </button>
        </div>
      </header>
      <div
        className="case-body"
        id="case-body"
        role="tabpanel"
        tabIndex={0}
        aria-labelledby={selected ? "tab-reply" : "tab-evidence"}
      >
        {selected === 0 ? (
          <>
            <div
              className="case-price"
              aria-label="Initial estimate ₹18,000, revised offer ₹15,500"
            >
              <div>
                <small>Initial estimate</small>
                <span className="previous">₹18,000</span>
              </div>
              <Arrow />
              <div>
                <small>Revised offer</small>
                <span>₹15,500</span>
              </div>
            </div>
            <h3>Explain the ₹2,500 reduction.</h3>
            <p>
              Second Chair matches the two quotations to the inspection record,
              then prepares a reply explaining the cracked screen adjustment.
            </p>
          </>
        ) : (
          <>
            <h3>Prepared reply</h3>
            <blockquote>
              “Thanks for your question. The original estimate was ₹18,000. Our
              inspection confirmed a cracked screen, which changed the proposed
              trade-in value to ₹15,500.”
            </blockquote>
            <p className="reply-note">
              Source-backed draft for review only. The customer receives nothing
              until the support owner decides.
            </p>
          </>
        )}
      </div>
      <div className="case-result">
        <svg
          aria-hidden="true"
          viewBox="0 0 20 20"
          width="17"
          height="17"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
        >
          <circle cx="10" cy="10" r="7.5" />
          <path d="M10 5.5v5l3 2" strokeLinecap="round" />
        </svg>
        <div>
          <strong>3. Human review required</strong>
          <p>
            A draft is ready. The support owner decides whether to send it.
            Nothing has been sent.
          </p>
        </div>
      </div>
    </div>
  );
}
function Home() {
  return (
    <>
      <section className="hero">
        <h1>The work between your systems.</h1>
        <div className="hero-copy">
          <p>Managed AI operations, built around your business.</p>
          <p>
            Second Chair prepares work that gets stuck across tools and teams.
            We connect approved context, help resolve exceptions, and keep
            consequential decisions in human hands.
          </p>
          <div className="hero-actions">
            <a className="button" href="/contact">
              Contact us <Arrow />
            </a>
            <a className="arrow-link" href="/how-it-works">
              How it works <Arrow />
            </a>
          </div>
        </div>
      </section>
      <section
        className="case-studio"
        aria-labelledby="case-title"
        aria-describedby="case-note"
      >
        <div className="case-strip">
          <div>
            <h2 id="case-title">
              Illustrative workflow
              <sup className="example-mark" aria-hidden="true">
                *
              </sup>{" "}
              · Resolving a trade-in query
            </h2>
            <p className="customer-question">
              Customer asks: “Why was my trade-in offer reduced?”
            </p>
          </div>
          <p id="case-note" className="sample-note ">
            * Fictional customer, records and amounts. This demonstrates a
            proposed workflow, not a live customer result.
          </p>
        </div>
        <div className="case-workspace">
          <aside className="records">
            <h3>1. Gather source evidence</h3>
            <div className="record">
              <strong>Original quotation</strong>
              <span>₹18,000 · initial estimate</span>
            </div>
            <div className="record">
              <strong>Device inspection</strong>
              <span>Cracked screen confirmed</span>
            </div>
            <div className="record">
              <strong>Revised quotation</strong>
              <span>₹15,500 · after inspection</span>
            </div>
          </aside>
          <CasePanel />
        </div>
      </section>
      <section className="section">
        <div className="section-intro">
          <h2>Start where work gets stuck.</h2>
          <p>
            We do not ask your team to redesign its entire operation. Start with
            one recurring problem, define a controlled pilot, and expand only
            when the result earns it.
          </p>
        </div>
        <div className="list-lines">
          <a
            className="line-link"
            href="/workflows/lead-research"
            aria-describedby="home-example-note"
          >
            <span className="line-title">
              Find the right leads
              <sup className="example-mark" aria-hidden="true">
                *
              </sup>
            </span>
            <p>Prepare structured research for a sales owner to review.</p>
            <Arrow />
          </a>
          <a
            className="line-link"
            href="/workflows/sales-follow-through"
            aria-describedby="home-example-note"
          >
            <span className="line-title">
              Keep follow-up moving
              <sup className="example-mark" aria-hidden="true">
                *
              </sup>
            </span>
            <p>Gather the context and prepare the next customer response.</p>
            <Arrow />
          </a>
          <a
            className="line-link"
            href="/workflows/reporting-cadence"
            aria-describedby="home-example-note"
          >
            <span className="line-title">
              Make the weekly brief useful
              <sup className="example-mark" aria-hidden="true">
                *
              </sup>
            </span>
            <p>
              Bring scattered inputs together and separate facts from open
              questions.
            </p>
            <Arrow />
          </a>
        </div>
        <p id="home-example-note" className="sample-note sample-note--list">
          * Proposed pilot examples; these are not completed customer
          engagements or guaranteed outcomes.
        </p>
        <a className="arrow-link" href="/workflows">
          Explore all workflow examples <Arrow />
        </a>
      </section>
      <section className="feature-close">
        <h2>A service, not another dashboard to maintain.</h2>
        <div>
          <p>
            We understand the operation, build the right deployment, and stay
            accountable for monitoring and improving it. Your team decides when
            the system should prepare work and when it can&nbsp;act.
          </p>
          <a className="arrow-link" href="/what-we-do">
            What Second Chair does <Arrow />
          </a>
        </div>
      </section>
      <section className="feature-close pricing-close">
        <h2>Enterprise-style pricing, tailored to your business.</h2>
        <div>
          <p>
            We scope the engagement with you and provide a custom quote based on
            the workflows, integrations and ongoing service required. A focused
            paid pilot is the way to start. Contact us directly to discuss scope
            and pricing.
          </p>
          <a className="button" href="/contact">
            Contact us <Arrow />
          </a>
        </div>
      </section>
      <div className="bottom-space"></div>
    </>
  );
}
function WhatWeDo() {
  return (
    <>
      <header className="page-heading">
        <h1>Managed AI operations, not another tool to configure.</h1>
        <p>
          Second Chair learns how your business runs, connects useful AI
          capabilities to approved systems, and remains responsible for the
          deployment.
        </p>
      </header>
      <section className="editorial-grid">
        <div className="sticky-title">
          <h2>One managed relationship.</h2>
          <p>
            The pilot is the doorway into an ongoing operating relationship, not
            a one-off piece of automation.
          </p>
        </div>
        <div>
          <article className="detail-row">
            <h3>Understand the operation</h3>
            <p>
              We map the people, processes, systems, handoffs, constraints, and
              opportunities that make your business distinct.
            </p>
          </article>
          <article className="detail-row">
            <h3>Build the workforce</h3>
            <p>
              We configure a tailored AI workforce and connect it to the tools
              and context your team already depends on.
            </p>
          </article>
          <article className="detail-row">
            <h3>Stay responsible</h3>
            <p>
              We operate, monitor, maintain, support, and improve what we deploy
              instead of handing over a brittle experiment.
            </p>
          </article>
        </div>
      </section>
      <section className="editorial-grid">
        <div className="sticky-title">
          <h2>What customers buy.</h2>
          <p>The platform and the implementation come together.</p>
        </div>
        <div>
          <article className="detail-row">
            <h3>Second Chair platform</h3>
            <p>
              A coordinated operating layer for the capabilities your team has
              scoped.
            </p>
          </article>
          <article className="detail-row">
            <h3>Tailored AI workforce</h3>
            <p>Specialist capabilities chosen to fit the operation.</p>
          </article>
          <article className="detail-row">
            <h3>Integrations and implementation</h3>
            <p>Approved systems and access, configured for the work.</p>
          </article>
          <article className="detail-row">
            <h3>Ongoing management</h3>
            <p>Monitoring, maintenance and improvement of the deployment.</p>
          </article>
        </div>
      </section>
      <section className="editorial-grid">
        <div className="sticky-title">
          <h2>Enterprise-style pricing.</h2>
          <p>There is no off-the-shelf subscription or public checkout.</p>
        </div>
        <div>
          <article className="detail-row">
            <h3>Custom quote</h3>
            <p>
              Scope and fees are agreed with the business based on the
              workflows, integrations and ongoing service required.
            </p>
          </article>
          <article className="detail-row">
            <h3>Paid pilot first</h3>
            <p>
              Begin with a focused paid pilot; decide together whether the
              evidence supports a continuing deployment.
            </p>
          </article>
        </div>
      </section>
      <section className="split-close">
        <div>
          <h2>Contact us for a quote.</h2>
          <p>
            We start with one focused operating problem and agree what would
            count as a useful result.
          </p>
        </div>
        <a className="button" href="/contact">
          Contact us <Arrow />
        </a>
      </section>
    </>
  );
}
function HowItWorks() {
  return (
    <>
      <header className="page-heading">
        <h1>From one problem to a proven deployment.</h1>
        <p>
          We understand the operation, design the right system, prove it through
          a paid pilot, then operate and expand only what earns the next step.
        </p>
      </header>
      <section className="editorial-grid">
        <div className="sticky-title">
          <h2>The operating method.</h2>
          <p>
            Every step has a clear purpose, with the decision to continue
            grounded in evidence.
          </p>
        </div>
        <div>
          <article className="detail-row">
            <h3>Understand</h3>
            <p>
              We learn how the company runs: its people, systems, bottlenecks,
              risks, and work that falls between them.
            </p>
          </article>
          <article className="detail-row">
            <h3>Design</h3>
            <p>
              We turn that operating picture into an AI operations plan,
              prioritised by real business value.
            </p>
          </article>
          <article className="detail-row">
            <h3>Pilot</h3>
            <p>
              We begin with one focused paid pilot so your team can test the
              system without a huge initial commitment.
            </p>
          </article>
          <article className="detail-row">
            <h3>Operate</h3>
            <p>
              When the pilot proves useful, we run, monitor, maintain and
              improve the deployment with your team.
            </p>
          </article>
          <article className="detail-row">
            <h3>Expand</h3>
            <p>
              We add further capabilities, integrations, functions and locations
              only when the evidence supports the next step.
            </p>
          </article>
        </div>
      </section>
      <section className="editorial-grid">
        <div className="sticky-title">
          <h2>What the pilot needs.</h2>
          <p>The measure is agreed before we begin.</p>
        </div>
        <div>
          <article className="detail-row">
            <h3>Scope</h3>
            <p>A clearly defined operating problem and workflow.</p>
          </article>
          <article className="detail-row">
            <h3>Control</h3>
            <p>Agreed access, a named reviewer, and success measures.</p>
          </article>
          <article className="detail-row">
            <h3>Deployment</h3>
            <p>A working, appropriately scoped capability.</p>
          </article>
          <article className="detail-row">
            <h3>Evidence</h3>
            <p>A shared decision to stop, continue, or expand.</p>
          </article>
        </div>
      </section>
      <section className="split-close">
        <div>
          <h2>Bring one recurring problem.</h2>
          <p>We will explore whether it is a useful starting point.</p>
        </div>
        <a className="button" href="/contact">
          Contact us <Arrow />
        </a>
      </section>
    </>
  );
}
function AiWorkforce() {
  return (
    <>
      <header className="page-heading">
        <h1>Different capabilities. One Second Chair.</h1>
        <p>
          The right capability, context and control policy are coordinated
          behind the scenes, around the work your team already does.
        </p>
      </header>
      <section className="editorial-grid">
        <div className="sticky-title">
          <h2>Where the workforce can help.</h2>
          <p>
            These are areas for a scoped deployment, not a claim that every
            connector is already live.
          </p>
        </div>
        <div>
          <article className="detail-row">
            <h3>Executive operations</h3>
            <p>
              Inbox triage, meeting preparation, research, coordination,
              reminders, and administrative work that crowds out leadership.
            </p>
          </article>
          <article className="detail-row">
            <h3>Sales</h3>
            <p>
              Lead research, qualification, follow-up preparation, CRM upkeep,
              and proposal support.
            </p>
          </article>
          <article className="detail-row">
            <h3>Customer retention</h3>
            <p>
              Account monitoring, churn signals, re-engagement opportunities,
              and consistent relationship context.
            </p>
          </article>
          <article className="detail-row">
            <h3>Marketing</h3>
            <p>
              Campaign assistance, content operations, segmentation, performance
              analysis, and launch coordination.
            </p>
          </article>
          <article className="detail-row">
            <h3>Customer support</h3>
            <p>
              Request classification, context retrieval, response preparation,
              escalation, and support operations.
            </p>
          </article>
          <article className="detail-row">
            <h3>Finance operations</h3>
            <p>
              Reporting preparation, document organisation, recurring
              administration, and appropriately controlled workflows.
            </p>
          </article>
        </div>
      </section>
      <section className="editorial-grid">
        <div className="sticky-title">
          <h2>From intent to controlled execution.</h2>
          <p>
            One managed path connects people, capabilities, and approved
            business systems.
          </p>
        </div>
        <div>
          <article className="detail-row">
            <h3>Your team</h3>
            <p>Sets the intent and retains decision authority.</p>
          </article>
          <article className="detail-row">
            <h3>Second Chair</h3>
            <p>Coordinates context, capabilities and policy.</p>
          </article>
          <article className="detail-row">
            <h3>Specialist capabilities</h3>
            <p>Support sales, service, finance, and operations.</p>
          </article>
          <article className="detail-row">
            <h3>Business systems</h3>
            <p>Provide approved context and an agreed execution boundary.</p>
          </article>
        </div>
      </section>
      <section className="split-close">
        <div>
          <h2>Choose the work, not a tool.</h2>
          <p>Explore the first workflow your team could assess.</p>
        </div>
        <a className="button" href="/workflows">
          Explore workflows <Arrow />
        </a>
      </section>
    </>
  );
}
function Control() {
  return (
    <>
      <header className="page-heading">
        <h1>A person stays responsible for the decision.</h1>
        <p>
          Second Chair operates according to customer-defined control policies.
          Human review follows the consequence and confidence of the action.
        </p>
      </header>
      <section className="editorial-grid">
        <div className="sticky-title">
          <h2>An explicit boundary.</h2>
          <p>Preparation and execution are different things.</p>
        </div>
        <div>
          <article className="detail-row">
            <h3>High consequence or customer-facing</h3>
            <p>
              Important communication, ambiguous changes, sensitive operations,
              and other high-risk actions can require a named reviewer.
            </p>
          </article>
          <article className="detail-row">
            <h3>Routine and explicitly authorised</h3>
            <p>
              Approved low-risk routines can move with less friction when a
              customer’s policy and evidence support it.
            </p>
          </article>
          <article className="detail-row">
            <h3>Context, monitoring and preparation</h3>
            <p>
              Reading approved context, surfacing exceptions and preparing work
              remain useful without pretending that every step is external
              execution.
            </p>
          </article>
        </div>
      </section>
      <section className="editorial-grid">
        <div className="sticky-title">
          <h2>Questions a careful operator should ask.</h2>
        </div>
        <div>
          <details className="faq">
            <summary>
              Is Second Chair an automation agency?
              <Chevron />
            </summary>
            <p>
              No. A focused workflow might start the engagement, but the managed
              relationship includes the platform, tailored workforce,
              integrations, implementation, monitoring, support and continuous
              improvement.
            </p>
          </details>
          <details className="faq">
            <summary>
              Do we have to replace our tools?
              <Chevron />
            </summary>
            <p>
              Second Chair is designed around the systems your team already
              uses. Exact integrations and access are agreed during discovery.
            </p>
          </details>
          <details className="faq">
            <summary>
              Does every action require approval forever?
              <Chevron />
            </summary>
            <p>
              Approval follows customer-defined policies. Consequential work can
              require review; approved routines can become more automated as the
              customer is ready.
            </p>
          </details>
          <details className="faq">
            <summary>
              What happens after a successful pilot?
              <Chevron />
            </summary>
            <p>
              We agree a managed deployment, keep the capability operating, and
              build the next part of the roadmap.
            </p>
          </details>
        </div>
      </section>
      <section className="split-close">
        <div>
          <h2>Review the approval model.</h2>
          <p>Read our guide to designing review before action.</p>
        </div>
        <a className="button" href="/insights/human-approval-before-action">
          Read the guide <Arrow />
        </a>
      </section>
    </>
  );
}
function Contact() {
  return (
    <>
      <header className="page-heading">
        <h1>Contact us about your deployment.</h1>
        <p>
          We offer enterprise-style, custom pricing. Tell us what your business
          needs, and we’ll discuss the scope, integrations and a focused paid
          pilot before proposing a quote.
        </p>
      </header>
      <section className="contact-grid">
        <div>
          <h2>Start with a direct conversation.</h2>
          <p>
            Keep your first note high level. Do not include credentials,
            customer records or confidential company information.
          </p>
          <a className="contact-email" href="mailto:support@chair02.com">
            support@chair02.com
          </a>
        </div>
        <div className="contact-form">
          <h2>Contact Second Chair</h2>
          <p className="form-review-note">Six short questions.</p>
          <PilotConversation />
        </div>
      </section>
    </>
  );
}
const routes = {
  "/": Home,
  "/what-we-do": WhatWeDo,
  "/how-it-works": HowItWorks,
  "/ai-workforce": AiWorkforce,
  "/control": Control,
  "/contact": Contact,
};
export default function App({ pathname = window.location.pathname }) {
  const Page = routes[pathname] ?? Home;
  return (
    <>
      <div dangerouslySetInnerHTML={{ __html: header(pathname) }} />
      <main id="content" tabIndex={-1} className="wrap">
        <Page />
      </main>
    </>
  );
}
