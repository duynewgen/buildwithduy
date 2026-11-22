import { pageMetadata } from "@/lib/page-metadata";
import { AuthOtp } from "@/components/auth-otp";
import { BuildExperience } from "@/components/build-experience";
import { getBuildByPath } from "@/lib/builds";

const build = getBuildByPath("authentication/otp-hint")!;

export const metadata = pageMetadata({
  title: build.title,
  description: build.description,
  path: "/authentication/otp-hint",
});

export default function AuthenticationOtpHintPage() {
  return (
    <BuildExperience
      creatorSame
      title={build.title}
      description={build.description}
      backHref="/authentication"
      contentClassName="max-w-lg"
    >
      <AuthOtp />
    </BuildExperience>
  );
}
