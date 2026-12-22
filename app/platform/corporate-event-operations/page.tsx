import type { Metadata } from "next";
import { FeaturePage } from "@/components/site/FeaturePage";
import { featureByPath } from "@/lib/features";
import { pageMeta } from "@/lib/seo";

const feature = featureByPath("/platform/corporate-event-operations");

export const metadata: Metadata = pageMeta(feature.title, feature.description, feature.path);

export default function Page() {
  return <FeaturePage feature={feature} />;
}
