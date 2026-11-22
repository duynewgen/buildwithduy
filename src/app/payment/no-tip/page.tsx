import { pageMetadata } from "@/lib/page-metadata";
import { PaymentNoTip } from "@/components/payment-no-tip";
import { BuildExperience } from "@/components/build-experience";
import { getBuildByPath } from "@/lib/builds";

const build = getBuildByPath("payment/no-tip")!;

export const metadata = pageMetadata({
  title: build.title,
  description: build.description,
  path: "/payment/no-tip",
});

export default function PaymentNoTipPage() {
  return (
    <BuildExperience
      creatorSame
      title={build.title}
      description={build.description}
      backHref="/payment"
      contentClassName="max-w-lg"
    >
      <PaymentNoTip />
    </BuildExperience>
  );
}
