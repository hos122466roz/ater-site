export type BlogImage = {
  id: number;
  url: string;
};

export type Blog = {
  id: number;
  title: string;
  description: string;
  content: string;
  isActive: boolean;
  mainImageId: number | null;
  slideImageIds: number[];
  mainImage: BlogImage | null;
  slides: BlogImage[];
  createdAt: string;
  updatedAt: string;
};

export type BlogListResponse = {
  success: boolean;
  blogs: Blog[];
};

export type BlogResponse = {
  success: boolean;
  blog: Blog;
};

export type BlogCommentUser = {
  id: number;
  name?: string | null;
  phone?: string | null;
  photo?: BlogImage | null;
};

export type BlogComment = {
  id: number;
  userId: number;
  blogId: number | null;
  productId: number | null;
  content: string;
  createdAt: string;
  updatedAt: string;
  user?: BlogCommentUser | null;
};

export type BlogCommentsResponse = {
  success: boolean;
  comments: BlogComment[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
};
