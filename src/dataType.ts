export interface Meeting {
    id: number;
    committee: string;
    title: string;
    date: string; // ISO string (SharePoint returns UTC)
    completed: boolean;
    draftMinutes: boolean;
    finalMinutes: boolean;
  }
  

  const day = (offset: number, hour = 10): string => {
    const d = new Date();
    d.setDate(d.getDate() + offset);
    d.setHours(hour, 0, 0, 0);
    return d.toISOString();
  };
  
 
  export const committeeColors: Record<string, string> = {
    Digitalisation: "#4f8fe0",
    Decarbonisation: "#8f8cff",
    Technical: "#3fd0c0",
    International: "#a3f7b7",
    "Legal & Insurance": "#5fb4ff",
    Services: "#4fd0e8",
    "Marine Fuels": "#c18fff",
    YEG: "#fcf153",
  };
  


  // export const meetings: Meeting[] = [
   
  //   { id: 1, committee: "Digitalisation", title: "Q4 budget review", date: day(1), completed: false, draftMinutes: false, finalMinutes: false },
  //   { id: 2, committee: "Decarbonisation", title: "Charter update", date: day(3), completed: false, draftMinutes: false, finalMinutes: false },
  //   { id: 3, committee: "International", title: "Hiring plan", date: day(7), completed: false, draftMinutes: false, finalMinutes: false },
  //   { id: 4, committee: "Technical", title: "Year-end audit prep", date: day(9), completed: false, draftMinutes: false, finalMinutes: false },
  //   { id: 5, committee: "Legal & Insurance", title: "2027 priorities", date: day(13), completed: false, draftMinutes: false, finalMinutes: false },
  //   { id: 6, committee: "Services", title: "Risk register review", date: day(15), completed: false, draftMinutes: false, finalMinutes: false },
  //   { id: 7, committee: "Marine Fuels", title: "Process improvements", date: day(19), completed: false, draftMinutes: false, finalMinutes: false },
  //   { id: 8, committee: "YEG", title: "Emissions targets", date: day(22), completed: false, draftMinutes: false, finalMinutes: false },
  
  //   { id: 9, committee: "Decarbonisation", title: "Q3 budget review", date: day(-2), completed: true, draftMinutes: true, finalMinutes: false },

  //   { id: 10, committee: "Technical", title: "Board policy refresh", date: day(-5), completed: true, draftMinutes: false, finalMinutes: false },

  //   { id: 12, committee: "Marine Fuels", title: "Quarterly audit findings", date: day(-10), completed: false, draftMinutes: false, finalMinutes: false },
  

  //   { id: 13, committee: "YEG", title: "Mid-year strategy check", date: day(-30), completed: true, draftMinutes: true, finalMinutes: true },
  // ];