
export interface GeneratedTitle {
  text: string;
  strategy: string;
}

export interface TitleGenerationResponse {
  titles: GeneratedTitle[];
}

export enum AppState {
  IDLE = 'IDLE',
  LOADING = 'LOADING',
  SUCCESS = 'SUCCESS',
  ERROR = 'ERROR'
}
