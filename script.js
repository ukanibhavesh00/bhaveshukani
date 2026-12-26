const $ = (s) => document.querySelector(s);
const esc = (t) => String(t).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const COLORS = { Professional: "#118dff", Independent: "#01b8aa", Academic: "#fd625e" };

/* Projects: edit here; cards and modal render from this list. */

const projects = [
  {
    cat: "Professional",
    title: "Guard Utilisation & Resource Planning Analytics",
    blurb: "Automated workforce analytics and resource forecasting, improving guard utilisation from 60–65% to 75%.",

    tags: [
      "Power BI",
      "Power Query",
      "DAX",
      "ETL",
      "Forecasting",
      "Data Modelling"
    ],

    overview: "Developed an end-to-end workforce analytics and resource planning solution for a maritime security business. The dashboard was designed to monitor daily security personnel deployments, workforce availability, operational assignments and future resource requirements. The solution transformed a manual tracking process into a centralised, data-driven reporting system, enabling operational teams to make informed decisions about personnel allocation and workforce utilisation.",

    problem: "The operations team relied on manually maintained records from multiple internal and external sources to monitor security personnel. This created challenges in identifying available resources, tracking deployment status and planning future assignments. Limited visibility into personnel availability, transit movements, training schedules and partner resources made it difficult to maintain consistent workforce utilisation.",

    points: [
      "Integrated internal databases and external partner records into a unified Power BI reporting model.",
      "Developed Power Query ETL processes to extract, cleanse, standardise and transform operational data from multiple sources.",
      "Created data models and advanced DAX calculations to measure workforce utilisation and deployment status.",
      "Developed reporting logic to distinguish between deployed personnel, fixed-post assignments, personnel in transit, training and partner resources.",
      "Implemented a seven-day workforce forecast to support proactive resource planning and future deployment decisions.",
      "Designed interactive dashboard views that enabled operational stakeholders to analyse workforce availability and deployment patterns.",
      "Automated recurring reporting processes to reduce dependency on manually maintained operational reports."
    ],

    features: [
      "Daily workforce utilisation monitoring",
      "Personnel deployment and availability tracking",
      "Fixed-post and transit status analysis",
      "Training and partner resource visibility",
      "Seven-day resource availability forecasting",
      "Historical utilisation trend analysis",
      "Interactive operational reporting"
    ],

    impact: "The solution improved workforce utilisation from an average of 60–65% to 75%, representing an improvement of 10–15 percentage points. It provided operational teams with greater visibility into available resources, reduced dependency on manual tracking and supported more effective workforce planning and deployment decisions."
  },

  {
    cat: "Professional",
    title: "Financial Performance & Variance Analytics",
    blurb: "Centralised revenue, cost and financial variance reporting, reducing manual reporting time by 27%.",

    tags: [
      "Power BI",
      "SQL",
      "Excel",
      "Power Query",
      "DAX",
      "Data Modelling"
    ],

    overview: "Designed and developed a comprehensive financial performance reporting solution to provide finance teams and senior management with a consolidated view of business revenue, costs and financial performance. The project focused on improving the accuracy, accessibility and efficiency of financial reporting while reducing the manual effort involved in preparing management reports.",

    problem: "Financial reporting involved extracting information from multiple data sources, preparing Excel reports and manually calculating key performance indicators. This process was time-consuming and made it difficult for stakeholders to consistently monitor revenue performance, cost movements and financial variances. Existing reports also required improvements to better align with evolving business objectives.",

    points: [
      "Collaborated with finance stakeholders to understand reporting requirements, review existing KPIs and identify gaps in financial reporting.",
      "Translated business requirements into measurable financial indicators and interactive reporting features.",
      "Integrated financial information from SQL databases and Excel-based data sources.",
      "Developed Power Query ETL processes to cleanse, transform and consolidate financial records.",
      "Designed a structured Power BI data model to support consistent financial calculations and reporting.",
      "Created reusable DAX measures for revenue, costs, financial variances and period-based performance analysis.",
      "Developed interactive reporting pages that enabled stakeholders to investigate financial performance at different levels of detail.",
      "Streamlined recurring financial reporting activities by replacing repetitive manual calculations with reusable reporting logic."
    ],

    features: [
      "Revenue and expenditure monitoring",
      "Financial variance analysis",
      "Historical financial performance trends",
      "Period-based financial comparisons",
      "Interactive financial KPI reporting",
      "Detailed financial performance analysis",
      "Centralised management reporting"
    ],

    impact: "The solution reduced manual financial reporting time by 27%, allowing finance teams to spend less time preparing reports and more time analysing business performance. It improved the consistency of financial KPIs, increased visibility into revenue and cost movements, and supported more informed financial and management decisions."
  },

  {
    cat: "Professional",
    title: "Commercial Revenue & KPI Intelligence",
    blurb: "Unified commercial intelligence covering revenue, quotations, client activity, conversion and service delivery performance.",

    tags: [
      "Power BI",
      "DAX",
      "Power Query",
      "Dataverse",
      "Data Modelling"
    ],

    overview: "Developed a comprehensive commercial intelligence solution to monitor business performance across revenue, quotations, client activity, sales conversion and service delivery. The dashboard provided commercial stakeholders and senior management with a centralised reporting environment to evaluate commercial performance, identify business trends and understand the relationship between sales activities and operational outcomes.",

    problem: "Commercial performance information was distributed across different business systems and operational records, making it difficult to maintain a consistent view of business performance. Stakeholders required a reliable reporting solution that could connect quotation activity, revenue generation, client engagement, win performance and service delivery within a single analytical framework.",

    points: [
      "Collaborated with commercial stakeholders to understand business objectives and define relevant performance indicators.",
      "Integrated commercial and operational information from business systems, including Microsoft Dataverse.",
      "Developed Power Query transformations to standardise and consolidate data from multiple business processes.",
      "Designed a unified Power BI reporting model connecting commercial activities, client information and operational records.",
      "Developed reusable DAX measures to calculate commercial KPIs, revenue performance and quotation-related metrics.",
      "Implemented time-based reporting logic to support historical performance analysis and period comparisons.",
      "Designed executive-level dashboard pages with drill-down capabilities to individual clients and operational records.",
      "Maintained consistent KPI definitions and reviewed reporting performance to ensure a reliable analytical experience."
    ],

    features: [
      "Commercial revenue monitoring",
      "Quotation volume and performance analysis",
      "Win and conversion performance",
      "Client activity and engagement analysis",
      "Service delivery KPI monitoring",
      "Historical commercial performance trends",
      "Executive reporting and detailed drill-down",
      "Interactive performance segmentation"
    ],

    impact: "The solution established a centralised view of commercial performance, improving the accessibility and consistency of key business metrics. It enabled stakeholders to better understand revenue trends, evaluate quotation performance, identify commercial opportunities and monitor service delivery outcomes. The reporting framework supported more structured, data-driven commercial discussions and business planning."
  },

  {
    cat: "Professional",
    title: "Operations Performance & Compliance Analytics",
    blurb: "Operational intelligence and compliance monitoring that contributed to a 25% reduction in overdue tasks.",

    tags: [
      "Power BI",
      "DAX",
      "SQL",
      "Dataverse",
      "Data Modelling"
    ],

    overview: "Developed an operational performance and compliance reporting solution to provide business teams with greater visibility into daily activities, workload distribution, task completion and regional performance. The project focused on transforming operational records into meaningful performance indicators that supported day-to-day monitoring, compliance management and strategic decision-making within a maritime business environment.",

    problem: "Operational teams managed multiple activities across different regions and business functions. Monitoring workload, identifying overdue tasks and evaluating operational performance required reviewing multiple sources of information. The lack of consolidated reporting made it challenging to identify operational bottlenecks, monitor compliance-related activities and prioritise outstanding work effectively.",

    points: [
      "Worked with operational stakeholders to understand business processes, reporting requirements and performance challenges.",
      "Integrated operational information from SQL databases and Microsoft Dataverse.",
      "Developed structured reporting models to connect operational activities, task information and regional performance.",
      "Created reusable DAX measures for workload monitoring, task status, completion performance and overdue activities.",
      "Designed interactive dashboard pages that provided both high-level operational summaries and detailed analytical views.",
      "Implemented filtering and drill-through functionality to allow users to investigate specific operational records.",
      "Reviewed data quality issues, reporting accuracy and report health to maintain reliable operational information.",
      "Supported maritime and compliance reporting requirements through consistent performance definitions and analytical reporting."
    ],

    features: [
      "Operational workload monitoring",
      "Task completion and overdue task analysis",
      "Regional performance comparisons",
      "Compliance activity monitoring",
      "Operational trend analysis",
      "Interactive filtering and drill-through",
      "Detailed task-level reporting",
      "Data quality and report health monitoring"
    ],

    impact: "The reporting solution contributed to a 25% reduction in overdue tasks by improving visibility into outstanding activities and enabling teams to prioritise work more effectively. It strengthened operational accountability, supported compliance monitoring and provided stakeholders with a more consistent understanding of business performance across different operational areas."
  },

  {
    cat: "Professional",
    title: "Commercial Email Response & SLA Analytics",
    blurb: "Automated shared mailbox analytics to measure first-response performance and commercial responsiveness.",

    tags: [
      "Exchange Online",
      "Power Automate",
      "Power BI",
      "Power Query",
      "DAX"
    ],

    overview: "Developed an email response analytics solution to measure how quickly a commercial team responded to incoming client enquiries received through a shared Outlook mailbox. The project combined email metadata, automated processing and business intelligence reporting to transform communication activity into measurable customer service and commercial performance indicators.",

    problem: "The commercial team received a significant volume of client enquiries through a shared mailbox. Measuring response performance accurately was challenging because individual email conversations could contain multiple recipients, internal communications, follow-up messages and unrelated replies. A simple comparison between received and sent emails would not provide an accurate representation of initial response performance. The key challenge was identifying the first qualifying response to each genuine incoming enquiry.",

    points: [
      "Extracted received and sent email metadata from Microsoft Exchange Online.",
      "Analysed email relationships and message-level identifiers to understand how incoming enquiries and outgoing responses could be associated.",
      "Used Power Automate to support the identification and processing of qualifying email responses.",
      "Developed business rules to distinguish genuine client enquiries from CC-only communications, follow-up messages and unrelated email activity.",
      "Implemented logic to identify the first qualifying response rather than counting every subsequent reply within a conversation.",
      "Transformed email metadata into structured analytical information suitable for Power BI reporting.",
      "Developed response-time calculations and performance indicators to evaluate commercial responsiveness.",
      "Designed interactive reporting views to analyse response-time distributions and performance against SLA-style thresholds."
    ],

    features: [
      "Incoming client enquiry monitoring",
      "First qualifying response identification",
      "Average email response time",
      "Response-time distribution analysis",
      "SLA-style performance monitoring",
      "Exclusion of CC-only and unrelated communications",
      "Historical response performance trends",
      "Shared mailbox performance reporting"
    ],

    impact: "The solution provided commercial stakeholders with a structured and measurable view of email responsiveness. It enabled the team to identify delayed responses, understand communication performance and evaluate responsiveness against internal service expectations. The project demonstrated the importance of accurate business-rule definition when converting communication metadata into meaningful performance indicators.",

    note: "The most important technical challenge was not simply calculating the difference between two timestamps, but correctly identifying which email represented a genuine first response to a client enquiry."
  },

  {
    cat: "Professional",
    title: "Vessel & Maritime Operations Intelligence",
    blurb: "Integrated maritime operational records, vessel master data and external APIs to deliver comprehensive vessel intelligence.",

    tags: [
      "Power BI",
      "REST APIs",
      "Dataverse",
      "Power Query",
      "DAX",
      "Data Modelling"
    ],

    overview: "Developed a maritime intelligence reporting solution that combined internal operational records with vessel master information and external API-derived data. The solution was designed to provide operational stakeholders with a comprehensive understanding of vessel-related activities, vessel characteristics, operational status and geographical context within a maritime risk and security environment.",

    problem: "Maritime operational information and vessel reference data were maintained across different systems. Operational records provided business-specific activity information, while external data sources provided additional vessel characteristics and location-related information. Without an integrated reporting model, stakeholders had to review multiple sources to understand vessel activity and its associated operational context.",

    points: [
      "Integrated internal maritime operational records with vessel master data and external API responses.",
      "Used International Maritime Organization (IMO) identifiers as a key reference for associating vessel information with operational activities.",
      "Developed Power Query transformations to prepare and standardise vessel-related information from multiple sources.",
      "Combined Microsoft Dataverse business records with API-derived vessel information within a unified reporting model.",
      "Designed relationships between operational activities and vessel reference information to support consistent reporting.",
      "Developed DAX calculations and analytical views for vessel activity, operational status and vessel-level performance.",
      "Incorporated vessel characteristics, vessel type, activity status and available location information into the reporting environment.",
      "Designed reporting pages that allowed stakeholders to move from fleet-level summaries to individual vessel and operational records."
    ],

    features: [
      "Vessel master data integration",
      "IMO-based vessel identification",
      "External maritime API integration",
      "Vessel type and status analysis",
      "Vessel-related operational activity monitoring",
      "Geographical and location context",
      "Fleet-level reporting",
      "Individual vessel and operational record analysis"
    ],

    impact: "The solution improved the accessibility of maritime operational intelligence by bringing vessel reference information and internal business activities into a single reporting environment. It supported more informed operational decisions, reduced the need to manually review disconnected information sources and provided stakeholders with greater visibility into vessel-related activities. The project demonstrates practical experience in maritime data integration, vessel identification, API-based data enrichment and operational intelligence.",

    note: "This professional case study has been anonymised to protect commercially sensitive information."
  },

  {
    cat: "Professional",
    title: "Operational Stateboard & Daily Performance Monitoring",
    blurb: "Centralised operational stateboard providing visibility into current activities, daily numbers and workload.",

    tags: [
      "Power BI",
      "Dataverse",
      "DAX",
      "Power Query"
    ],

    overview: "Designed and developed an operational stateboard and daily numbers reporting solution to provide business teams with a centralised view of current operational activities, work status and daily workload. The dashboard was designed for day-to-day operational monitoring, enabling stakeholders to understand the current position of business activities without relying entirely on manually prepared periodic reports.",

    problem: "Operational teams needed a straightforward way to monitor ongoing, upcoming, completed and cancelled activities. Information was available within business systems, but stakeholders required a consolidated reporting view that presented operational status and daily numbers in an accessible and meaningful format.",

    points: [
      "Connected Power BI to Microsoft Dataverse to retrieve operational business records.",
      "Prepared and structured operational information for status-based and daily reporting.",
      "Developed DAX measures to calculate operational volumes and activity counts.",
      "Implemented reporting logic to represent business states, including Live, Pending, Cancelled and Completed.",
      "Designed stateboard-style reporting views to communicate the current operational position clearly.",
      "Developed daily numbers reporting to provide additional context around workload and business activities.",
      "Applied consistent operational status definitions to support reliable reporting across different views.",
      "Designed the dashboard to support routine operational reviews and day-to-day business monitoring."
    ],

    features: [
      "Current operational state monitoring",
      "Live activity tracking",
      "Pending activity visibility",
      "Completed and cancelled activity analysis",
      "Daily operational numbers",
      "Workload monitoring",
      "Status-based reporting",
      "Centralised operational overview"
    ],

    impact: "The solution provided operational stakeholders with a clearer understanding of current business activities and daily workload. It reduced dependency on manually prepared status summaries and supported more efficient operational discussions, workload prioritisation and day-to-day decision-making."
  },

  {
    cat: "Independent",
    title: "End-to-End Sales Performance Analytics",
    blurb: "A complete sales analytics workflow covering revenue, targets, conversion, customer performance and product trends.",

    tags: [
      "SQL",
      "Power BI",
      "DAX",
      "Data Modelling"
    ],

    overview: "Developed an end-to-end sales analytics solution to demonstrate how raw transactional information can be transformed into meaningful business intelligence through SQL, data modelling and interactive Power BI reporting. The project focused on evaluating sales performance, revenue generation, target achievement, customer contribution and product performance.",

    problem: "Businesses generate large volumes of sales information, but raw transactional records alone do not provide a clear understanding of overall performance. A structured analytical solution is required to identify revenue trends, evaluate performance against targets, understand customer behaviour and identify high-performing products and business segments.",

    points: [
      "Used SQL to work with sales-related datasets and prepare information for analytical reporting.",
      "Structured sales, customer and product information into a reporting model.",
      "Developed Power BI data models to support consistent analysis across different business dimensions.",
      "Created DAX measures for revenue, target achievement, conversion and sales performance.",
      "Implemented month-on-month and year-on-year calculations to evaluate historical business performance.",
      "Developed customer and product ranking calculations to identify major contributors to sales.",
      "Designed interactive dashboard pages with filtering and segmentation capabilities.",
      "Presented business performance through executive-level KPIs and detailed analytical views."
    ],

    features: [
      "Total sales and revenue analysis",
      "Sales target achievement monitoring",
      "Conversion and win performance",
      "Month-on-month growth analysis",
      "Year-on-year growth analysis",
      "Customer performance rankings",
      "Product performance rankings",
      "Interactive sales segmentation"
    ],

    impact: "The project demonstrates a complete business intelligence workflow, from working with source data in SQL to developing analytical models, reusable DAX calculations and interactive Power BI dashboards. It highlights my ability to translate sales-related business questions into structured analytical solutions that support performance evaluation and commercial decision-making."
  },

  {
    cat: "Independent",
    title: "Retail Sales & Executive Business Intelligence",
    blurb: "Executive retail analytics built on a structured star schema, covering revenue, profitability and customer behaviour.",

    tags: [
      "Power BI",
      "Power Query",
      "DAX",
      "Star Schema",
      "Data Modelling"
    ],

    overview: "Developed an executive-level retail business intelligence dashboard to analyse sales performance, profitability, product contribution and customer behaviour. The project focused on creating a structured analytical model and a user-friendly reporting experience that allowed stakeholders to move from high-level business indicators to detailed transaction-level information.",

    problem: "Retail businesses generate large volumes of transactional data across products, categories and customers. Analysing this information without a structured reporting model can make it difficult to identify performance trends and understand the factors influencing profitability. The objective was to develop a scalable business intelligence solution that provided both strategic performance summaries and detailed analytical capabilities.",

    points: [
      "Prepared and transformed retail transactional information using Power Query.",
      "Designed a star schema data model to separate transactional information from descriptive business dimensions.",
      "Established relationships between sales records, products, customers and date-related information.",
      "Developed reusable DAX measures to calculate revenue, profitability, margins and business performance indicators.",
      "Created time-based analytical views to evaluate revenue and margin movements.",
      "Developed product and category performance reporting to identify major business contributors.",
      "Implemented customer segmentation to analyse performance across different customer groups.",
      "Designed executive reporting pages with drill-through functionality to investigate individual transactions."
    ],

    features: [
      "Executive business KPI overview",
      "Revenue and profitability analysis",
      "Margin performance monitoring",
      "Product and category performance",
      "Customer segmentation",
      "Historical business performance trends",
      "Transaction-level drill-through",
      "Structured star schema data model"
    ],

    impact: "The project demonstrates my ability to design scalable dimensional data models, develop reusable analytical calculations and create intuitive business intelligence solutions. It highlights the importance of combining effective dashboard design with a well-structured data model to deliver consistent, reliable and accessible business insights."
  },

  {
    cat: "Independent",
    title: "Predictive Customer Churn Analytics",
    blurb: "Machine learning-based customer churn prediction combined with interactive Power BI reporting for customer retention insights.",

    tags: [
      "Python",
      "pandas",
      "scikit-learn",
      "Power BI",
      "Machine Learning",
      "Predictive Analytics"
    ],

    overview: "Developed a predictive customer churn analytics solution that combined machine learning with business intelligence to identify customers who may be at risk of discontinuing a service or ending their relationship with a business. The project demonstrated how predictive analytics can extend traditional reporting beyond historical performance analysis and support proactive customer retention strategies.",

    problem: "Traditional customer reporting typically focuses on historical activity and customers who have already left a business. However, identifying customers who are potentially at risk before they leave can provide businesses with an opportunity to investigate the underlying factors and take appropriate retention actions. The objective was to build a machine learning workflow that generated customer-level predictions and presented the results in an accessible business intelligence environment.",

    points: [
      "Used Python and pandas to explore, profile and prepare customer-related datasets.",
      "Performed data cleansing and preprocessing to improve the suitability of the data for machine learning.",
      "Analysed customer attributes and behavioural information to identify potentially relevant predictive features.",
      "Applied feature engineering techniques to prepare customer characteristics for classification modelling.",
      "Developed and evaluated a classification model using scikit-learn.",
      "Generated customer-level churn predictions and risk scores.",
      "Integrated predictive model outputs into Power BI for interactive business reporting.",
      "Designed analytical views to explore churn risk across customer segments and behavioural characteristics."
    ],

    features: [
      "Customer data profiling and exploration",
      "Data cleansing and preprocessing",
      "Behavioural feature engineering",
      "Machine learning classification",
      "Customer-level churn risk scoring",
      "Customer segment analysis",
      "Predictive analytics visualisation",
      "Integration of Python model outputs with Power BI"
    ],

    impact: "The project demonstrates my ability to combine Python-based machine learning workflows with interactive business intelligence reporting. Rather than presenting model predictions only as technical outputs, the solution translated predictive results into accessible customer-level insights that could support retention planning and business decision-making. It highlights my understanding of the complete predictive analytics lifecycle, from data preparation and feature engineering to model evaluation and business-facing visualisation."
  },

  {
    cat: "Independent",
    title: "E-commerce Market Intelligence & Pricing Analytics",
    blurb: "Data-driven market research exploring product distribution, pricing strategies, discounts and customer feedback.",

    tags: [
      "Python",
      "ETL",
      "Power BI",
      "Data Analysis",
      "Market Research"
    ],

    overview: "Developed an e-commerce market research and pricing analytics solution to explore publicly available product listing information within the Indian e-commerce market. The project focused on understanding product distribution, pricing strategies, discount patterns and customer feedback signals through structured data analysis and interactive reporting.",

    problem: "E-commerce platforms contain large volumes of product information across multiple categories, brands and price ranges. Reviewing individual product listings manually makes it difficult to identify broader market patterns, compare pricing behaviour and understand how products are positioned within different categories. The objective was to transform publicly available listing information into structured market intelligence that could support product and pricing research.",

    points: [
      "Worked with publicly available e-commerce product listing datasets.",
      "Used Python to prepare, clean and structure product-related information for analysis.",
      "Developed ETL processes to transform listing information into a consistent analytical format.",
      "Standardised relevant product attributes, including categories, prices, discounts, ratings and review information where available.",
      "Analysed product distribution across different market categories.",
      "Developed pricing and discount analysis to understand product positioning across different price bands.",
      "Explored customer rating and review signals to understand patterns in publicly available customer feedback.",
      "Designed interactive Power BI dashboards to communicate market trends and product-level insights."
    ],

    features: [
      "Product and category distribution",
      "Product pricing analysis",
      "Price-band segmentation",
      "Discount pattern analysis",
      "Customer rating analysis",
      "Review volume analysis",
      "Interactive market research reporting",
      "Product-level analytical exploration"
    ],

    impact: "The project demonstrates my ability to transform publicly available market information into structured, actionable analytical insights. It highlights practical experience in Python-based data preparation, ETL, exploratory data analysis, pricing intelligence and interactive business intelligence reporting. The solution provides a framework for exploring product positioning, pricing patterns and customer feedback signals within an e-commerce market.",

    note: "Only data collected in accordance with website terms and applicable laws is used in this project."
  },

  {
    cat: "Academic",
    title: "Privacy-Preserving Botnet Detection Using Federated Learning",
    blurb: "MSc dissertation combining deep learning and federated learning for decentralised botnet detection, achieving 96% accuracy.",

    tags: [
      "Python",
      "Deep Learning",
      "Federated Learning",
      "Machine Learning",
      "Edge Computing",
      "Cybersecurity"
    ],

    overview: "Conducted an MSc Data Analytics dissertation focused on developing a privacy-preserving botnet detection approach using deep learning and federated learning. The research investigated how decentralised machine learning could be applied to cybersecurity challenges, particularly the detection of malicious botnet activity across distributed edge devices without requiring raw data to be transferred to a central location.",

    problem: "Traditional machine learning approaches often require data from multiple devices or environments to be collected and stored within a centralised system. In distributed environments, particularly those involving edge devices, centralised data collection can introduce privacy concerns and additional data management challenges. The objective of this research was to investigate whether federated learning could provide an effective alternative by enabling collaborative model training while keeping raw data within local environments.",

    points: [
      "Investigated existing machine learning and deep learning approaches for botnet detection.",
      "Explored federated learning as a decentralised alternative to conventional centralised machine learning.",
      "Prepared and processed data for machine learning-based botnet detection.",
      "Developed a deep learning approach using Python.",
      "Implemented a federated learning workflow in which participating devices trained models using their local data.",
      "Used collaborative model training without requiring the underlying raw data to be centralised.",
      "Evaluated the detection performance of the developed approach.",
      "Analysed the potential benefits of federated learning for privacy-conscious cybersecurity applications."
    ],

    features: [
      "Decentralised machine learning",
      "Deep learning-based botnet detection",
      "Distributed model training",
      "Local data processing",
      "Privacy-conscious analytical architecture",
      "Edge device learning",
      "Model performance evaluation",
      "Cybersecurity-focused predictive analytics"
    ],

    impact: "The developed approach achieved a botnet detection accuracy of 96% in the research evaluation. The results demonstrated the potential of combining deep learning and federated learning to address cybersecurity classification challenges while reducing the need for centralised raw data collection. This research strengthened my understanding of artificial intelligence, distributed machine learning, model evaluation, data privacy and the application of advanced analytics to real-world technical challenges.",

    note: "MSc Data Analytics dissertation — University of Portsmouth, United Kingdom."
  }
];

