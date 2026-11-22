import { pageMetadata } from "@/lib/page-metadata";
import { PaymentCancelTwo } from "@/components/payment-cancel-two";
import { BuildExperience } from "@/components/build-experience";
import { getBuildByPath } from "@/lib/builds";

const build = getBuildByPath("payment/cancel-2")!;

export const metadata = pageMetadata({
  title: build.title,
  description: build.description,
  path: "/payment/cancel-2",
});

export default function PaymentCancelTwoPage() {
  return (
    <BuildExperience
      creatorSame
      title={build.title}
      description={build.description}
      backHref="/payment"
      contentClassName="max-w-lg"
    >
      <PaymentCancelTwo />
    </BuildExperience>
  );
}
