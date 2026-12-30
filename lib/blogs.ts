import { cache } from "react";
import axios from "axios";
import { Api } from "@/config/api";
import {
  Blog,
  BlogListResponse,
  BlogResponse,
} from "@/types/blog";

const publicApi = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL,
  headers: { "Content-Type": "application/json" },
});

export type BlogQuery = {
  page?: number;
  limit?: number;
  search?: string;
  sort?: string;
};

function isPublicBlog(blog: Blog) {
  return blog.isActive !== false;
}

export function blogHref(blog: Pick<Blog, "id">) {
  return `/blog/${blog.id}`;
}

export function readingTime(content?: string) {
  const text = (content || "").replace(/<[^>]*>/g, " ").trim();
  const words = text ? text.split(/\s+/).length : 0;
  return Math.max(1, Math.ceil(words / 180));
}

export async function getBlogs() {
  const { data } = await publicApi.get<BlogListResponse>(Api.blog.list);
  return (data.blogs ?? []).filter(isPublicBlog);
}

export async function getBlogList(query: BlogQuery = {}) {
  const blogs = await getBlogs();
  const search = query.search?.trim().toLowerCase();
  const sort = query.sort === "oldest" ? "oldest" : "newest";
  const page = Math.max(query.page ?? 1, 1);
  const limit = Math.max(query.limit ?? 9, 1);

  const filtered = search
    ? blogs.filter((blog) => {
        const haystack = `${blog.title} ${blog.description} ${blog.content}`
          .replace(/<[^>]*>/g, " ")
          .toLowerCase();
        return haystack.includes(search);
      })
    : blogs;

  const sorted = [...filtered].sort((a, b) => {
    const left = new Date(a.createdAt).getTime();
    const right = new Date(b.createdAt).getTime();
    return sort === "oldest" ? left - right : right - left;
  });

  const total = sorted.length;
  const pages = Math.max(Math.ceil(total / limit), 1);
  const currentPage = Math.min(page, pages);
  const start = (currentPage - 1) * limit;

  return {
    blogs: sorted.slice(start, start + limit),
    pagination: {
      page: currentPage,
      limit,
      total,
      pages,
    },
  };
}

export const getBlogById = cache(async (rawId: string) => {
  const id = Number(rawId);
  if (!Number.isInteger(id) || id < 1) return null;

  try {
    const { data } = await publicApi.get<BlogResponse>(Api.blog.get(id));
    const blog = data.blog;
    if (!blog || !isPublicBlog(blog)) return null;
    return blog;
  } catch (error) {
    if (axios.isAxiosError(error) && error.response?.status === 404) {
      return null;
    }
    throw error;
  }
});
