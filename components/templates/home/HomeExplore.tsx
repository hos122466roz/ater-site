import TitlePage from "@/components/common/title/TitlePage";
import ExploreCard from "@/components/templates/explore/ExploreCard";
import { getExplorePosts } from "@/lib/explore";
import { ExplorePost } from "@/types/explore";
import Link from "next/link";

const HomeExplore = async () => {
  let posts: ExplorePost[] = [];

  try {
    posts = (await getExplorePosts({ page: 1, limit: 3 })).posts;
  } catch {
    return null;
  }

  if (posts.length === 0) return null;

  return (
    <section className="container">
      <TitlePage
        title="از نگاه شما"
        dec="عکس و ویدیوهای رضایت مشتری و لحظه‌هایی که خود کاربران ساخته‌اند"
      />

      <div className="my-8 grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
        {posts.map((post, index) => (
          <ExploreCard key={post.id} post={post} index={index} />
        ))}
      </div>

      <div className="flex justify-center">
        <Link
          href="/explore"
          className="rounded-12 border border-primary px-6 py-3 font-dana text-primary transition hover:bg-primary hover:text-bg-primary"
        >
          مشاهده گالری
        </Link>
      </div>
    </section>
  );
};

export default HomeExplore;
