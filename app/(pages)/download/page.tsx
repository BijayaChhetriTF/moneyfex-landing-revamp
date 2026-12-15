import type { Metadata } from "next";

import { AppDownload } from "@/components/download/app-download";

export const metadata: Metadata = {
  title: "Download the MoneyFex App",
  description:
    "Download the MoneyFex app for Android or iOS and manage your international money transfers securely.",
};

export default function DownloadPage() {
  return <AppDownload />;
}
