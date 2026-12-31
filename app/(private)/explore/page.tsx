import ExplorePage from "@/components/templates/explore/ExplorePage";
import Pagination from "@/components/common/pagination/Pagination";
import { getExplorePosts } from "@/lib/explore";
import { pageMetadata } from "@/lib/seo";
import { ExploreMediaType } from "@/types/explore";
import { Suspense } from "react";

export const revalidate = 60;

type PageProps = {
  searchParams: Promise<{
    type?: string;
    page?: string;
  }>;
};

export const metadata = pageMetadata({
  title: "از نگاه شما",
  description:
    "گالری عکس و ویدیوهای رضایت مشتریان آتر و لحظه‌هایی که خود کاربران ساخته‌اند.",
  path: "/explore",
  image: "/images/head/product-head.png",
});

const Page = async ({ searchParams }: PageProps) => {
  const params = await searchParams;
  const type =
    params.type === "image" || params.type === "video"
      ? (params.type as ExploreMediaType)
      : undefined;
  const page = Math.max(Number(params.page) || 1, 1);
  const limit = 12;

  let posts: Awaited<ReturnType<typeof getExplorePosts>>["posts"] = [];
  let pagination = { page, limit, total: 0, totalPages: 1 };
  let error = false;

  try {
    const data = await getExplorePosts({ page, limit, type });
    posts = data.posts;
    pagination = data.pagination;
  } catch {
    error = true;
  }

  return (
    <>
      <ExplorePage posts={posts} filter={type ?? "all"} error={error} />
      {!error ? (
        <div className="container pb-10">
          <Suspense>
            <Pagination
              totalCount={pagination.total}
              count={pagination.limit}
              currentPage={pagination.page}
            />
          </Suspense>
        </div>
      ) : null}
    </>
  );
};

export default Page;
