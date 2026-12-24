import Link from "next/link";
import Bookmark from "./Bookmark";
import Logo from "./Logo";
import { preview, readTime, cover } from "../lib/posts";
export default function PostCard({ post }) {
  return (
    <div className="pc-wrap">
      <div className="pc-head"><Logo size={26} /><b>Malik Ahmad</b><small>· {readTime(post.content)} min read</small></div>
      <article className="pc">
        <div className="pc-cover" style={{ background: cover(post.slug) }} />
        <div className="pc-shade" />
        <div className="pc-body">
          <div className="pc-pub"><Logo size={22} />Malik's Notes</div>
          <h2><Link href={`/blog/${post.slug}`}>{post.title}</Link></h2>
          <p className="pc-dek">{post.excerpt}</p>
          <p className="pc-peek">{preview(post.content, 170)}</p>
        </div>
        <Bookmark slug={post.slug} />
      </article>
    </div>
  );
}
