export interface Meeting {
    id: number;
    committee: string;
    title: string;
    date: string; // ISO string (SharePoint returns UTC)
    completed: boolean;
    draftMinutes: boolean;
    finalMinutes: boolean;
  }
  

  // const day = (offset: number, hour = 10): string => {
  //   const d = new Date();
  //   d.setDate(d.getDate() + offset);
  //   d.setHours(hour, 0, 0, 0);
  //   return d.toISOString();
  // }; 
  
 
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
  
