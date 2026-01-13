import type { Metadata } from "next";
import BaseHomeView from "@/views/home";

export const metadata: Metadata = {
  title: "Pubky Social App",
  description: "A decentralized social network built on modern web standards",
};

export default function HomePage() {
  return <BaseHomeView />;
}