/* =========================================
   PROJECT CARDS
========================================= */

const grid = $("#projects");

grid.innerHTML = projects.map((p, i) => `
  <button
    class="card project-card"
    data-i="${i}"
    data-cat="${esc(p.cat)}"
    style="--c:${COLORS[p.cat]}"
  >
    <span class="k">${esc(p.cat)}</span>

    <h3>${esc(p.title)}</h3>

    <p>${esc(p.blurb)}</p>

    <span class="chips">
      ${p.tags.slice(0, 4).map(t => `
        <span>${esc(t)}</span>
      `).join("")}
    </span>

    <span class="project-link">
      View case study
      <span aria-hidden="true">→</span>
    </span>

  </button>
`).join("");


/* =========================================
   PROJECT CATEGORY FILTERS
========================================= */

const filters = $("#filters");

filters.querySelectorAll("button").forEach(b => {
  b.setAttribute(
    "aria-pressed",
    String(b.classList.contains("on"))
  );
});

filters.addEventListener("click", (e) => {

  const b = e.target.closest("button");
  if (!b) return;

  filters.querySelectorAll("button").forEach(x => {
    x.classList.remove("on");
    x.setAttribute("aria-pressed", "false");
  });

  b.classList.add("on");
  b.setAttribute("aria-pressed", "true");

  grid.querySelectorAll(".card").forEach(c => {
    c.hidden =
      b.dataset.f !== "all" &&
      c.dataset.cat !== b.dataset.f;
  });

});


