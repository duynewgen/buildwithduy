import { pageMetadata } from "@/lib/page-metadata";
import { AuthPayToProve } from "@/components/auth-pay-to-prove";
import { BuildExperience } from "@/components/build-experience";
import { getBuildByPath } from "@/lib/builds";

const build = getBuildByPath("authentication/pay-to-prove")!;

export const metadata = pageMetadata({
  title: build.title,
  description: build.description,
  path: "/authentication/pay-to-prove",
});

export default function AuthenticationPayToProvePage() {
  return (
    <BuildExperience
      creatorSame
      title={build.title}
      description={build.description}
      backHref="/authentication"
      contentClassName="max-w-lg"
    >
      <AuthPayToProve />
    </BuildExperience>
  );
}
