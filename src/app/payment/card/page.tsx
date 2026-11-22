import { pageMetadata } from "@/lib/page-metadata";
import { PaymentCard } from "@/components/payment-card";
import { BuildExperience } from "@/components/build-experience";
import { getBuildByPath } from "@/lib/builds";

const build = getBuildByPath("payment/card")!;

export const metadata = pageMetadata({
  title: build.title,
  description: build.description,
  path: "/payment/card",
});

export default function PaymentCardPage() {
  return (
    <BuildExperience
      creatorSame
      title={build.title}
      description={build.description}
      backHref="/payment"
      contentClassName="max-w-lg"
    >
      <PaymentCard />
    </BuildExperience>
  );
}
