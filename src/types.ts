export interface TopicBriefing {
  topic: string;
  title: string;
  timestamp: string;
  content_type: "game" | "movie" | "event" | "show" | "book";
  date: string; // release date or event date
  grid: {
    columns: 6;
    row_height: 120;
  };
  blocks: Block[];
  system_note?: string;
}

export interface Block {
  id: string;
  type: "image" | "video";
  col: number;
  row: number;
  col_span: number;
  row_span: number;
  title?: string;
  body?: string;
  hover_body?: string;
  url?: string;
  source?: string;
  figure_id?: string;
  tags?: string[];
  importance?: "primary" | "secondary" | "context";
  context?: {
    overview: string;
    detail: string;
    reviews: string;
  };
}