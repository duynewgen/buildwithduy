import { pageMetadata } from "@/lib/page-metadata";
import { PaymentCancelThree } from "@/components/payment-cancel-three";
import { BuildExperience } from "@/components/build-experience";
import { getBuildByPath } from "@/lib/builds";

const build = getBuildByPath("payment/cancel-3")!;

export const metadata = pageMetadata({
  title: build.title,
  description: build.description,
  path: "/payment/cancel-3",
});

export default function PaymentCancelThreePage() {
  return (
    <BuildExperience
      creatorSame
      title={build.title}
      description={build.description}
      backHref="/payment"
      contentClassName="max-w-lg"
    >
      <PaymentCancelThree />
    </BuildExperience>
  );
}
