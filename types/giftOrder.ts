export type GiftOrderStatus =
  | "pending"
  | "processing"
  | "shipped"
  | "delivered"
  | "canceled";

export type GiftOrder = {
  id: number;
  orderNumber: string;
  senderId: number;
  senderName: string;
  senderPhone: string;
  productId: number | null;
  productCodeId: number;
  code: string;
  productTitle: string;
  recipientName: string;
  recipientPhone: string;
  province: string;
  city: string;
  address: string;
  plaque: string;
  postalCode: string;
  description: string;
  status: GiftOrderStatus;
  createdAt: string;
  updatedAt: string;
  sender?: {
    id: number;
    name: string | null;
    phone: string;
  };
};

export type GiftOrdersResponse = {
  success: boolean;
  giftOrders: GiftOrder[];
  pagination?: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
};
