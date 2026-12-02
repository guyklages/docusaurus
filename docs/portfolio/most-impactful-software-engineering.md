# Most impactful software engineering


## Overview

| Accomplishment                                                                                                              | Company         |
|-----------------------------------------------------------------------------------------------------------------------------|-----------------|
| [Made a database to automate reports that saved > 50% of the employees' time](#db-saved-50-time-effort)                     | ADP Payroll     |
| [Redesigned their Helpdesk system that reduced their call queue by 92%](#92-drop-in-helpdesk-queue)                         | Microsoft       |
| [Redesigned their database tables; website ran about 12x faster](#12x-faster-warranty-website)                              | Hewlett-Packard |
| [Automated their label printing system; freed up 75% of staff's time](#75-increase-in-productivity)                         | Bridgestone     |
| [Created a product ordering system that resulted in 0 wrong orders & 25% time saved](#0-wrong-orders--time-saved)           | Pueblo Grocery  |
| [Ran SQL queries to uncover a $1 million discrepancy in monthly rent totals](#1-million-per-month-saved)                    | mall landlord   |
| [Created DITA-like database to reuse paragraphs of text in multiple contracts](#law-contracts-that-reuse-text)              | law firm        |
| [Displayed dynamically how different company reorganization scenarios would affect the whole](#company-reorg-visualization) | AMAT            |
| [Removed 1,000s of duplicate records while database was in production](#1000s-of-duplicates-in-prod)                        | Komodo          |
| [Unified the Marketing, Testing, and Sales departments with a database](#3-dept-unified-with-a-db)                         | Lung Electronics |


## DB saved 50% time, effort

#### ADP Payroll (Seattle, WA) – <mark> Made a database to automate reports; saved >50% of the employees' time and effort </mark>

{/* Mar 2009 - Aug 2009 */}

| Before | After |
|--------|-------|
| PROBLEM: <br/> Payroll Specialists had very manual and labor-intensive reports to create. <br/> <br/> They had everything in various spreadsheets and documents, which took a long time to sift through when compiling data needed for weekly reports. | MY SOLUTION: <br/> Use a database to unify and create reports. <br/> <br/> 1. I created a MySQL database to connect all of their spreadsheets and documents into one cohesive place. <br/> 2. I made reports that ran automatically on the schedule they needed them. |
| What used to take 8 hours, now took 4 hours. | RESULTS: <br/> This new system freed up 50% of their time to do other things. |

## 92% drop in helpdesk queue

#### Microsoft (Shanghai, CHINA) – <mark> Redesigned their Helpdesk system which reduced their call queue by 92% </mark>

{/* Feb 2003 - Mar 2003 */}

| <div style={{ width: '350px' }}>Before</div> | After |
|----------------------------------------------|-------|
| PROBLEM: <br/> The IT Service Management (ITSM) daily Helpdesk call queue of customer issues never reduced below 120. <br/> <br/> Each day, the director _randomly_ chose a _single_ time zone of North American customers to be called: <br/> <br/> 1. Call the customer's _home_. <br/> 2. If nobody answered, try again on a _different_ day. <br/> 3. Call the customer's _office_. <br/> 4. If nobody answered, the case was _closed_. <br/> ![Map](https://raw.githubusercontent.com/guyklages/portfolio/master/Images/USA-colored_timezones.png) | MY SOLUTION: <br/> Call customers' preferred number at preferred time. <br/> <br/> 1. I was hired to manage a call center where staff would write down customers' issues for Microsoft Engineers to reply; instead, I saw many issues I knew the answer to and solved most of them while the customers were on the phone. <br/> <br/> 2. I redesigned their website and system to: <br/> - Use customers' preferred phone number and time. <br/> - Sort calls by time zone of customers’ preferred time. <br/> <br/> <br/> RESULTS: <br/> - Queue reduced from 120 to 10 calls in 2 weeks. <br/> - Duplicate and repeated calls reduced to 0. <br/> - Customer satisfaction skyrocketed due to me solving most of their questions on the phone. <br/> <br/> <br/> <br/> (10 calls / 120 calls = 8%, which is 92% less) |

## 12x faster warranty website

#### HP (Mt. View, CA) – <mark> Redesigned their database tables; website ran about 12x faster </mark>

{/* May 2001 - Aug 2001 */}

| Before | After |
|--------|-------|
| PROBLEM: <br/> Web application ran very slow. <br/> <br/> Lead Engineer optimized the database table for _humans_: <br/> ![Before](https://raw.githubusercontent.com/guyklages/portfolio/master/BEFORE-and-AFTER/HP_SqlServer_table_BEFORE.png) <br/> <br/> His code that queried the database: <br/> ![Before](https://raw.githubusercontent.com/guyklages/portfolio/master/BEFORE-and-AFTER/HP_WarrantySQL_BEFORE.png) | MY SOLUTION: <br/> I re-designed the database table and code. <br/> <br/> I optimized the database table for _computers_: <br/> ![After](https://raw.githubusercontent.com/guyklages/portfolio/master/BEFORE-and-AFTER/HP_SqlServer_table_AFTER.png) <br/> <br/> <br/> <br/> <br/> <br/> I re-wrote his code as: <br/> ![After](https://raw.githubusercontent.com/guyklages/portfolio/master/BEFORE-and-AFTER/HP_WarrantySQL_AFTER.png) <br/> <br/> <br/> |
| `SELECT *` needs 2 network trips (1 for field list + 1 for field) <br/> `WHERE` clause requires scanning the whole table | RESULTS: <br/> My code ran about 12 times faster. |

## 75% increase in productivity

#### Bridgestone (Bloomington, IL) – <mark> Automated their label printing system; freed up 75% of staff's time </mark>

{/* May 1999 - May 1999 */}

| Before | After |
|--------|-------|
| PROBLEM: <br/> Staff didn't have enough time to do everything needed. <br/> <br/> 1. Staff would print the labels needed for a single part of a particular batch.  (5 min) <br/> <br/> 2. Staff would wait (15 min) until that part finished before printing labels for the next part because their SQL application would print only one part at a time. <br/> <br/> 3. Staff would go back to Step 1, repeating the long wait times throughout the day. | MY SOLUTION: <br/> Change how their SQL Server application operates to select and print labels of all steps of a batch at a single time. <br/> <br/> I re-designed their software to print all labels of all steps of a given batch at a single time, so the staff were available to do other things while all the needed labels printed on their own. |
| 15 of every 20 min were waiting (75%)| RESULTS: <br/> The staff's waiting time (75% of the day) became productive time on other tasks |

## 0 wrong orders + time saved

#### Pueblo Grocery (Miami, FL) – <mark> Created a product ordering system that resulted in 0 wrong orders and 25% time saved </mark>

{/* Mar 1999 - Apr 1999 */}

| Before | After |
|--------|-------|
| PROBLEM: <br/> There were so many wrong orders. <br/> <br/> Staff would walk up and down aisles to count the number of each item on the shelves as well as the number in the storage room to determine when and how much to re-order. (2 hours every day) | MY SOLUTION: <br/> Use&nbsp;a&nbsp;database&nbsp;to&nbsp;streamline&nbsp;their&nbsp;ordering&nbsp;process. <br/> <br/> 1. I created a SQL database that received item information directly from their pricing guns and check-out registers. <br/> <br/> 2. I wrote queries and reports to show how often each item was being bought and when to order more of each item. |
| 2 of 8 hours = 25%| RESULTS: <br/> - no more wrong orders <br/> - 25% saved of staff's daily time |

## $1 million per month saved

#### A mall landlord (Miami, FL) – <mark> Ran SQL queries to uncover a $1 million discrepancy in monthly rent totals </mark>

{/* Aug 1998 - Sep 1998 */}

| Before | After |
|--------|-------|
| SITUATION: <br/> The landlord of a mall billed his renting stores and shops every month. Over $100 million each month. <br/> <br/> Seeing 9-digit numbers made me think about things I've seen in various movies, so I wondered if these numbers were accurate since a tiny amount off would be easily missed and probably nobody would notice. | MY SOLUTION: <br/> I made SQL queries to confirm the monthly totals that were coming out of their Siteseer application. |
| | RESULTS: <br/> The numbers were, in fact, off by 1%, which equated to a little more than $1 million dollars each month. |

## Law contracts that reuse text

#### A law firm (Santa Clara, CA) – <mark> Created DITA-like database to reuse paragraphs of text in multiple contracts </mark>

{/* Mar 1998 - Apr 1998 */}

| Before | After |
|--------|-------|
| PROBLEM: <br/> Law firm made dozens of contracts daily and needed an easier way to create new contracts by reusing existing paragraphs in other contracts. They were spending way too much time copying-and-pasting. And they wanted to be able to reuse paragraphs in any order in their new contracts. <br/> <br/> And they needed a solution that used only their existing software: Microsoft Office. <br/> <br/> A. Using MS Word, paralegals would search for paragraphs of text that their firm had written in other contracts to copy and paste them into a new contract. <br/> <br/> B. This was very time-consuming and tedious. <br/> <br/> C. They didn't have a central place for all paragraphs that were commonly reused in their client contracts. | MY SOLUTION: <br/> Per their budget, I created a MySQL database to store all of their contract paragraphs and made a form mechanism to add paragraphs to a new contract that allowed them to rearrange the paragraphs. <br/> <br/> I created a database with four tables: <br/> - `Paragraph_Type` - for the category and use cases <br/> -&nbsp;`Paragraph_Text`&nbsp;-&nbsp;for&nbsp;the&nbsp;text,&nbsp;keywords,&nbsp;and&nbsp;`Paragraph_Type` <br/> - `Contract_Type` - for the different contract categories <br/> - `Contract_Template` - of the commonly used contracts and paragraphs <br/> <br/> I made a mechanism that shows a blank form where the lawyer would choose from dropdown lists the paragraph types and paragraphs of text, searchable by keywords, and movable (up or down) within the new contract. <br/> <br/> I made queries to find specific paragraphs. <br/> <br/> I made reports that were contracts with all of their front matter followed by their desired paragraphs followed by the legal disclaimers at the end. |
| | RESULTS: <br/> I created something similar to DITA three years before IBM. The law firm loved their new contract-creation system. |

## Company reorg visualization

#### AMAT (Santa Clara, CA) – <mark> Displayed dynamically how different company reorganization scenarios would affect the whole </mark>

{/* Aug 1997 - Sep 1997 */}

|                  |      |
|------------------|------|
| The&nbsp;problem | Every few years, AMAT performed company-wide re-orgs that improved some departments but hurt other departments. |
| VP's vision      | To simulate a proposed re-org before implementing it to predict how each re-org scenario would affect productivity, imbalances, skill gaps, and department budgets. |
| My solution      | VB code to dynamically display the proposed re-org from MySQL queries after an ETL workflow of multiple data sources. |

&nbsp;

| Extracted data           | Description |
|--------------------------|-------------|
| PeopleSoft&nbsp;database | ~20,000 rows of employees' salary, bonus, and perks. |
| PowerPoint slides        | ~40,000 slides (1 - 4 per employee), containing performance reviews, strengths, weaknesses, skills, and skills needed. |
| Word documents           | ~20,000 DOCX files (1 per employee), containing lists of the employees' personality traits, projects they've worked on, and the teams they've worked with. |

&nbsp;

| Transformed data                | Automated with VB scripts, with manual review for edge cases |
|---------------------------------|--------------------------------------------------------------|
| Type Conversion & Normalization | - `bonus` and `perks` were text fields that I had to convert to integers. <br/> - Annual performance reviews (written by different managers who listed skills in different orders rated with different adjectives and point scales) were items that I had to normalize for comparison and calculations. <br/> - `personality_type` and `team_name` were items that I had to normalize (spelled/abbreviated the exact same way) for comparison and calculations. |
| Dedupe & Cleaning               | - Many employees were reviewed twice or three times requiring me to manually merge their annual reviews into a single review <br/> - Many annual reviews were missing fields that needed to be filled in or contain a value. <br/> - Many reviews were listed in a different order requiring me to ensure all fields present and in the same order for the relational database loading via queries. |
| Enrichment & Calculation        | - I needed to add new fields, such as `TotalComp = salary + bonus + PerkValue` <br/> - I needed to add new values for the `strength`/`weakness` types and `team_group` types. <br/> - I needed to quantify the `strength`, `weakness`, `perk_value`, and `skills` fields. |
| Standardization                 | I replaced string names (such as "strong", "very good") with standardized numerical IDs and mapped them to lookup tables. |

&nbsp;

| Loaded data             | Description |
|-------------------------|-------------|
| Into a MySQL database   | After making all the data match the relational database fields and schema, then I was able to load the dataset. |
| Queried by MySQL        | Once loaded, I used MySQL queries (and sub-queries) to rearrange the data per the new re-org scenario and used VB code to display the results in a huge matrix that spanned three screens wide and four screens long. |

#### The result

- Unstructured-to-relational ETL with entity resolution.
- A dynamically rendered VB desktop app that drew a matrix of departments vs. skills, color-coded.
- A VB app that could be re-run with any new set of parameters, which is created from a MySQL database.

To use it:

1. From dropdown lists, select a department and then select which new manager or department it would report to.
2. Repeat step 1 for every affected department.

Then my application generated a table spanning three screens horizontally and four screens vertically with corresponding squares to summarize how each category of each department would be affected in the proposed reorg, color-coded for items gained/lost.

#### The outcome

Prototype demonstrated to the VP; shelved when PeopleSoft salary access was revoked.

## 1,000s of duplicates in prod

#### Komodo Toys (Hong Kong) – <mark> Removed 1,000s of duplicate records while database was in production </mark>

{/* Mar 1997 - Apr 1997 */}

| Before | After |
|--------|-------|
| PROBLEM: <br/> There were 10,000's of duplicate addresses in a 100,000+ row SQL database due to being entered slightly differently. <br/> <br/> 3,000 - 5,000 records are added every day, 24/7. <br/> <br/> 3 - 5 people always using 1 MySQL database. <br/> <br/> Hong Kong customers enter addresses differently: <br/> - Sometimes adding their complex’s name, or not <br/> - Writing the complex's name above or below the street name <br/> - Sometimes adding postal code, or not <br/> - Sometimes abbreviating different words <br/> &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;- District / Dst / Dstct / D. <br/> &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;- Complex / Cmplx / Cmpx <br/> &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;- Phase / Building / Bldg / Suite / Ste <br/> - Sometime using different number formats <br/> &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;- Roman (I, II, III, etc.) <br/> &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;- English (1, 2, 3, etc.) <br/> &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;- Chinese (一，二，三, etc.) | MY SOLUTION: <br/> Make every address field a dropdown list in order to make a unique key by concatenating the distinctive fields. <br/> <br/> Make every address field a dropdown list: <br/> - _District_&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; (Tsimshatsui, Mongkok, etc.) <br/> - _Complex_&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; (The Red Dragon, etc.) <br/> - _Section_&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; (Phase, Building, Bldg., etc.) <br/> - _Room_&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; (Suite, Ste., #, Number, No., etc.) <br/> - _Number_&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; (6, 06, VI, 六) <br/> <br/> Add a field that is a concatenation of key fields. <br/> - District, Street, Room Numbers, etc. <br/> <br/> Query the new concatenated field for duplicates. <br/> - Delete the duplicates. <br/> <br/> Add a Unique Key restraint on the new key field. <br/> - To prevent the entering of duplicate records. |
| | RESULTS: <br/> Desired duplicate-free list with < 5 minutes of downtime. |

## 3 dept unified with a DB

#### Lung Electronics (Hong Kong) – <mark> Unified the Marketing, Testing, and Sales departments with a database </mark>

{/* Mar 1996 - Apr 1997 */}

| Before | After |
|--------|-------|
| SITUATION: <br/> - 1,000's of products sourced from Taiwan. <br/> - 10 PMs tracked their products their own way. <br/> -&nbsp;PMs&nbsp;swapped&nbsp;products&nbsp;every&nbsp;month&nbsp;to&nbsp;avoid&nbsp;fraud. <br/> - Products needed to be tested for quality. <br/> - Sales people sold products in Europe. <br/> <br/> PROBLEM: <br/> PMs and Sales people spent many days each month learning new products that were organized differently. | MY SOLUTION: <br/> Combine all products into a unified database to normalize how all products are organized. <br/> <br/> - Product-switching took only a few minutes. <br/> - Easier to track who managed which products when. <br/> - Easier to sell since all data was available in real-time. <br/> - Faster to track which ones needed testing, which were being tested, which passed, and which failed. |
| | RESULTS: <br/> When a visiting Oracle engineer saw what I created (especially the table headers change specs to match the selected product), he was stunned and said, "I didn't know Access could do that!" |

{/*

## 1st to identify virus

#### Interbase Solutions (Santa Clara, CA) – <mark> Removed a virus before the concept of a computer virus was common knowledge </mark>

May 1998 - May 1998

| Before | After |
|--------|-------|
| PROBLEM: <br/> Windows 2.0 installation would stop after 3 minutes. | MY SOLUTION: <br/> I identified and removed a computer virus that four consultants with Masters degrees couldn't diagnose. <br/> <br/> I ran the installation; it stopped after 3 min. <br/> <br/> Days earlier at school, I had talked with fellow computer nerds about a new thing called a "virus" and had borrowed their Norton Utilities software. <br/> <br/> There was, in fact, a virus on the customer's install disk, which I removed and finished the installation in 40 min. |
| ![Floppy disks](https://raw.githubusercontent.com/guyklages/portfolio/master/Images/Interbase_Reebok-shoebox.png) | RESULTS: <br/> - Client's wife said, "I was doubtful when I saw your shoebox of floppy disks, but you fixed something four other $100/hr men with Masters degrees couldn't do--even after a few hours. Good job!" <br/> - Even though I had already stated $12/hr, solving it felt great! |

*/}
