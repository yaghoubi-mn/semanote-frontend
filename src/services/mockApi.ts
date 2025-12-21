import {
  LoginRequest,
  Note,
  NoteListResponse,
  RegisterRequest,
  SendOTPRequest,
  User,
  VerifyOTPRequest,
} from '../types';

// Initial test data
const INITIAL_NOTES: Note[] = [
  {
    id: '1',
    title: 'Welcome to Semanote',
    content: 'Semanote is a powerful note-taking app designed to help you organize your thoughts.\n\nThis is a sample note to get you started. You can edit this text, create new notes, or delete existing ones.\n\nKey features:\n- Clean, distraction-free interface\n- Semantic search (Coming soon)\n- Secure cloud storage',
    owner_id: 'test-user',
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
  {
    id: '2',
    title: 'Project Ideas 2024',
    content: '1. AI-powered recipe generator\n2. Personal finance tracker with voice input\n3. React component library for data viz\n4. Smart home dashboard',
    owner_id: 'test-user',
    created_at: new Date(Date.now() - 86400000).toISOString(),
    updated_at: new Date(Date.now() - 86400000).toISOString(),
  },
  {
    id: '3',
    title: 'Meeting Notes: Design Review',
    content: 'Attendees: Sarah, Mike, John\n\nTopics:\n- New color palette: Approved\n- Typography scale: Needs adjustment\n- Mobile layout: Priority for next sprint\n\nAction items:\n- John to update Figma files\n- Sarah to prototype the navigation',
    owner_id: 'test-user',
    created_at: new Date(Date.now() - 172800000).toISOString(),
    updated_at: new Date(Date.now() - 172800000).toISOString(),
  }
];

// Mock storage
const STORAGE_KEYS = {
  USERS: 'semanote_users',
  NOTES: 'semanote_notes',
  TOKEN: 'semanote_auth_token',
};

const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

class MockApiService {
  private users: User[] = [];
  private notes: Note[] = [];
  private otps: Map<string, { code: number; tempToken: string }> = new Map();

  constructor() {
    this.loadData();
  }

  private generateId(): string {
    // Robust ID generation that works in insecure contexts too
    if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
      try {
        return crypto.randomUUID();
      } catch (e) {
        // Fallback if randomUUID fails (e.g. insecure context)
      }
    }
    return Math.random().toString(36).substring(2, 15) + Math.random().toString(36).substring(2, 15);
  }

  private loadData() {
    try {
      const usersJson = localStorage.getItem(STORAGE_KEYS.USERS);
      const notesJson = localStorage.getItem(STORAGE_KEYS.NOTES);

      this.users = usersJson ? JSON.parse(usersJson) : [];
      
      if (notesJson) {
        this.notes = JSON.parse(notesJson);
      } else {
        this.notes = INITIAL_NOTES;
        this.saveNotes();
      }
    } catch (e) {
      console.warn("Failed to load data from storage, using defaults", e);
      this.users = [];
      this.notes = INITIAL_NOTES;
    }
  }

  private saveUsers() {
    try {
      localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(this.users));
    } catch (e) {
      console.warn("Failed to save users", e);
    }
  }

  private saveNotes() {
    try {
      localStorage.setItem(STORAGE_KEYS.NOTES, JSON.stringify(this.notes));
    } catch (e) {
      console.warn("Failed to save notes", e);
    }
  }

  // --- Auth Endpoints ---

  async sendOtp(data: SendOTPRequest): Promise<{ temp_token: string }> {
    await delay(800);
    // Simulate OTP generation
    const code = 123456; // Fixed for testing
    const tempToken = this.generateId();
    this.otps.set(data.email, { code, tempToken });
    console.log(`[MockAPI] OTP for ${data.email}: ${code}`);
    return { temp_token: tempToken };
  }

  async verifyOtp(data: VerifyOTPRequest): Promise<void> {
    await delay(800);
    const record = this.otps.get(data.email);
    if (!record || record.code !== data.otp || record.tempToken !== data.temp_token) {
      throw new Error('Invalid OTP or Token');
    }
    // Verified, but we keep the map entry until registration consumes it
  }

  async register(data: RegisterRequest): Promise<void> {
    await delay(1000);
    const record = this.otps.get(data.email);
    if (!record || record.tempToken !== data.temp_token) {
        throw new Error('Invalid registration session');
    }

    if (this.users.find(u => u.email === data.email)) {
        throw new Error('User already exists');
    }

    const newUser: User = {
        id: this.generateId(),
        email: data.email,
        full_name: data.full_name,
        birthdate: data.birthdate
    };

    // Store "password" (mocking it, obviously do not do this in prod)
    localStorage.setItem(`semanote_pwd_${data.email}`, data.password);
    
    this.users.push(newUser);
    this.saveUsers();
    this.otps.delete(data.email);
  }

  async login(data: LoginRequest): Promise<{ token: string; user: User }> {
    await delay(800);
    // Test user backdoor
    if (data.email === 'test@example.com' && data.password === 'password') {
        const user = { id: 'test-user', email: 'test@example.com', full_name: 'Test User', birthdate: '1990-01-01' };
        return { token: 'mock-jwt-token-test', user };
    }

    const storedPwd = localStorage.getItem(`semanote_pwd_${data.email}`);
    const user = this.users.find(u => u.email === data.email);

    if (user && storedPwd === data.password) {
        return { token: `mock-jwt-token-${user.id}`, user };
    }

    throw new Error('Invalid credentials');
  }

  async getUserInfo(): Promise<User> {
      await delay(300);
      // Mock returning current user based on token presence
      return { id: 'test-user', email: 'test@example.com', full_name: 'Test User', birthdate: '1990-01-01' };
  }

  // --- Note Endpoints ---

  async listNotes(page: number = 1): Promise<NoteListResponse> {
    await delay(400);
    // Sort by updated_at desc
    const sorted = [...this.notes].sort((a, b) => 
        new Date(b.updated_at).getTime() - new Date(a.updated_at).getTime()
    );
    return { notes: sorted };
  }

  async createNote(data: { title: string; content: string }): Promise<Note> {
    await delay(400);
    const newNote: Note = {
      id: this.generateId(),
      title: data.title || 'Untitled',
      content: data.content || '',
      owner_id: 'current-user-id',
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    };
    this.notes.push(newNote);
    this.saveNotes();
    return newNote;
  }

  async updateNote(id: string, data: { title?: string | null; content?: string | null }): Promise<Note> {
    await delay(200); // Faster update for autosave feel
    const index = this.notes.findIndex(n => n.id === id);
    if (index === -1) throw new Error('Note not found');

    const updatedNote = {
        ...this.notes[index],
        title: data.title !== undefined && data.title !== null ? data.title : this.notes[index].title,
        content: data.content !== undefined && data.content !== null ? data.content : this.notes[index].content,
        updated_at: new Date().toISOString(),
    };

    this.notes[index] = updatedNote;
    this.saveNotes();
    return updatedNote;
  }

  async deleteNote(id: string): Promise<void> {
    await delay(400);
    this.notes = this.notes.filter(n => n.id !== id);
    this.saveNotes();
  }
}

export const api = new MockApiService();