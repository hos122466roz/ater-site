import { cache } from "react";
import axios from "axios";
import { Api } from "@/config/api";
import { mediaUrl } from "@/lib/media";
import {
  ExploreListResponse,
  ExploreMediaType,
  ExplorePost,
  ExplorePostResponse,
} from "@/types/explore";

const publicApi = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL,
  headers: { "Content-Type": "application/json" },
});

export type ExploreQuery = {
  page?: number;
  limit?: number;
  type?: ExploreMediaType;
};

export function exploreHref(post: Pick<ExplorePost, "id">) {
  return `/explore/${post.id}`;
}

export function withExploreMedia(post: ExplorePost): ExplorePost {
  return {
    ...post,
    cover: mediaUrl(post.cover),
    media: (post.media ?? []).map((item) => mediaUrl(item)),
    commentCount: post.commentCount ?? 0,
    commentsOpen: post.commentsOpen !== false,
    isActive: post.isActive === true,
  };
}

export async function getExplorePosts(query: ExploreQuery = {}) {
  const { data } = await publicApi.get<ExploreListResponse>(Api.gallery.list, {
    params: {
      page: query.page ?? 1,
      limit: query.limit ?? 12,
      ...(query.type ? { type: query.type } : {}),
    },
  });

  return {
    posts: (data.posts ?? []).map(withExploreMedia),
    pagination: data.pagination ?? {
      page: 1,
      limit: query.limit ?? 12,
      total: 0,
      totalPages: 1,
    },
  };
}

async function fetchExplorePost(
  rawId: string,
  request: () => Promise<{ data: ExplorePostResponse }>,
) {
  const id = Number(rawId);
  if (!Number.isInteger(id) || id < 1) return null;

  try {
    const { data } = await request();
    return data.post ? withExploreMedia(data.post) : null;
  } catch (error) {
    if (axios.isAxiosError(error) && error.response?.status === 404) {
      return null;
    }
    throw error;
  }
}

export const getExplorePost = cache(async (rawId: string) => {
  return fetchExplorePost(rawId, () =>
    publicApi.get<ExplorePostResponse>(Api.gallery.get(rawId)),
  );
});

export async function getAllExplorePosts() {
  const first = await getExplorePosts({ page: 1, limit: 50 });
  const posts = [...first.posts];

  for (let page = 2; page <= first.pagination.totalPages; page += 1) {
    const next = await getExplorePosts({ page, limit: 50 });
    posts.push(...next.posts);
  }

  return posts;
}
