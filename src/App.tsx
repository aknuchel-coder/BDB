'use client';

/**
 * The Knowledge Layer — strategic white paper, as a self-contained Next.js component.
 *
 * Usage (App Router): drop this file in e.g. app/knowledge-layer/page.tsx
 *   — or import <TheKnowledgeLayer /> anywhere.
 *
 * Styling is via styled-jsx (built into Next.js), scoped under `.paper-root`
 * so it never touches the global <body>. Fonts are loaded with an @import for
 * portability; for production prefer next/font (see note at the bottom).
 */

import type { JSX } from 'react';

export default function TheKnowledgeLayer(): JSX.Element {
  // deterministic, SSR-safe staggered reveal (replaces the original <script>)
  const delay = (i: number): React.CSSProperties => ({ animationDelay: `${0.04 * i}s` });

  return (
    <div className="paper-root">
      <div className="wrap">
        {/* MASTHEAD */}
        <header className="masthead reveal" style={delay(0)}>
          <div className="eyebrow">
            Strategic White Paper <span className="dot">·</span> Confidential{' '}
            <span className="dot">·</span> For Executive Review
          </div>
          <h1 className="title">
            The Knowledge
            <br />
            <em>Layer</em>
          </h1>
          <p className="dek">
            Why Perplexity should build Africa&rsquo;s AI learning &mdash; and livelihood &mdash;
            infrastructure, beginning with one million dollars and ninety days.
          </p>
          <div className="ask-line">
            THE ASK · Prove the architecture in one nation for <b>$1M</b> &rarr; build it across a
            region for <b>$1B</b>
          </div>
        </header>

        {/* WHY */}
        <section className="section reveal" style={delay(1)}>
          <div className="sec-head">
            <span className="sec-num">01</span>
            <h2>
              Why
              <span className="sub">
                The case for building, in roughly a thousand words &mdash; every dimension, anchored
                in evidence.
              </span>
            </h2>
          </div>

          <p className="lead">
            There are moments when private capital and public purpose point at the same act. This is
            one of them &mdash; and the reason is structural, not sentimental. By 2050 Sub-Saharan
            Africa grows from 1.5 to roughly 2.5 billion people, adding more than 600 million of
            working age; one in three people on Earth aged 15&ndash;34 will be African. The continent
            must create some 15 million jobs a year and produces a fraction of that. Economists call
            it <em>jobless growth</em>. Roughly 72 million young Africans are already outside
            employment, education, or training. The conventional response &mdash; build more schools,
            hire more teachers, wait for the formal sector to absorb the surplus &mdash; is failing in
            slow motion. The question is no longer whether the old model scales. It does not. The
            question is what replaces it.
          </p>

          <p>
            The enabling asymmetry is the most important fact in this paper:{' '}
            <strong>phones are already more widespread than diplomas.</strong> In Africa, 66% of
            people aged 10+ own a mobile phone and 53% of 15&ndash;24-year-olds were online in 2024,
            while upper-secondary completion in Sub-Saharan Africa sits at just 28%. More people can be
            reached on a handset than have finished secondary school. Distribution, the historic
            bottleneck of mass education, has quietly already been solved &mdash; by the telecoms, by
            the cheap Android, by the prepaid SIM. What remains unsolved is conversion: turning
            connectivity into capability.
          </p>

          <figure>
            <div className="fig-title">
              Fig. 1 &mdash; Digital reach has overtaken educational attainment (Africa)
            </div>
            <svg
              viewBox="0 0 720 230"
              role="img"
              aria-label="Bar chart: mobile ownership 66%, youth internet 53%, internet use 40%, upper-secondary completion 28%"
            >
              <line x1="250" y1="20" x2="250" y2="206" stroke="#d8cfba" strokeWidth="1" />
              <g fontFamily="JetBrains Mono, monospace" fontSize="13">
                <text x="240" y="42" textAnchor="end" fill="#403b32">
                  Mobile ownership 10+
                </text>
                <rect x="250" y="30" width="392" height="22" fill="#0e5e5a" />
                <text x="650" y="46" fill="#0a4744" fontWeight="600">
                  66%
                </text>
                <text x="240" y="86" textAnchor="end" fill="#403b32">
                  Youth internet 15&ndash;24
                </text>
                <rect x="250" y="74" width="315" height="22" fill="#0e5e5a" opacity=".82" />
                <text x="573" y="90" fill="#0a4744" fontWeight="600">
                  53%
                </text>
                <text x="240" y="130" textAnchor="end" fill="#403b32">
                  Internet use (all)
                </text>
                <rect x="250" y="118" width="238" height="22" fill="#0e5e5a" opacity=".64" />
                <text x="496" y="134" fill="#0a4744" fontWeight="600">
                  ~40%
                </text>
                <text x="240" y="174" textAnchor="end" fill="#403b32">
                  Upper-secondary done
                </text>
                <rect x="250" y="162" width="166" height="22" fill="#bb6a24" />
                <text x="424" y="178" fill="#bb6a24" fontWeight="600">
                  28%
                </text>
              </g>
              <line x1="250" y1="206" x2="642" y2="206" stroke="#1c1a16" strokeWidth="1" />
              <g fontFamily="JetBrains Mono, monospace" fontSize="10" fill="#403b32">
                <text x="250" y="222">
                  0%
                </text>
                <text x="636" y="222" textAnchor="end">
                  100%
                </text>
              </g>
            </svg>
            <figcaption>
              Sources: GSMA Mobile Economy Africa 2025; ITU Measuring Digital Development; UNESCO
              completion data. The orange bar is the gap the conventional system leaves open.
            </figcaption>
          </figure>

          <p>
            And the technology has crossed from promise to proof. Skepticism is the right prior
            &mdash; educational technology has a graveyard. But the evidence now is randomized and
            replicated. In <strong>Edo State, Nigeria</strong>, a World Bank RCT with a GPT-4 tutor
            produced <strong>0.31 standard-deviation</strong> gains in six weeks &mdash; equivalent to
            1.5&ndash;2 years of schooling, among the most cost-effective interventions ever measured,
            with the <em>largest</em> gains for girls. In <strong>Ghana</strong>, the WhatsApp tutor
            Rori delivered <strong>0.37 SD</strong> over eight months on $20 phones at $5 a student a
            year. Stanford&rsquo;s <strong>Tutor CoPilot</strong> RCT raised topic mastery by 4 points
            &mdash; and 9 points for students of the <em>weakest</em> tutors, at $20 a tutor a year. A
            Harvard physics trial hit 0.63 SD. And <strong>Kwame 2.0</strong> has already run across 35
            African countries. This is not a hypothesis anymore. It is a finding.
          </p>

          <figure>
            <div className="fig-title">
              Fig. 2 &mdash; AI tutoring effect sizes (standard deviations). &asymp;0.3&ndash;0.4 SD is
              one extra year of learning.
            </div>
            <svg
              viewBox="0 0 720 210"
              role="img"
              aria-label="Effect sizes: Nigeria 0.31, Ghana Rori 0.37, Harvard physics 0.63"
            >
              <g fontFamily="JetBrains Mono, monospace" fontSize="13">
                <text x="190" y="40" textAnchor="end" fill="#403b32">
                  Nigeria · GPT-4
                </text>
                <rect x="200" y="28" width="197" height="24" fill="#0e5e5a" />
                <text x="405" y="45" fill="#0a4744" fontWeight="600">
                  0.31
                </text>
                <text x="190" y="86" textAnchor="end" fill="#403b32">
                  Ghana · Rori
                </text>
                <rect x="200" y="74" width="235" height="24" fill="#0e5e5a" />
                <text x="443" y="91" fill="#0a4744" fontWeight="600">
                  0.37
                </text>
                <text x="190" y="132" textAnchor="end" fill="#403b32">
                  Harvard · physics
                </text>
                <rect x="200" y="120" width="400" height="24" fill="#0e5e5a" />
                <text x="608" y="137" fill="#0a4744" fontWeight="600">
                  0.63
                </text>
              </g>
              <line
                x1="390"
                y1="18"
                x2="390"
                y2="158"
                stroke="#bb6a24"
                strokeWidth="1.5"
                strokeDasharray="4 4"
              />
              <text x="394" y="176" fontFamily="JetBrains Mono, monospace" fontSize="10.5" fill="#bb6a24">
                &asymp; one school year (0.30 SD)
              </text>
              <line x1="200" y1="158" x2="640" y2="158" stroke="#1c1a16" strokeWidth="1" />
              <g fontFamily="JetBrains Mono, monospace" fontSize="10" fill="#403b32">
                <text x="200" y="174">
                  0.0
                </text>
                <text x="636" y="174" textAnchor="end">
                  0.7 SD
                </text>
              </g>
            </svg>
            <figcaption>
              Sources: World Bank PRWP 11125 (2025); Rori RCT (arXiv 2402.09809); Tutor CoPilot RCT,
              Stanford (arXiv 2410.03017, reported in percentage points); Harvard 2025 AI-tutor trial.
              Separately, identical experiments in Turkey and the Netherlands <em>failed</em> &mdash;
              students grew dependent and scored worse.
            </figcaption>
          </figure>

          <p>
            That last sentence is the strategic core. The same technology that <em>degraded</em>{' '}
            learning in resource-rich Europe <em>transformed</em> it in resource-poor Nigeria.
            AI&rsquo;s value is inversely correlated with the quality of the alternative it competes
            against. <strong>Africa is not the hardest market for AI tutoring. It is the market where
            it works best.</strong> The gains are largest exactly where the need is greatest &mdash;
            and largest for girls and for the students of the weakest teachers.
          </p>

          <div className="testi">
            <div className="tag">First-person evidence · the high end of the claim</div>
            <p>
              The author of this paper completed university-level{' '}
              <strong>Linear Algebra for Data Science and AI</strong> through sustained dialogue with
              an AI system &mdash; without a lecture hall, a tutor, or a campus. It is direct evidence
              that conversational AI now delivers genuine <em>higher-order</em> STEM learning, not
              merely secondary-level remediation. If it can teach eigenvectors and matrix
              decompositions to a self-directed adult, the ceiling of this market is not literacy. It
              is a workforce.
            </p>
            <div className="swap">
              &#8635; Swappable &mdash; attach the conversation transcript to cite specific exchanges
              and milestones.
            </div>
          </div>

          <p>
            Which exposes the bottleneck the conventional model can never clear. To meet its 2030
            goals Sub-Saharan Africa needs roughly <strong>15 million more teachers</strong> &mdash; 11
            million at secondary level &mdash; a third of the entire global shortfall, with classrooms
            built for 50 holding 100. No public budget on the continent can hire its way out of that.
            But the Tutor CoPilot result shows the way through: AI does not replace teachers; it{' '}
            <em>multiplies</em> them, and lifts the floor of the weakest most. One teacher, freed of the
            impossible task of giving 100 students individual instruction, becomes a facilitator of
            rotations while the AI carries continuous one-to-one tutoring for each. Each learner gets{' '}
            <em>more</em> attention; each teacher reaches <em>more</em> learners. That single mechanism
            is simultaneously the cost engine, the quality engine, and the equity engine.
          </p>

          <div className="pull">
            The hardware is Chinese. The cloud is American. The knowledge layer &mdash; on the device,
            offline, in the nation&rsquo;s own languages, under the nation&rsquo;s own control &mdash;
            is unclaimed.
          </div>

          <p>
            Finally, the prize. The board has three layers. Chinese manufacturers (Transsion alone)
            ship ~48% of African phones; American hyperscalers own the cables and cloud. Both are
            largely settled or self-funding. The third layer &mdash; the <em>knowledge</em> layer that
            runs on the cheap device, without the cloud, in local languages, under national control
            &mdash; is open, and the incumbents structurally cannot take it: a cloud business will not
            ship a sovereign offline system that cannibalizes its own dependency. Meanwhile
            NVIDIA&rsquo;s Spark (a one-petaFLOP computer on a desk, shipping since 2025) signals that
            AI compute is commoditizing toward the edge. When compute is everywhere, the scarce layer
            is the <em>literacy to use it</em> and the <em>interface people reach for</em>. The next
            billion users &mdash; young, mobile-only, in the usage gap &mdash; have not yet formed a
            default. Whoever teaches them to use AI becomes the surface they use AI through. This is
            not ed-tech. It is a <strong>workforce operating system</strong>, and the on-ramp to the
            interface layer for the next billion minds.
          </p>
        </section>

        {/* WHERE */}
        <section className="section reveal" style={delay(2)}>
          <div className="sec-head">
            <span className="sec-num">02</span>
            <h2>
              Where
              <span className="sub">
                Ranked on launchability first, scale second &mdash; policy tractability, telecom
                readiness, and adoption matter more in year one than raw population.
              </span>
            </h2>
          </div>

          <p>
            The first wave is four Anglophone markets plus a sovereign sandbox.{' '}
            <strong>Nigeria</strong> &mdash; the scale prize, and the country where the proof already
            exists (Edo). <strong>Kenya</strong> &mdash; the best proving ground: mobile-first,
            employer-oriented, deep mobile-money rails for the livelihood layer.{' '}
            <strong>Ghana</strong> &mdash; the cleanest pilot economics and the strongest pedagogy case
            (Rori). <strong>South Africa</strong> &mdash; the highest enterprise readiness and 4G base
            for B2B entry. And <strong>Rwanda</strong> as the standards-and-sovereignty sandbox: small
            enough to deploy nationally and prove the full loop, with the most partnership-ready
            government on the continent. Francophone (C&ocirc;te d&rsquo;Ivoire, Senegal) and
            Arabophone (Egypt, Morocco) anchors follow in Phase Two.
          </p>

          <figure>
            <div className="fig-title">
              Fig. 3 &mdash; Internet use across first-wave markets (% of population)
            </div>
            <svg
              viewBox="0 0 720 215"
              role="img"
              aria-label="Internet use: South Africa 80, Egypt 75, Ghana 72, Nigeria 41, Kenya 35"
            >
              <g fontFamily="JetBrains Mono, monospace" fontSize="13">
                <text x="150" y="34" textAnchor="end" fill="#403b32">
                  South Africa
                </text>
                <rect x="160" y="22" width="376" height="20" fill="#0e5e5a" />
                <text x="544" y="38" fill="#0a4744" fontWeight="600">
                  ~80%
                </text>
                <text x="150" y="70" textAnchor="end" fill="#403b32">
                  Egypt
                </text>
                <rect x="160" y="58" width="353" height="20" fill="#0e5e5a" opacity=".9" />
                <text x="521" y="74" fill="#0a4744" fontWeight="600">
                  75%
                </text>
                <text x="150" y="106" textAnchor="end" fill="#403b32">
                  Ghana
                </text>
                <rect x="160" y="94" width="338" height="20" fill="#0e5e5a" opacity=".82" />
                <text x="506" y="110" fill="#0a4744" fontWeight="600">
                  72%
                </text>
                <text x="150" y="142" textAnchor="end" fill="#403b32">
                  Nigeria
                </text>
                <rect x="160" y="130" width="193" height="20" fill="#bb6a24" />
                <text x="361" y="146" fill="#bb6a24" fontWeight="600">
                  41%
                </text>
                <text x="150" y="178" textAnchor="end" fill="#403b32">
                  Kenya
                </text>
                <rect x="160" y="166" width="165" height="20" fill="#bb6a24" opacity=".88" />
                <text x="333" y="182" fill="#bb6a24" fontWeight="600">
                  35%
                </text>
              </g>
              <line x1="160" y1="194" x2="630" y2="194" stroke="#1c1a16" strokeWidth="1" />
            </svg>
            <figcaption>
              World Bank country data. High-adoption markets (orange-free) launch fast; lower-adoption,
              higher-scale markets (orange) are where offline-first design matters most &mdash; and
              where the upside is largest.
            </figcaption>
          </figure>

          <p>
            The decisive accelerant the earlier analyses missed:{' '}
            <strong>the assessment rail already exists, and it is regional.</strong> The West African
            Examinations Council has run standardized exams since 1952 across Nigeria, Ghana, Sierra
            Leone, The Gambia, and Liberia &mdash; testing over <strong>3 million candidates a
            year</strong>, and going computer-based in 2025 (1.96 million digital candidates in 2026).
            A single integration with one sovereign exam body extends a trusted credential across five
            countries at once. That is rare leverage, and it argues for an Anglophone-West-Africa
            beachhead.
          </p>

          <div className="stats">
            <div className="cell">
              <div className="big">600M+</div>
              <div className="lab">Africans without electricity &mdash; product must be power-aware</div>
            </div>
            <div className="cell">
              <div className="big">960M</div>
              <div className="lab">under coverage but offline &mdash; the usage gap, not a signal gap</div>
            </div>
            <div className="cell">
              <div className="big">&lt;1%</div>
              <div className="lab">
                of global data-centre capacity on the continent &mdash; sovereign edge is strategic
              </div>
            </div>
            <div className="cell">
              <div className="big">3M+</div>
              <div className="lab">
                candidates a year already sit one sovereign standardized exam (WAEC)
              </div>
            </div>
          </div>

          <p>
            These constraints are not caveats; they are the design brief. With 600 million people
            off-grid, mobile data still ~4% of income, and the continent holding under 1% of global
            data-centre capacity, the product <em>must</em> be offline-first, low-bandwidth,
            power-aware, and locally hosted. In this market, offline is not a compromise. It is the
            moat.
          </p>
        </section>

        {/* HOW */}
        <section className="section reveal" style={delay(3)}>
          <div className="sec-head">
            <span className="sec-num">03</span>
            <h2>
              How
              <span className="sub">
                One architecture that satisfies the investor, the patriot, and the humanitarian at
                once &mdash; because it separates learning delivery from sovereign certification.
              </span>
            </h2>
          </div>

          <h3>The two rails</h3>
          <p>
            The central design decision &mdash; and the one that disarms every prior objection &mdash;
            is to separate <em>where learning happens</em> from <em>how it is certified</em>.
          </p>

          <div className="rails">
            <div className="rail r1">
              <div className="rk">Rail 1 &mdash; decentralized</div>
              <h4>Learn anywhere</h4>
              <p>
                On-device, offline, AI-tutored, teacher-facilitated. A curriculum-bounded corpus and a
                small model (Gemma-class: 529 MB to 3 GB RAM, 140+ languages, on-device RAG shipping
                today) run on the cheap Android already in hand. Grounded retrieval over a clean,
                ministry-approved corpus &mdash; so the model synthesizes from the curriculum, not from
                memory. This kills the cost, connectivity, and teacher-shortage problems at once.
              </p>
            </div>
            <div className="bridge">&#9660; the AI prepares &mdash; it never certifies &#9660;</div>
            <div className="rail r2">
              <div className="rk">Rail 2 &mdash; centralized &amp; sovereign</div>
              <h4>Certify nationally</h4>
              <p>
                Certification flows through the standardized exam the state already owns and is already
                digitizing (WAEC/WASSCE; national <em>baccalaur&eacute;at</em> boards). A three-layer
                credential &mdash; government co-certification for public trust, employer-backed
                standards for labour-market signal, proctored assessment for fraud resistance. The
                credential is the nation&rsquo;s, recognized and trusted. The state keeps the keys.
              </p>
            </div>
          </div>

          <p>
            Read what one architecture does for three audiences. <strong>The investor</strong> gets a
            hard, procurable KPI &mdash; exam-pass uplift versus control &mdash; plus teacher-leverage
            economics that drive cost-per-learner to single digits. <strong>The patriot</strong> keeps
            sovereignty over both data (on-device, locally hosted) and credentials (the state alone
            certifies its children). <strong>The humanitarian</strong> gets democratized access{' '}
            <em>without</em> diluting standards, because the sovereign exam protects quality. Same
            product. Three convictions. One decision.
          </p>

          <h3>Who pays &mdash; blended and defensive</h3>
          <p>
            The model is B2G + B2B2C, never ad-funded consumer chat. Value creation pays everyone:
            governments get cheaper workforce development, telcos sell stickier data, employers cut
            screening cost, SMEs gain productivity, learners earn more &mdash; and Perplexity monetizes
            the coordinating infrastructure.
          </p>

          <table>
            <tbody>
              <tr>
                <th>Revenue stream</th>
                <th>Buyer</th>
                <th>Pricing logic</th>
              </tr>
              <tr>
                <td>Government learning licence</td>
                <td>Ministries / TVET</td>
                <td>$6&ndash;12 / active learner-year &mdash; far cheaper than human tutoring, tied to outcomes</td>
              </tr>
              <tr>
                <td>Telco education bundle</td>
                <td>MNOs</td>
                <td>$1&ndash;3 net / learner-year &mdash; rides existing prepaid rails</td>
              </tr>
              <tr>
                <td>Certification</td>
                <td>Learners / employers / states</td>
                <td>$3&ndash;10 / exam &mdash; high trust when proctored and co-certified</td>
              </tr>
              <tr>
                <td>Employer hiring fee</td>
                <td>Employers</td>
                <td>$50&ndash;150 / verified hire &mdash; paid only on placement</td>
              </tr>
              <tr>
                <td>SME copilot</td>
                <td>Micro &amp; small firms</td>
                <td>$2&ndash;5 / business-month &mdash; bookkeeping, sales, inventory, procurement</td>
              </tr>
              <tr>
                <td>Enterprise / public AI</td>
                <td>Schools, clinics, utilities</td>
                <td>Seat / workflow pricing &mdash; higher-margin layer over the learning base</td>
              </tr>
            </tbody>
          </table>

          <figure>
            <div className="fig-title">
              Fig. 4 &mdash; Ten-year cumulative revenue by scenario (illustrative)
            </div>
            <svg
              viewBox="0 0 720 230"
              role="img"
              aria-label="Cumulative revenue: conservative 0.7bn, base 2.0bn, upside 4.2bn"
            >
              <g fontFamily="JetBrains Mono, monospace" fontSize="12">
                <line x1="120" y1="20" x2="120" y2="180" stroke="#d8cfba" />
                <line x1="120" y1="180" x2="660" y2="180" stroke="#1c1a16" />

                <rect x="180" y="130" width="90" height="50" fill="#0e5e5a" opacity=".55" />
                <text x="225" y="120" textAnchor="middle" fill="#0a4744" fontWeight="600" fontSize="15">
                  $0.7bn
                </text>
                <text x="225" y="198" textAnchor="middle" fill="#403b32">
                  Conservative
                </text>
                <text x="225" y="214" textAnchor="middle" fill="#403b32" fontSize="10">
                  8&ndash;18m learners
                </text>

                <rect x="330" y="76" width="90" height="104" fill="#0e5e5a" />
                <text x="375" y="66" textAnchor="middle" fill="#0a4744" fontWeight="600" fontSize="15">
                  $2.0bn
                </text>
                <text x="375" y="198" textAnchor="middle" fill="#403b32">
                  Base
                </text>
                <text x="375" y="214" textAnchor="middle" fill="#403b32" fontSize="10">
                  ~24m · break-even yr 6&ndash;7
                </text>

                <rect x="480" y="34" width="90" height="146" fill="#bb6a24" />
                <text x="525" y="24" textAnchor="middle" fill="#bb6a24" fontWeight="600" fontSize="15">
                  $4.2bn
                </text>
                <text x="525" y="198" textAnchor="middle" fill="#403b32">
                  Upside
                </text>
                <text x="525" y="214" textAnchor="middle" fill="#403b32" fontSize="10">
                  ~40m learners
                </text>
              </g>
            </svg>
            <figcaption>
              Synthesis of both source models. Base case implies year-10 revenue of ~$220&ndash;380m
              and a $1bn+ enterprise value at a conservative ~5&times; recurring multiple, requiring
              annual actives equal to roughly 5% of first-wave population. Cost lines are planning
              assumptions &mdash; the teacher-leverage mechanism is what makes single-digit
              cost-per-learner credible rather than hopeful. Illustrative; diligence the
              smartphone/data-cost stack and a sectoral skills-gap database before signing.
            </figcaption>
          </figure>

          <p>
            <strong>Brain-drain mitigation is built into the product, not bolted on.</strong> Train
            first for local, non-tradable sectors where talent stays in-country even as it grows more
            capable &mdash; solar and mini-grid technicians, health support, construction supervision,
            logistics, agricultural extension, SME bookkeeping, multilingual frontline service. Pay
            local-completion bonuses through telcos and employers; tie advanced credentials to local
            apprenticeships. The answer to labour export is not to block mobility &mdash; it is to
            raise the reservation wage for staying.
          </p>
        </section>

        {/* THE $1M */}
        <section className="section reveal" style={delay(4)}>
          <div className="sec-head">
            <span className="sec-num">04</span>
            <h2>
              What $1,000,000 buys
              <span className="sub">
                Ninety days of infrastructure. One year of access and credibility. The tranche that
                de-risks the product and the politics before the billion.
              </span>
            </h2>
          </div>

          <p>
            The first million is not sales and marketing. It is <em>market creation and
            standards-setting</em> &mdash; and it splits cleanly across two horizons, each with
            unforgiving milestones.
          </p>

          <div className="plan">
            <div className="pcard now">
              <div className="ph">Horizon 1 · 0&ndash;90 days</div>
              <h4>Build the sovereign core stack</h4>
              <div className="budget">&asymp; $600k · mostly infrastructure &amp; engineering</div>
              <ul>
                <li>
                  <b>Offline RAG tutor</b> on a Gemma-class on-device model, packaged for a $80&ndash;150
                  Android, fully functional with no connection.
                </li>
                <li>
                  <b>One curriculum corpus, one country, one subject</b> &mdash; deduplicated,
                  source-clean, ministry-aligned (start with WASSCE-mapped mathematics or English).
                </li>
                <li>
                  <b>One local-language layer</b> built as a national asset, not an afterthought.
                </li>
                <li>
                  <b>Sovereign data architecture</b> &mdash; on-device storage, local hosting
                  reference, auditable citations, opt-in telemetry &mdash; working, not slideware.
                </li>
                <li>
                  <b>Teacher-facilitation mode</b> + rotation logic, instrumented to measure
                  students-per-teacher throughput.
                </li>
                <li>
                  <b>Deliverable:</b> a demonstrable, sovereign, offline reference deployment a minister
                  can hold in their hand.
                </li>
              </ul>
            </div>

            <div className="pcard year">
              <div className="ph">Horizon 2 · 90 days&ndash;12 months</div>
              <h4>Convert boards &amp; schools for credibility</h4>
              <div className="budget">&asymp; $400k · access, partnerships, measurement</div>
              <ul>
                <li>
                  <b>One signed exam-board / ministry MOU</b> (Rwanda national sandbox, or a
                  reform-minded Nigerian/Ghanaian jurisdiction aligned to WAEC).
                </li>
                <li>
                  <b>An RCT-grade pilot</b> replicating the Edo methodology &mdash; measured on{' '}
                  <b>exam-pass uplift vs. control</b>, female retention, and rural completion.
                </li>
                <li>
                  <b>Proctored credential pilot</b> co-certified with the sovereign exam body &mdash;
                  proving Rail 2 end-to-end.
                </li>
                <li>
                  <b>One telco distribution LOI</b> to ride existing prepaid rails.
                </li>
                <li>
                  <b>Teacher cohort trained</b> on the facilitation/rotation model in real classrooms.
                </li>
                <li>
                  <b>Deliverable:</b> a defensible result + a government relationship + a replicable
                  stack &mdash; the evidence that unlocks the $1B.
                </li>
              </ul>
            </div>
          </div>

          <p>
            The logic of the split is the logic of the risk. Ninety days of infrastructure proves the{' '}
            <em>product</em> &mdash; that a sovereign, offline, curriculum-grounded tutor runs on the
            real device. A year of access proves the <em>politics</em> &mdash; that a sovereign exam
            board will co-certify, that learning gains replicate on local soil, that a ministry will
            sign. With both in hand, the billion is no longer a bet on a thesis. It is a scale-up of a
            working system.
          </p>
        </section>

        {/* VERDICT */}
        <section className="section reveal" style={delay(5)}>
          <div className="sec-head">
            <span className="sec-num">05</span>
            <h2>Is it feasible?</h2>
          </div>
          <div className="verdict">
            <div className="vk">Verdict</div>
            <h3>Yes &mdash; conditionally, and the condition is the whole design.</h3>
            <p>
              <b>Technically</b> feasible: offline RAG on mid-tier phones is demonstrated today; the
              cheapest handsets are a phased path that rides a curve already bending the right way.{' '}
              <b>Pedagogically</b> feasible: the RCT evidence across Nigeria, Ghana, Stanford, Harvard,
              and a 35-country deployment is real and convergent. <b>Operationally</b> feasible: the
              assessment rails (WAEC, digitizing at 2-million scale) and continental delivery (Kwame)
              already exist. <b>Commercially</b> feasible: ~$220&ndash;380m base-case revenue supports a
              $1bn+ valuation &mdash; but{' '}
              <b>only as a sovereign B2G + B2B2C workforce stack, never as a generic consumer AI brand
              play.</b> The binding constraint is <b>political</b>, and it is solved by the two-rail
              architecture: data residency, ministry-approved curriculum, and certification that stays
              in the state&rsquo;s hands. The $1M proves it in one place; it does not scale a continent
              &mdash; which is exactly why the staged $1M &rarr; $1B shape is correct.
            </p>
          </div>
        </section>

        {/* CLOSE */}
        <div className="close reveal" style={delay(6)}>
          <div className="q">
            The hardware is Chinese. The cloud is American. The knowledge layer is open &mdash; and it
            runs offline, in the nation&rsquo;s own languages, under the nation&rsquo;s own control.
            Learning happens anywhere; certification stays sovereign. One teacher becomes many. A
            generation that cannot be taught by fifteen million teachers who do not exist is taught
            anyway.
          </div>
          <div className="ask">
            PROVE THE TWO RAILS IN ONE NATION FOR $1M &rarr; BUILD THEM ACROSS A REGION FOR $1B
          </div>
          <div className="ask border-t-10 ">
            Knuchel André, Claude AI, OpenAI, June 2th 2026
          </div>
        </div>

        <footer>
          <b>Evidence base:</b> World Bank / Mastercard Foundation, &ldquo;From Chalkboards to
          Chatbots,&rdquo; PRWP 11125 (2025) · Henkel et al., Rori AI-tutor RCT, Ghana (arXiv
          2402.09809) · Wang, Ribeiro, Robinson, Loeb &amp; Demszky, &ldquo;Tutor CoPilot,&rdquo;
          Stanford (arXiv 2410.03017) · Harvard AI physics-tutor RCT (2025) · Kwame 2.0 pan-African
          deployment · UNESCO / Teacher Task Force, Global Report on Teachers (2024), 15M-teacher gap ·
          WAEC / WASSCE records and 2025&ndash;26 computer-based-exam data · GSMA Mobile Economy Africa
          2025 &amp; State of Mobile Internet Connectivity · ITU Measuring Digital Development &mdash;
          Africa 2025 · World Bank country data &amp; Africa&rsquo;s Pulse · Transparency International
          CPI 2024 · Canalys / IDC / Omdia African smartphone data (2025&ndash;26) · Google AI Edge
          on-device RAG &amp; Gemma 3 documentation (2025) · NVIDIA DGX Spark specifications (2025) ·
          African Union Continental AI Strategy (2024) · Brookings, WEF, AfDB, ILO on SMEs, the
          informal economy &amp; digital-skills demand.
          <br />
          <br />
          <b>Note:</b> The financial model is illustrative; the first-person Linear Algebra testimonial
          is a swappable evidence slot pending the transcript. Single-source figures and the country
          smartphone/data-cost stack should be re-verified against primaries before external
          circulation.
        </footer>
      </div>

      {/* styled-jsx: global so :root vars, @import, keyframes and the fixed grain layer all resolve.
          Everything visual is namespaced under .paper-root so it never leaks onto your app's <body>. */}
      <style jsx global>{`
        @import url('https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,400;9..144,500;9..144,600;9..144,700;9..144,900&family=Newsreader:ital,opsz,wght@0,6..72,400;0,6..72,500;0,6..72,600;1,6..72,400&family=JetBrains+Mono:wght@400;600&display=swap');

        .paper-root {
          --ink: #1c1a16;
          --ink-soft: #403b32;
          --paper: #f6f1e7;
          --paper-2: #efe8d8;
          --line: #d8cfba;
          --teal: #0e5e5a;
          --teal-deep: #0a4744;
          --ochre: #bb6a24;
          --ochre-soft: #d9a25a;

          position: relative;
          min-height: 100vh;
          background: var(--paper);
          color: var(--ink);
          font-family: 'Newsreader', Georgia, serif;
          font-size: 18px;
          line-height: 1.62;
          -webkit-font-smoothing: antialiased;
          background-image:
            radial-gradient(circle at 12% -5%, rgba(14, 94, 90, 0.06), transparent 42%),
            radial-gradient(circle at 95% 8%, rgba(187, 106, 36, 0.06), transparent 40%);
        }
        .paper-root * {
          box-sizing: border-box;
          margin: 0;
          padding: 0;
        }
        .paper-root::before {
          content: '';
          position: fixed;
          inset: 0;
          pointer-events: none;
          z-index: 1;
          opacity: 0.035;
          background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='120' height='120'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='2'/%3E%3C/filter%3E%3Crect width='120' height='120' filter='url(%23n)'/%3E%3C/svg%3E");
          mix-blend-mode: multiply;
        }
        .paper-root .wrap {
          position: relative;
          z-index: 2;
          max-width: 920px;
          margin: 0 auto;
          padding: 0 32px;
        }

        /* masthead */
        .paper-root .masthead { padding: 70px 0 38px; border-bottom: 2px solid var(--ink); }
        .paper-root .eyebrow { font-family: 'JetBrains Mono', monospace; font-size: 11.5px; letter-spacing: 0.34em; text-transform: uppercase; color: var(--teal); font-weight: 600; }
        .paper-root .eyebrow .dot { color: var(--ochre); }
        .paper-root h1.title { font-family: 'Fraunces', serif; font-weight: 900; font-size: clamp(52px, 9vw, 104px); line-height: 0.92; letter-spacing: -0.02em; margin: 18px 0 4px; color: var(--ink); }
        .paper-root h1.title em { font-style: italic; color: var(--teal-deep); }
        .paper-root .dek { font-family: 'Fraunces', serif; font-weight: 400; font-style: italic; font-size: clamp(20px, 3vw, 27px); line-height: 1.28; color: var(--ink-soft); max-width: 660px; margin-top: 14px; }
        .paper-root .ask-line { margin-top: 30px; font-family: 'JetBrains Mono', monospace; font-size: 13px; letter-spacing: 0.02em; background: var(--ink); color: var(--paper); display: inline-block; padding: 11px 18px; border-radius: 2px; }
        .paper-root .ask-line b { color: var(--ochre-soft); }

        /* section */
        .paper-root .section { padding: 60px 0 14px; }
        .paper-root .sec-head { display: flex; align-items: baseline; gap: 18px; border-top: 1px solid var(--line); padding-top: 30px; margin-bottom: 26px; }
        .paper-root .sec-num { font-family: 'JetBrains Mono', monospace; font-size: 13px; font-weight: 600; color: var(--ochre); letter-spacing: 0.1em; flex: none; }
        .paper-root h2 { font-family: 'Fraunces', serif; font-weight: 700; font-size: clamp(30px, 5vw, 46px); line-height: 1; letter-spacing: -0.015em; }
        .paper-root h2 .sub { display: block; font-family: 'Newsreader', serif; font-style: italic; font-weight: 400; font-size: 18px; color: var(--ink-soft); letter-spacing: 0; margin-top: 9px; line-height: 1.35; }
        .paper-root h3 { font-family: 'Fraunces', serif; font-weight: 600; font-size: 24px; margin: 34px 0 8px; letter-spacing: -0.01em; color: var(--teal-deep); }
        .paper-root p { margin: 0 0 16px; max-width: 720px; }
        .paper-root .lead::first-letter { font-family: 'Fraunces', serif; font-weight: 900; float: left; font-size: 74px; line-height: 0.72; padding: 8px 10px 0 0; color: var(--ochre); }
        .paper-root strong { font-weight: 600; }
        .paper-root em { font-style: italic; }
        .paper-root a { color: var(--teal); text-decoration: none; border-bottom: 1px solid var(--line); }

        /* pull quote */
        .paper-root .pull { font-family: 'Fraunces', serif; font-style: italic; font-weight: 500; font-size: clamp(22px, 3.4vw, 30px); line-height: 1.26; color: var(--teal-deep); border-left: 3px solid var(--ochre); padding: 6px 0 6px 26px; margin: 34px 0; max-width: 740px; }

        /* stats strip */
        .paper-root .stats { display: grid; grid-template-columns: repeat(4, 1fr); gap: 0; border: 1px solid var(--ink); margin: 30px 0; background: var(--paper-2); }
        .paper-root .stats .cell { padding: 20px 18px; border-right: 1px solid var(--line); }
        .paper-root .stats .cell:last-child { border-right: none; }
        .paper-root .stats .big { font-family: 'Fraunces', serif; font-weight: 900; font-size: 38px; line-height: 1; color: var(--teal-deep); letter-spacing: -0.02em; }
        .paper-root .stats .lab { font-family: 'JetBrains Mono', monospace; font-size: 10.5px; letter-spacing: 0.06em; text-transform: uppercase; color: var(--ink-soft); margin-top: 9px; line-height: 1.4; }
        @media (max-width: 760px) {
          .paper-root .stats { grid-template-columns: repeat(2, 1fr); }
          .paper-root .stats .cell:nth-child(2) { border-right: none; }
        }

        /* figure */
        .paper-root figure { margin: 36px 0; border: 1px solid var(--ink); background: var(--paper-2); padding: 26px 26px 18px; border-radius: 2px; }
        .paper-root figcaption { font-family: 'JetBrains Mono', monospace; font-size: 11px; letter-spacing: 0.04em; color: var(--ink-soft); margin-top: 14px; line-height: 1.5; border-top: 1px solid var(--line); padding-top: 12px; }
        .paper-root .fig-title { font-family: 'Fraunces', serif; font-weight: 600; font-size: 17px; color: var(--ink); margin-bottom: 18px; letter-spacing: 0.01em; }
        .paper-root svg { display: block; width: 100%; height: auto; overflow: visible; }

        /* testimonial */
        .paper-root .testi { background: var(--teal-deep); color: var(--paper); padding: 28px 30px; border-radius: 2px; margin: 34px 0; position: relative; }
        .paper-root .testi .tag { font-family: 'JetBrains Mono', monospace; font-size: 10.5px; letter-spacing: 0.2em; text-transform: uppercase; color: var(--ochre-soft); }
        .paper-root .testi p { color: #f1ece0; max-width: none; margin: 12px 0 0; font-size: 19px; line-height: 1.5; }
        .paper-root .testi .swap { font-family: 'JetBrains Mono', monospace; font-size: 10px; color: rgba(255, 255, 255, 0.45); margin-top: 14px; }

        /* rails */
        .paper-root .rails { margin: 30px 0; }
        .paper-root .rail { border: 1px solid var(--ink); background: var(--paper-2); border-radius: 2px; padding: 22px 24px; margin-bottom: 16px; position: relative; overflow: hidden; }
        .paper-root .rail::before { content: ''; position: absolute; left: 0; top: 0; bottom: 0; width: 6px; }
        .paper-root .rail.r1::before { background: var(--teal); }
        .paper-root .rail.r2::before { background: var(--ochre); }
        .paper-root .rail .rk { font-family: 'JetBrains Mono', monospace; font-size: 11px; letter-spacing: 0.16em; text-transform: uppercase; color: var(--ink-soft); }
        .paper-root .rail h4 { font-family: 'Fraunces', serif; font-weight: 700; font-size: 23px; margin: 4px 0 8px; letter-spacing: -0.01em; }
        .paper-root .rail.r1 h4 { color: var(--teal-deep); }
        .paper-root .rail.r2 h4 { color: var(--ochre); }
        .paper-root .rail p { max-width: none; margin: 0; font-size: 16.5px; }
        .paper-root .bridge { text-align: center; font-family: 'JetBrains Mono', monospace; font-size: 11px; letter-spacing: 0.14em; color: var(--ochre); text-transform: uppercase; margin: 4px 0; }

        /* table */
        .paper-root table { width: 100%; border-collapse: collapse; margin: 26px 0; font-size: 15.5px; background: var(--paper-2); border: 1px solid var(--ink); }
        .paper-root th { font-family: 'JetBrains Mono', monospace; font-size: 10.5px; letter-spacing: 0.08em; text-transform: uppercase; text-align: left; padding: 12px 14px; background: var(--ink); color: var(--paper); font-weight: 600; }
        .paper-root td { padding: 11px 14px; border-top: 1px solid var(--line); vertical-align: top; line-height: 1.4; }
        .paper-root td:first-child { font-weight: 600; color: var(--teal-deep); font-family: 'Fraunces', serif; white-space: nowrap; }

        /* plan cards */
        .paper-root .plan { display: grid; grid-template-columns: 1fr 1fr; gap: 18px; margin: 28px 0; }
        @media (max-width: 760px) { .paper-root .plan { grid-template-columns: 1fr; } }
        .paper-root .pcard { border: 1px solid var(--ink); border-radius: 2px; padding: 26px; background: var(--paper-2); }
        .paper-root .pcard.now { border-top: 7px solid var(--teal); }
        .paper-root .pcard.year { border-top: 7px solid var(--ochre); }
        .paper-root .pcard .ph { font-family: 'JetBrains Mono', monospace; font-size: 11px; letter-spacing: 0.16em; text-transform: uppercase; color: var(--ink-soft); }
        .paper-root .pcard h4 { font-family: 'Fraunces', serif; font-weight: 700; font-size: 27px; margin: 6px 0 2px; letter-spacing: -0.01em; }
        .paper-root .pcard.now h4 { color: var(--teal-deep); }
        .paper-root .pcard.year h4 { color: var(--ochre); }
        .paper-root .pcard .budget { font-family: 'JetBrains Mono', monospace; font-size: 12px; color: var(--ink-soft); margin-bottom: 16px; }
        .paper-root .pcard ul { list-style: none; margin: 0; }
        .paper-root .pcard li { padding: 9px 0 9px 22px; position: relative; border-top: 1px solid var(--line); font-size: 15.5px; line-height: 1.42; }
        .paper-root .pcard li:first-of-type { border-top: none; }
        .paper-root .pcard li::before { content: '\\2192'; position: absolute; left: 0; color: var(--ochre); font-family: 'JetBrains Mono', monospace; }
        .paper-root .pcard li b { color: var(--ink); }

        /* verdict */
        .paper-root .verdict { border: 2px solid var(--ink); background: var(--ink); color: var(--paper); padding: 34px; border-radius: 2px; margin: 30px 0; }
        .paper-root .verdict .vk { font-family: 'JetBrains Mono', monospace; font-size: 11px; letter-spacing: 0.2em; text-transform: uppercase; color: var(--ochre-soft); }
        .paper-root .verdict h3 { color: var(--paper); margin: 8px 0 12px; font-size: 30px; }
        .paper-root .verdict p { color: #e9e3d6; max-width: none; }
        .paper-root .verdict b { color: #fff; }

        /* close */
        .paper-root .close { padding: 54px 0 30px; text-align: center; border-top: 2px solid var(--ink); margin-top: 50px; }
        .paper-root .close .q { font-family: 'Fraunces', serif; font-weight: 500; font-style: italic; font-size: clamp(24px, 4vw, 38px); line-height: 1.2; color: var(--teal-deep); max-width: 760px; margin: 0 auto 26px; }
        .paper-root .close .ask { font-family: 'JetBrains Mono', monospace; font-size: 14px; letter-spacing: 0.02em; background: var(--ochre); color: #fff; display: inline-block; padding: 14px 22px; border-radius: 2px; line-height: 1.5; }

        .paper-root footer { border-top: 1px solid var(--line); padding: 30px 0 70px; font-family: 'JetBrains Mono', monospace; font-size: 11px; line-height: 1.7; color: var(--ink-soft); }
        .paper-root footer b { color: var(--ink); }

        /* reveal */
        .paper-root .reveal { opacity: 0; transform: translateY(14px); animation: paper-rise 0.8s cubic-bezier(0.2, 0.7, 0.2, 1) forwards; }
        @keyframes paper-rise { to { opacity: 1; transform: none; } }
        @media (prefers-reduced-motion: reduce) {
          .paper-root .reveal { animation: none; opacity: 1; transform: none; }
        }
      `}</style>
    </div>
  );
}
