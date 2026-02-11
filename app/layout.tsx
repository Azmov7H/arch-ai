import type { Metadata } from "next";

import "./globals.css";


export const metadata: Metadata = {
  title: "Arch AI",
  description: "Arch AI is a knowledge graph management system built on top of Next.js and Neo4j. It provides an intuitive interface for creating, managing, and visualizing knowledge graphs, making it easier to organize and understand complex information.",
  keywords:[
    "knowledge graph",
    "graph database",
    "neo4j",
    "next.js",
    "data visualization",
    "information management",
    "semantic web",
    "linked data",
    "ontology management",
    "data integration",
    "data analysis"
  ],
  auther:"Ali Nagy",
  
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={` antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
