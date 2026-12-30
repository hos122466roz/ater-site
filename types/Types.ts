export type ImageType = {
  _id: string;
  filename: string;
  originalName: string;
  mimetype: string;
  size: number;
  path: string;
  url: string;
};
export type CartType = {
  isInCart?: boolean;
  quantity: number;
};
export type ProductType = {
  id: number;
  title: string;
  price: number;
  description: string;
  content: string;
  cover: ImageType;
  cart: CartType;
  mainImage:
     {
        id: number;
        url: string;
      }
    ;
};
export type ProductsResponseType = {
  success: boolean;
  products: ProductType[];
  totalCount: number;
  pagination: {
    page: number;
    count: number;
    total: number;
    totalPages: number;
    hasNextPage: boolean;
    hasPrevPage: boolean;
  };
};

export interface Order {
  _id: string;
  user: string;
  shippingAddress: {
    fullName: string;
    phoneNumber: string;
    province: string;
    city: string;
    address: string;
    postalCode: string;
  };
  items: {
    product: string;
    cover: string;
    title: string;
    price: number;
    quantity: number;
    totalPrice: number;
  }[];
  totalPrice: number;
  status: string;
  paymentStatus: string;
  transactionId: string | null;
  description: string;
  orderCode: string;
  createdAt: string;
  updatedAt: string;
}
