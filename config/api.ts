export const Api = {
  auth: {
    sendOtp: "/auth/send-otp",
    verifyOtp: "/auth/verify-otp",
    refresh: "/auth/refresh",
    addToCart: "/auth/addToCart",
    decreaseCart: "/auth/decreaseCart",
    getCart: "/auth/getCart",
    deleteCart: "/auth/deleteCart",
    getUser: "/auth/getUser",
  },
  cart: {
    addToCart: "/cart",
    root: "/cart",
    item: (productId: number) => `/cart/${productId}`,
  },

  images: {
    upload: "/images/upload",
    delete: "/images/delete",
  },
  product: {
    addProduct: "/products/addProduct",
    getProducts: "/products",
    getProduct: "/products",
  },
  productCode: {
    getCheckCode: (id: string) => `/product-codes/check/${id}`,
  },
  order: {
    root: "/orders",
    list: "/orders",
    get: (id: number | string) => `/orders/${id}`,
    pay: (id: number | string) => `/orders/${id}/pay`,
    cancel: (id: number | string) => `/orders/${id}/cancel`,
  },
  invoice: {
    root: "/invoices",
    get: (id: number | string) => `/invoices/${id}`,
    pay: (id: number | string) => `/invoices/${id}/pay`,
  },

  giftOrder: {
    create: "/gift-orders/create",
    my: "/gift-orders",
    get: (id: number | string) => `/gift-orders/${id}`,
  },
  category: {
    addCategory: "/category/addCategory",
    getCategories: "/category/getCategories",
  },
  blog: {
    list: "/blogs",
    get: (id: number | string) => `/blogs/${id}`,
    comments: (id: number | string) => `/blogs/${id}/comments`,
  },
  gallery: {
    list: "/gallery",
    mine: "/gallery/mine",
    profile: "/gallery/profile",
    get: (id: number | string) => `/gallery/${id}`,
    comments: (id: number | string) => `/gallery/${id}/comments`,
    upload: "/gallery/upload",
    create: "/gallery",
  },
};
