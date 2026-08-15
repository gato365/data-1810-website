/* =========================================================================
   DATA 1810 — Question types (edit me!)
   Everything after "window.DATA_QUESTIONS =" is plain JSON.
   Each type: num, name, pattern, paradigm color (Foundations|Data|CS|STAT),
   readsCode (student reads supplied code?), and 1–3 examples.
   Examples may include a "code" block and a "note" (where it came from).
   ========================================================================= */
window.DATA_QUESTIONS =
{
  "types": [
    { "num": 1, "name": "Find / fix the bug", "color": "Data", "readsCode": true,
      "pattern": "Erroneous code is supplied; identify (and correct) what is wrong.",
      "examples": [
        { "stem": "What is wrong with this code? Fix it so it keeps only Gentoo penguins.",
          "code": "penguins |> filter(species = \"Gentoo\")" },
        { "stem": "This code runs but returns 0 rows. Explain why and fix it.",
          "code": "coffee |> filter(roast == \"light\" & roast == \"dark\")" },
        { "stem": "The plot is blank. What is missing?",
          "code": "ggplot(kobe, aes(x = venue, y = points))" }
      ] },
    { "num": 2, "name": "Explain code", "color": "CS", "readsCode": true,
      "pattern": "Code is supplied; explain what it is doing and why.",
      "examples": [
        { "stem": "Explain, line by line, what this pipeline does.",
          "code": "counties |>\n  filter(state == \"CA\") |>\n  summarise(mean_pop = mean(pop), med_pop = median(pop))" },
        { "stem": "What does the .by = argument change here compared to leaving it out?",
          "code": "coffee |> count(origin, .by = roast)" }
      ] },
    { "num": 3, "name": "Improve code", "color": "STAT", "readsCode": true,
      "pattern": "Rewrite supplied code more efficiently or idiomatically.",
      "examples": [
        { "stem": "Write this in a more efficient way using a single dplyr pipeline.",
          "code": "a <- filter(weather, month == 1)\nb <- mutate(a, windy = wind > 20)\nc <- summarise(b, n = sum(windy))" },
        { "stem": "Replace this loop with a purrr::map() call.",
          "code": "out <- list()\nfor (f in files) { out[[f]] <- read_excel(f) }" }
      ] },
    { "num": 4, "name": "Compare code", "color": "Foundations", "readsCode": true,
      "pattern": "Two snippets are supplied; state the difference in what they do or return.",
      "examples": [
        { "stem": "What is the difference between the two snippets?",
          "code": "df$score\n\ndf[\"score\"]" },
        { "stem": "Both run without error. How do their outputs differ?",
          "code": "kobe |> group_by(venue) |> summarise(m = mean(pts))\n\nkobe |> mutate(m = mean(pts), .by = venue)" }
      ] },
    { "num": 5, "name": "Write code from a spec", "color": "Data", "readsCode": false,
      "pattern": "A data/task specification followed by a request to write R code.",
      "examples": [
        { "stem": "Write code to classify a song as too short, a possible match, or too long based on its length.", "note": "Colleague repo — unit 1 take-home" },
        { "stem": "Using dplyr, create a new data frame called gentoo_bills containing only Gentoo penguins and their bill measurements.", "note": "Colleague repo — final review" },
        { "stem": "Write functions to perform each of these two \"tests\" for Normality.", "note": "Colleague repo — unit 3 take-home" }
      ] },
    { "num": 6, "name": "Complete / fill in", "color": "CS", "readsCode": true,
      "pattern": "Complete partial code, a blank, or a reasoning table.",
      "examples": [
        { "stem": "Complete the code below to combine these vectors into a matrix.", "note": "Colleague repo — unit 1 in-class" },
        { "stem": "Fill in the missing function so the result is one row per origin.",
          "code": "coffee |> ______(origin) |> summarise(n = n())" },
        { "stem": "Fill in the table to identify which albums meet this additional criteria.", "note": "Colleague repo — unit 1 in-class" }
      ] },
    { "num": 7, "name": "Predict output", "color": "STAT", "readsCode": true,
      "pattern": "Code is supplied; state the resulting value/output (and why).",
      "examples": [
        { "stem": "What value will be stored in heavy_penguins?",
          "code": "heavy_penguins <- penguins |> filter(body_mass_g > 5000) |> nrow()", "note": "Colleague repo — final review" },
        { "stem": "What does class() return when you input movie_info? Why do you get this output?", "note": "Colleague repo — code-along 02" },
        { "stem": "Write the exact console output of this loop.",
          "code": "for (i in 1:3) print(i^2)" }
      ] },
    { "num": 8, "name": "Interpret plot / output", "color": "Foundations", "readsCode": false,
      "pattern": "A plot, table, console output, or model summary is the stimulus; explain a value or result.",
      "examples": [
        { "stem": "Based on this plot, which name was most popular in each generation?", "note": "Colleague repo — lab 12" },
        { "stem": "Fit a linear model to the jack data. Interpret the slope, and plot the residuals.", "note": "Colleague repo — code-along 12" },
        { "stem": "The summary shows mean = 48,000 and median = 12,000 for county population. What does that tell you about the distribution?" }
      ] },
    { "num": 9, "name": "Look up / calculate a value", "color": "Data", "readsCode": false,
      "pattern": "Compute or look up a count, summary, or percentage, often after a data-manipulation stimulus.",
      "examples": [
        { "stem": "If 60°F is your threshold for swimming in the ocean, how many days had \"swimable\" temperatures?", "note": "Colleague repo — lab 2" },
        { "stem": "How many of these samples had a weight less than Prof. Hill's shipment?", "note": "Colleague repo — PA 13" },
        { "stem": "What percentage of coffee purchases were light roast?" }
      ] },
    { "num": 10, "name": "Selected response", "color": "CS", "readsCode": false,
      "pattern": "MC / MS / TF; conceptual, or \"which code\" with distractors built from common mistakes.",
      "examples": [
        { "stem": "Q4 implies that we could have used which of the following joins (or all of them)? inner, left, right, and/or full?", "note": "Colleague repo — PA 8 (joins)" },
        { "stem": "Which of these calls keeps every row of x and only matching rows of y? (a) inner_join (b) left_join (c) right_join (d) full_join" },
        { "stem": "True or false: c(1, \"a\", TRUE) is a numeric vector." }
      ] },
    { "num": 11, "name": "Reflection / design preference", "color": "STAT", "readsCode": false,
      "pattern": "Longer reflective or preference response.",
      "examples": [
        { "stem": "Which version do you prefer to read — color or facets? Why?", "note": "Colleague repo — PA 5 (dataviz)" },
        { "stem": "Looking at the data and the data dictionary together, do you have any questions about what any of the columns represent?", "note": "Colleague repo — PA 9" }
      ] },
    { "num": 12, "name": "Direct concept / purpose response", "color": "Foundations", "readsCode": false,
      "pattern": "A direct \"what / why / describe\" prompt answered in prose; no code supplied.",
      "examples": [
        { "stem": "What is a factor, and when would you use one instead of a character vector?" },
        { "stem": "Why do we cache a scraped table to CSV before analysing it?" },
        { "stem": "Describe the difference between a p-value and a confidence interval." }
      ] },
    { "num": 13, "name": "Match / order", "color": "Data", "readsCode": false,
      "pattern": "Match items to descriptions, or put steps/lines in the correct order.",
      "examples": [
        { "stem": "Put these steps in the order they run in an ETV cycle: visualize · extract · ask the question · transform · answer." },
        { "stem": "Match each function to what it does: pivot_longer, str_detect, fct_lump, ymd." }
      ] },
    { "num": 14, "name": "End-to-end data task", "color": "CS", "readsCode": false,
      "pattern": "One dataset held constant across several subparts: import/clean → visualize → interpret.",
      "examples": [
        { "stem": "Parts (a)–(e) use the January weather API pull: (a) import the cached JSON, (b) unnest to a tibble, (c) flag windy days, (d) plot wind speed by day, (e) answer: how windy was January here?" },
        { "stem": "Using the GOATs workbook: compute per-game rates, filter to ≥ 10 seasons, make one plot, and state whether peak or longevity better separates the players." }
      ] }
  ]
}
