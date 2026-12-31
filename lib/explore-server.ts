import { cache } from "react";
import axios from "axios";
import { Api } from "@/config/api";
import { axiosServer } from "@/lib/axios-server";
import { withExploreMedia } from "@/lib/explore";
import { ExplorePostResponse } from "@/types/explore";

export const getExplorePostForViewer = cache(async (rawId: string) => {
  const id = Number(rawId);
  if (!Number.isInteger(id) || id < 1) return null;

  try {
    const api = await axiosServer();
    const { data } = await api.get<ExplorePostResponse>(Api.gallery.get(id));
    return data.post ? withExploreMedia(data.post) : null;
  } catch (error) {
    if (axios.isAxiosError(error) && error.response?.status === 404) {
      return null;
    }
    throw error;
  }
});
