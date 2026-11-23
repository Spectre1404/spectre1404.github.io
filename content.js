/* Site content. Every page and the answer box render from this object.
   Keep the part after "window.SITE =" valid JSON: double-quoted keys and strings, no comments, no trailing commas. */
   window.SITE = {
    "config": {
      "draft": false,
      "updated": "November 2026",
      "email": "shivanshamba1404@gmail.com",
      "linkedin": "https://www.linkedin.com/in/shivanshamba",
      "github": "https://github.com/Spectre1404",
      "resume": "resume.pdf",
      "headshot": "images/headshot.jpg",
      "askEndpoint": ""
    },
    "home": {
      "lede": "I build AI systems where code owns the logic and every claim points to a source.",
      "sub": "Data Science and Finance at UIC, December 2026. AI product and data systems at mHUB in Chicago."
    },
    "pages": {
      "builds": {
        "title": "Builds",
        "intro": "Each entry lists what you can check: tests, data, and code.",
        "ask": [
          "Tell me about Mandate Guard",
          "What is Jatayu?",
          "What research has he done?"
        ]
      },
      "work": {
        "title": "Work",
        "intro": "Roles, teaching, and entrepreneurship since 2024, current first.",
        "ask": [
          "Where does he work now?",
          "What does he do at Zebra?",
          "What has he done in entrepreneurship?"
        ]
      },
      "stack": {
        "title": "How I build",
        "intro": "The method first, then the tools. Each tool links to the work where I used it.",
        "ask": [
          "How does fenced generation work?",
          "What AI tools does he use?",
          "What fintech technology has he worked with?"
        ]
      },
      "notes": {
        "title": "Field notes",
        "intro": "Hackathons, conferences, and events from 2026, in order.",
        "ask": [
          "Which events has he been to?",
          "What did he do at TechCrunch Disrupt?"
        ]
      },
      "writing": {
        "title": "Writing",
        "intro": "What I write and where it’s published.",
        "ask": [
          "What does he write about?"
        ]
      },
      "about": {
        "title": "About",
        "intro": "",
        "ask": [
          "Where did he study?",
          "How can I contact him?"
        ]
      }
    },
    "about": {
      "paragraphs": [
        "I’m Shiv Amba. I study Data Science, with a concentration in Business Analytics, and Finance at the University of Illinois Chicago, and finish both degrees in December 2026.",
        "My work sits where analytics, AI, and finance meet. I build data pipelines and AI workflows, and I build quantitative models for business, financial, and healthcare problems.",
        "The rule I build by: the model writes language, code owns the logic, and every claim points to a source before it ships.",
        "At mHUB, Chicago’s hardtech incubator, I build AI and data systems across its business units. At Zebra Technologies, I’m building the scoring model for a cybersecurity risk score as my UIC capstone. On my own time I build trust infrastructure for agentic commerce, Mandate Guard and Agent Visa, and Jatayu, a voice AI support agent.",
        "I led UIC’s chapter of the Collegiate Entrepreneurs’ Organization from 2024 to 2026, first as vice president and then as president. Membership grew 600% to 70 students across 20 majors, and partnerships with startup founders led to 5 member hires.",
        "I taught 250+ students in a Google.org-funded Data + AI course at UIC and mentored 500+ students in calculus. This fall I’m a teaching assistant for FIN 494 Financial Data and AI."
      ],
      "summary": "He studies Data Science (Business Analytics concentration) and Finance at UIC, finishing in December 2026, and builds data pipelines, AI workflows, and quantitative models.",
      "facts": [
        [
          "Based in",
          "Chicago"
        ],
        [
          "Languages",
          "English, Hindi, French (DELF A2, through Alliance Française)"
        ]
      ]
    },
    "education": {
      "degrees": [
        {
          "degree": "B.S. Data Science, concentration in Business Analytics",
          "school": "University of Illinois Chicago",
          "when": "Jan 2023 – Dec 2026"
        },
        {
          "degree": "B.S. Finance",
          "school": "University of Illinois Chicago",
          "when": "Jan 2023 – Dec 2026"
        }
      ],
      "gpa": "3.52, Dean’s List",
      "coursework": "Data Structures and Algorithms, Artificial Intelligence (RAG), Machine Learning, Big Data, Databases, Data Mining, Statistical Computing (R), Econometrics, Time Series, Data Science for Business, Corporate Finance, Investments, Portfolio Management"
    },
    "certifications": {
      "items": [
        {
          "name": "AI Engineering Professional Certificate",
          "issuer": "CodePath",
          "when": "May 2026",
          "url": "https://drive.google.com/file/d/17-ytWTOVip_xtMRiMqx-dwuwE3kXN2mv/view?usp=sharing"
        },
        {
          "name": "Data Analyst in Databricks",
          "issuer": "DataCamp",
          "when": "Mar 2026"
        },
        {
          "name": "Associate Data Analyst in SQL",
          "issuer": "DataCamp",
          "when": "Jan 2026"
        },
        {
          "name": "Microsoft Excel Fundamentals Track",
          "issuer": "DataCamp",
          "when": "Dec 2025"
        },
        {
          "name": "Data Literacy",
          "issuer": "DataCamp",
          "when": "Dec 2025"
        },
        {
          "name": "GitHub Foundations",
          "issuer": "DataCamp",
          "when": "Oct 2025"
        },
        {
          "name": "Advanced Python",
          "issuer": "Udemy",
          "when": "Jul 2024"
        },
        {
          "name": "IBM AI Foundations for Business Specialization",
          "issuer": "IBM",
          "when": "Mar 2024"
        }
      ]
    },
    "builds": [
      {
        "id": "b-mandate",
        "feature": true,
        "title": "Mandate Guard",
        "meta": "Aug 2026. Built solo at the Prava × Devfolio hackathon; judges from Visa and OpenAI.",
        "body": "Payment authorization controls for AI agents. A purchase outside the user’s mandate is blocked, and every decision is written to evidence that can be exported for a dispute.",
        "pipe": [
          {
            "label": "Mandate",
            "note": "plain language"
          },
          {
            "label": "Compiler"
          },
          {
            "label": "7-rule gate",
            "note": "no LLM",
            "gate": true
          },
          {
            "label": "Payment rail"
          },
          {
            "label": "Hash-chained ledger",
            "note": "append-only"
          },
          {
            "label": "Evidence",
            "note": "PDF, JSON"
          }
        ],
        "evidence": [
          [
            "372",
            "tests"
          ],
          [
            "7",
            "rules in the gate"
          ],
          [
            "0",
            "model calls in the decision path"
          ],
          [
            "Live",
            "payment-sandbox run confirmed"
          ]
        ],
        "links": [
          {
            "label": "Code",
            "url": "https://github.com/Spectre1404/mandate-guard"
          },
          {
            "label": "Evidence packet (PDF)",
            "url": "https://github.com/Spectre1404/mandate-guard/blob/main/evidence/sample/evidence-packet.pdf"
          }
        ],
        "summary": "Mandate Guard blocks AI-agent purchases outside a user’s mandate with a seven-rule deterministic gate and writes each decision to a hash-chained evidence ledger.",
        "more": [
          "A plain-language mandate is compiled into rules, and a seven-rule gate of pure functions decides each agent purchase with no model in the decision path.",
          "Every decision goes to an append-only, hash-chained ledger that exports as PDF or JSON for disputes.",
          "It has 372 tests, and a live payment-sandbox run is confirmed."
        ]
      },
      {
        "id": "b-visa",
        "title": "Agent Visa",
        "meta": "Aug 2026. Egoist Machines AI Passport Ideathon, Agents track.",
        "quote": "The passport proves who you are. The Agent Visa proves what your agent may do.",
        "body": "Signing happens in the browser with ECDSA P-256, so the model never touches keys. Seven fail-fast rules authenticate before anything is interpreted. Delegated permissions can only narrow, receipts are hash-chained, and three denials in a row suspend the agent.",
        "links": [
          {
            "label": "Code",
            "url": "https://github.com/Spectre1404/agent-visa"
          },
          {
            "label": "Demo",
            "url": "https://spectre1404.github.io/agent-visa/"
          }
        ],
        "summary": "Agent Visa is a protocol that proves what an AI agent is allowed to do, with browser-side ECDSA P-256 signing and hash-chained receipts.",
        "more": [
          "Agent Visa proves what an AI agent is allowed to do, not only who it is.",
          "Signing happens in the browser with ECDSA P-256, so the model never touches keys, and seven fail-fast rules run with no model in the trust path.",
          "Delegated permissions can only narrow, receipts are hash-chained, and three denials in a row suspend the agent.",
          "The planner in its live agent mode runs on the Anthropic Messages API."
        ]
      },
      {
        "id": "b-strata",
        "title": "Strata",
        "meta": "Oct 2026. MongoDB hackathon at SF Tech Week.",
        "body": "The MongoDB Atlas data layer for an AI trading-research agent: a Python ingest script that downloaded and checksum-verified 5,926 hourly Binance files for a point-in-time universe of 163 pairs, plus database roles that let the agent only insert records and never read held-out data.",
        "evidence": [
          [
            "5,926",
            "hourly files verified"
          ],
          [
            "163",
            "pairs"
          ],
          [
            "21/21",
            "setup checks pass"
          ]
        ],
        "links": [
          {
            "label": "Code",
            "url": "https://github.com/Spectre1404/Strata"
          }
        ],
        "summary": "Strata is the MongoDB Atlas data layer for an AI trading-research agent, with checksum-verified Binance data and insert-only database roles.",
        "more": [
          "Strata is the MongoDB Atlas data layer for an AI trading-research agent.",
          "A Python ingest script downloaded and checksum-verified 5,926 hourly Binance files for a point-in-time universe of 163 pairs.",
          "Database roles let the agent only insert records and never read held-out data; 21/21 setup checks pass.",
          "He built it at MongoDB’s hackathon during SF Tech Week."
        ]
      },
      {
        "id": "b-jatayu",
        "wide": true,
        "title": "Jatayu",
        "meta": "2026, in progress. Bolna Buildathon project.",
        "body": "A voice AI customer-support system on the Bolna API where many agents run at once. Each answers from the company’s own knowledge corpus and, when a caller needs more help, opens a ticket, takes a callback time, and schedules a call with a human agent. Now aimed at financial refunds and disputes.",
        "evidence": [
          [
            "Many",
            "agents at once"
          ],
          [
            "Callback",
            "scheduling with a human agent"
          ]
        ],
        "links": [],
        "summary": "Jatayu is a voice AI customer-support system on the Bolna API, now aimed at financial refunds and disputes.",
        "more": [
          "Jatayu is a voice AI customer-support system on the Bolna API where many agents run at once.",
          "Each agent answers from the company’s own knowledge corpus and, when a caller needs more help, opens a ticket, takes a callback time, and schedules a call with a human agent.",
          "It started as his Bolna Buildathon project and is now aimed at financial refunds and disputes."
        ]
      },
      {
        "id": "b-campus",
        "wide": true,
        "title": "CampusCare",
        "meta": "2026. HAL Lab, UIC. SwiftUI.",
        "body": "An iOS chatbot that answers student health-insurance questions from a curated 74-fact corpus. On the distress path the model only classifies; every reply comes from a list of pre-approved fixed strings.",
        "evidence": [
          [
            "74",
            "facts in the corpus"
          ],
          [
            "Fixed",
            "replies on the distress path"
          ]
        ],
        "links": [],
        "summary": "CampusCare is an iOS health-insurance chatbot grounded on a 74-fact corpus, with fixed pre-approved replies on its distress path.",
        "more": [
          "CampusCare is an iOS app built in SwiftUI that answers student health-insurance questions from a curated 74-fact corpus.",
          "On the distress path the model classifies the message, and the reply comes from a list of pre-approved fixed strings."
        ]
      }
    ],
    "research": [
      {
        "id": "r-epl",
        "short": "Premier League study",
        "when": "Spring 2026",
        "title": "Soccer wage efficiency and mispricing (Premier League)",
        "org": "Machine learning in Python, team of five",
        "body": "Trained Lasso and XGBoost models on five seasons of scraped Premier League wage and match data; player-grouped 5-fold cross-validation chose Lasso (R-squared 0.501 vs 0.388) to rank 170 players by mispricing.",
        "links": [
          {
            "label": "Code",
            "url": "https://github.com/Spectre1404/EPL-soccer-analytics"
          }
        ]
      },
      {
        "id": "r-ppp",
        "short": "PPP study",
        "when": "Spring 2026",
        "title": "PPP loan forgiveness threshold and small-business survival",
        "org": "Causal inference in R",
        "body": "Estimated the causal effect of a policy threshold on 880K+ records with sharp and covariate regression discontinuity, triangular-kernel regression, and a McCrary density test."
      },
      {
        "id": "r-opt",
        "short": "Portfolio optimizer",
        "when": "Mar 2026",
        "title": "Mean-variance portfolio optimizer",
        "org": "Python, SciPy",
        "body": "A Markowitz optimizer that finds the max-Sharpe and min-variance portfolios, traces the efficient frontier, and writes a self-contained HTML report that compares the result against an equal-weight (1/N) benchmark. Long-only and fully invested. Guardrails are their own layer: input validation, constraint feasibility, PSD covariance, concentration warnings, and no-look-ahead checks.",
        "links": [
          {
            "label": "Code",
            "url": "https://github.com/Spectre1404/portfolio_optimizer"
          }
        ]
      },
      {
        "id": "r-mff",
        "short": "Forum target list",
        "when": "2026",
        "title": "Manufacturing Futures Forum target account list",
        "org": "Filtering and scoring pipeline",
        "body": "Identified the top ~500 companies to invite to the Manufacturing Futures Forum from a 24K+ company list (mid-size and large manufacturers in Illinois or within 50 miles of Chicago), then sourced individual contacts within those companies."
      },
      {
        "id": "r-ceo",
        "short": "CEO pay study",
        "when": "Fall 2025",
        "title": "CEO pay sensitivity and industry competition",
        "org": "Econometrics in Python and SQL",
        "body": "Built a dataset of executive pay and market data, measured competition as HHI by SIC code, and ran OLS with HAC errors. Kept an assumptions log covering methods, data lineage, and QA."
      },
      {
        "id": "r-pay",
        "short": "Payments research",
        "when": "",
        "title": "Payments sector equity research",
        "org": "Equity research",
        "body": "A coverage initiation framework for Visa and Mastercard, valued with DCF and comparable companies."
      }
    ],
    "work": [
      {
        "id": "w-mhub",
        "group": "now",
        "org": "mHUB",
        "place": "Chicago",
        "when": "Jun 2026 – now",
        "roles": [
          [
            "AI Product and Data Systems Engineer",
            "Jun 2026 – now"
          ]
        ],
        "bullets": [
          "Built a GenAI data-enrichment pipeline (Python, Supabase, Claude API, n8n) for mHUB’s 2027 Energy Tech Accelerator in which every generated claim must trace to a source field or fail validation before render. Research time for the team dropped about 70%, with 100+ profiles filed and 64 offline tests passing.",
          "Delivered a read-only MCP connector that lets staff query mHUB’s Supabase knowledge corpus in plain language from Claude Desktop, with founder demographics hidden from every view; mHUB used it to sign a $250K+ client in one day instead of weeks. Building a TypeScript/Node.js web app on the same corpus.",
          "Built a two-stage contractor–client matching pipeline over 200+ records: deterministic SQL rules decide eligibility, then a model judges fit among at most 45 qualified candidates. Built the survey-to-database write path with email-keyed, newer-wins upserts.",
          "Developing Vercel functions to replace the n8n contractor survey backend, with matching to follow, so 20 to 40 contractors can take the survey at once. The contractor-facing survey and the staff-only match app deploy separately, and changes reach main only through reviewed pull requests.",
          "Ran a data-readiness audit across five business units (incubator, accelerator, HD Services, marketing, philanthropy) and designed the AI knowledge-corpus strategy; presented findings and a stakeholder value matrix to leadership.",
          "Partnered with five departments (Hardtech Development Services, Ventures, Incubator, Accelerator, Philanthropy) on multiple projects. As owner of the Incubator’s scope of work, agreed on 8 deliverables (member company profiles, a stage-adaptive gap survey, mentor matching) with its Executive Director and the VP of Innovation, and handed off 5 excluded items as specs only."
        ]
      },
      {
        "id": "w-zebra",
        "short": "Zebra internship",
        "group": "now",
        "org": "Zebra Technologies",
        "place": "Chicago",
        "when": "Aug 2026 – now",
        "roles": [
          [
            "Software Engineering Intern",
            "Aug 2026 – now"
          ]
        ],
        "bullets": [
          "Building the scoring model for a composite cybersecurity risk score across five security signals, on synthetic datasets supplied by Zebra and shown in a real-time Power BI dashboard; each score traces back to its inputs.",
          "Developing it as the industry capstone for the UIC B.S. degree with three UIC teammates over 15 weeks; scoring-model changes go to a separate GitHub branch for team review."
        ]
      },
      {
        "id": "w-fin494",
        "short": "FIN 494 TA",
        "group": "now",
        "org": "University of Illinois Chicago",
        "place": "Chicago",
        "when": "Fall 2026",
        "roles": [
          [
            "Teaching Assistant, FIN 494 Financial Data and AI",
            "Fall 2026"
          ]
        ],
        "bullets": [
          "Own the module on data and AI tools in financial services, delivered the AI landscape lecture segment, and test-ran Project 1 end to end before release. Building the project’s WRDS (CRSP and Compustat) data pull in R."
        ]
      },
      {
        "id": "w-ctc",
        "short": "CTC internship",
        "group": "past",
        "org": "Chicago Tech Circle",
        "place": "Chicago",
        "when": "Mar – Jun 2026",
        "roles": [
          [
            "Applied AI Intern",
            "Mar – Jun 2026"
          ]
        ],
        "bullets": [
          "Built an AI job-matching pipeline for early-career job seekers with the Gemini and Adzuna APIs, iterating prompts and adversarial guardrails over five cycles; shipped solo in under a week.",
          "Built prompt libraries, API integrations, and human-in-the-loop approval gates, with evaluation and QA checks on model outputs before deployment. Wrote SOPs and documentation so the automations kept working after handoff."
        ]
      },
      {
        "id": "w-hal",
        "short": "Apple research",
        "group": "past",
        "org": "Apple",
        "place": "Chicago",
        "when": "Feb – Aug 2026",
        "roles": [
          [
            "Research Assistant, UIC Innovation",
            "Feb – Aug 2026"
          ]
        ],
        "bullets": [
          "Built CampusCare, an iOS/SwiftUI health-insurance literacy chatbot grounded on a curated 74-fact corpus, with a fenced distress path: the model classifies, and replies are limited to pre-approved fixed strings.",
          "Delivered handoff documentation and set up the team’s pull-request workflow."
        ]
      },
      {
        "id": "w-ta",
        "short": "Data + AI TA",
        "group": "past",
        "org": "UIC College of Business Administration",
        "place": "Chicago",
        "when": "Aug 2025 – May 2026",
        "roles": [
          [
            "Teaching Assistant, Data + AI (Google.org-funded pilot)",
            "Aug 2025 – May 2026"
          ]
        ],
        "bullets": [
          "Taught 250+ students across multiple majors to use production AI tools (n8n, Cursor, Claude Code) through hands-on instruction tied to business applications.",
          "Codified practices for responsible AI deployment, bias mitigation, and prompt engineering."
        ]
      },
      {
        "id": "w-mla",
        "short": "Calculus tutoring",
        "group": "past",
        "org": "University of Illinois Chicago",
        "place": "Chicago",
        "when": "Oct 2024 – Mar 2026",
        "roles": [
          [
            "Math Learning Assistant, Calculus",
            "Oct 2024 – Mar 2026"
          ]
        ],
        "bullets": [
          "Mentored 500+ students in undergraduate calculus through drop-in tutoring and workshops, and designed practice materials with faculty."
        ]
      },
      {
        "id": "w-pm",
        "short": "Portfolio team",
        "group": "past",
        "org": "UIC Business Portfolio Management Team",
        "place": "Chicago",
        "when": "Sep 2024 – Apr 2025",
        "roles": [
          [
            "Financial Analyst",
            "Sep 2024 – Apr 2025"
          ]
        ],
        "bullets": [
          "Built Python and Excel valuation models (three-statement, DCF and comps, scenario and sensitivity analysis) on Financials sector equities; read 10-Ks and 10-Qs and tracked macro trends to source investment ideas."
        ]
      },
      {
        "id": "w-ceo",
        "short": "CEO at UIC",
        "group": "community",
        "org": "Collegiate Entrepreneurs’ Organization, UIC chapter",
        "place": "Chicago",
        "when": "May 2024 – Aug 2026",
        "roles": [
          [
            "President",
            "Jan 2025 – Aug 2026"
          ],
          [
            "Vice President",
            "May 2024 – Jan 2025"
          ]
        ],
        "bullets": [
          "Grew active membership 600% to 70 students across 20 majors.",
          "Set up partnerships with startup founders that led to 5 member hires."
        ]
      },
      {
        "id": "w-perplexity",
        "group": "community",
        "org": "Perplexity",
        "place": "UIC",
        "when": "Aug 2025 – now",
        "roles": [
          [
            "Campus Partner",
            "Aug 2025 – now"
          ]
        ],
        "bullets": [
          "Co-designed campus activations at UIC with Perplexity’s team on responsible AI use and industry practices, and sent structured feedback to the product team."
        ]
      }
    ],
    "stack": {
      "method": [
        {
          "title": "The model writes language",
          "body": "It drafts and classifies. It does not compute, map, or decide."
        },
        {
          "title": "Code owns logic, math, and mapping",
          "body": "Rules, eligibility, and numbers run as deterministic, tested code."
        },
        {
          "title": "Every claim traces to a source field",
          "body": "A generated sentence carries the field it came from."
        },
        {
          "title": "A gate verifies before shipping",
          "body": "A claim without a source fails validation and does not render."
        }
      ],
      "skills": "Python (pandas, NumPy, SciPy, scikit-learn, statsmodels, PyTorch), SQL, R, GenAI (Claude API, Claude Code, Gemini API, Salesforce Agentforce, OpenAI API, LiteLLM, Baseten), Prompt Engineering, Model Evaluation, Machine Learning, Causal Inference, Regression & Time Series, Databases (Supabase, AWS, Databricks, NoSQL, MongoDB), n8n, TypeScript, React, Git, CI/CD, GCP, Data Visualization, Financial Data Analysis, Excel",
      "groups": [
        {
          "id": "s-ai",
          "title": "AI and LLM systems",
          "items": [
            {
              "name": "Claude API",
              "what": "Generation inside fenced pipelines, and the planner in Agent Visa’s live agent mode.",
              "refs": [
                "w-mhub",
                "b-visa"
              ]
            },
            {
              "name": "MCP connector",
              "what": "A read-only connector that lets mHUB staff query its knowledge corpus in plain language from Claude Desktop.",
              "refs": [
                "w-mhub"
              ]
            },
            {
              "name": "Claude Code and Cursor",
              "what": "Tools I build with and teach.",
              "refs": [
                "w-ta"
              ]
            },
            {
              "name": "Gemini API",
              "what": "The job-matching pipeline at Chicago Tech Circle.",
              "refs": [
                "w-ctc"
              ]
            },
            {
              "name": "n8n",
              "what": "Workflow automation in the accelerator pipeline and the Data & AI course.",
              "refs": [
                "w-mhub",
                "w-ta"
              ]
            },
            {
              "name": "Grounded retrieval",
              "what": "A 74-fact corpus behind CampusCare, source-field tracing at mHUB, and RAG coursework.",
              "refs": [
                "b-campus",
                "w-mhub",
                "edu"
              ]
            },
            {
              "name": "Prompt engineering and adversarial guardrails",
              "what": "Five iteration cycles on the job-matching pipeline.",
              "refs": [
                "w-ctc"
              ]
            },
            {
              "name": "Evaluation and human-in-the-loop gates",
              "what": "QA checks on model outputs and approval gates before deployment.",
              "refs": [
                "w-ctc"
              ]
            },
            {
              "name": "Model as judge inside deterministic rules",
              "what": "SQL decides eligibility; a model judges fit among at most 45 candidates.",
              "refs": [
                "w-mhub"
              ]
            },
            {
              "name": "Voice agents on the Bolna API",
              "what": "Jatayu’s customer-support system, with many agents running at once.",
              "refs": [
                "b-jatayu"
              ]
            }
          ]
        },
        {
          "id": "s-fintech",
          "title": "Fintech and payments",
          "items": [
            {
              "name": "Payment rail integration",
              "what": "Mandate Guard’s purchases run through a live payment sandbox.",
              "refs": [
                "b-mandate"
              ]
            },
            {
              "name": "Mandate and authorization controls",
              "what": "A seven-rule purchase gate, and signed agent permissions that can only narrow.",
              "refs": [
                "b-mandate",
                "b-visa"
              ]
            },
            {
              "name": "Hash-chained, append-only ledgers",
              "what": "Evidence for disputes and receipts for agent actions.",
              "refs": [
                "b-mandate",
                "b-visa"
              ]
            },
            {
              "name": "ECDSA P-256 with WebCrypto",
              "what": "Browser-side signing so the model never touches keys.",
              "refs": [
                "b-visa"
              ]
            },
            {
              "name": "Dispute evidence export",
              "what": "PDF and JSON packets built from the ledger.",
              "refs": [
                "b-mandate"
              ]
            }
          ]
        },
        {
          "id": "s-quant",
          "title": "Quantitative finance and financial data",
          "items": [
            {
              "name": "WRDS: CRSP and Compustat",
              "what": "The data pull in R for FIN 494’s first project.",
              "refs": [
                "w-fin494"
              ]
            },
            {
              "name": "Econometrics",
              "what": "OLS with HAC errors, and competition measured as HHI by SIC code.",
              "refs": [
                "r-ceo"
              ]
            },
            {
              "name": "Causal inference",
              "what": "Regression discontinuity, triangular kernels, and McCrary density tests on 880K+ records.",
              "refs": [
                "r-ppp"
              ]
            },
            {
              "name": "Valuation",
              "what": "Three-statement models, DCF, and comps in Python and Excel.",
              "refs": [
                "w-pm",
                "r-pay"
              ]
            },
            {
              "name": "Portfolio optimization",
              "what": "Max-Sharpe and min-variance portfolios, the efficient frontier, and an equal-weight benchmark.",
              "refs": [
                "r-opt"
              ]
            },
            {
              "name": "Research records",
              "what": "Checksum-verified market data and insert-only database roles for Strata’s research agent.",
              "refs": [
                "b-strata"
              ]
            },
            {
              "name": "Machine learning",
              "what": "Lasso and XGBoost with player-grouped cross-validation on Premier League data.",
              "refs": [
                "r-epl"
              ]
            }
          ]
        },
        {
          "id": "s-data",
          "title": "Data, code, and infrastructure",
          "items": [
            {
              "name": "Python",
              "what": "pandas, NumPy, SciPy, scikit-learn, statsmodels, and PyTorch.",
              "refs": [
                "w-mhub",
                "r-ceo",
                "r-epl"
              ]
            },
            {
              "name": "SQL and Postgres on Supabase",
              "what": "Eligibility rules, upserts, and pipeline storage.",
              "refs": [
                "w-mhub"
              ]
            },
            {
              "name": "R",
              "what": "Causal inference and WRDS pulls.",
              "refs": [
                "r-ppp",
                "w-fin494"
              ]
            },
            {
              "name": "MongoDB Atlas",
              "what": "Strata’s data layer: checksum-verified ingest and insert-only roles.",
              "refs": [
                "b-strata"
              ]
            },
            {
              "name": "Databricks",
              "what": "DataCamp’s Data Analyst in Databricks certification.",
              "refs": [
                "certs"
              ]
            },
            {
              "name": "Power BI",
              "what": "The real-time cybersecurity risk dashboard.",
              "refs": [
                "w-zebra"
              ]
            },
            {
              "name": "Swift and SwiftUI",
              "what": "The CampusCare iOS app.",
              "refs": [
                "b-campus"
              ]
            },
            {
              "name": "TypeScript and Node.js",
              "what": "A web app on mHUB’s knowledge corpus.",
              "refs": [
                "w-mhub"
              ]
            },
            {
              "name": "Vercel functions",
              "what": "Replacing the n8n contractor survey backend so 20 to 40 contractors can take the survey at once.",
              "refs": [
                "w-mhub"
              ]
            },
            {
              "name": "Git and reviewed pull requests",
              "what": "Changes reach main only through review, and model changes go to branches for team review.",
              "refs": [
                "w-mhub",
                "w-zebra"
              ]
            }
          ]
        }
      ]
    },
    "events": [
      {
        "id": "e-prava",
        "when": "Aug 2026",
        "short": "Aug",
        "place": "San Francisco",
        "title": "Prava × Devfolio hackathon",
        "photo": "images/events/prava-devfolio.jpg",
        "note": "Built Mandate Guard v1, focused on agentic commerce. The judges came from Visa and OpenAI.",
        "detail": ""
      },
      {
        "id": "e-egoist",
        "when": "Aug 7–12, 2026",
        "short": "Aug 7",
        "place": "San Francisco",
        "title": "Egoist Machines AI Passport Ideathon",
        "photo": "images/events/egoist-machines.jpg",
        "note": "Invite-only, about 22 builders. I built Agent Visa in the Agents track.",
        "detail": ""
      },
      {
        "id": "e-g2g",
        "when": "Sep 18, 2026",
        "short": "Sep 18",
        "place": "Google, Chicago",
        "title": "Genesis2Genesis",
        "photo": "images/events/genesis2genesis.jpg",
        "note": "A day on finance at Google. I left with the 10 new connections the keynote asked for.",
        "detail": "Google’s student conference on finance at Google, held at its Chicago office. Ben Myszkowski’s keynote kept coming back to people and relationships, and set one goal for the day: leave with 10 connections you didn’t walk in with. Paige Bailey’s session covered Google DeepMind’s direction for agentic AI and where the Gemini and open-source Gemma models are heading; I asked questions in the Q&A.",
        "link": "a-g2g",
        "extLinks": [
          {
            "label": "Google’s post on the Genesis program",
            "url": "https://www.linkedin.com/posts/googles-genesis-program-is-our-rotational-ugcPost-7257753181135228928-XKcu/"
          }
        ]
      },
      {
        "id": "e-snowflake",
        "when": "Oct 12, 2026",
        "short": "Oct 12",
        "place": "Snowflake SVAI Hub, Menlo Park",
        "title": "TechEquity AI Company Brain Hackathon",
        "photo": "images/events/company-brain-hackathon.jpg",
        "note": "",
        "detail": ""
      },
      {
        "id": "e-disrupt",
        "when": "Oct 13–15, 2026",
        "short": "Oct 13",
        "place": "San Francisco",
        "title": "TechCrunch Disrupt",
        "photo": "images/events/disrupt.jpg",
        "note": "Three days of meeting people with drive. I left with a clearer sense of where I am in my entrepreneurial journey and what comes next.",
        "detail": "I went with meetings set up ahead of time. The same trip covered the Company Brain hackathon in Menlo Park and the MongoDB hackathon during SF Tech Week."
      },
      {
        "id": "e-mongo",
        "when": "Oct 2026",
        "short": "Oct",
        "place": "San Francisco, SF Tech Week",
        "title": "MongoDB Harness Engineering & Model Wrangling hackathon",
        "photo": "images/events/mongodb-hackathon.jpg",
        "note": "Built the MongoDB Atlas data layer for Strata, an AI trading-research agent.",
        "detail": ""
      }
    ],
    "writing": [
      {
        "id": "a-g2g",
        "source": "LinkedIn, Sep 2026",
        "title": "Genesis2Genesis at Google Chicago",
        "url": "https://www.linkedin.com/feed/update/urn:li:activity:7508159515880681472/",
        "body": "What I took from Google’s Finance at Google student conference: the keynote’s goal of 10 new connections, and Google DeepMind’s direction for agentic AI."
      },
      {
        "id": "a-ctc",
        "source": "Chicago Tech Circle, 2026",
        "title": "On TAing Intro to Data + AI",
        "url": "https://ctc.uic.edu/bios/shiv-a/",
        "body": "Students who started the semester unsure why a business or liberal arts major needs APIs and automation ended it pitching solutions to companies."
      }
    ],
    "extraTodos": [],
    "chips": [
      "What has he shipped?",
      "How does fenced generation work?",
      "What AI tools does he use?",
      "What fintech technology has he worked with?",
      "Where does he work now?",
      "What has he done in finance?",
      "Tell me about Mandate Guard",
      "What is Agent Visa?",
      "What did he do at TechCrunch Disrupt?",
      "What did he take from Genesis2Genesis?",
      "Has he taught?",
      "What research has he done?",
      "What has he done in entrepreneurship?",
      "Where did he study?",
      "What does he do at Zebra?",
      "What is Jatayu?"
    ],
    "answers": [
      {
        "q": "Tell me about Mandate Guard",
        "keys": [
          "mandate",
          "guard",
          "ledger",
          "dispute",
          "disputes",
          "purchase",
          "purchases",
          "chargeback"
        ],
        "sentences": [
          {
            "t": "Mandate Guard compiles a user’s plain-language mandate into rules, and a seven-rule gate of pure functions decides each agent purchase.",
            "src": [
              "b-mandate"
            ]
          },
          {
            "t": "Each decision goes to an append-only, hash-chained ledger that exports as PDF or JSON for disputes.",
            "src": [
              "b-mandate"
            ]
          },
          {
            "t": "It has 372 tests, and a live payment-sandbox run is confirmed.",
            "src": [
              "b-mandate"
            ]
          },
          {
            "t": "He built it solo at the Prava × Devfolio hackathon in August 2026, with judges from Visa and OpenAI.",
            "src": [
              "e-prava",
              "b-mandate"
            ]
          }
        ]
      },
      {
        "q": "What is Agent Visa?",
        "keys": [
          "visa",
          "avp",
          "passport",
          "authorization",
          "authorisation",
          "ecdsa",
          "delegation",
          "permissions",
          "signing",
          "cryptographic",
          "cryptography",
          "webcrypto"
        ],
        "sentences": [
          {
            "t": "Agent Visa proves what an AI agent is allowed to do, not only who it is.",
            "src": [
              "b-visa"
            ]
          },
          {
            "t": "Signing happens in the browser with ECDSA P-256, so the model never touches keys, and seven fail-fast rules run with no model in the trust path.",
            "src": [
              "b-visa"
            ]
          },
          {
            "t": "Delegated permissions can only narrow, receipts are hash-chained, and three denials in a row suspend the agent.",
            "src": [
              "b-visa"
            ]
          },
          {
            "t": "He built it at the Egoist Machines AI Passport Ideathon in August 2026, and the code is public.",
            "src": [
              "e-egoist",
              "b-visa"
            ]
          }
        ]
      },
      {
        "q": "What is Strata?",
        "keys": [
          "strata",
          "mongodb",
          "mongo",
          "atlas"
        ],
        "sentences": [
          {
            "t": "Strata is the MongoDB Atlas data layer for an AI trading-research agent.",
            "src": [
              "b-strata"
            ]
          },
          {
            "t": "A Python ingest script downloaded and checksum-verified 5,926 hourly Binance files for a point-in-time universe of 163 pairs.",
            "src": [
              "b-strata"
            ]
          },
          {
            "t": "Database roles let the agent only insert records and never read held-out data; 21/21 setup checks pass.",
            "src": [
              "b-strata"
            ]
          },
          {
            "t": "He built it at MongoDB’s hackathon during SF Tech Week.",
            "src": [
              "e-mongo"
            ]
          }
        ]
      },
      {
        "q": "What is CampusCare?",
        "keys": [
          "campuscare",
          "campus",
          "care",
          "health",
          "insurance",
          "ios",
          "swift",
          "swiftui",
          "hal",
          "apple",
          "chatbot"
        ],
        "sentences": [
          {
            "t": "CampusCare is an iOS app built in SwiftUI at HAL Lab that answers student health-insurance questions from a curated 74-fact corpus.",
            "src": [
              "b-campus",
              "w-hal"
            ]
          },
          {
            "t": "On the distress path the model classifies the message, and the reply comes from a list of pre-approved fixed strings.",
            "src": [
              "b-campus"
            ]
          },
          {
            "t": "He also wrote the handoff documentation and set up the team’s pull-request workflow.",
            "src": [
              "w-hal"
            ]
          }
        ]
      },
      {
        "q": "What does he do at Zebra?",
        "keys": [
          "zebra",
          "cybersecurity",
          "security",
          "risk",
          "capstone",
          "powerbi",
          "power",
          "dashboard",
          "scoring"
        ],
        "sentences": [
          {
            "t": "At Zebra Technologies he is building the scoring model for a composite cybersecurity risk score across five security signals, on synthetic datasets supplied by Zebra.",
            "src": [
              "w-zebra"
            ]
          },
          {
            "t": "The scores show in a real-time Power BI dashboard, and each one traces back to its inputs.",
            "src": [
              "w-zebra"
            ]
          },
          {
            "t": "It is the industry capstone for his UIC degree, built with three UIC teammates over 15 weeks.",
            "src": [
              "w-zebra"
            ]
          }
        ]
      },
      {
        "q": "What is Jatayu?",
        "keys": [
          "jatayu",
          "voice",
          "bolna",
          "refund",
          "refunds",
          "callback",
          "callbacks",
          "tickets",
          "ticket"
        ],
        "sentences": [
          {
            "t": "Jatayu is a voice AI customer-support system on the Bolna API where many agents run at once.",
            "src": [
              "b-jatayu"
            ]
          },
          {
            "t": "Each agent answers from the company’s own knowledge corpus and, when a caller needs more help, opens a ticket, takes a callback time, and schedules a call with a human agent.",
            "src": [
              "b-jatayu"
            ]
          },
          {
            "t": "It started as his Bolna Buildathon project and is now aimed at financial refunds and disputes.",
            "src": [
              "b-jatayu"
            ]
          }
        ]
      },
      {
        "q": "What did he take from Genesis2Genesis?",
        "keys": [
          "genesis2genesis",
          "genesis",
          "g2g",
          "google"
        ],
        "sentences": [
          {
            "t": "Genesis2Genesis is Google’s student conference on finance at Google, held at its Chicago office on September 18, 2026.",
            "src": [
              "e-g2g"
            ]
          },
          {
            "t": "Ben Myszkowski’s keynote set one goal for the day: leave with 10 new connections. He did.",
            "src": [
              "e-g2g"
            ]
          },
          {
            "t": "Paige Bailey’s session covered Google DeepMind’s direction for agentic AI and the Gemini and Gemma models, and he asked questions in the Q&A.",
            "src": [
              "e-g2g"
            ]
          },
          {
            "t": "He wrote about it in a LinkedIn post.",
            "src": [
              "a-g2g"
            ]
          }
        ]
      },
      {
        "q": "What did he do at TechCrunch Disrupt?",
        "keys": [
          "disrupt",
          "techcrunch",
          "tc"
        ],
        "sentences": [
          {
            "t": "He spent October 13–15, 2026 at TechCrunch Disrupt in San Francisco, with meetings set up ahead of time.",
            "src": [
              "e-disrupt"
            ]
          },
          {
            "t": "It gave him a clearer sense of where he is in his entrepreneurial journey and what comes next.",
            "src": [
              "e-disrupt"
            ]
          },
          {
            "t": "The same trip covered the Company Brain hackathon in Menlo Park and the MongoDB hackathon during SF Tech Week.",
            "src": [
              "e-disrupt",
              "e-snowflake",
              "e-mongo"
            ]
          }
        ]
      },
      {
        "q": "What is the portfolio optimizer?",
        "keys": [
          "optimizer",
          "optimiser",
          "optimization",
          "markowitz",
          "sharpe",
          "frontier",
          "variance"
        ],
        "sentences": [
          {
            "t": "In March 2026 he built a mean-variance (Markowitz) optimizer that finds the max-Sharpe and min-variance portfolios and traces the efficient frontier.",
            "src": [
              "r-opt"
            ]
          },
          {
            "t": "It writes a self-contained HTML report that compares the result against an equal-weight (1/N) benchmark.",
            "src": [
              "r-opt"
            ]
          },
          {
            "t": "Guardrails are their own layer: input validation, constraint feasibility, PSD covariance, concentration warnings, and no-look-ahead checks. The code is public.",
            "src": [
              "r-opt"
            ]
          }
        ]
      },
      {
        "q": "How does fenced generation work?",
        "keys": [
          "fenced",
          "fence",
          "generation",
          "method",
          "methodology",
          "approach",
          "process",
          "deterministic",
          "hallucination",
          "hallucinations",
          "reliability",
          "philosophy",
          "principles",
          "guardrails",
          "trust"
        ],
        "sentences": [
          {
            "t": "The language model writes language only; deterministic code owns the logic, math, and mapping.",
            "src": [
              "m-fenced"
            ]
          },
          {
            "t": "Every claim traces to a source field, and a gate verifies it before anything ships.",
            "src": [
              "m-fenced"
            ]
          },
          {
            "t": "At mHUB, a company-profile claim without a source fails validation before it renders.",
            "src": [
              "w-mhub"
            ]
          },
          {
            "t": "In CampusCare, the model classifies distress, but replies come only from pre-approved fixed strings.",
            "src": [
              "b-campus"
            ]
          },
          {
            "t": "This chat follows the same rule: every sentence it shows is checked against the entry it cites.",
            "src": [
              "m-fenced"
            ]
          }
        ]
      },
      {
        "q": "What fintech technology has he worked with?",
        "keys": [
          "fintech",
          "payments",
          "payment",
          "acp",
          "ap2",
          "tap",
          "mastercard",
          "commerce",
          "agentic",
          "rail",
          "rails",
          "crypto",
          "blockchain",
          "banking"
        ],
        "sentences": [
          {
            "t": "Mandate Guard runs agent purchases through a live payment sandbox behind a seven-rule gate and writes each decision to a hash-chained ledger.",
            "src": [
              "b-mandate"
            ]
          },
          {
            "t": "Agent Visa signs agent permissions with ECDSA P-256 in the browser and keeps hash-chained receipts.",
            "src": [
              "b-visa"
            ]
          },
          {
            "t": "Mandate Guard exports dispute evidence as PDF and JSON packets built from its ledger.",
            "src": [
              "b-mandate",
              "s-fintech"
            ]
          }
        ]
      },
      {
        "q": "What AI tools does he use?",
        "keys": [
          "ai",
          "llm",
          "llms",
          "genai",
          "claude",
          "anthropic",
          "gemini",
          "gpt",
          "gpts",
          "openai",
          "model",
          "models",
          "n8n",
          "cursor",
          "prompt",
          "prompts",
          "prompting",
          "agents",
          "automation",
          "rag",
          "retrieval",
          "mcp",
          "connector"
        ],
        "sentences": [
          {
            "t": "He builds with the Claude API inside fenced pipelines, and the planner in Agent Visa’s live agent mode runs on it.",
            "src": [
              "s-ai",
              "b-visa"
            ]
          },
          {
            "t": "He built a read-only MCP connector that lets mHUB staff query its knowledge corpus in plain language from Claude Desktop.",
            "src": [
              "w-mhub",
              "s-ai"
            ]
          },
          {
            "t": "He used the Gemini API for a job-matching pipeline with adversarial guardrails, evaluation checks, and human-in-the-loop approval gates.",
            "src": [
              "w-ctc"
            ]
          },
          {
            "t": "He automates workflows with n8n and taught n8n, Cursor, and Claude Code in the Data + AI course.",
            "src": [
              "w-mhub",
              "w-ta"
            ]
          },
          {
            "t": "Jatayu runs many voice agents at once on the Bolna API.",
            "src": [
              "b-jatayu"
            ]
          },
          {
            "t": "For retrieval, CampusCare answers from a curated 74-fact corpus.",
            "src": [
              "b-campus"
            ]
          }
        ]
      },
      {
        "q": "What’s his technical stack?",
        "keys": [
          "stack",
          "tools",
          "tool",
          "languages",
          "language",
          "python",
          "sql",
          "skills",
          "skill",
          "tech",
          "technologies",
          "technical",
          "frameworks",
          "libraries",
          "databases",
          "database",
          "infrastructure"
        ],
        "sentences": [
          {
            "t": "Code: Python (pandas, NumPy, SciPy, scikit-learn, statsmodels, PyTorch), SQL, R, and TypeScript.",
            "src": [
              "s-data"
            ]
          },
          {
            "t": "AI: the Claude API, Claude Code, Gemini API, OpenAI API, LiteLLM, Baseten, Salesforce Agentforce, and n8n.",
            "src": [
              "s-ai",
              "s-data"
            ]
          },
          {
            "t": "Data: Supabase, MongoDB Atlas, Databricks, AWS, GCP, and Power BI.",
            "src": [
              "s-data"
            ]
          },
          {
            "t": "Engineering: Git with reviewed pull requests, CI/CD, React, and Vercel functions.",
            "src": [
              "s-data"
            ]
          },
          {
            "t": "Methods: regression and time series, causal inference, machine learning, and model evaluation.",
            "src": [
              "s-data",
              "s-quant"
            ]
          }
        ]
      },
      {
        "q": "What has he shipped?",
        "keys": [
          "shipped",
          "ship",
          "built",
          "build",
          "builds",
          "projects",
          "project",
          "made",
          "products",
          "product",
          "demo",
          "demos"
        ],
        "sentences": [
          {
            "t": "Mandate Guard blocks AI-agent purchases that fall outside a user’s mandate, with seven deterministic rules and no model in the decision path; it has 372 tests and a confirmed live payment-sandbox run.",
            "src": [
              "b-mandate"
            ]
          },
          {
            "t": "At mHUB he built a read-only MCP connector that lets staff query the company’s knowledge corpus in plain language from Claude Desktop; mHUB used it to sign a $250K+ client in one day instead of weeks.",
            "src": [
              "w-mhub"
            ]
          },
          {
            "t": "He also built a profile pipeline for mHUB’s 2027 Energy Tech Accelerator in which any claim without a source field fails validation; 100+ profiles were filed, and research time dropped about 70%.",
            "src": [
              "w-mhub"
            ]
          },
          {
            "t": "Agent Visa is a protocol that proves what an agent is allowed to do, using ECDSA P-256 signatures and hash-chained receipts.",
            "src": [
              "b-visa"
            ]
          },
          {
            "t": "Strata is the MongoDB Atlas data layer for an AI trading-research agent, with checksum-verified Binance data and insert-only database roles.",
            "src": [
              "b-strata"
            ]
          }
        ]
      },
      {
        "q": "Where does he work now?",
        "keys": [
          "work",
          "works",
          "working",
          "job",
          "jobs",
          "current",
          "currently",
          "employer",
          "mhub",
          "intern",
          "internship",
          "internships",
          "now",
          "company",
          "incubator",
          "experience",
          "role"
        ],
        "sentences": [
          {
            "t": "He is the AI Product and Data Systems Engineer at mHUB, Chicago’s hardtech incubator, since June 2026.",
            "src": [
              "w-mhub"
            ]
          },
          {
            "t": "He is a Software Engineering Intern at Zebra Technologies, building the scoring model for a composite cybersecurity risk score as his UIC industry capstone.",
            "src": [
              "w-zebra"
            ]
          },
          {
            "t": "This fall he is also a teaching assistant for FIN 494 Financial Data and AI at UIC.",
            "src": [
              "w-fin494"
            ]
          },
          {
            "t": "He is a Campus Partner for Perplexity at UIC.",
            "src": [
              "w-perplexity"
            ]
          }
        ]
      },
      {
        "q": "What has he done in finance?",
        "keys": [
          "finance",
          "financial",
          "quant",
          "quantitative",
          "trading",
          "valuation",
          "markets",
          "market",
          "econometrics",
          "dcf",
          "investing",
          "investment",
          "investments",
          "equities",
          "equity",
          "economics",
          "portfolio",
          "wrds",
          "crsp",
          "compustat"
        ],
        "sentences": [
          {
            "t": "On UIC Business’s portfolio management team he built Python and Excel valuation models (three-statement, DCF, comps) for Financials sector equities.",
            "src": [
              "w-pm"
            ]
          },
          {
            "t": "He modeled CEO pay sensitivity against industry competition with HHI by SIC code and OLS with HAC errors.",
            "src": [
              "r-ceo"
            ]
          },
          {
            "t": "He estimated the causal effect of the PPP loan forgiveness threshold on 880K+ records with a regression discontinuity design.",
            "src": [
              "r-ppp"
            ]
          },
          {
            "t": "He built a mean-variance portfolio optimizer that finds the max-Sharpe and min-variance portfolios and compares them against an equal-weight benchmark.",
            "src": [
              "r-opt"
            ]
          },
          {
            "t": "For Strata he built a point-in-time market data layer from 5,926 checksum-verified hourly Binance files.",
            "src": [
              "b-strata"
            ]
          },
          {
            "t": "For FIN 494 he is building the WRDS (CRSP and Compustat) data pull in R.",
            "src": [
              "w-fin494"
            ]
          }
        ]
      },
      {
        "q": "What research has he done?",
        "keys": [
          "research",
          "paper",
          "papers",
          "causal",
          "regression",
          "rdd",
          "discontinuity",
          "study",
          "studies",
          "econometric",
          "ppp",
          "pay",
          "compensation",
          "soccer",
          "football",
          "premier",
          "league",
          "epl",
          "xgboost",
          "lasso",
          "mispricing"
        ],
        "sentences": [
          {
            "t": "He estimated the causal effect of the PPP loan forgiveness threshold on 880K+ records with regression discontinuity and a McCrary density test.",
            "src": [
              "r-ppp"
            ]
          },
          {
            "t": "He modeled CEO pay sensitivity against industry competition with HHI by SIC code and OLS with HAC errors.",
            "src": [
              "r-ceo"
            ]
          },
          {
            "t": "He built a mean-variance portfolio optimizer in March 2026 that compares max-Sharpe and min-variance portfolios against an equal-weight benchmark.",
            "src": [
              "r-opt"
            ]
          },
          {
            "t": "He trained Lasso and XGBoost models on five seasons of Premier League wage and match data; player-grouped cross-validation chose Lasso to rank 170 players by mispricing.",
            "src": [
              "r-epl"
            ]
          },
          {
            "t": "At HAL Lab he built CampusCare as a research prototype.",
            "src": [
              "w-hal"
            ]
          }
        ]
      },
      {
        "q": "What has he built at hackathons?",
        "keys": [
          "hackathon",
          "hackathons",
          "ideathon",
          "buildathon",
          "competition",
          "competitions",
          "judges",
          "won"
        ],
        "sentences": [
          {
            "t": "Mandate Guard: built solo at the Prava × Devfolio hackathon in August 2026, with judges from Visa and OpenAI.",
            "src": [
              "b-mandate",
              "e-prava"
            ]
          },
          {
            "t": "Agent Visa: built at the invite-only Egoist Machines AI Passport Ideathon in August 2026.",
            "src": [
              "b-visa",
              "e-egoist"
            ]
          },
          {
            "t": "Strata: the data layer for an AI trading-research agent, built at MongoDB’s hackathon during SF Tech Week.",
            "src": [
              "b-strata",
              "e-mongo"
            ]
          },
          {
            "t": "He also competed at TechEquity AI’s Company Brain Hackathon in Menlo Park.",
            "src": [
              "e-snowflake"
            ]
          },
          {
            "t": "Jatayu, a voice AI customer-support system, is his Bolna Buildathon project.",
            "src": [
              "b-jatayu"
            ]
          }
        ]
      },
      {
        "q": "Has he taught?",
        "keys": [
          "teach",
          "teaching",
          "taught",
          "ta",
          "tas",
          "students",
          "course",
          "courses",
          "class",
          "instructor",
          "mentor",
          "mentored",
          "tutor",
          "tutoring",
          "tutored",
          "fin",
          "494",
          "calculus"
        ],
        "sentences": [
          {
            "t": "From August 2025 to May 2026 he was a teaching assistant for a Google.org-funded Data + AI course at UIC, teaching 250+ students to use n8n, Cursor, and Claude Code.",
            "src": [
              "w-ta"
            ]
          },
          {
            "t": "This fall he is a TA for FIN 494 Financial Data and AI, where he owns the module on data and AI tools in financial services.",
            "src": [
              "w-fin494"
            ]
          },
          {
            "t": "As a Math Learning Assistant he mentored 500+ students in undergraduate calculus.",
            "src": [
              "w-mla"
            ]
          },
          {
            "t": "His account of teaching the Data & AI course is on Chicago Tech Circle’s site.",
            "src": [
              "a-ctc"
            ]
          }
        ]
      },
      {
        "q": "What does he write about?",
        "keys": [
          "write",
          "writes",
          "writing",
          "articles",
          "article",
          "blog",
          "posts",
          "post",
          "substack",
          "newsletter",
          "essays",
          "published"
        ],
        "sentences": [
          {
            "t": "Chicago Tech Circle published his account of TAing Intro to Data + AI.",
            "src": [
              "a-ctc"
            ]
          }
        ]
      },
      {
        "q": "Where did he study?",
        "keys": [
          "study",
          "studied",
          "studies",
          "education",
          "school",
          "college",
          "university",
          "uic",
          "degree",
          "degrees",
          "gpa",
          "major",
          "graduate",
          "graduation",
          "coursework",
          "certifications",
          "certification",
          "certificate",
          "certificates",
          "certified",
          "codepath",
          "datacamp",
          "databricks"
        ],
        "sentences": [
          {
            "t": "He is finishing a B.S. in Data Science, with a concentration in Business Analytics, and a B.S. in Finance at the University of Illinois Chicago, both in December 2026.",
            "src": [
              "edu"
            ]
          },
          {
            "t": "His GPA is 3.52, with Dean’s List.",
            "src": [
              "edu"
            ]
          },
          {
            "t": "His certifications include CodePath’s AI Engineering Professional Certificate and DataCamp’s Data Analyst in Databricks and Associate Data Analyst in SQL.",
            "src": [
              "certs"
            ]
          }
        ]
      },
      {
        "q": "What has he done in entrepreneurship?",
        "keys": [
          "entrepreneurship",
          "entrepreneur",
          "entrepreneurs",
          "entrepreneurial",
          "startup",
          "startups",
          "founder",
          "founders",
          "venture",
          "ventures",
          "ecosystem",
          "midwest",
          "ceo"
        ],
        "sentences": [
          {
            "t": "He led UIC’s chapter of the Collegiate Entrepreneurs’ Organization, as vice president from May 2024 and as president from January 2025 to August 2026.",
            "src": [
              "w-ceo"
            ]
          },
          {
            "t": "Membership grew 600% to 70 students across 20 majors, and partnerships with startup founders led to 5 member hires.",
            "src": [
              "w-ceo"
            ]
          },
          {
            "t": "He works at mHUB, Chicago’s hardtech incubator, where he built the profile pipeline for its 2027 Energy Tech Accelerator.",
            "src": [
              "w-mhub"
            ]
          },
          {
            "t": "On his own time he builds trust infrastructure for agentic commerce: Mandate Guard and Agent Visa.",
            "src": [
              "about",
              "b-mandate",
              "b-visa"
            ]
          },
          {
            "t": "TechCrunch Disrupt gave him a clearer sense of where he is in his entrepreneurial journey and what comes next.",
            "src": [
              "e-disrupt"
            ]
          }
        ]
      },
      {
        "q": "What leadership roles has he had?",
        "keys": [
          "leadership",
          "lead",
          "leader",
          "led",
          "president",
          "club",
          "organization",
          "volunteer",
          "volunteering",
          "perplexity",
          "community"
        ],
        "sentences": [
          {
            "t": "He was president of the UIC chapter of the Collegiate Entrepreneurs’ Organization from January 2025 to August 2026, after serving as vice president.",
            "src": [
              "w-ceo"
            ]
          },
          {
            "t": "Membership grew 600% to 70 students across 20 majors, and partnerships with startup founders led to 5 member hires.",
            "src": [
              "w-ceo"
            ]
          },
          {
            "t": "He is a Campus Partner for Perplexity, co-designing campus activations at UIC on responsible AI use.",
            "src": [
              "w-perplexity"
            ]
          }
        ]
      },
      {
        "q": "Which events has he been to?",
        "keys": [
          "events",
          "event",
          "conference",
          "conferences",
          "attended",
          "photos",
          "pictures",
          "gallery",
          "meetups",
          "trips"
        ],
        "type": "events"
      },
      {
        "q": "How can I contact him?",
        "keys": [
          "contact",
          "email",
          "reach",
          "connect",
          "message",
          "hire",
          "hiring",
          "resume",
          "cv",
          "linkedin"
        ],
        "sentences": [
          {
            "t": "Email shivanshamba1404@gmail.com. His résumé opens from the Résumé button at the top of every page, and his LinkedIn and GitHub are linked on the About page.",
            "src": [
              "contact"
            ]
          }
        ]
      },
      {
        "q": "Who is Shiv?",
        "keys": [
          "background",
          "introduce",
          "introduction",
          "bio",
          "summary",
          "overview"
        ],
        "sentences": [
          {
            "t": "He studies Data Science (Business Analytics concentration) and Finance at UIC, finishing in December 2026.",
            "src": [
              "about",
              "edu"
            ]
          },
          {
            "t": "He builds data pipelines, AI workflows, and quantitative models, with one rule: the model writes language, code owns the logic, and every claim points to a source before it ships.",
            "src": [
              "about",
              "m-fenced"
            ]
          },
          {
            "t": "He works at mHUB on AI and data systems, builds a cybersecurity risk score at Zebra Technologies, and builds trust infrastructure for agentic commerce on his own time: Mandate Guard and Agent Visa.",
            "src": [
              "w-mhub",
              "w-zebra",
              "b-mandate",
              "b-visa"
            ]
          }
        ]
      }
    ]
  };