export type ExploreMediaType = "image" | "video";

export type ExploreUser = {
  id: number;
  name?: string | null;
  phone?: string;
  photo?: { id: number; url: string } | null;
};

export type ExplorePost = {
  id: number;
  type: ExploreMediaType;
  title: string;
  caption: string;
  author: string;
  displayName?: string | null;
  createdAt: string;
  commentsOpen: boolean;
  isActive?: boolean;
  commentCount?: number;
  cover: string;
  media: string[];
  user?: ExploreUser | null;
};

export type ExploreComment = {
  id: number;
  postId: number;
  parentId: number | null;
  content: string;
  createdAt: string;
  isActive?: boolean;
  author: string;
  fromAuthor: boolean;
  user?: ExploreUser | null;
};

export type ExploreListResponse = {
  posts?: ExplorePost[];
  pagination?: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
};

export type ExplorePostResponse = {
  post?: ExplorePost;
};

export type ExploreCommentsResponse = {
  commentsOpen?: boolean;
  comments?: ExploreComment[];
};

export type ExploreUploadResponse = {
  media?: { id: number; url: string; mimeType?: string };
};
