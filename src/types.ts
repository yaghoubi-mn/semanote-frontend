export interface User {
  id: string;
  email: string;
  full_name: string;
  birthdate: string;
}

export interface Note {
  id: string;
  title: string;
  content: string;
  owner_id: string;
  created_at: string;
  updated_at: string;
}

export interface NoteListResponse {
  notes: Note[];
}

export interface SendOTPRequest {
  email: string;
  mode: 'register' | 'reset_password';
}

export interface VerifyOTPRequest {
  otp: number;
  email: string;
  temp_token: string;
}

export interface RegisterRequest {
  email: string;
  password: string;
  full_name: string;
  temp_token: string;
  birthdate: string;
}

export interface LoginRequest {
  email: string;
  password: string;
}
