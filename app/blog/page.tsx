import connectDB from "@/app/lib/db";
import Blog from "@/app/lib/models/Blog";
import Link from "next/link";
import Image from "next/image";
import { 
  Search, 
  Calendar, 
  Clock, 
  ArrowRight, 
  Sparkles, 
  CheckCircle2, 
  BookOpen,
  ArrowUpRight
} from "lucide-react";
import { Metadata } from "next";

import BlogCTA from "./_components/BlogCTA";

export const revalidate = 3600;

export const metadata: Metadata = {
  title: "Singh Dental Care Blogs | Expert Oral Health & Treatment Guides",
  description: "Official Singh Dental Care blogs: explore expert dental insights, oral health care tips, pain-free treatments, and clinical advice from certified dental specialists.",
  keywords: [
    "singh dental care blogs",
    "singh dental care blog",
    "singh dental care",
    "singh dental clinic blog",
    "dr bikramjeet singh dental blog",
    "dental care blogs",
    "oral hygiene tips",
    "dental treatment guides",
  ],
  alternates: {
    canonical: "https://www.singhdentalcare.in/blog",
  },
  openGraph: {
    title: "Singh Dental Care Blogs | Expert Oral Health & Treatment Guides",
    description: "Official Singh Dental Care blogs: explore expert dental insights, oral health care tips, and clinical guides from certified dental specialists.",
    url: "https://www.singhdentalcare.in/blog",
    siteName: "Singh Dental Care",
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: "https://res.cloudinary.com/ddrhe6ojc/image/upload/v1783944660/qgrmieqtkpqombmojegj.webp",
        width: 1200,
        height: 630,
        alt: "Singh Dental Care Blogs",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Singh Dental Care Blogs | Expert Oral Health & Treatment Guides",
    description: "Official Singh Dental Care blogs: explore expert dental insights, oral health care tips, and clinical advice.",
    images: ["https://res.cloudinary.com/ddrhe6ojc/image/upload/v1783944660/qgrmieqtkpqombmojegj.webp"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

function getAuthorInitials(author: string = "Singh Dental Care"): string {
  if (!author) return "SD";
  const clean = author.replace(/^Dr\.?\s*/i, "").trim();
  const parts = clean.split(/\s+/).filter(Boolean);
  if (parts.length >= 2) {
    return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
  }
  return clean.slice(0, 2).toUpperCase() || "SD";
}

function getReadingTime(text: string = ""): number {
  const words = text.trim().split(/\s+/).filter(Boolean).length;
  const estimatedWords = Math.max(500, words * 8);
  return Math.max(3, Math.min(7, Math.ceil(estimatedWords / 200)));
}

function formatDate(date: string | Date): string {
  try {
    const d = new Date(date);
    return d.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  } catch {
    return "";
  }
}

async function getBlogs(search?: string, page: number = 1) {
  await connectDB();
  const limit = 10;
  const skip = (page - 1) * limit;

  let query: any = {};
  if (search) {
    query.$or = [
      { title: { $regex: search, $options: "i" } },
      { excerpt: { $regex: search, $options: "i" } },
      { tags: { $in: [new RegExp(search, "i")] } }
    ];
  }

  const total = await Blog.countDocuments(query);
  const blogs = await Blog.find(query)
    .sort({ createdAt: -1 })
    .skip(skip)
    .limit(limit)
    .select("title slug excerpt coverImage coverImageAlt author authorCredentials authorSpecialty tags createdAt");

  return {
    blogs: JSON.parse(JSON.stringify(blogs)),
    pagination: {
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit)
    }
  };
}

export default async function BlogListingPage({
  searchParams,
}: {
  searchParams: Promise<{ search?: string; page?: string }>;
}) {
  const resolvedParams = await searchParams;
  const query = resolvedParams.search || "";
  const page = parseInt(resolvedParams.page || "1", 10) || 1;
  const { blogs, pagination } = await getBlogs(query, page);

  const isFirstPageWithoutSearch = !query && page === 1 && blogs.length > 0;
  const featuredPost = isFirstPageWithoutSearch ? blogs[0] : null;
  const gridPosts = isFirstPageWithoutSearch ? blogs.slice(1) : blogs;

  return (
    <main className="min-h-screen bg-[#fafafc]">
      {/* Structured Data Schema for SEO */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Blog",
            "@id": "https://www.singhdentalcare.in/blog#blog",
            "name": "Singh Dental Care Blogs",
            "headline": "Singh Dental Care Blogs | Expert Oral Health & Dental Guides",
            "description": "Official Singh Dental Care blogs: explore expert dental insights, oral health care tips, pain-free treatments, and clinical advice from certified dental specialists.",
            "url": "https://www.singhdentalcare.in/blog",
            "inLanguage": "en-IN",
            "publisher": {
              "@type": "Dentist",
              "name": "Singh Dental Care",
              "url": "https://www.singhdentalcare.in",
              "logo": {
                "@type": "ImageObject",
                "url": "https://res.cloudinary.com/dkh75izoh/image/upload/v1777103371/with_less_space_krwfd4.png"
              }
            }
          })
        }}
      />

      {/* Hero Section */}
      <section className="pt-28 pb-12 sm:pt-32 sm:pb-16 bg-white border-b border-slate-200/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">

          <div className="inline-flex items-center gap-2 px-3.5 py-1  text-[#006A7F] text-xs font-bold uppercase tracking-wider mb-5">
            <span>Singh Dental Care Blogs</span>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-slate-900 tracking-tight leading-[1.08] mb-6">
            Insights for a healthier, <br className="hidden sm:inline" />
            <span className="text-[#006A7F]">confident smile.</span>
          </h1>

          <p className="text-base sm:text-lg lg:text-xl text-slate-600 max-w-2xl mx-auto mb-10 leading-relaxed font-normal">
            Clinically verified articles, preventative oral hygiene tips, and modern dental treatments from experienced dental surgeons at Singh Dental Care.
          </p>
          
          {/* Search Bar */}
          <form action="/blog" className="max-w-2xl mx-auto relative group">
            <Search className="absolute left-5 sm:left-6 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400 group-focus-within:text-[#006A7F] transition-colors" />
            <input 
              id="blog-search-input"
              aria-label="Search blog posts"
              type="text" 
              name="search" 
              defaultValue={query}
              placeholder="Search topics, treatments, oral hygiene tips..." 
              className="w-full pl-14 sm:pl-16 pr-28 py-4 sm:py-4.5 rounded-full bg-slate-50 hover:bg-slate-100/80 focus:bg-white border border-slate-300 focus:border-[#006A7F] outline-none focus:ring-4 focus:ring-[#006A7F]/15 transition-all text-slate-800 placeholder-slate-400 text-sm sm:text-base shadow-xs"
            />
            <button 
              type="submit"
              className="absolute right-2.5 top-1/2 -translate-y-1/2 px-5 py-2 rounded-full bg-[#006A7F] hover:bg-[#005466] text-white text-xs sm:text-sm font-semibold transition-colors shadow-xs cursor-pointer"
            >
              Search
            </button>
          </form>
        </div>
      </section>

      {/* Main Content Area */}
      <section className="py-12 sm:py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 xl:px-10">
          
          {/* Active Search Query Header */}
          {query && (
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-10 p-5 rounded-2xl bg-white border border-slate-200/80 shadow-xs">
              <div className="flex items-center gap-3.5">
                <div className="w-10 h-10 rounded-xl bg-[#006A7F]/10 border border-[#006A7F]/20 flex items-center justify-center text-[#006A7F] shrink-0">
                  <Search className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="text-base sm:text-lg font-bold text-slate-900">
                    Results for &ldquo;{query}&rdquo;
                  </h2>
                  <p className="text-xs text-slate-500">
                    Found {pagination.total} matching article{pagination.total === 1 ? "" : "s"}
                  </p>
                </div>
              </div>
              <Link
                href="/blog"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#006A7F] hover:text-[#005466] bg-slate-50 hover:bg-slate-100 px-4 py-2 rounded-full border border-slate-200 transition-colors w-fit"
              >
                Clear filter
              </Link>
            </div>
          )}

          {/* Featured Post (Only on Page 1 when not searching) */}
          {featuredPost && (
            <div className="mb-14 lg:mb-16">
              <div className="flex items-center gap-2 mb-4 text-xs font-bold uppercase tracking-wider text-[#006A7F]">
                <span>Latest Post</span>
              </div>

              <Link
                href={`/blog/${featuredPost.slug}`}
                className="group relative block bg-white rounded-3xl border border-slate-200/80 shadow-[0_2px_16px_rgba(0,0,0,0.04)] hover:shadow-[0_20px_48px_-12px_rgba(0,106,127,0.18)] hover:border-[#006A7F]/30 transition-all duration-300 overflow-hidden"
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 min-h-[400px]">
                  {/* Featured Image */}
                  <div className="lg:col-span-7 relative min-h-[260px] sm:min-h-[340px] lg:min-h-[420px] overflow-hidden bg-slate-100">
                    <Image
                      src={featuredPost.coverImage}
                      alt={featuredPost.title}
                      fill
                      priority
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                      unoptimized
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent lg:hidden" />
                  </div>

                  {/* Featured Content */}
                  <div className="lg:col-span-5 p-6 sm:p-8 lg:p-10 flex flex-col justify-between bg-white">
                    <div>
                      <div className="flex flex-wrap items-center gap-2.5 text-xs font-medium text-slate-400 mb-3.5">
                        <span className="inline-flex items-center gap-1.5 text-slate-500">
                          <Calendar className="w-3.5 h-3.5 text-slate-400" />
                          {formatDate(featuredPost.createdAt)}
                        </span>
                        <span>•</span>
                        <span className="inline-flex items-center gap-1.5 text-slate-500">
                          <Clock className="w-3.5 h-3.5 text-slate-400" />
                          {getReadingTime(featuredPost.excerpt)} min read
                        </span>
                      </div>

                      <h2 className="text-2xl sm:text-3xl lg:text-[26px] xl:text-[30px] font-bold text-slate-900 tracking-tight leading-[1.24] group-hover:text-[#006A7F] transition-colors mb-3.5 line-clamp-3">
                        {featuredPost.title}
                      </h2>

                      <p className="text-slate-600 text-sm sm:text-base leading-relaxed line-clamp-3 lg:line-clamp-4 mb-6">
                        {featuredPost.excerpt}
                      </p>
                    </div>

                    <div className="pt-5 border-t border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-[#006A7F]/10 border border-[#006A7F]/20 flex items-center justify-center text-xs font-bold text-[#006A7F] shrink-0 shadow-2xs">
                          {getAuthorInitials(featuredPost.author)}
                        </div>
                        <div>
                          <p className="text-xs sm:text-sm font-bold text-slate-800 leading-tight">
                            {featuredPost.author}
                          </p>
                          <p className="text-[11px] text-slate-500 flex items-center gap-1 mt-0.5">
                            <CheckCircle2 className="w-3 h-3 text-[#006A7F] shrink-0" />
                            <span>{featuredPost.authorSpecialty || "Verified Dental Surgeon"}</span>
                          </p>
                        </div>
                      </div>

                      <span className="inline-flex items-center justify-center gap-1.5 px-4.5 py-2 rounded-full bg-[#006A7F] text-white text-xs sm:text-sm font-semibold group-hover:bg-[#005466] transition-all shadow-xs group-hover:shadow-sm shrink-0">
                        Read Guide
                        <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                      </span>
                    </div>
                  </div>
                </div>
              </Link>
            </div>
          )}

          {/* Section Divider & Title (when featured post exists) */}
          {featuredPost && gridPosts.length > 0 && (
            <div className="flex items-center justify-between mb-8 pb-3 border-b border-slate-200/80">
              <div>
                <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-900">
                  Latest Clinical Guides & Articles
                </h2>
                <p className="text-slate-500 text-xs sm:text-sm mt-0.5">
                  Verified oral healthcare tips written by our clinic specialists
                </p>
              </div>
              <span className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-100 text-slate-600 text-xs font-semibold">
                <BookOpen className="w-3.5 h-3.5 text-[#006A7F]" />
                {pagination.total} Total Articles
              </span>
            </div>
          )}

          {/* Blog Grid */}
          {gridPosts.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7 lg:gap-8">
              {gridPosts.map((post: any) => {
                const readingTime = getReadingTime(post.excerpt);
                const formattedDate = formatDate(post.createdAt);
                const authorInitial = getAuthorInitials(post.author);

                return (
                  <Link 
                    key={post._id} 
                    href={`/blog/${post.slug}`}
                    className="group flex flex-col bg-white rounded-2xl border border-slate-200/80 hover:border-[#006A7F]/40 shadow-[0_2px_12px_rgba(0,0,0,0.03)] hover:shadow-[0_18px_36px_-12px_rgba(0,106,127,0.18)] transition-all duration-300 hover:-translate-y-1.5 overflow-hidden"
                  >
                    {/* Image Area */}
                    <div className="relative aspect-[16/10] overflow-hidden bg-slate-100">
                      <Image 
                        src={post.coverImage} 
                        alt={post.title} 
                        fill 
                        className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                        unoptimized
                      />
                    </div>

                    {/* Content Area */}
                    <div className="p-6 sm:p-7 flex flex-col flex-1">
                      {/* Meta Information */}
                      <div className="flex items-center gap-2 text-xs font-medium text-slate-400 mb-3">
                        <span className="inline-flex items-center gap-1.5 text-slate-500">
                          <Calendar className="w-3.5 h-3.5 text-slate-400" />
                          {formattedDate}
                        </span>
                        <span>•</span>
                        <span className="inline-flex items-center gap-1 text-slate-500">
                          <Clock className="w-3.5 h-3.5 text-slate-400" />
                          {readingTime} min read
                        </span>
                      </div>

                      {/* Title */}
                      <h3 className="text-lg lg:text-[19px] font-bold text-slate-900 group-hover:text-[#006A7F] transition-colors leading-snug tracking-tight line-clamp-2 mb-2.5">
                        {post.title}
                      </h3>

                      {/* Excerpt */}
                      <p className="text-slate-600 text-sm leading-relaxed line-clamp-3 mb-6 flex-1 font-normal">
                        {post.excerpt}
                      </p>

                      {/* Card Footer */}
                      <div className="pt-4 border-t border-slate-100 flex items-center justify-between mt-auto">
                        <div className="flex items-center gap-2.5 min-w-0">
                          <div className="w-7 h-7 rounded-full bg-[#006A7F]/10 border border-[#006A7F]/20 flex items-center justify-center text-[11px] font-bold text-[#006A7F] shrink-0">
                            {authorInitial}
                          </div>
                          <div className="truncate">
                            <p className="text-xs font-semibold text-slate-800 truncate">
                              {post.author || "Singh Dental Care"}
                            </p>
                            <p className="text-[11px] text-slate-400 truncate">
                              {post.authorSpecialty || "Dental Specialist"}
                            </p>
                          </div>
                        </div>

                        <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#006A7F] group-hover:text-[#005466] transition-colors shrink-0 ml-3">
                          Read Guide
                          <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                        </span>
                      </div>
                    </div>
                  </Link>
                );
              })}
            </div>
          ) : (
            <div className="text-center py-20 px-6 bg-white rounded-3xl border border-dashed border-slate-300 max-w-xl mx-auto shadow-2xs">
              <div className="w-14 h-14 rounded-2xl bg-slate-50 border border-slate-200 flex items-center justify-center mx-auto mb-4 text-slate-400">
                <Search className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-bold text-slate-800 mb-2">No articles found</h3>
              <p className="text-slate-500 text-sm max-w-sm mx-auto mb-6">
                We couldn&apos;t find any articles matching &ldquo;{query}&rdquo;. Try another search keyword or explore our core treatments.
              </p>
              <Link 
                href="/blog" 
                className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#006A7F] text-white text-sm font-semibold hover:bg-[#005466] transition-colors shadow-xs cursor-pointer"
              >
                Browse all articles
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          )}

          {/* Pagination */}
          {pagination.totalPages > 1 && (
            <div className="flex justify-center items-center gap-4 mt-16">
              <Link 
                href={`/blog?page=${pagination.page - 1}${query ? `&search=${encodeURIComponent(query)}` : ''}`}
                className={`px-5 py-2.5 rounded-full border border-slate-300 bg-white text-sm font-semibold text-slate-700 shadow-2xs transition-all ${
                  pagination.page === 1 ? 'pointer-events-none opacity-40' : 'hover:bg-slate-50 hover:border-[#006A7F]/40'
                }`}
              >
                Previous
              </Link>
              <span className="text-sm font-medium text-slate-600 px-3">
                Page <span className="font-bold text-[#006A7F]">{pagination.page}</span> of {pagination.totalPages}
              </span>
              <Link 
                href={`/blog?page=${pagination.page + 1}${query ? `&search=${encodeURIComponent(query)}` : ''}`}
                className={`px-5 py-2.5 rounded-full border border-slate-300 bg-white text-sm font-semibold text-slate-700 shadow-2xs transition-all ${
                  pagination.page === pagination.totalPages ? 'pointer-events-none opacity-40' : 'hover:bg-slate-50 hover:border-[#006A7F]/40'
                }`}
              >
                Next
              </Link>
            </div>
          )}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 sm:py-28 bg-[#006A7F] text-white overflow-hidden relative">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#0088A3] opacity-30 blur-[130px] -translate-y-1/2 translate-x-1/2 rounded-full pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-[450px] h-[450px] bg-[#005263] opacity-40 blur-[120px] translate-y-1/2 -translate-x-1/2 rounded-full pointer-events-none" />
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight mb-6">
            Ready for a healthier, brighter smile?
          </h2>
          <p className="text-white/90 max-w-2xl mx-auto mb-10 text-base sm:text-lg leading-relaxed font-normal">
            Whether it&apos;s a routine preventive checkup, pain-free dental implants, or a customized smile makeover, our super-specialty dental doctors are here for you.
          </p>
          <BlogCTA />
        </div>
      </section>
    </main>
  );
}
