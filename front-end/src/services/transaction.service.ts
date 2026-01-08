import api from "@/lib/api";
import { ApiResponse, Transaction, TransferRequest, DepositRequest, ReverseRequest } from "@/types";

export const transactionService = {
  async transfer(data: TransferRequest): Promise<ApiResponse<Transaction>> {
    const response = await api.post<ApiResponse<Transaction>>("/transfer", data);
    return response.data;
  },

  async deposit(data: DepositRequest): Promise<ApiResponse<Transaction>> {
    const response = await api.post<ApiResponse<Transaction>>("/deposit", data);
    return response.data;
  },

  async reverse(data: ReverseRequest): Promise<ApiResponse<Transaction>> {
    const response = await api.post<ApiResponse<Transaction>>("/reverse", data);
    return response.data;
  },

  async getTransactions(): Promise<ApiResponse<Transaction[]>> {
    const response = await api.get<ApiResponse<Transaction[]>>("/transactions");
    return response.data;
  },

  async getBalance(): Promise<ApiResponse<{ balance: number }>> {
    const response = await api.get<ApiResponse<{ balance: number }>>("/balance");
    return response.data;
  },
};
