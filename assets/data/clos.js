/* =========================================================================
   DATA 1810 — CLO data (edit me!)
   Everything after "window.DATA_CLOS =" is plain JSON.
   Edit values freely; keep the JSON structure (quotes, commas, brackets).
   - "label"   : paradigm tag shown as a colored pill (DATA | CS | STAT)
   - "paradigm": which notes-paradigm page section it belongs to
                 (Foundations | Data | CS | STAT)
   - learn / practice / assess use the code legend (NV, NC, L, D, CI_s, ...)
     A trailing * means "mentioned in class only" (e.g. "NC*").
   ========================================================================= */
window.DATA_CLOS =
{
  "plos": [
    { "id": "PLO-1", "name": "Statistical methods",       "text": "Good working knowledge of the most commonly used statistical methods, including statistical modeling and the omnipresent role of variability, efficient design of studies and construction of effective sampling plans, exploratory data analysis, and the formal inference process." },
    { "id": "PLO-2", "name": "Mathematical background",   "text": "Background in probability, statistical theory, and mathematics, including especially calculus, linear algebra, and symbolic/abstract thinking." },
    { "id": "PLO-3", "name": "Inferential synthesis",     "text": "Ability to synthesize and apply knowledge of common inferential methods, understanding the limitations of procedures and appropriate conclusions." },
    { "id": "PLO-4", "name": "Communication & collaboration", "text": "Communicate effectively (written and oral) with skills in collaboration (within and between disciplines) and teamwork, and in organizing and managing projects." },
    { "id": "PLO-5", "name": "Software mastery",          "text": "Good mastery of several standard statistical software packages and facility with data management strategies." },
    { "id": "PLO-6", "name": "Application concentration", "text": "Focused concentration in an area of application outside the discipline of statistics." }
  ],

  "legend": {
    "learn": {
      "NV": "Notes — video lecture (LFM)",
      "NC": "Notes — classroom lecture",
      "L":  "Labs",
      "D":  "Drills"
    },
    "practice": {
      "L":  "Labs (take-home, AI-permitted)",
      "D":  "Drills",
      "NC": "Classroom only"
    },
    "assess": {
      "FE":   "Final Exam — cumulative (1x, 32.5%)",
      "ME3+": "First assessable on Midterm 3; eligible on FE (11%)",
      "ME2+": "First assessable on Midterm 2; eligible on ME3, FE (8%)",
      "ME1+": "First assessable on Midterm 1; eligible on all later exams (6%)",
      "CI_s": "Check-Ins, self (15x, 15%)",
      "CI_c": "Check-Ins, collaborative (11x, 10%)",
      "L":    "Labs (15x, 10%)",
      "D":    "Drills (ongoing, 7.5%)",
      "NA":   "Taught and practiced, but never graded",
      "OPT":  "Optional enrichment — named in class, never assessed",
      "DEF":  "Deferred to the follow-on course"
    }
  },

  "clos": [
    {
      "num": 1, "label": "DATA", "paradigm": "Foundations", "plos": ["PLO-5"],
      "short": "R environment, assignment, object types, packages",
      "text": "Explain the R interactive development environment, variable assignment, the different R data and object types, and R packages.",
      "details": [
        "Explain what R is, and what Positron is and how it relates to R",
        "File management in R: project-based workflows, working directory, relative vs absolute paths, `R/` (scripts) vs `Data/` (raw and processed data)",
        "Data storage magnitudes: byte -> KB -> MB -> GB -> TB -> PB -> EB -> ZB -> YB; `object.size()`, `file.size()`; why size determines whether a dataset fits in memory",
        "Variable assignment and R data/object types (numeric, character, factor, date, list, data frame, matrix, array)",
        "Needed libraries: tidyverse, dplyr, ggplot2, readr, readxl, lubridate, purrr, stringr, tidyr, janitor, forcats, scales"
      ],
      "subs": [
        { "id": "1.1",  "text": "Explain what R is", "learn": ["NV","NC"], "practice": ["L","D"], "assess": ["NA"] },
        { "id": "1.2",  "text": "Explain what Positron is and how it relates to R", "learn": ["NV","NC"], "practice": ["L","D"], "assess": ["CI_c","CI_s","D"] },
        { "id": "1.3",  "text": "File management in R: projects, working directory, relative paths, R/ and Data/ directories", "learn": ["NV","NC"], "practice": ["L","D"], "assess": ["CI_s","D","ME1+"] },
        { "id": "1.4",  "text": "Explain variable assignment", "learn": ["NV","NC"], "practice": ["L","D"], "assess": ["CI_c","CI_s","D","ME1+"] },
        { "id": "1.5",  "text": "Explain R data and object types: numeric, character, factor, date", "learn": ["NV","NC"], "practice": ["L","D"], "assess": ["CI_c","CI_s","D","L","ME1+"] },
        { "id": "1.6",  "text": "Explain R container types: list, data frame, matrix, array", "learn": ["NV","NC"], "practice": ["L","D"], "assess": ["CI_c","CI_s","D","L","ME1+"] },
        { "id": "1.7",  "text": "Explain packages vs libraries; install vs load", "learn": ["NV","NC"], "practice": ["L","D"], "assess": ["L","D"] },
        { "id": "1.8",  "text": "Core libraries: tidyverse, dplyr, ggplot2, readr, readxl, lubridate, purrr, stringr, tidyr, janitor, forcats, scales", "learn": ["NV","NC"], "practice": ["L","D"], "assess": ["CI_c","CI_s","D","L","ME1+"] },
        { "id": "1.9",  "text": "Reproducibility libraries: rmarkdown, knitr", "learn": ["NV","NC"], "practice": ["L","D"], "assess": ["L","D"] },
        { "id": "1.10", "text": "Extended libraries: httr2, openxlsx, htmltab", "learn": ["NV","NC"], "practice": ["L","D"], "assess": ["NA"] },
        { "id": "1.11", "text": "shiny", "learn": [], "practice": [], "assess": ["DEF"] },
        { "id": "1.12", "text": "Data storage magnitudes: KB -> MB -> GB -> TB -> PB -> EB -> ZB -> YB; what occupies each scale; object.size(), file.size(); when a dataset is too large to read into memory", "learn": ["NC"], "practice": ["D"], "assess": ["CI_s","D","ME1+"] }
      ]
    },
    {
      "num": 2, "label": "DATA", "paradigm": "Data", "plos": ["PLO-5"],
      "short": "Import and export tabular data",
      "text": "Import and export data in tabular formats.",
      "details": [
        "Data extraction: readr, readxl, httr2, htmltab (especially APIs and web scraping)",
        "Data export: csv, xlsx, rdata, .sqlite"
      ],
      "subs": [
        { "id": "2.1", "text": "Data extraction with readr (CSV / delimited)", "learn": ["NC"], "practice": ["L","D"], "assess": ["CI_c","CI_s","D","L","ME1+"] },
        { "id": "2.2", "text": "Data extraction with readxl (Excel workbooks, sheets, ranges)", "learn": ["NC"], "practice": ["L","D"], "assess": ["CI_c","CI_s","D","L","ME1+"] },
        { "id": "2.3", "text": "Data extraction from APIs with httr2", "learn": ["NC"], "practice": ["L","D"], "assess": ["L","D"] },
        { "id": "2.4", "text": "Data extraction by web scraping with htmltab", "learn": ["NC"], "practice": ["L","D"], "assess": ["L","D"] },
        { "id": "2.5", "text": "Export to csv", "learn": ["NV"], "practice": ["L","D"], "assess": ["CI_c","CI_s","D","L","ME1+"] },
        { "id": "2.6", "text": "Export to xlsx", "learn": ["NV"], "practice": ["L","D"], "assess": ["CI_c","CI_s","D","L","ME1+"] },
        { "id": "2.7", "text": "Export to .rdata", "learn": ["NV"], "practice": ["L","D"], "assess": ["L","D"] },
        { "id": "2.8", "text": "Export to .sqlite", "learn": ["NV"], "practice": ["L","D"], "assess": ["L","D"] }
      ]
    },
    {
      "num": 3, "label": "DATA", "paradigm": "Data", "plos": ["PLO-5"],
      "short": "Data cleaning and management by variable type",
      "text": "Perform data cleaning and introductory data management with numeric, character, factor, and date variable types.",
      "details": [
        "Data transformation: dplyr, tidyr, stringr, lubridate, janitor, forcats"
      ],
      "subs": [
        { "id": "3.1", "text": "Core transformation verbs with dplyr", "learn": ["NC","NV","L","D"], "practice": ["L","D"], "assess": ["CI_c","CI_s","D","L","ME1+"] },
        { "id": "3.2", "text": "Reshaping and tidying with tidyr", "learn": ["NC","NV","L","D"], "practice": ["L","D"], "assess": ["CI_c","CI_s","D","L","ME1+"] },
        { "id": "3.3", "text": "Character/text handling with stringr", "learn": ["NC","NV","L","D"], "practice": ["L","D"], "assess": ["CI_c","CI_s","D","L","ME1+"] },
        { "id": "3.4", "text": "Dates and times with lubridate", "learn": ["NC","NV","L","D"], "practice": ["L","D"], "assess": ["CI_c","CI_s","D","L","ME1+"] },
        { "id": "3.5", "text": "Cleaning conventions with janitor", "learn": ["NC","NV","L","D"], "practice": ["L","D"], "assess": ["CI_c","CI_s","D","L","ME1+"] },
        { "id": "3.6", "text": "Factor handling with forcats", "learn": ["NC","NV","L","D"], "practice": ["L","D"], "assess": ["CI_c","CI_s","D","L","ME2+"] }
      ]
    },
    {
      "num": 4, "label": "DATA", "paradigm": "Data", "plos": ["PLO-1","PLO-5"],
      "short": "Visualizations and numerical summaries",
      "text": "Produce and interpret appropriate data visualizations and numerical summaries for categorical and numeric data.",
      "details": [
        "Data visualization: ggplot2, scales",
        "Numerical summaries for categorical and numeric data",
        "Interpretation: turning a visualization into a defensible claim"
      ],
      "subs": [
        { "id": "4.1", "text": "Grammar of graphics with ggplot2", "learn": ["NC","NV","L","D"], "practice": ["L","D"], "assess": ["CI_c","CI_s","D","L","ME2+"] },
        { "id": "4.2", "text": "Formatting and scales with scales", "learn": ["NC","NV","L","D"], "practice": ["L","D"], "assess": ["CI_c","CI_s","D","L","ME2+"] },
        { "id": "4.3", "text": "Numerical summaries for categorical data (counts, proportions)", "learn": ["NC","NV","L","D"], "practice": ["L","D"], "assess": ["CI_c","CI_s","D","L","ME2+"] },
        { "id": "4.4", "text": "Numerical summaries for numeric data (center, spread)", "learn": ["NC","NV","L","D"], "practice": ["L","D"], "assess": ["CI_c","CI_s","D","L","ME2+"] },
        { "id": "4.5", "text": "Interpret a visualization into a defensible claim", "learn": ["NC","NV","L","D"], "practice": ["L","D"], "assess": ["CI_c","CI_s","D","L","ME3+"] }
      ]
    },
    {
      "num": 5, "label": "CS", "paradigm": "CS", "plos": ["PLO-5"],
      "short": "Iterative code: for and while loops",
      "text": "Explain the components of introductory iterative code including for and while loops.",
      "details": [
        "Creating empty vectors, lists, and data frames as accumulators",
        "Iteration: for loops, while loops, repeat loops, break and next statements, nested loops, vectorization"
      ],
      "subs": [
        { "id": "5.1", "text": "Create empty vectors, lists, and data frames as accumulators", "learn": ["NV","NC","D"], "practice": ["D","L"], "assess": ["CI_c","CI_s","D","L","ME3+"] },
        { "id": "5.2", "text": "for loops", "learn": ["NV","NC","D"], "practice": ["D","L"], "assess": ["CI_c","CI_s","D","L","ME3+"] },
        { "id": "5.3", "text": "while loops", "learn": ["NV","NC","D"], "practice": ["D","L"], "assess": ["CI_c","CI_s","D","L","ME3+"] },
        { "id": "5.4", "text": "repeat loops", "learn": ["NV","NC","D"], "practice": ["D","L"], "assess": ["CI_c","CI_s","D","L","ME3+"] },
        { "id": "5.5", "text": "break and next statements", "learn": ["NV","NC","D"], "practice": ["D","L"], "assess": ["CI_c","CI_s","D","L","ME3+"] },
        { "id": "5.6", "text": "Nested loops", "learn": ["NV","NC","D"], "practice": ["D","L"], "assess": ["CI_c","CI_s","D","L","ME3+"] },
        { "id": "5.7", "text": "Vectorization as an alternative to looping", "learn": ["NV","NC","D"], "practice": ["D","L"], "assess": ["CI_c","CI_s","D","L","ME3+"] }
      ]
    },
    {
      "num": 6, "label": "CS", "paradigm": "CS", "plos": ["PLO-5"],
      "short": "Vectorized/repeated functionality vs manual loops",
      "text": "Compare vectorized or R repeated functionality to manual loops.",
      "details": [
        "Main functions within purrr: map(), map2(), pmap() and variants",
        "(Optional) Apply functions: lapply(), sapply(), vapply(), tapply(), mapply(), rapply(), and their link to purrr",
        "Anonymous functions and the \\() operator"
      ],
      "subs": [
        { "id": "6.1", "text": "purrr: map() and its variants", "learn": ["NV","NC","D"], "practice": ["D","L"], "assess": ["CI_c","CI_s","D","L","ME3+"] },
        { "id": "6.2", "text": "purrr: map2() and pmap()", "learn": ["NV","NC","D"], "practice": ["D","L"], "assess": ["CI_c","CI_s","D","L","ME3+"] },
        { "id": "6.3", "text": "Apply family: lapply(), sapply(), vapply()", "learn": ["NC*"], "practice": [], "assess": ["OPT"] },
        { "id": "6.4", "text": "Apply family: tapply(), mapply(), rapply()", "learn": ["NC*"], "practice": [], "assess": ["OPT"] },
        { "id": "6.5", "text": "Link the apply family to the purrr equivalents", "learn": ["NC*"], "practice": [], "assess": ["OPT"] },
        { "id": "6.6", "text": "Anonymous functions and the \\() operator", "learn": ["NV","NC","D"], "practice": ["D","L"], "assess": ["CI_c","CI_s","D","L","ME3+"] }
      ]
    },
    {
      "num": 7, "label": "CS", "paradigm": "CS", "plos": ["PLO-5"],
      "short": "Logical operations and conditional execution",
      "text": "Explain how logical operations and conditional execution of code are employed to solve data management/analysis tasks and control function input/output.",
      "details": [
        "Conditional execution: if, if-else, ifelse(), switch()",
        "Logical operations: &, |, !, comparison operators",
        "Base and dplyr operators: ==, !=, <, >, <=, >=, %in%, is.na(), is.nan(), is.null(), is.finite(), is.infinite(), all(), any()",
        "(Optional) Position finders: which(), which.max(), which.min()"
      ],
      "subs": [
        { "id": "7.1", "text": "Conditional execution: if, if-else", "learn": ["NC","NV"], "practice": ["L","D"], "assess": ["CI_c","CI_s","D","L","ME3+"] },
        { "id": "7.2", "text": "Vectorized conditionals: ifelse(), switch()", "learn": ["NC","NV"], "practice": ["L","D"], "assess": ["CI_c","CI_s","D","L","ME3+"] },
        { "id": "7.3", "text": "Logical operators: &, |, !", "learn": ["NC","NV"], "practice": ["L","D"], "assess": ["CI_c","CI_s","D","L","ME3+"] },
        { "id": "7.4", "text": "Comparison operators: ==, !=, <, >, <=, >=", "learn": ["NC","NV"], "practice": ["L","D"], "assess": ["CI_c","CI_s","D","L","ME3+"] },
        { "id": "7.5", "text": "Membership and matching: %in%", "learn": ["NC","NV"], "practice": ["L","D"], "assess": ["CI_c","CI_s","D","L","ME3+"] },
        { "id": "7.6", "text": "Missing/special value tests: is.na(), is.nan(), is.null(), is.finite(), is.infinite()", "learn": ["NC","NV"], "practice": ["L","D"], "assess": ["CI_c","CI_s","D","L","ME3+"] },
        { "id": "7.7", "text": "Aggregating logicals: all(), any()", "learn": ["NC","NV"], "practice": ["L","D"], "assess": ["CI_c","CI_s","D","L","ME3+"] },
        { "id": "7.8", "text": "Position finders: which(), which.max(), which.min()", "learn": ["NC*"], "practice": [], "assess": ["OPT"] }
      ]
    },
    {
      "num": 8, "label": "CS", "paradigm": "CS", "plos": ["PLO-5"],
      "short": "Function definition, inputs/outputs, scoping",
      "text": "Describe R function definition nomenclature, inputs and outputs, and scoping.",
      "details": [
        "Main components of a function: name, arguments, body, return value",
        "Argument types: positional, default, named, variable-length",
        "Output types: return(), invisible(), side effects",
        "Scoping rules: global, local, lexical (dynamic scoping and <<- optional)",
        "Debugging a function that misbehaves"
      ],
      "subs": [
        { "id": "8.1",  "text": "Function components: name, arguments, body, return value", "learn": ["NV","NC","D"], "practice": ["D","L"], "assess": ["CI_c","CI_s","D","L","FE"] },
        { "id": "8.2",  "text": "Argument types: positional, default, named, variable-length", "learn": ["NV","NC","D"], "practice": ["D","L"], "assess": ["CI_c","CI_s","D","L","FE"] },
        { "id": "8.3",  "text": "Outputs: return(), invisible(), side effects", "learn": ["NV","NC","D"], "practice": ["D","L"], "assess": ["CI_c","CI_s","D","L","FE"] },
        { "id": "8.4",  "text": "Scoping: global, local, lexical", "learn": ["NV","NC"], "practice": ["D"], "assess": ["CI_s","D","FE"] },
        { "id": "8.4b", "text": "Dynamic scoping and the <<- operator", "learn": ["NC*"], "practice": [], "assess": ["OPT"] },
        { "id": "8.5",  "text": "Debugging a function that misbehaves", "learn": ["NV","NC","D"], "practice": ["D","L"], "assess": ["CI_c","CI_s","D","L","FE"] }
      ]
    },
    {
      "num": 9, "label": "DATA", "paradigm": "Data", "plos": ["PLO-4","PLO-5"], "deferred": true,
      "short": "Reproducible documents",
      "text": "Develop and execute R reproducible documents that contain code or results to solve data management/analysis tasks.",
      "note": "Deferred. This course has no project and collects no .qmd submissions, so CLO 9 cannot be assessed here. Students use reproducible documents throughout (notes, labs), but the outcome is formally assessed in the follow-on course.",
      "details": [
        "Components of a reproducible document: code chunks, text, output",
        "Output types: inline, printed, plots",
        "Chunk options: echo, eval, include, results, fig.width, fig.height, fig.align, fig.cap, message, warning, error",
        "Output formats: HTML, PDF, Word, slides",
        ".qmd vs .Rmd vs .R files and when to use each"
      ],
      "subs": [
        { "id": "9.1", "text": "Components: code chunks, text, output", "learn": ["NV","L","D"], "practice": ["L","D"], "assess": ["DEF"] },
        { "id": "9.2", "text": "Output types: inline, printed, plots", "learn": ["NV","L","D"], "practice": ["L","D"], "assess": ["DEF"] },
        { "id": "9.3", "text": "Commenting and chunk options: echo, eval, include, results, message, warning, error", "learn": ["NV","L","D"], "practice": ["L","D"], "assess": ["DEF"] },
        { "id": "9.4", "text": "Figure options: fig.width, fig.height, fig.align, fig.cap", "learn": ["NV","L","D"], "practice": ["L","D"], "assess": ["DEF"] },
        { "id": "9.5", "text": "Output formats: HTML, PDF, Word, slides", "learn": ["NV","L","D"], "practice": ["L","D"], "assess": ["DEF"] },
        { "id": "9.6", "text": "File types: .qmd vs .Rmd vs .R, and when to use each", "learn": ["NV","L","D"], "practice": ["L","D"], "assess": ["DEF"] }
      ]
    },
    {
      "num": 10, "label": "STAT", "paradigm": "STAT", "plos": ["PLO-1","PLO-3"],
      "short": "Introductory statistical inference",
      "text": "Produce and explain output for introductory statistical inferences.",
      "details": [
        "Components of a statistical inference: point estimate, confidence interval, hypothesis test, p-value, effect size",
        "Statistical inference: t-tests, ANOVA, chi-square tests, regression"
      ],
      "subs": [
        { "id": "10.1", "text": "Point estimates", "learn": ["NC","NV"], "practice": ["L","D"], "assess": ["D","L","FE"] },
        { "id": "10.2", "text": "Confidence intervals", "learn": ["NC","NV"], "practice": ["L","D"], "assess": ["D","L","FE"] },
        { "id": "10.3", "text": "Hypothesis tests and p-values", "learn": ["NC","NV"], "practice": ["L","D"], "assess": ["D","L","FE"] },
        { "id": "10.4", "text": "Effect size", "learn": ["NC","NV"], "practice": ["L","D"], "assess": ["D","L","FE"] },
        { "id": "10.5", "text": "t-tests", "learn": ["NC","NV"], "practice": ["L","D"], "assess": ["D","L","FE"] },
        { "id": "10.6", "text": "ANOVA", "learn": ["NC","NV"], "practice": ["L","D"], "assess": ["D","L","FE"] },
        { "id": "10.7", "text": "Chi-square tests", "learn": ["NC","NV"], "practice": ["L","D"], "assess": ["D","L","FE"] },
        { "id": "10.8", "text": "Regression", "learn": ["NC","NV"], "practice": ["L","D"], "assess": ["D","L","FE"] }
      ]
    },
    {
      "num": 11, "label": "DATA", "paradigm": "Data", "plos": ["PLO-5"],
      "short": "Independent adaptation via documentation",
      "text": "Identify and adapt R functionality independently through help documentation and other resources (e.g., textbooks, websites).",
      "details": [
        "R help documentation: ?function, help(function), ??keyword, help.search(\"keyword\"), Positron's search bar",
        "Positron AI chatbot: how to use it to answer R questions (practiced, not graded)",
        "Adapt an untaught function from its documentation alone"
      ],
      "subs": [
        { "id": "11.1", "text": "Help documentation: ?function, help(function)", "learn": ["NC","NV"], "practice": ["L","D"], "assess": ["CI_s","D","L","ME2+"] },
        { "id": "11.2", "text": "Searching: ??keyword, help.search(\"keyword\"), Positron search bar", "learn": ["NC","NV"], "practice": ["L","D"], "assess": ["CI_s","D","L","ME2+"] },
        { "id": "11.3", "text": "Positron AI chatbot: how to use it to answer R questions", "learn": ["NC"], "practice": ["L"], "assess": ["NA"] },
        { "id": "11.4", "text": "Adapt an untaught function from its documentation alone", "learn": ["NC"], "practice": ["L","D"], "assess": ["CI_s","L","FE"] }
      ]
    },
    {
      "num": 12, "label": "STAT", "paradigm": "STAT", "plos": ["PLO-4"],
      "short": "Bias and ethical implications",
      "text": "Recognize and describe the biases and potential ethical implications that arise from mishandling missing values, low response rates, or groups with small sample sizes.",
      "note": "Seven categories, taught in progression: Representation -> Measurement -> Modeling -> Privacy -> Fairness -> Transparency -> Consequences. Infused into the ETV weeks and the STAT block rather than taught as a standalone unit.",
      "details": [
        "Representation — who is included in and excluded from a sample; does it represent the population",
        "Measurement — distortion from collection methods: survey wording, proxy variables, instruments, inconsistent coding",
        "Modeling — a model can perform systematically better or worse for some groups",
        "Privacy — consent, data ownership, and re-identification risk in small groups",
        "Fairness — overall accuracy is not the same as equitable outcomes across groups",
        "Transparency — communicate assumptions, uncertainty, and limitations rather than selecting favorable results",
        "Consequences — who is affected by acting on the analysis, who is accountable, and whether it should be used at all"
      ],
      "subs": [
        { "id": "12.1", "category": "Representation", "text": "Identify who is included in and excluded from a sample, and whether it represents the population", "learn": ["NC"], "practice": ["L","D"], "assess": ["CI_c","CI_s","D","L","ME2+"] },
        { "id": "12.2", "category": "Measurement", "text": "Recognize distortion from collection methods: survey wording, proxy variables, instruments, inconsistent coding", "learn": ["NC"], "practice": ["L","D"], "assess": ["CI_c","CI_s","D","L","ME1+"] },
        { "id": "12.3", "category": "Modeling", "text": "Recognize that a model can perform systematically better or worse for some groups", "learn": ["NC"], "practice": ["L","D"], "assess": ["CI_s","L","FE"] },
        { "id": "12.4", "category": "Privacy", "text": "Address consent, data ownership, and re-identification risk in small groups", "learn": ["NC"], "practice": ["L","D"], "assess": ["CI_c","CI_s","D","L","ME1+"] },
        { "id": "12.5", "category": "Fairness", "text": "Distinguish overall accuracy from equitable outcomes across groups — reducing bias is not the same as being fair", "learn": ["NC"], "practice": ["L","D"], "assess": ["CI_c","CI_s","D","L","ME2+"] },
        { "id": "12.6", "category": "Transparency", "text": "Communicate assumptions, uncertainty, and limitations rather than selecting favorable results", "learn": ["NC"], "practice": ["L","D"], "assess": ["CI_c","CI_s","D","L","ME1+"] },
        { "id": "12.7", "category": "Consequences", "text": "Ask who is affected by acting on the analysis, who is accountable, and whether it should be used at all", "learn": ["NC"], "practice": ["L","D"], "assess": ["CI_s","L","FE"] }
      ]
    }
  ]
}
