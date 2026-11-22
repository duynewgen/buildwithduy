import { pageMetadata } from "@/lib/page-metadata";
import { PaymentCancel } from "@/components/payment-cancel";
import { BuildExperience } from "@/components/build-experience";
import { getBuildByPath } from "@/lib/builds";

const build = getBuildByPath("payment/cancel")!;

export const metadata = pageMetadata({
  title: build.title,
  description: build.description,
  path: "/payment/cancel",
});

export default function PaymentCancelPage() {
  return (
    <BuildExperience
      creatorSame
      title={build.title}
      description={build.description}
      backHref="/payment"
      contentClassName="max-w-lg"
    >
      <PaymentCancel />
    </BuildExperience>
  );
}
