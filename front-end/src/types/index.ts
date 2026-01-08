export interface User {
  id: string;
  email: string;
  balance: number;
}

export interface AuthResponse {
  token: {
    type: string;
    token: string;
  };
  id: string;
}

export interface Transaction {
  id: string;
  senderId: string | null;
  sender_id?: string | null; // Backend retorna em snake_case
  receiverId: string;
  receiver_id?: string; // Backend retorna em snake_case
  amount: number;
  description: string;
  type: "transfer" | "deposit";
  status: "completed" | "reversed";
  createdAt: string;
  created_at?: string; // Backend retorna em snake_case
  reversedBy: string | null;
  reversed_by?: string | null; // Backend retorna em snake_case
  isReversal: boolean;
  is_reversal?: boolean; // Backend retorna em snake_case
}

export interface ApiResponse<T> {
  message: string;
  data: T;
}

export interface TransferRequest {
  receiverEmail: string;
  amount: number;
  description: string;
}

export interface DepositRequest {
  amount: number;
  description?: string;
}

export interface ReverseRequest {
  transactionId: string;
  reason: string;
}
