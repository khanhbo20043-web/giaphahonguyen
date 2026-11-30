import type { Metadata } from "next";
import Link from "next/link";
import { EmptyState } from "@/components/EmptyState";
import { PageHeader } from "@/components/PageHeader";
import styles from "@/components/Library.module.css";
import data from "../../../data/tri-thuc-nhan-sinh.json";

export const metadata: Metadata = { title: "Tri thức nhân sinh" };

interface Post {
  id: string;
  title: string;
  date?: string;
  author?: string;
  summary?: string;
  paragraphs: string[];
}

const posts = data.posts as Post[];

export default function KnowledgePage() {
  return (
    <div className="container page">
      <PageHeader
        eyebrow="Thư viện"
        title="Tri thức nhân sinh"
        description="Những bài viết, lời hay ý đẹp và kinh nghiệm sống được con cháu sưu tầm, chia sẻ cho nhau."
      />

      {posts.length === 0 ? (
        <EmptyState
          title="Chưa có bài viết nào"
          actions={
            <Link className="btn btn-primary" href="/bo-sung">
              Gửi bài viết
            </Link>
          }
        >
          Mục này dành cho những bài viết về đạo lý, gia phong, kinh nghiệm sống mà con cháu muốn lưu lại cho nhau. Ai có bài
          muốn chia sẻ, xin gửi về người quản lý trang.
        </EmptyState>
      ) : (
        <section className={styles.section}>
          {posts.length > 1 && (
            <ol className={styles.toc} aria-label="Danh sách bài viết">
              {posts.map((p) => (
                <li key={p.id}>
                  <a href={`#${p.id}`}>{p.title}</a>
                  {p.date && <span className="muted small"> · {p.date}</span>}
                </li>
              ))}
            </ol>
          )}
          {posts.map((p) => (
            <article key={p.id} id={p.id} className={styles.article}>
              <h2>{p.title}</h2>
              {(p.date || p.author) && <p className={styles.meta}>{[p.date, p.author].filter(Boolean).join(" · ")}</p>}
              {p.summary && (
                <p>
                  <i>{p.summary}</i>
                </p>
              )}
              {p.paragraphs.map((para, i) => (
                <p key={i}>{para}</p>
              ))}
            </article>
          ))}
        </section>
      )}
    </div>
  );
}
