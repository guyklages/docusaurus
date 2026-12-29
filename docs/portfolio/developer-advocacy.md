# Developer advocacy

## Dev problems I've solved

| Developer problem | My solution and _impact_ | Company |
|-------------------|--------------------------|---------|
| Developers had a hodgepodge of `skill.md` and `instruction.md` and various `.yaml` files and needed structure for their internal agent-driven workflows, server architecture, and usability. | I created an internal framework of governance and guardrails with templates in Markdown and YAML files to make it easier for developers to build Copilot Agents. <br/> <br/> _Saved about 10-20% of developers' time._ | Microsoft |
| Metaverse developers had trouble making 3-D objects behave the way they wanted. | I improved the Metaverse documentation with explanations and examples for faster building. <br/> <br/> _Saved about 20-30% of developers' time._ | Meta |
| Developers created an AI/ML/LLM system to populate the Netflix home screen of titles and needed to share this technology with other Netflix departments who weren't able to install it. | I tested and created internal documentation for the complex installation and configuration of this tool  so other departments could use it. <br/> <br/> _This had been blocking many departments for 1+ years._ | Netflix |
| Customers' developers weren't able to onboard Nium's products due to the complexity of different steps for different company types in different countries. | I made a step-by-step unified onboarding process. <br/> <br/> _**[70% more onboarded, 70% fewer helpdesk tickets](./most-impactful-tech-writing.md#70-more--70-fewer)**_. | Nium |
| Developers were building internal AI/ML/LLM tools but had difficulty since Apache's documentation didn't cover all of their use cases or needs. | I filled in their internal documentation's gaps and greatly enhanced them with more explanations and examples for engineers to use the Apache ecosystem tools for their Big Data and IoT projects. <br/> <br/> An engineer said my docs are _"more thorough than Apache's documentation site."_ | Yahoo |
| AdWordsAPI developers had trouble finding what they needed since the AdWords department hadn't updated their Confluence pages in many years and some were simply obsolete. | I improved the completeness and accuracy of the AdWords API department's documentation. <br/> <br/> _**[Highest rated department in all of Google](./most-impactful-tech-writing.md#1-dept-in-documentation)**_. | Google |
| Customer developers had trouble writing queries since the documentation was sparse and had no example queries of usage. | I vastly improved their documentation by elaborating on the explanations and adding example queries. <br/> <br/> _**[Reduced helpdesk tickets by 30%](./most-impactful-tech-writing.md#30-fewer-helpdesk-tickets)**_. | Couchbase |
| Developers couldn't keep up with the ever-growing queue of helpdesk tickets since their process didn't call customers at the best time to reach them. | I redesigned their Helpdesk system to call them during the time range the customer specified and at the number (home or work) specified; and I answered many calls myself instead of creating a ticket. <br/> <br/> _**[Reduced helpdesk tickets by 92%](./most-impactful-software-engineering.md#92-drop-in-helpdesk-queue)**_. | Microsoft |


## Dev tools I've built

| Developer problem | How I solved it | Company |
|-------------------|-----------------|---------|
| Developers building Copilot Agents kept their agent instructions in a hodgepodge of `skill.md`, `instruction.md`, and various `.yaml` files, with no shared structure for their agent-driven workflows, server architecture, and usability. <br/> <br/> The team needed a content system that could be versioned, reviewed, and reused like code. | Copilot Agent content system. <br/> <br/> I built an internal framework of governance and guardrails, with Markdown and YAML templates for agent skills and instructions, and managed it in Git branches so changes could be versioned and reviewed. It gave developers one consistent structure for building Copilot Agents, and I delivered it on a tight timeline despite complex requirements. | Microsoft |
| Since Couchbase is schemaless and query performance is index-dependent in a way that isn't always obvious from the query syntax alone, developers routinely write a SQL++ query that works fine against a small local dataset, then silently full-scans a multi-million-document bucket in production; and it's often not discovered until someone notices latency or a cost spike. <br/> <br/> My Couchbase documentation work detailed this exactly in the [Adaptive Index](https://docs.couchbase.com/server/7.6/n1ql/n1ql-language-reference/adaptive-indexing.html) and [GSI Indexing / Index Pushdown](https://docs.couchbase.com/server/current/indexes/index_pushdowns.html) pages. | Query preflight checker. <br/> <br/> I built a small CLI tool that takes a SQL++ query and a target bucket, and warns _before_ the query runs in production whether it will trigger a full primary index scan instead of using a covering secondary index. | Couchbase |
| Since Couchbase documents in the same collection have no enforced schema, teams coming from a relational background often create a kind of silent drift that's easy to introduce and hard to notice in a schemaless system. | Schema drift detector. <br/> <br/> I built a tool that samples a collection and reports fields that are inconsistently typed or present across documents, catching that kind of silent drift. | Couchbase |
| The daily Helpdesk call queue of customer issues never reduced below 120. | [I redesigned their Helpdesk system which reduced their call queue by 92%](https://guyklages.com/portfolio/most-impactful-software-engineering#92-drop-in-helpdesk-queue) | Microsoft |

## Automations I've built

See the **[Most impactful automations I've built](./most-impactful-automating.md)** for developers and end-users.


## Marketing contributions

At Couchbase, Nium, and FIS/Atelio, I've helped the marketing department in the following ways:

| Category                                         | Description |
|--------------------------------------------------|-------------|
| Technically credible content                     | - Blog posts <br/> - Tutorials <br/> - Training videos |
| Developer feedback loop                          | - Forums <br/> - Discord <br/> - Conference hallway conversations <br/> - Support threads (objections, points of confusion, etc.) |
| Organic reach                                    | - Conference talks <br/> - Meetups <br/> - Community presence |
| Customer stories                                 | - Deep relationships have surfaced genuine use cases and testimonials organically <br/> - Helped Marketing turn those into case studies and proof points |
| Launch support and technical narrative           | - When shipping a new feature, I turned "what we built" into "why it matters and how to use it" <br/> - Deep-dive blog posts <br/> - Demos and workshops |
| Event strategy by informed community knowledge   | I informed Marketing which developer-specific meetups and communities would have a good chance of reaching the target audience |


## Feedback loops

On the [Couchbase SQL++ for Query Reference](https://docs.couchbase.com/cloud/n1ql/n1ql-language-reference/index.html) and Atelio documentation pages, I added a feedback mechanism that:

- asks **_Is this page helpful? Yes/No_**
- has a **_Leave Additional Feedback?_** box to send entered text to the technical writer for triage and ticket making


## Code samples I wrote

### SDK quickstarts

| Post | Audience | <div style={{ width: '120px' }}>Code samples</div> | Remarks |
|------|----------|--------------|---------|
| [Android SDK for online payments](./sdk-for-developers.md#android-sdk-for-payments) | Fintech developers | Java | Using Android Pay, collecting credit card info and payments, setting up an app, creating & using tokens, testing & deploying |
| [iOS SDK for Apple Pay payments](./sdk-for-developers.md#ios-sdk-for-apple-pay) | Fintech developers | - Swift <br/> - Objective-C | Using Apple Pay, collecting credit card info, creating tokens, sending tokens to your server |
| [Atelio SDK for cards](https://guyklages.com/atelio/cards/ateliocards-sdk) | Fintech developers | - cURL <br/> - Ruby <br/> - Python <br/> - JavaScript <br/> - C# <br/> - Java | Requirements, importing, displaying, setting card PIN |

### API sandbox demos

- [Atelio (of FIS) Sandbox vs Production](https://guyklages.com/atelio/getting-started/sandbox-vs-production)
- [Nium Testing services](https://docs.nium.com/docs/getting-started/testing-nium)

### Postman collections

- [Atelio (of FIS) Postman collections](https://guyklages.com/atelio/getting-started/postman-collection)
- [Nium Postman collections](https://docs.nium.com/docs/getting-started/postman-collection)

### Nium API reference

Nium has added more API endpoints and supported languages for fintech developers after I left.

**[These are the Nium API endpoints](./guides-api-reference.md#nium)** I documented with code samples in:

- C
- cURL
- HTTP
- Java
- JavaScript
- Python

### SQL indexes and queries

While at Couchbase, there was a potential customer who wanted to buy it if he could see examples of a new ANSI Index that was shipping in the latest version.

- The problem was that the default database that comes with Couchbase Server didn't contain enough specialized indexed fields to demonstrate the power of the new ANSI Index, and Couchbase executives didn't want to change any part of their example database.
- So, I created the indexes needed to make a query that could use the new ANSI Index and then made sample queries that used the new ANSI Indexes with my newly made indexed fields; and then I made a script so anyone could replicate those creation steps.
- I did this ad hoc "patch" again a few weeks later for a different customer who had a different use case.
- A few months later, Couchbase modified their example database to include these and other index types for all customers.

For a complete list of database developer guides I wrote, see [Couchbase SQL++ developer guides](./guides-api-reference.md#couchbase)


## Published articles

#### LinkedIn (21,000+ followers)

| Title                                                                                         | Target audience |
|-----------------------------------------------------------------------------------------------|-----------------|
| [Gmail agent for job auto-replies](/blog/gmail-agent-for-job-auto-replies)                    | Job hunters     |
| [15 passive ways for employers to find you](/blog/15-passive-ways-for-employers-to-find-you)  | Everyone        |
| [13 active ways for employers to find you](/blog/13-active-ways-for-employers-to-find-you)    | Job hunters     |
| [The healthier doughnut](/blog/the-healthier-doughnut)                                        | Everyone        |

#### Fintech blog posts

FIS/Atelio

- Pay by Bank payment method allows payments without credit/debit card info
- Consumer Secured Charge Card is an embeddable solution for many use cases
- Identity solves for use cases across key customer channels

Nium

- Client Prefund Account APIs let you track those funds across all currencies
- Wallet-to-Wallet Transfers APIs move funds across different clients
- Customer Virtual Accounts APIs manage virtual account numbers for a customer's wallet

## API

| Company                                         | API categories                                                              |
|-------------------------------------------------|-----------------------------------------------------------------------------|
| Atelio APIs                                     | _(Discontinued product)_ Nearly identical to Nium                           |
| **[Nium APIs](./guides-api-reference.md#nium)** | Cards, Clients, Customers, Payins, Payouts, Reports, RFIs, Testing, Wallets |
