/* =========================================================================
   DATA 1810 — Dataset spine (edit me!)
   Everything after "window.DATA_DATASETS =" is plain JSON.
   "source" is one of: CSV | Excel | Scrape | API  (drives the pill color)
   ========================================================================= */
window.DATA_DATASETS =
{
  "note": "6 core datasets carry 14 ETV cycles in weeks 3-9; reuse always earns something new. Kobe returns in CS week 11 (30 game-log files -> map()), and Coffee/GOATs return in STAT weeks 13-15 — the whole term runs on ~7 datasets total.",
  "datasets": [
    {
      "name": "Coffee", "source": "CSV", "anchor": true,
      "cycles": ["C1", "C6", "C7"],
      "questions": ["What does spending look like?", "Which origins x roasts dominate?", "Same table, better told?"],
      "reuseAdds": "import -> factors/counts -> grammar polish",
      "laterUse": "Returns in STAT week 13 — 'Does rating differ by origin?' (ANOVA)"
    },
    {
      "name": "Kobe game log", "source": "Excel", "anchor": false,
      "cycles": ["C2", "C5"],
      "questions": ["How do Kobe's points look, home vs away?", "Home/away scoring, properly shaped?"],
      "reuseAdds": "clean/recode -> reshape + join",
      "laterUse": "Returns in CS week 11 — 30 game-log files combined with map()"
    },
    {
      "name": "Fast-food menu", "source": "CSV", "anchor": false,
      "cycles": ["C3"],
      "questions": ["Which menu items are mislabeled?"],
      "reuseAdds": "stringr home",
      "laterUse": ""
    },
    {
      "name": "SLO crime log", "source": "CSV", "anchor": false,
      "cycles": ["C4"],
      "questions": ["Where and when do incidents cluster?"],
      "reuseAdds": "stringr + dates on messy public data",
      "laterUse": ""
    },
    {
      "name": "Counties", "source": "Scrape", "anchor": true,
      "cycles": ["C8", "C9"],
      "questions": ["Why does mean >> median county?", "Does the story survive without LA?"],
      "reuseAdds": "scrape -> robustness + caching",
      "laterUse": ""
    },
    {
      "name": "Weather (Open-Meteo)", "source": "API", "anchor": true,
      "cycles": ["C10", "C11"],
      "questions": ["How windy was January here?", "Which days were extreme?"],
      "reuseAdds": "one API pull -> flags + numeric geoms",
      "laterUse": "Returns in CS week 10 (flag impossible rows) and week 11 (12 monthly files)"
    },
    {
      "name": "NBA GOATs", "source": "Excel", "anchor": true,
      "cycles": ["C12"],
      "questions": ["GOATs: peak, longevity, or both?"],
      "reuseAdds": "integrated capstone — two visualizations, one claim",
      "laterUse": "Returns in STAT weeks 14-15 — era x position (chi-square); points ~ seasons (SLR)"
    }
  ]
}
