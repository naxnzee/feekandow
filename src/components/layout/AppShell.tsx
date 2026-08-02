"use client";

import { useEffect, useState } from "react";
import LoadingScreen from "../ui/LoadingScreen";
import ScrollProgress from "../ui/ScrollProgress";

export default function AppShell({
  children,
}: {
  children: React.ReactNode;
}) {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1200);

    return () => clearTimeout(timer);
  }, []);

  return (
  <>
    <LoadingScreen loading={loading} />
    <ScrollProgress />
    {!loading && children}
  </>
);
}