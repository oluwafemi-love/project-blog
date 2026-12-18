import React from "react";

import BlogSummaryCard from "@/components/BlogSummaryCard";

import styles from "./homepage.module.css";
import { getBlogPostList } from "../helpers/file-helpers.js";



async function Home() {
  const THE_BLOGS = await getBlogPostList();
  return (
    <div className={styles.wrapper}>
      <h1 className={styles.mainHeading}>Latest Content:</h1>

      {/* TODO: Iterate over the data read from the file system! */}
      {THE_BLOGS.map(({title, slug, ...delegated}) => (
        <BlogSummaryCard
          key={slug}
          slug={slug}
          title={title}
          {...delegated}
        />
      ))}

     
    </div>
  );
}

export default Home;
