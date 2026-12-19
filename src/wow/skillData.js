export const groups = {
    lang: ["Languages", "#ff9a3c"],
    ml: ["Machine Learning", "#d77bff"],
    web: ["Web", "#4ea8ff"],
    data: ["Data", "#38e8c0"],
    cloud: ["AWS Cloud", "#ffd24a"],
    tools: ["Tools", "#ff6b81"],
    cs: ["CS Core", "#b8c2ff"],
};

// order matches the project sections on the page
export const projectNames = ["ComplaintRadar", "Predictive Maintenance", "Sentiment Dashboard", "Bank Management"];

const radar = (how) => [0, how];
const maint = (how) => [1, how];
const senti = (how) => [2, how];
const bank = (how) => [3, how];
const aws = "Learned from YouTube.";
const college = "Did it in college coursework as part of the curriculum.";

// uses: what the project code really does with the skill. note: shown when no project code uses it.
const skill = (symbol, name, group, about, uses = [], note = "") => ({ symbol, name, group, about, uses, note });

export const skills = [
    skill("Py", "Python", "lang", "A readable, general-purpose language with a huge ecosystem. It is the everyday language of data work, machine learning and quick backend services.", [
        radar("The whole pipeline: ingesting CFPB archives, building features, training, auditing, the API and the dashboard."),
        maint("Preprocessing, feature engineering, training nine models, evaluation and a command-line predictor."),
        senti("The Flask backend, the sample-post generator and the sentiment and sarcasm scoring."),
    ]),
    skill("Jv", "Java", "lang", "A statically typed, object-oriented language that runs on the Java Virtual Machine. It is known for portability and for structuring larger applications.", [
        bank("Every screen of the desktop app, built with Swing: login, accounts, deposit, withdraw, balance and dashboard."),
    ]),
    skill("Js", "JavaScript", "lang", "The programming language of the browser. It reacts to clicks, fetches data from servers and updates the page without reloading it.", [
        senti("Fetches posts, statistics and trending words from the API and drives the charts and animations."),
    ]),

    skill("Pt", "PyTorch", "ml", "A deep learning library where networks are written as ordinary Python. It computes the gradients and can run training on a GPU.", [
        maint("Built LSTM, GRU and 1D CNN classifiers over 10-step sensor windows, with class weighting for the rare failures."),
    ]),
    skill("Xg", "XGBoost", "ml", "A gradient boosting library that adds decision trees one at a time, each correcting the last. It is very strong on tabular data.", [
        maint("Tuned with grid search over time-ordered splits and weighted for imbalance. It was the best model: 0.81 F1 on failures."),
    ]),
    skill("Lg", "LightGBM", "ml", "A gradient boosting library designed for speed on large datasets. It grows trees leaf by leaf and handles categorical features well.", [
        radar("The champion models for both targets. The late-response model learns a correction on top of each company's past breach rate."),
        maint("Trained and grid-searched as one of the models compared against XGBoost."),
    ]),
    skill("Sh", "SHAP", "ml", "A method for explaining predictions. It shows how much each feature pushed a single prediction, or the model overall, up or down.", [
        radar("Summary plots and a waterfall for the riskiest complaint, to show why it was ranked first."),
        maint("Summary and bar plots showing which sensor features drive the failure predictions."),
    ]),
    skill("Nl", "NLTK", "ml", "The Natural Language Toolkit for Python. Its VADER analyser scores how positive or negative short, informal text is.", [
        senti("VADER scores each post as positive, neutral or negative, with a fallback scorer and a sarcasm check on top."),
    ]),
    skill("Tf", "TF-IDF", "ml", "Turns text into numbers. Words that are frequent in one document but rare across all of them get the most weight.", [
        radar("Converted complaint narratives into word and two-word features, compressed with SVD for the boosted models."),
    ]),

    skill("Re", "React.js", "web", "A JavaScript library for building interfaces from reusable components. The screen updates itself when the data changes.", [
        senti("The whole front end: live feed, topic filter, charts and the text analyser, with an offline state when the API is down."),
    ]),
    skill("Sb", "Spring Boot", "web", "A Java framework for building web services and APIs with very little configuration. It bundles a server and sensible defaults.", [], college),
    skill("Fl", "Flask", "web", "A small Python web framework. It maps URLs to Python functions, which makes it a quick way to put an API in front of some logic.", [
        senti("The API behind the dashboard: routes for posts, statistics, trending words and analysing your own text."),
    ]),
    skill("Fa", "FastAPI", "web", "A Python framework for APIs that uses type hints to validate requests and to generate interactive documentation.", [
        radar("Serves /predict, /health and /metadata, validates each complaint and pre-loads the model in the background."),
    ]),
    skill("St", "Streamlit", "web", "Turns a Python script into an interactive data app, with sliders, forms and charts, without writing any front-end code.", [
        radar("The dashboard with three tabs: score a complaint, explore weekly review capacity, and audit the model."),
    ]),
    skill("Tw", "Tailwind CSS", "web", "A CSS framework of small utility classes. You style elements directly in the markup, which keeps the design consistent.", [
        senti("Styled the dashboard's layout, cards and responsive grid."),
    ]),
    skill("Ht", "HTML", "web", "The markup language that gives a web page its structure: headings, forms, links and images that browsers and screen readers understand.", [
        senti("The page shell and the structure rendered by the React components."),
    ]),
    skill("Cs", "CSS", "web", "The language that controls how a page looks: layout, colour, spacing, animation and how it adapts to different screens.", [
        senti("Custom styles on top of Tailwind for the dashboard's look."),
    ]),
    skill("Ra", "REST API", "web", "A common style for programs to talk over HTTP. Each URL represents a resource, and requests and replies usually carry JSON.", [
        radar("The scoring service that the Streamlit dashboard calls for predictions."),
        senti("GET endpoints for posts, stats and trending words, and a POST endpoint that analyses text."),
    ]),

    skill("My", "MySQL", "data", "A widely used relational database. Data lives in tables linked by keys and is queried with SQL.", [
        bank("Stores customers, accounts and logins. The dashboard joins accounts to their customers."),
    ]),
    skill("Mg", "MongoDB", "data", "A document database that stores flexible, JSON-like records instead of rows. It suits data whose shape changes often.", [], college),
    skill("Sq", "SQLite", "data", "A relational database that lives in a single file and needs no server, which makes it ideal for small apps and demos.", [
        senti("Holds about 250 generated posts and every custom text you analyse, and answers the grouped statistics queries."),
    ]),
    skill("Jd", "JDBC", "data", "Java Database Connectivity, the standard way for Java code to open a database connection, run SQL and read the results.", [
        bank("Connects each screen to MySQL, using prepared statements to look up accounts safely."),
    ]),
    skill("Sd", "Schema Design", "data", "Deciding which tables exist, what each column holds and how keys link them, so data stays consistent and easy to query.", [
        bank("Customer and account tables linked by a foreign key with cascading delete, plus separate login tables."),
    ]),

    skill("Ec", "EC2", "cloud", "Amazon's virtual servers. You choose a machine size and operating system and run it only for as long as you need it.", [], aws),
    skill("S3", "S3", "cloud", "Amazon's object storage. It keeps files in buckets and is used for backups, static websites and datasets.", [], aws),
    skill("Ia", "IAM", "cloud", "AWS Identity and Access Management. It controls who can do what, through users, roles and permission policies.", [], aws),
    skill("La", "Lambda", "cloud", "Runs a function when an event happens, with no server to manage. You pay only for the time the code runs.", [], aws),
    skill("Rd", "RDS", "cloud", "Amazon's managed relational databases. AWS handles setup, patching and backups for engines such as MySQL.", [], aws),
    skill("Vp", "VPC", "cloud", "A private, isolated network inside AWS, where you control subnets, routing and which traffic can get in.", [], aws),
    skill("Cw", "CloudWatch", "cloud", "AWS monitoring. It collects logs and metrics from services and can raise an alarm when something goes wrong.", [], aws),

    skill("Gt", "Git", "tools", "Version control that records every change to the code, so you can review history, branch off and undo mistakes.", [
        radar("Versioning of the pipeline, app and models."),
        maint("Tracked experiments and model versions."),
        senti("Versioning of the backend and front end."),
        bank("Versioning of the Java sources and SQL scripts."),
    ]),
    skill("Gh", "GitHub", "tools", "Hosting for Git repositories, where code can be shared, reviewed and connected to deployment services.", [
        radar("Public repository with a written report of results and limits."),
        maint("Public repository with notebooks, figures and a final report."),
        senti("Public repository with setup instructions."),
        bank("Public repository with database scripts and a setup guide."),
    ]),
    skill("Pm", "Postman", "tools", "A tool for sending requests to an API and inspecting the responses, useful for testing endpoints before a front end exists.", [], college),
    skill("Vc", "Vercel", "tools", "A hosting platform that builds and deploys web apps straight from a repository, with a public address for each release.", [
        senti("Hosts the live front end of the dashboard."),
    ]),
    skill("Vs", "VS Code", "tools", "A lightweight code editor with debugging, a terminal and a large library of extensions.", [], college),
    skill("Vi", "Vite", "tools", "A front-end build tool with a development server that updates almost instantly, and optimised bundles for release.", [
        senti("Development server and production build of the React app."),
    ]),

    skill("Ds", "Data Structures & Algorithms", "cs", "The ways of organising data, such as lists, trees and hash maps, and the step-by-step methods that work on them efficiently.", [], college),
    skill("Oo", "Object-Oriented Programming", "cs", "Designing software as objects that keep data and behaviour together, using classes, inheritance and encapsulation.", [
        bank("Each screen is its own class that extends a Swing window and handles its own events."),
    ], "Also coursework in my B.Tech."),
    skill("Os", "Operating Systems", "cs", "How an operating system shares the processor, memory and files between programs, including processes, threads and scheduling.", [], college),
    skill("Cn", "Computer Networks", "cs", "How computers exchange data, from physical links and IP addressing up to protocols such as TCP and HTTP.", [], college),
    skill("Sa", "Systems Analysis & Design", "cs", "Working out what a system must do, who uses it and how its parts fit together before writing the code.", [
        bank("Worked from requirements to the screen and table design before building."),
    ]),
    skill("Lc", "SDLC", "cs", "The software development life cycle: planning, analysis, design, building, testing and maintenance, done in a deliberate order.", [
        bank("Followed a structured cycle from analysis and design through to testing."),
    ], "Also studied in my B.Tech."),
];
