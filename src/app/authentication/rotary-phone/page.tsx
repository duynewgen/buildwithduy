import { pageMetadata } from "@/lib/page-metadata";
import { AuthOtpTwo } from "@/components/auth-otp-two";
import { BuildExperience } from "@/components/build-experience";
import { getBuildByPath } from "@/lib/builds";

const build = getBuildByPath("authentication/rotary-phone")!;

export const metadata = pageMetadata({
  title: build.title,
  description: build.description,
  path: "/authentication/rotary-phone",
});

export default function AuthenticationRotaryPhonePage() {
  return (
    <BuildExperience
      creatorSame
      title={build.title}
      description={build.description}
      backHref="/authentication"
      contentClassName="max-w-lg"
    >
      <AuthOtpTwo />
    </BuildExperience>
  );
}
