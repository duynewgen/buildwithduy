import { pageMetadata } from "@/lib/page-metadata";
import { PaymentSplit } from "@/components/payment-split";
import { BuildExperience } from "@/components/build-experience";
import { getBuildByPath } from "@/lib/builds";

const build = getBuildByPath("payment/split")!;

export const metadata = pageMetadata({
  title: build.title,
  description: build.description,
  path: "/payment/split",
});

export default function PaymentSplitPage() {
  return (
    <BuildExperience
      creatorSame
      title={build.title}
      description={build.description}
      backHref="/payment"
      contentClassName="max-w-lg"
    >
      <PaymentSplit />
    </BuildExperience>
  );
}
