export default {
writing: `
Headline|1|The top line decides if anybody reads further.|The title of a text or an ad.|Write 10 headlines with one concrete benefit each, under 10 words, without a question mark.|headlines,title
Outline|1|Before writing, you want the skeleton with the main points.|The skeleton of a text.|Make an outline: 5 sections, one sentence on what each proves, and where evidence is missing.|
Call-out quote|2|One strong sentence should stand out in large type beside the text.|A highlighted sentence pulled from a text.|Choose a call-out quote for each page: under 20 words, clear without context.|pull quote
Plain language|1|A letter from the office should be understood on the first reading.|Writing that is understood the first time.|Rewrite in plain language: common words, one idea per sentence, no loss of legal meaning.|
Jargon|1|The text is full of words that only insiders know.|Terms known only within a field.|Find the jargon in this page, and replace or explain each word for a new customer.|
Filler words|1|Really, basically and very add nothing.|Words that add no meaning.|Delete filler words and repeated ideas. Do not change facts. Show the percentage saved.|filler,fluff
Transition|2|Paragraphs follow each other without any connection.|A link between ideas.|Add a transition where the logic jumps. If none is possible, change the order.|transitions
Parallel structure|3|Items of a list start each in a different way.|Same grammar for items of the same kind.|Fix the parallel structure of the list: each item starts with a verb, similar length.|parallelism
Metaphor|1|You write "time is a thief": one thing is said to be another, without "like".|Describing one thing through another.|Find one metaphor for caching from the kitchen, and say where it stops being true.||analogy
Storytelling|1|Instead of numbers, you tell what happened to one customer.|Conveying a point through a story.|Use storytelling: one real customer, problem, attempt, result. 150 words, no invented details.|
Inverted pyramid|2|A news story gives the key facts first and background last, so an editor can cut it from the end.|Writing from the most important to the least.|Rewrite the news in an inverted pyramid: who, what and when in the first 2 sentences.||bottom line up front,bluf
AIDA|2|You lead the reader from attention to purchase in four steps.|Attention, interest, desire, action.|Write the mailing by AIDA, 120 words, and mark each part. One link at the end.|
Social proof|1|People trust you more when they see that others are happy.|Evidence that others use or trust you.|Place social proof beside the price: one quote with a name and result. Use only real ones.||testimonial,testimonials
Unique selling point|1|What do you have that no competitor does?|The one thing that sets you apart.|Find our unique selling point from these 20 reviews. Quote customers, and avoid "quality".|usp,unique selling proposition
Buyer persona|1|You want to describe a typical customer as one person.|A profile of a typical customer.|Create a buyer persona from these 12 interviews: situation, worry, trigger to buy, words they use.|persona,customer persona
Newsletter|1|You send readers a regular email.|A regular email to subscribers.|Plan a newsletter: one topic, 300 words, every other Tuesday, and the first 6 issues.|
Subject line|1|People delete the email without opening it.|The title of an email.|Write 8 variants of the subject line, under 45 characters, saying exactly what is inside.|email subject
Landing page|1|From the ad, people come to one page with one goal.|A page with a single goal.|Write a landing page for the course: promise, proof, content, price, questions. One button repeated.|
Lead magnet|2|You give a free checklist in return for an email.|A free thing given for contact details.|Suggest 5 ideas for a lead magnet that a dentist would use in 10 minutes.|
Meta description|2|You write two lines about the page, and hope the search engine shows them under your link.|A page summary in the HTML that search engines may show under the link.|Write a meta description under 155 characters: what the page answers, and a reason to click.|
Keyword|1|You need to know which phrases people type into the search.|A phrase people search for.|Group each keyword from this list by what the person wants, and give each group one page.|keywords,search term
Backlink|2|Another website has a link to yours.|A link from another site to yours.|Suggest 10 honest ways to earn a backlink for a local bakery, sorted by effort.|backlinks
Content calendar|1|You want to plan posts for the whole month.|A plan of what is published when.|Make a content calendar for May: 3 posts a week, topic, format, goal, and who prepares it.|editorial calendar
Repurposing|2|From one long talk you want to make ten short posts.|Turning one piece into other formats.|Do repurposing of this webinar: 1 article, 5 posts, 3 short videos. Each stands alone.|repurpose content,content repurposing
Press release|2|You want to inform journalists about the news.|An official announcement for media.|Write a press release of 300 words: news in the first sentence, one quote, contact, no adjectives of praise.|
Microcopy|2|The small texts on buttons and in error messages.|Short texts in an interface.|Rewrite the microcopy of the form: labels, hints, errors. Say what to do, and do not blame.|interface copy|ux writing
Ghostwriting|2|You write the article, but the director signs it.|Writing in the name of someone else.|Do the ghostwriting of a post for our director. Use only opinions from this interview, and her sentence rhythm.|ghostwriter
Readability score|2|You want a number for how difficult the text is.|A measure of how hard a text is.|Bring the readability score to a level for 13-year-olds, without losing the 4 safety rules.|reading level
`,
analysis: `
Key performance indicator|1|You need a few numbers that tell if the company is doing well.|A number that shows progress to a goal.|Suggest one key performance indicator per team, with definition, source, and how it could be cheated.|kpi,kpis
Vanity metric|2|The number of followers grows, but sales do not.|A number that looks good but says little.|Mark each vanity metric in this report, and replace it with one that affects a decision.|vanity metrics
North star metric|2|The whole company should follow one main number.|The one number that best shows delivered value.|Suggest a north star metric for a recipe app, and 3 numbers that lead to it.|north star
Trend|1|Is it rising in the long run, or only this week?|The long-term direction of values.|Show the trend with a 7-day average, and say if the last month really differs.|trends|trend line
Seasonality|2|Every December sales go up.|A pattern that repeats by time of year.|Separate seasonality from growth: compare with the same months of the last 3 years.|seasonal pattern
Moving average|2|The daily values jump, and you want a smooth line.|An average over a sliding period.|Add a 7-day moving average over the daily orders, and keep the daily points pale.|rolling average
Year over year|1|You compare this March with the last one.|Comparison with the same period a year ago.|Show sales year over year by month, in percent and in money, and mark different working days.|yoy,year-over-year
Standard deviation|2|Two shops have the same average. You want the typical distance from it, in the same units as the data.|How far values spread around the average.|Give the average and standard deviation of delivery times per carrier, and say who is more reliable.|sd,std dev|variance,spread
Percentile|2|You want to know the value that 90% of people stay under.|The value below which a given share lies.|Give the 50th and 90th percentile of waiting time per branch, not the average.|percentiles|quantile
Distribution|2|The average is not enough. You want to know how the values are spread: one peak, two groups, or a long tail.|How values are spread.|Show the distribution of order values as a histogram, and describe if there are two groups.||histogram
Confidence interval|3|Instead of one number you want a range in which the truth probably lies.|A range likely to contain the true value.|Give a 95% confidence interval for each conversion and for the difference between them. Say if the interval of the difference excludes zero.||margin of error
Statistical significance|3|Is the difference real, or just luck?|Whether data this extreme would be rare if there were no real difference.|Test the statistical significance of A against B, and also say if the difference is big enough to matter.|statistically significant|p-value
Regression analysis|3|How much does the price of a flat rise with each square metre?|Estimating how one value depends on others.|Do a regression analysis of price by area, floor and district. Explain each coefficient in words.|regression|linear regression
Forecast|1|How many pieces will we sell next month?|An estimate of the future from data.|Make a forecast for 3 months with a low and a high version, and test it on last year.|forecasting
Segmentation|2|You want to divide customers into groups by behaviour.|Dividing into groups with similar traits.|Do a segmentation of customers by how recently, often and how much they buy. Name 4 groups and one action each.|customer segmentation|customer segments,rfm
Sampling bias|3|You asked only those who were satisfied.|A sample that does not represent the whole.|Check this survey for sampling bias: who could not answer, and how that shifts the result.|selection bias|survivorship bias
Confounding variable|3|Hot weather raises both ice cream sales and drownings. What is the role of the weather here?|A third factor that affects both things you compare and can create a false link.|Name each possible confounding variable between app use and sales, and how to control for it.|confounder,confounding factor|lurking variable
Missing data|1|A third of the rows have no age filled in.|Values that are not there.|Report missing data per column, find if there is a pattern, and suggest how to handle it. Do not fill it silently.|missing values
Data cleaning|1|Dates are in three formats, and there are spaces everywhere.|Fixing errors before analysis.|Do data cleaning with a log: each rule, number of changed rows, and examples before and after.|data cleansing|data wrangling
Data dictionary|2|Nobody knows what the column STAT_2 means.|A description of what each column means.|Write a data dictionary: column, meaning, unit, allowed values, source. Mark what you guess.|
Dashboard|1|You want the main numbers on one screen each morning.|One screen with the main numbers.|Design a dashboard for the shop manager: 4 numbers, one chart, and what each should make them do.|
Bar chart|1|You compare sales of eight shops.|A chart that compares categories by length.|Make a bar chart of the 8 shops, sorted by value, from zero, with numbers at the ends.|column chart
Line chart|1|You want to show development in time.|A chart of change over time.|Use a line chart with at most 4 lines, named directly at the end, without a legend.|
Scatter plot|2|You want to see if two values are related, with one point for each customer.|Points showing two values at once.|Draw a scatter plot of visits and purchases, and name the 5 points that stand out most.|scatterplot
Heatmap|2|A table where darker cells mean more orders.|A grid with values shown by colour.|Make a heatmap of orders by weekday and hour, one colour from light to dark.|heat map
Causal inference|3|You want to find out if it really caused it, without an experiment.|Methods for finding causes in data.|Which causal inference method fits a price change in only 3 cities? Explain what must hold.||difference in differences
Grain|3|Is one row an order, a customer or a day?|What one row of a table represents.|State the grain of each table, and check that joining them does not multiply rows.|granularity|unit of analysis
`,
product: `
Roadmap|1|What will you build this quarter, and what later?|A plan of what comes when.|Make a roadmap: now, next, later. For each item the problem it solves, without exact dates.|product roadmap
Backlog|1|All the ideas and tasks wait on one list.|A list of work to be done.|Clean the backlog: merge duplicates, delete what is older than a year without votes, and show the top 10.|product backlog
Sprint|1|The team works in two-week blocks.|A short fixed period of work.|Plan a 2-week sprint for 3 people: one goal, tasks, and 20% kept free.|sprints
Milestone|1|You want to mark important points of the project.|An important point in a project.|Define 4 milestones, each with something people can see working, not "50% done".|milestones
Critical path|3|Which delayed task will delay the whole project?|The chain of tasks that sets the end date.|Find the critical path in this plan, and say which task to speed up first.|
Dependency|2|In the plan, your task can start only after another team's task is done.|Something that must be done before.|List each dependency on other teams, by when we need it, and what we do if it is late.|dependencies|blocker
Scope creep|1|The project keeps growing by small extra wishes.|Slow uncontrolled growth of a project.|Check for scope creep: compare the task list with the original goal, and suggest what to move out.||feature creep
Product-market fit|2|People want your product so much that they pull it from your hands.|When a product satisfies strong demand.|Which signs would show product-market fit for us? Give 3 measurable ones with thresholds.|product market fit,pmf
Hypothesis|2|You believe something, and want to state it so that it can be tested.|A testable claim.|Rewrite this idea as a hypothesis: we believe that, for whom, we will know by, within 2 weeks.|hypotheses
Customer interview|1|You talk with people about their problem before you build.|A talk with a customer to learn their needs.|Prepare a customer interview: 8 questions about what they did last time, none about my idea.|user interview,customer interviews
Jobs to be done|2|People do not want a drill. They want a hole in the wall.|What the customer is really trying to achieve.|Describe the jobs to be done for a meal kit: situation, motivation, result, and what they use today.|jtbd
Pain point|1|What annoys people the most about it?|A specific problem that bothers people.|Rank each pain point from these 50 reviews by frequency and strength, with one quote each.|pain points
Customer journey|2|You want to see all the steps from the first ad to the repeated purchase.|All contacts of a customer with a company.|Map the customer journey in 6 steps: what they do, feel, ask, and where we lose them.|customer journey map|user journey
Wireframe|1|A rough drawing of the screen without colours.|A simple sketch of a screen.|Make a text wireframe of the booking screen: blocks from top to bottom, and the main action.|wireframes
Prototype|1|You want to try the idea before it is really built.|A trial version to test an idea.|Build a clickable prototype of only the booking path, with fake data, for 5 tests on Friday.|prototyping
Usability test|2|You give people a task and watch where they get lost.|Watching people try to use something.|Prepare a usability test: 5 people, 3 tasks without hints, and a table for problems.|usability testing,user testing
Business model|1|Who are the customers, what do they get, how does it reach them, and how does the company earn from it?|How a company creates value and earns.|Compare 3 business models for this app: who pays, for what, how often, and the main risk.||revenue model
Unit economics|3|Do you make or lose money on one customer?|Profit and cost for one customer or item.|Calculate the unit economics of one order: price, goods, delivery, payment fee, ads. What is left?|
Customer acquisition cost|2|How much does one new customer cost you?|The cost of gaining one customer.|Calculate customer acquisition cost by channel, including work, and compare with the first-year profit.|cac
Lifetime value|2|How much will one customer bring before leaving?|Total profit from one customer.|Estimate lifetime value from these 12 months, with a careful and an optimistic version.|ltv,clv,customer lifetime value
Retention|1|Do people come back after a month?|The share of people who keep using it.|Show retention after day 1, 7 and 30, and compare those who finished the setup with the rest.|retention rate
Activation|2|Many people sign up, but few complete the first key action that makes the app useful.|When a new user reaches the defined first step that gives real value.|Define activation for a budgeting app, and find the 2 steps where people give up before it.|user activation|aha moment
Go-to-market plan|2|The product is ready. How do you get it to people?|A plan for reaching customers.|Write a go-to-market plan for the first 100 customers: who, where, message, price, and first 2 weeks.|go to market,gtm
Competitive analysis|1|Who else does this, and how are you different?|A comparison with competitors.|Do a competitive analysis of 5 tools: for whom, price, strength, weakness. Link the source of each fact.|competitor analysis
SWOT analysis|1|Strengths, weaknesses, opportunities and threats in one table.|Four fields: strengths, weaknesses, opportunities, threats.|Make a SWOT analysis of our cafe, 3 points each, and then one decision that follows from it.|swot
Decision log|2|After half a year, nobody remembers why it was decided so.|A record of decisions and reasons.|Start a decision log: date, decision, reason, rejected options, and when we look at it again.|decision register|decision record,adr
RACI matrix|3|Who does it, who decides, and who only needs to know?|A table of who does, decides, advises and is informed.|Make a RACI matrix for the office move. Exactly one person decides on each row.|raci
Retrospective|1|After the project, the team says what went well and what did not.|A look back at how the work went.|Lead a 45-minute retrospective for 6 people: 3 questions, and at most 2 agreed changes.|retro
OKR|2|One big goal and three numbers that prove it.|Objectives and key results.|Write one OKR for the support team: a goal in words and 3 results in numbers, not tasks.|okrs,objectives and key results
`,
office: `
Cell reference|1|The formula should take the value from field B2.|The address of a cell in a formula.|Explain when a cell reference needs dollar signs, using my price list with one exchange rate.|cell address|absolute reference,relative reference
Lookup formula|1|By the product code you want to find the price in another sheet.|A formula that finds a value in another table.|Write a lookup formula with XLOOKUP: price by code, and "missing" when it is not found.|xlookup,vlookup
Conditional formatting|1|Overdue rows should turn red by themselves.|Changing the look of cells by rules.|Add conditional formatting: red when due date passed and not paid, only on the date column.|
Data validation|2|The cell should refuse text where a number is needed, or a date in the past.|Rules on what may be entered in a cell.|Set data validation for the Status column: list of 4 values, with a helpful error message.||dropdown list in excel
Named range|2|Instead of A2:A500, you want to write Prices.|A name given to a group of cells.|Create a named range for prices and VAT, and rewrite the formulas to use them.|named ranges
Conditional sum|1|You want to add up only the orders from Brno.|Adding only values that match a condition.|Write a conditional sum: sales by city and month, using SUMIFS, that I can copy across.|sumifs,sumif
Macro|2|You do the same twenty clicks each morning.|A recorded or written series of steps.|Write a macro that formats the export: header, widths, filter, date. Comment each step.|macros|vba
Data import|2|Each month you copy a file from the bank by hand.|Loading data from another source.|Set up a data import from the bank CSV with Power Query, so I only replace the file.|import data|power query
Mail merge|1|You send the same letter to 200 people with different names.|Creating many letters from one template and a list.|Prepare a mail merge: letter template, list columns, and what to do with a missing title.|
CSV file|1|A simple text file where values are separated by commas.|A plain text table with separators.|Clean this CSV file: semicolons, UTF-8, dates as YYYY-MM-DD, and keep leading zeros.|csv
Workflow automation|1|When a form comes in, a task and an email should be created by themselves.|Letting software do repeated steps.|Design workflow automation for new orders: trigger, steps, exceptions, and who is told about a failure.|automation
Trigger|1|What starts the automatic process?|The event that starts an automation.|Define the trigger precisely: a new row with status "approved", once per row, not on each edit.|triggers
Approval workflow|2|An invoice over 1,000 must be confirmed by the boss.|Steps in which someone must agree.|Design an approval workflow for invoices: limits, a deputy during holidays, reminder after 2 days.|approval process
Meeting agenda|1|Meetings run long, and nobody knows why they are there.|A plan of topics for a meeting.|Write a meeting agenda for 30 minutes: goal, 3 items with time and owner, what to read before.|agenda
Meeting minutes|1|After the meeting you want what was agreed, not who said what.|A short record of a meeting.|Turn this transcript into meeting minutes: decisions, tasks with owner and date, open points.|minutes,meeting notes
Action item|1|Who should do what, and by when?|A task with an owner and a date.|Extract each action item: verb first, one owner, one date. Mark where the owner is missing.|action items
Checklist|1|So that you do not forget a step before leaving.|A list of steps to tick off.|Make a checklist for closing the shop: max 12 items, in walking order, each can be ticked.|
Knowledge base|2|Answers and guides are scattered in emails. You want one searchable place for all of them.|A searchable place with answers.|Plan a knowledge base from these 100 questions: 10 articles, titles as people ask, and an owner for each.||wiki,help center
Slide deck|1|You will speak to the board and need ten pages to show on the screen.|A set of presentation slides.|Plan a slide deck of 8 slides: each title is a full claim, one picture or number per slide.|presentation,slides
Speaker notes|1|You want to know what to say with each page of the presentation.|Notes only the presenter sees.|Write speaker notes for each slide: 60 seconds, spoken language, one example.|presenter notes
Eisenhower matrix|2|You sort tasks by urgent and important.|Sorting tasks by urgency and importance.|Sort my 20 tasks with the Eisenhower matrix, and say what to do today, plan, hand over or drop.|
Time blocking|1|You reserve a morning in the calendar for one task.|Reserving calendar time for a task.|Plan my week with time blocking: 2 focus blocks of 90 minutes daily, mail twice, and free space.|
Version control|2|The folder is full of files named final_v3_really.|Keeping track of versions of files.|Set up simple version control for our contracts: names, one place, and who may change them.|versioning
Naming convention|1|Everybody names files differently.|Agreed rules for names.|Suggest a naming convention for project files: date, client, type, version. Show 5 examples.|naming rules
Text recognition|2|The scanned invoice is only a picture, and you need its text.|Turning text in images into real text.|Use text recognition on these scans, output a table, and mark every value you are not sure about.|ocr
`,
sales: `
Lead|1|Somebody left their contact and may buy.|A possible customer.|Sort each lead from the fair by fit and urgency, and suggest the first sentence for the top 10.|leads
Lead qualification|2|You want to find out quickly if it makes sense to continue with this person.|Checking if a possible customer fits.|Write 6 questions for lead qualification: need, budget, who decides, timing. Friendly, not an interrogation.|qualify leads|bant
Sales pipeline|1|You want to see how many deals are in which phase.|All open deals by stage.|Define our sales pipeline in 5 stages, each with a condition the customer must meet to move on.|pipeline
Cold email|1|You write to a company that does not know you.|A first email to a stranger.|Write a cold email under 90 words: why them, one useful observation, one easy question. No attachment.|cold emailing|cold outreach
Elevator pitch|1|You have thirty seconds to say what you do.|A very short introduction.|Write an elevator pitch of 60 words: for whom, problem, result, and proof. Speakable aloud.|pitch
Discovery call|2|In the first talk, you mostly ask and listen.|A first call to learn the customer's needs.|Prepare a discovery call of 25 minutes: 7 open questions, and what each answer means for us.|
Follow-up|1|They did not answer, and you write again.|A message after an earlier contact.|Write a follow-up after 5 days that adds something new. No "just checking in". 60 words.|follow up,followup
Upsell|1|With the phone, you offer a better version.|Offering a higher version.|Suggest an upsell for customers who hit the limit twice a month. Say honestly when it does not pay off.|upselling
Cross-sell|1|To the printer you also offer paper.|Offering a related product.|Find cross-sell pairs from these orders: what is bought together, and how often.|cross-selling
Price anchoring|2|The customer sees 900 first, so 500 then feels cheap.|A first price that shapes how others are seen.|Order the 3 plans using price anchoring, without a fake "original" price.|anchoring
Quote|1|The customer wants to know the exact price in writing.|A written price offer.|Prepare a quote: items, what is not included, validity 30 days, payment terms, and next step.|price quote,quotation
Request for proposal|3|A big company describes its problem and asks suppliers to propose a solution, a plan and a price.|A formal call for offers.|Read this request for proposal: list must-haves, deadlines, scoring, and reasons not to take part.|rfp|tender
Win rate|2|How many of ten offers end in a deal?|The share of deals won.|Calculate the win rate by deal size and source, and find where we lose most.|close rate
Decision maker|1|You talk with somebody nice who cannot sign anything.|The person who can say yes.|Write 3 polite questions to find the decision maker without going around my contact.|decision-maker|economic buyer
Negotiation|1|Both sides want something else and look for agreement.|Looking for terms acceptable to both.|Prepare my negotiation with the supplier: goal, limit, 3 things I can offer instead of price.|negotiating
BATNA|3|What will you do if you do not agree?|Your best option if no deal is made.|Work out my BATNA and theirs for the lease, and what that means for my first offer.|best alternative to a negotiated agreement
Customer onboarding|2|After the purchase, the customer needs help with the start.|Helping a new customer to get started.|Plan customer onboarding for the first 14 days: messages, one call, and the sign that they made it.|client onboarding
Support ticket|1|A customer question gets a number and a status.|One recorded customer request.|Sort each support ticket by topic and urgency, and draft an answer for the simple ones.|tickets,helpdesk ticket
First response time|2|How long does the customer wait for the first answer?|The time until the first reply.|Report first response time by hour and channel, and suggest one shift change.|frt,first reply time|response time
Canned response|1|The same question comes ten times a day.|A prepared reply for a common question.|Write a canned response for late delivery with 3 blanks: name, date, what we do about it.|saved reply,reply template
De-escalation|2|The customer shouts, and you need to calm it down.|Calming a tense situation.|Rewrite this reply for de-escalation: name the problem, one apology, a concrete step, and a time.|deescalation
Service recovery|2|The order went wrong, and you want to put it right so well that the customer stays.|Making things right after a failure.|Write a service recovery plan for late orders: who calls, within how many hours, what we may offer, and how we check later.|
Net promoter score|2|Would you recommend us to a friend, from 0 to 10?|A measure of willingness to recommend.|Calculate the net promoter score, and mainly summarise the reasons of those who gave 0 to 6.|nps
Case study|1|You show how you helped one particular customer.|A detailed story of one customer.|Write a case study from this interview: situation, solution, result in numbers, one quote. 400 words.|case studies
`,
finance: `
Cash flow|1|You want to see week by week how much money arrives in the account and how much leaves.|Money coming in and going out over time.|Make a cash flow plan for 13 weeks: income, expenses, balance, and mark weeks under 50,000.|cashflow
Profit margin|1|How much of each hundred remains to you?|The share of the price that is profit.|Calculate the profit margin of each product after all costs, and sort from the worst.|margin|gross margin
Markup|2|You bought it for 100 and sell it for 150. You want the 50% added to the cost, not the 33% of the price.|The amount added to the cost, usually as a percentage of the cost.|Show both markup and margin for these 10 items, and explain the difference on one.|
Break-even point|1|How many pieces must you sell to stop losing money?|The point where income equals costs.|Calculate the break-even point for the cafe in cups a day. Show how it changes with rent up 10%.|breakeven,break even
Fixed costs|1|Rent is the same, whether you sell anything or not.|Costs that do not change with volume.|Separate fixed costs from variable ones in this list, and mark those that jump at a certain size.|fixed cost|overhead
Variable costs|1|The more you make, the more flour you need.|Costs that grow with volume.|Calculate variable costs per pizza, including the box and the card fee.|variable cost
Budget|1|You want to decide in advance how much goes where.|A plan of income and spending.|Make a yearly budget by month with irregular payments, and a reserve of 10%.|budgeting
Variance analysis|3|You planned 100 and spent 130. Why?|Explaining the difference between plan and reality.|Do a variance analysis: split the difference into price and amount, and explain the 3 largest.||budget variance
Balance sheet|2|What does the company own and owe today?|An overview of what a company owns and owes.|Explain this balance sheet to a non-accountant: 5 important lines, and one warning sign.|
Income statement|2|How much did you earn and spend during the year?|An overview of revenue, costs and profit.|Compare the income statement of 2 years, and comment only on lines that changed over 10%.|profit and loss,p&l
Accounts receivable|2|Customers still have to pay you.|Money that customers owe you.|List accounts receivable by age: 0-30, 31-60, over 60 days, and write a reminder for each.|receivables
Accounts payable|2|You still have to pay suppliers.|Money that you owe suppliers.|Plan accounts payable for this month so that we use the due dates and never pay late.|payables
Depreciation|2|The car costs 600,000, but the expense is spread over years.|Spreading the cost of a thing over its life.|Explain depreciation of this van over 5 years in a table. Mark what to confirm with my accountant.||amortization
VAT|1|A business adds this tax to its prices and can usually deduct the same tax paid on its purchases.|Value added tax.|Check VAT on these invoices: rate, base, amount. List differences, and do not correct them.|value added tax
Invoice|1|You send the customer a document with the amount to pay.|A document asking for payment.|Check this invoice for required fields under Czech rules, and list what is missing with the source.|invoices
Payment terms|1|You agree on the deposit, the number of days to pay, and what happens when the customer is late.|The agreed conditions of payment.|Suggest payment terms for a new customer: deposit, due date, and what happens when late.|terms of payment|due date
Reconciliation|2|The statement from the bank must match the books.|Matching two records to find differences.|Do a reconciliation of the bank statement and invoices: matched, unmatched, and unclear ones.|bank reconciliation
Accrual|3|The service was in December, but the invoice came in January.|An entry that puts a cost or income in the period it belongs to, before the invoice or payment.|List December items that need an accrual, and why each belongs to the old year.|accruals|accrual accounting
Return on investment|1|Did the money you put in pay off?|Gain compared with the cost.|Calculate the return on investment of the new oven over 3 years, with careful numbers.|roi
Payback period|2|After how many months will the machine pay for itself?|The time until an investment returns.|Calculate the payback period of the solar panels at 3 electricity prices.|payback
Net present value|3|You convert all future income from a project to today's money and subtract the investment. Is anything left?|Today's value of future money minus cost.|Compare 2 projects by net present value at 6% and 10%, and explain the result in words.|npv|discounted cash flow
Compound interest|1|You also get interest on the earlier interest.|Interest earned on interest.|Show compound interest on 2,000 a month for 20 years at 4%, and after inflation of 2.5%.|
Liquidity|2|How quickly can you turn it into money?|How easily something becomes cash.|Judge our liquidity: what can we pay within 30 days, and what if the largest customer is late?|
Burn rate|2|The startup spends 300,000 more each month than it earns.|How fast a company uses its money.|Calculate the burn rate and how many months remain, with and without the new hire.|cash burn|runway
Diversification|1|Not all eggs in one basket.|Spreading money to lower the risk.|Explain the diversification of this portfolio: what moves together, and where one event would hurt. No buying advice.|diversify
Scenario planning|2|What if sales fall, stay, or grow?|Preparing for several possible futures.|Do scenario planning with 3 versions of next year, and one early sign for each.|scenario analysis
`,
people: `
Job description|1|You write down the tasks, responsibilities and requirements of a position.|A text about a position.|Write a job description: 5 real tasks, 4 must-haves, salary, and what the first 3 months look like.|role description|job ad,job posting
Structured interview|2|Each candidate gets the same questions and the same scoring.|An interview with fixed questions and scoring.|Prepare a structured interview for a warehouse lead: 6 questions, and what a weak and a strong answer looks like.|
STAR method|1|You answer by situation, task, action and result.|A way to tell an example in four steps.|Rework my 3 experiences by the STAR method, 90 seconds each. Ask me for missing numbers.|star technique
Cover letter|1|You add a short text to your CV about why you want the job.|A letter that goes with a CV.|Write a cover letter of 150 words: one reason for them, one proof from my CV, no phrases.|motivation letter
Applicant tracking system|2|A program reads your CV before any person does.|Software that sorts job applications.|Check my CV for an applicant tracking system: simple layout, words from the ad that are really true.|ats
Employee onboarding|1|A new colleague comes on Monday and nothing is ready.|The first weeks of a new colleague.|Plan employee onboarding: before the start, day 1, week 1, month 1, with who does what.|new hire onboarding
Performance review|1|Once a year you talk about how the work is going.|A regular evaluation of work.|Prepare a performance review: 3 results with examples, 1 thing to improve, and a goal for half a year.|appraisal
Constructive feedback|1|You need to say what was wrong, without hurting.|Specific criticism that helps to improve.|Turn this into constructive feedback: situation, behaviour, impact, and a question. No labels.|constructive criticism|feedback sandwich,sbi
One-on-one|1|You meet with each team member alone regularly.|A regular talk between a manager and one person.|Suggest a one-on-one of 30 minutes: 5 questions that are not about task status.|1:1,one on one
Delegation|1|You do everything yourself, and there is no time left.|Handing over a task with responsibility.|Prepare the delegation of invoicing: result, limits, what they decide alone, and when we check.|delegate
Conflict mediation|2|Two colleagues do not talk to each other, and you are in the middle.|Helping two sides to agree.|Prepare conflict mediation for 45 minutes: neutral opening, order of talking, and an agreement at the end.|mediation
Exit interview|2|A person leaves, and you want to know why.|A talk with someone who is leaving.|Write 7 questions for an exit interview that give usable answers, and how to compare them.|
Employee turnover|2|People leave more often than before.|How many people leave in a period.|Calculate employee turnover by team and length of work, and separate those who left by choice.|staff turnover|attrition
Non-disclosure agreement|1|Before you show the plans, they sign that they will not tell anybody.|A contract about keeping secrets.|Explain this non-disclosure agreement in plain words, and list the points to discuss with a lawyer.|nda
Contract clause|1|You need to understand one paragraph of the agreement.|One provision of a contract.|Explain this contract clause: who must do what, by when, and what happens otherwise. Quote the exact words.|clause
Liability|2|Who pays if something goes wrong?|Legal responsibility for damage.|Find all liability provisions in the contract: limit, exceptions, and what is unusual. For my lawyer, not instead of one.|legal liability|limitation of liability
Termination clause|2|How can you get out of the contract?|The rules for ending a contract.|Summarise the termination clause: notice, reasons, fees, and the last date to act this year.||notice period
Terms and conditions|1|The long text that everybody accepts and nobody reads.|The rules for using a service.|Summarise these terms and conditions in 10 points, and mark what is unusual for customers.|terms of service,tos
GDPR|1|European rules on how to handle information about people.|The EU law on personal data.|Make a GDPR checklist for a small online shop, with a link to the article for each point.|general data protection regulation|data protection
Legal basis|3|Why are you allowed to keep this information about the person?|The lawful reason for processing data.|For each use of data, suggest the legal basis and why. Mark the ones a lawyer must confirm.|lawful basis
Informed consent|2|People agree only when they really know to what.|Agreement given with understanding.|Write informed consent for user recordings: what, why, how long, and how to withdraw. One page.|consent
Intellectual property|2|A freelancer made your logo, code and an invention. Who owns the rights to all of it?|Rights to creations of the mind.|Check who holds the intellectual property in this freelance contract, and what we may do with the work.|ip|copyright
Compliance|2|Your company must follow all the laws and rules that apply to it, and somebody has to watch over that.|Meeting laws and rules.|Make a compliance table: requirement, proof, owner, date of the next check. Cite each rule.|regulatory compliance
Company culture|1|How people really behave when the boss is not there.|Shared habits and values at work.|Describe our company culture from these 15 answers: what people do, not slogans.|organizational culture
`,
teaching: `
Learning objective|1|After the lesson, what should the pupils be able to do?|What a learner will be able to do.|Write one learning objective for fractions: a verb that can be observed, and how we find out.|learning objectives,learning goal
Lesson plan|1|You need to prepare 45 minutes of teaching.|A plan of one lesson.|Write a lesson plan of 45 minutes on photosynthesis: opening question, activity, check, reserve.|lesson plans
Prior knowledge|2|Pupils do not start from zero. What they bring from earlier lessons and life affects how they learn this.|What learners already know.|Write 4 quick questions that show prior knowledge of percentages, including one common mistake.|
Scaffolding (learning)|2|You help a lot at first, and then less and less.|Temporary help that is gradually removed.|Create scaffolding (learning) for an essay in 3 versions: full frame, half frame, only the task.|instructional scaffolding
Worked example|1|You show a complete solution step by step.|A fully solved problem shown step by step.|Give one worked example of this equation, then one with 2 missing steps, then one alone.|worked examples
Retrieval practice|2|Instead of reading again, you try to remember it.|Learning by recalling from memory.|Create retrieval practice from this chapter: 10 questions without options, and answers separately.|active recall|testing effect
Spaced repetition|1|You return to it after a day, a week and a month.|Reviewing at intervals over time.|Plan spaced repetition of these 60 words over 4 weeks, 10 minutes a day.|spaced practice|spacing effect
Interleaving|3|You mix different types of tasks, instead of ten same ones.|Mixing kinds of problems in practice.|Use interleaving: 12 problems of 3 types in mixed order, so they must choose the method.|interleaved practice
Formative assessment|2|During the lesson you check if they understand, without marks.|Checking understanding while learning.|Suggest 3 kinds of formative assessment under 3 minutes, and what I do with each result.||exit ticket
Summative assessment|2|At the end there is a test for a mark.|Evaluation at the end of learning.|Write a summative assessment for this unit: 8 tasks by objective, with points and answers.||final exam
Misconception|2|Many children believe that heavier things fall faster.|A common wrong idea.|List the 5 most common misconceptions about electricity, and a question that reveals each.|misconceptions
Differentiation|2|In one class, some are bored and others are lost.|Adapting teaching to different learners.|Prepare differentiation of this task in 3 levels with the same goal, without naming the levels.|differentiated instruction
Socratic questioning|2|You do not say the answer, but lead them to it by asking.|Leading by questions instead of answers.|Teach me by Socratic questioning: one question at a time, a hint after two wrong tries, no answer at once.|socratic method
Cognitive load|3|Too many new things at once, and nothing stays in the head.|The amount of mental effort at one moment.|Lower the cognitive load of this slide: one new idea, picture next to its text, no decoration.||mental load
Bloom's taxonomy|2|From remembering through understanding up to creating.|Levels of thinking from recall to creation.|Write 6 questions on the French Revolution, one for each level of Bloom's taxonomy.|blooms taxonomy
Flashcard|1|A question on the front and the answer on the back.|A card with a question and an answer.|Make each flashcard ask one thing only. 20 cards from this text, no yes or no questions.|flashcards|anki
Mnemonic|1|A silly sentence helps you to remember the order of planets.|A trick for remembering.|Invent a mnemonic for the 12 cranial nerves in Czech, and check that the order fits.|memory aid
Distractor|3|The wrong options in the test should look believable.|A wrong but believable option.|Write 3 distractors per question, each based on a real mistake, of the same length as the answer.|distractors
Metacognition|3|You think about how you learn and what you do not know.|Thinking about one's own thinking.|Add 3 metacognition questions after the exercise: what was hard, how I know, what I change.||self-reflection
Project-based learning|2|Children learn by building a real bridge from paper.|Learning through a longer real task.|Plan project-based learning on water for 3 weeks: product, roles, checkpoints, and marks for individuals.|pbl
Microlearning|1|Five minutes a day on the phone instead of a long course.|Learning in very short units.|Turn this training into microlearning: 8 units of 4 minutes, one skill each, one task at the end.|bite-sized learning
Curriculum|1|What is taught in which year, and in what order?|The planned content of a whole programme of study.|Design a programming curriculum for grades 6 to 9: topics per year, order, dependencies, and one project each year.||syllabus
Transfer|3|They can do it at school, but not in the shop.|Using what was learned in a new situation.|Add 3 tasks for transfer of percentages: discount, loan, and a map scale.|transfer of learning
Comprehensible input|3|You learn a language best from text you almost understand.|Language slightly above the learner's level.|Write a Spanish story as comprehensible input at level A2, with 8 new words, each used 3 times.||graded reader
`,
};
