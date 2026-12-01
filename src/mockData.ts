// Same field names the Widget - Get flow's Select action should return,
// so swapping mock data for live data needs no changes in the components.

export interface Meeting {
    id: number;
    committee: string;
    title: string;
    date: string; // ISO string (SharePoint returns UTC)
    completed: boolean;
    draftMinutes: boolean;
    finalMinutes: boolean;
  }
  
  // Dates are relative to today, so Upcoming and In progress always have data.
  const day = (offset: number, hour = 10): string => {
    const d = new Date();
    d.setDate(d.getDate() + offset);
    d.setHours(hour, 0, 0, 0);
    return d.toISOString();
  };
  
  // One colour per committee. Reuse everywhere (chips, tiles, table labels).
  export const committeeColors: Record<string, string> = {
    Finance: "#4f8fe0",
    Governance: "#8f8cff",
    People: "#3fd0c0",
    Audit: "#b58cff",
    Strategy: "#5fb4ff",
    Risk: "#4fd0e8",
    Operations: "#6fa8ff",
    Sustainability: "#7ee8c8",
  };
  
  export const meetings: Meeting[] = [
    // --- Upcoming (future dates, nothing ticked) ---
    { id: 1, committee: "Digitalisation", title: "Q4 budget review", date: day(1), completed: false, draftMinutes: false, finalMinutes: false },
    { id: 2, committee: "Decarbonisation", title: "Charter update", date: day(3), completed: false, draftMinutes: false, finalMinutes: false },
    { id: 3, committee: "International", title: "Hiring plan", date: day(7), completed: false, draftMinutes: false, finalMinutes: false },
    { id: 4, committee: "Technical", title: "Year-end audit prep", date: day(9), completed: false, draftMinutes: false, finalMinutes: false },
    { id: 5, committee: "Legal & Insurance", title: "2027 priorities", date: day(13), completed: false, draftMinutes: false, finalMinutes: false },
    { id: 6, committee: "Services", title: "Risk register review", date: day(15), completed: false, draftMinutes: false, finalMinutes: false },
    { id: 7, committee: "Marine Fuels", title: "Process improvements", date: day(19), completed: false, draftMinutes: false, finalMinutes: false },
    { id: 8, committee: "YEG", title: "Emissions targets", date: day(22), completed: false, draftMinutes: false, finalMinutes: false },
  
    // --- Past meetings in various states (for the In progress table) ---
    // Held, draft approved, final not yet circulated
    { id: 9, committee: "Decarbonisation", title: "Q3 budget review", date: day(-2), completed: true, draftMinutes: true, finalMinutes: false },
    // Held, draft not yet approved
    { id: 10, committee: "Technical", title: "Board policy refresh", date: day(-5), completed: true, draftMinutes: false, finalMinutes: false },
    // Fully done
    { id: 11, committee: "People", title: "Workforce & wellbeing", date: day(-6), completed: true, draftMinutes: true, finalMinutes: true },
    // Date passed, not confirmed yet (the "Needs confirmation" case)
    { id: 12, committee: "Marine Fuels", title: "Quarterly audit findings", date: day(-10), completed: false, draftMinutes: false, finalMinutes: false },
  
    // --- Older and fully complete (should not appear in In progress) ---
    { id: 13, committee: "YEG", title: "Mid-year strategy check", date: day(-30), completed: true, draftMinutes: true, finalMinutes: true },
  ];