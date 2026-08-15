/* =========================================================================
   DATA 1810 — Functions & packages covered (edit me!)
   Everything after "window.DATA_FUNCTIONS =" is plain JSON.
   "status": core | optional | deferred   (drives the pill)
   "paradigm": Foundations | Data | CS | STAT
   ========================================================================= */
window.DATA_FUNCTIONS =
{
  "groups": [
    {
      "package": "base R — environment & objects", "paradigm": "Foundations", "clos": [1],
      "functions": [
        { "name": "<- (assignment)", "status": "core" },
        { "name": "c()", "status": "core" },
        { "name": "data.frame()", "status": "core" },
        { "name": "list()", "status": "core" },
        { "name": "$ / [ ] / [[ ]] accessors", "status": "core" },
        { "name": "|> / %>% (the pipe)", "status": "core" },
        { "name": "object.size()", "status": "core" },
        { "name": "file.size()", "status": "core" },
        { "name": "install.packages()", "status": "core" },
        { "name": "library()", "status": "core" }
      ]
    },
    {
      "package": "readr", "paradigm": "Data", "clos": [2],
      "functions": [
        { "name": "read_csv()", "status": "core" },
        { "name": "write_csv()", "status": "core" },
        { "name": "parse_number()", "status": "core" }
      ]
    },
    {
      "package": "readxl / openxlsx", "paradigm": "Data", "clos": [2],
      "functions": [
        { "name": "read_excel()", "status": "core" },
        { "name": "excel_sheets()", "status": "core" },
        { "name": "write.xlsx()", "status": "core" }
      ]
    },
    {
      "package": "httr2 / htmltab", "paradigm": "Data", "clos": [2],
      "functions": [
        { "name": "request()", "status": "core" },
        { "name": "req_perform()", "status": "core" },
        { "name": "resp_body_json()", "status": "core" },
        { "name": "htmltab()", "status": "core" }
      ]
    },
    {
      "package": "dplyr", "paradigm": "Data", "clos": [3],
      "functions": [
        { "name": "glimpse()", "status": "core" },
        { "name": "filter()", "status": "core" },
        { "name": "select()", "status": "core" },
        { "name": "mutate()", "status": "core" },
        { "name": "summarise()", "status": "core" },
        { "name": "count()", "status": "core" },
        { "name": "arrange()", "status": "core" },
        { "name": "group_by() / .by=", "status": "core" },
        { "name": "case_when()", "status": "core" },
        { "name": "if_else()", "status": "core" },
        { "name": "joins (left_join(), ...)", "status": "core" }
      ]
    },
    {
      "package": "tidyr", "paradigm": "Data", "clos": [3],
      "functions": [
        { "name": "pivot_longer()", "status": "core" },
        { "name": "pivot_wider()", "status": "core" },
        { "name": "unnest()", "status": "core" }
      ]
    },
    {
      "package": "stringr", "paradigm": "Data", "clos": [3],
      "functions": [
        { "name": "str_detect()", "status": "core" },
        { "name": "str_to_lower()", "status": "core" }
      ]
    },
    {
      "package": "lubridate", "paradigm": "Data", "clos": [3],
      "functions": [
        { "name": "date parsing (ymd(), mdy(), ...)", "status": "core" },
        { "name": "component extraction (hour(), month(), ...)", "status": "core" }
      ]
    },
    {
      "package": "janitor", "paradigm": "Data", "clos": [3],
      "functions": [
        { "name": "clean_names()", "status": "core" }
      ]
    },
    {
      "package": "forcats", "paradigm": "Data", "clos": [3, 4],
      "functions": [
        { "name": "fct_infreq()", "status": "core" },
        { "name": "fct_lump()", "status": "core" }
      ]
    },
    {
      "package": "ggplot2 / scales", "paradigm": "Data", "clos": [4],
      "functions": [
        { "name": "ggplot() + aes()", "status": "core" },
        { "name": "geom_histogram() / geom_density()", "status": "core" },
        { "name": "geom_col() / geom_bar()", "status": "core" },
        { "name": "geom_boxplot() / geom_violin()", "status": "core" },
        { "name": "geom_point()", "status": "core" },
        { "name": "labs(), themes, scales_*", "status": "core" }
      ]
    },
    {
      "package": "control flow (base)", "paradigm": "CS", "clos": [5, 7],
      "functions": [
        { "name": "if / else", "status": "core" },
        { "name": "ifelse()", "status": "core" },
        { "name": "switch()", "status": "core" },
        { "name": "for / while / repeat", "status": "core" },
        { "name": "break / next", "status": "core" },
        { "name": "==, !=, <, >, <=, >=", "status": "core" },
        { "name": "&, |, !", "status": "core" },
        { "name": "%in%", "status": "core" },
        { "name": "is.na(), is.nan(), is.null(), is.finite(), is.infinite()", "status": "core" },
        { "name": "all(), any()", "status": "core" },
        { "name": "which(), which.max(), which.min()", "status": "optional" }
      ]
    },
    {
      "package": "purrr", "paradigm": "CS", "clos": [6],
      "functions": [
        { "name": "map() and variants", "status": "core" },
        { "name": "map2()", "status": "core" },
        { "name": "pmap()", "status": "core" },
        { "name": "\\() anonymous functions", "status": "core" },
        { "name": "lapply(), sapply(), vapply()", "status": "optional" },
        { "name": "tapply(), mapply(), rapply()", "status": "optional" }
      ]
    },
    {
      "package": "writing functions (base)", "paradigm": "CS", "clos": [8],
      "functions": [
        { "name": "function() definition", "status": "core" },
        { "name": "return()", "status": "core" },
        { "name": "invisible()", "status": "core" },
        { "name": "default / named / ... arguments", "status": "core" },
        { "name": "<<- and dynamic scoping", "status": "optional" }
      ]
    },
    {
      "package": "help & documentation", "paradigm": "Data", "clos": [11],
      "functions": [
        { "name": "?function / help()", "status": "core" },
        { "name": "??keyword / help.search()", "status": "core" },
        { "name": "Positron search bar & AI chatbot", "status": "core" }
      ]
    },
    {
      "package": "statistical inference (base)", "paradigm": "STAT", "clos": [10],
      "functions": [
        { "name": "t.test()", "status": "core" },
        { "name": "aov() (one-way ANOVA)", "status": "core" },
        { "name": "chisq.test()", "status": "core" },
        { "name": "lm() (simple linear regression)", "status": "core" }
      ]
    },
    {
      "package": "reproducible documents", "paradigm": "Data", "clos": [9],
      "functions": [
        { "name": ".qmd / .Rmd / .R files", "status": "deferred" },
        { "name": "code chunks & chunk options", "status": "deferred" },
        { "name": "rmarkdown / knitr rendering", "status": "deferred" },
        { "name": "shiny", "status": "deferred" }
      ]
    }
  ]
}
