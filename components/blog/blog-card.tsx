import Link from "next/link";
import Image from "next/image";
import { Calendar, Clock } from "lucide-react";
import { BlogPost } from "@/types";

export function BlogCard({ post }: { post: BlogPost }) {
  return (
    <Link
      href={`/blog/${post.slug}`}
      className="group block overflow-hidden rounded-2xl border border-secondary-100 bg-white transition-shadow hover:shadow-xl dark:border-secondary-800 dark:bg-secondary-900"
    >
      <div className="relative aspect-[16/10] overflow-hidden">
        <Image
          src={post.coverImage}
          alt={post.title}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-105"
          sizes="(max-width: 768px) 100vw, 33vw"
        />
        <span className="absolute left-4 top-4 rounded-full bg-primary-600 px-3 py-1 text-xs font-semibold text-white">
          {post.category}
        </span>
      </div>
      <div className="p-6">
        <h3 className="font-heading text-lg font-bold text-secondary-900 dark:text-white">
          {post.title}
        </h3>
        <p className="mt-2 line-clamp-2 text-sm text-secondary-600 dark:text-secondary-300">
          {post.excerpt}
        </p>
        <div className="mt-4 flex items-center gap-4 text-xs text-secondary-500 dark:text-secondary-400">
          <span className="flex items-center gap-1">
            <Calendar className="h-3.5 w-3.5" />
            {new Date(post.publishedAt).toLocaleDateString("en-IN", {
              day: "numeric",
              month: "short",
              year: "numeric",
            })}
          </span>
          <span className="flex items-center gap-1">
            <Clock className="h-3.5 w-3.5" />
            {post.readTime}
          </span>
        </div>
      </div>
    </Link>
  );
}