/* =========================================
   PROJECT DETAILS MODAL
========================================= */

const modal = $("#modal");

grid.addEventListener("click", (e) => {

  const c = e.target.closest(".card");
  if (!c) return;

  const p = projects[Number(c.dataset.i)];
  if (!p) return;

  modal.style.setProperty(
    "--project-accent",
    COLORS[p.cat] || "#f2c811"
  );

  $("#mKicker").textContent = p.cat;

  $("#mTitle").textContent = p.title;

  $("#mTags").innerHTML = p.tags.map(t => `
    <span>${esc(t)}</span>
  `).join("");

  $("#mBody").innerHTML = `

    ${p.overview ? `
      <section class="case-section">
        <h4 class="case-heading">
          <span class="section-number">01</span>
          Project Overview
        </h4>

        <p>${esc(p.overview)}</p>
      </section>
    ` : ""}


    <section class="case-section">

      <h4 class="case-heading">
        <span class="section-number">02</span>
        Business Challenge
      </h4>

      <p>${esc(p.problem)}</p>

    </section>


    <section class="case-section">

      <h4 class="case-heading">
        <span class="section-number">03</span>
        Solution &amp; Technical Implementation
      </h4>

      <ul class="implementation-list">
        ${p.points.map(x => `
          <li>${esc(x)}</li>
        `).join("")}
      </ul>

    </section>


    ${p.features?.length ? `
      <section class="case-section">

        <h4 class="case-heading">
          <span class="section-number">04</span>
          Key Features
        </h4>

        <div class="feature-grid">

          ${p.features.map(feature => `
            <div class="feature-tile">

              <svg
                viewBox="0 0 24 24"
                width="18"
                height="18"
                fill="none"
                stroke="currentColor"
                stroke-width="1.8"
                stroke-linecap="round"
                stroke-linejoin="round"
                aria-hidden="true"
              >
                <circle cx="12" cy="12" r="9"/>
                <path d="m8 12 3 3 5-6"/>
              </svg>

              <span>${esc(feature)}</span>

            </div>
          `).join("")}

        </div>

      </section>
    ` : ""}


    ${p.impact ? `
      <section class="case-section impact-section">

        <h4 class="case-heading">
          <span class="section-number">05</span>

          ${p.cat === "Professional"
            ? "Business Impact"
            : p.cat === "Academic"
              ? "Research Outcome"
              : "Project Outcome"}

        </h4>

        <p>${esc(p.impact)}</p>

      </section>
    ` : ""}


    ${p.note ? `
      <aside class="case-note">

        <svg
          viewBox="0 0 24 24"
          width="20"
          height="20"
          fill="none"
          stroke="currentColor"
          stroke-width="1.7"
          aria-hidden="true"
        >
          <circle cx="12" cy="12" r="9"/>
          <path d="M12 11v6"/>
          <circle cx="12" cy="7.5" r=".8"
            fill="currentColor"/>
        </svg>

        <div>
          <strong>Additional Information</strong>
          <p>${esc(p.note)}</p>
        </div>

      </aside>
    ` : ""}

  `;

  modal.showModal();

  document.body.classList.add("modal-open");

  modal.scrollTop = 0;

});


/* =========================================
   CLOSE PROJECT MODAL
========================================= */

$("#mClose").addEventListener("click", () => {
  modal.close();
});

modal.addEventListener("click", (e) => {
  if (e.target === modal) {
    modal.close();
  }
});

modal.addEventListener("close", () => {
  document.body.classList.remove("modal-open");
});
eady to send.";
});
$("#yr").textContent = new Date().getFullYear();
