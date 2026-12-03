/** UI-only shapes. Do not import these from stores that persist domain state. */

export interface MapMarker {
  x: number
  y: number
}

export interface CartFeedbackState { id: number; imageId: string; x: number; y: number }
