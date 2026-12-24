import { supabase } from "../../lib/supabase";
import PostCard from "../PostCard";
import Logo from "../Logo";
export const revalidate = 60;
export const metadata = { title: "Blog", description: "Notes on DevOps, cloud, networking and JavaScript by Malik Ahmad." };
export default async function Blog() {
  const { data: posts } = await supabase.from("posts").select("slug,title,excerpt,content").eq("published", true).order("created_at", { ascending: false });
  return (
    <main className="wrap feed">
      <div className="pub feed-head">
        <Logo size={48} />
        <div><h1>Malik's Notes</h1><p className="sub">DevOps, cloud, networking and JavaScript, explained simply.</p></div>
      </div>
      {!posts?.length && <p className="sub">No posts yet.</p>}
      {posts?.map(p => <PostCard key={p.slug} post={p} />)}
    </main>
  );
}
