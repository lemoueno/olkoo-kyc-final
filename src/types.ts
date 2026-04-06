// ─── Shared TypeScript types for the identity verification flow ───

export type IDType = 'passport' | 'driver' | 'card'

export interface FormData {
  fname:       string
  lname:       string
  dob:         string
  nationality: string
  address:     string
  city:        string
  postal:      string
}

export interface FormErrors {
  fname?:  string
  lname?:  string
  dob?:    string
  nat?:    string
  addr?:   string
  city?:   string
  postal?: string
}

export type UploadSide = 'front' | 'back'

export interface UploadState {
  front: string | null
  back:  string | null
}
