import ExplorePostView from "@/components/templates/explore/ExplorePostView";
import { exploreHref, getExplorePost } from "@/lib/explore";
import { getExplorePostForViewer } from "@/lib/explore-server";
import { pageMetadata } from "@/lib/seo";
import type { Metadata } from "next";
import { notFound } from "next/navigation";

type PageProps = {
  params: Promise<{ id: string }>;
};

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { id } = await params;
  const post = await getExplorePost(id);

  if (!post) {
    return {
      title: "پست پیدا نشد",
      robots: { index: false, follow: false },
    };
  }

  return pageMetadata({
    title: post.title,
    description: post.caption,
    path: exploreHref(post),
    image: post.cover || "/images/head/product-head.png",
    type: "article",
  });
}

const Page = async ({ params }: PageProps) => {
  const { id } = await params;
  const post = await getExplorePostForViewer(id);

  if (!post) notFound();

  return <ExplorePostView post={post} />;
};

export default Page;
