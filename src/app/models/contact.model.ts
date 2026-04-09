export interface Contact {
  id: string;
  name: string;
  email: string;
  message: string;
  createdAt: Date;
}

export interface ContactStep1Data {
  name: string;
  email: string;
}

export interface ContactStep2Data {
  message: string;
}
