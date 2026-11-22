import { pageMetadata } from "@/lib/page-metadata";
import { PaymentApplePay } from "@/components/payment-apple-pay";
import { BuildExperience } from "@/components/build-experience";
import { getBuildByPath } from "@/lib/builds";

const build = getBuildByPath("payment/apple-pay")!;

export const metadata = pageMetadata({
  title: build.title,
  description: build.description,
  path: "/payment/apple-pay",
});

export default function PaymentApplePayPage() {
  return (
    <BuildExperience
      creatorSame
      title={build.title}
      description={build.description}
      backHref="/payment"
      contentClassName="max-w-lg"
    >
      <PaymentApplePay />
    </BuildExperience>
  );
}
