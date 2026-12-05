import Link from "next/link";
import { BirthdayAngryCakeDemo } from "@/components/birthday-angry-cake-demo";
import { BirthdayBounceDemo } from "@/components/birthday-bounce-demo";
import { BirthdayClickDemo } from "@/components/birthday-click-demo";
import { BirthdayClickTwoDemo } from "@/components/birthday-click-two-demo";
import { BirthdayLotteryDemo } from "@/components/birthday-lottery-demo";
import { BirthdayMathDemo } from "@/components/birthday-math-demo";
import { BirthdayPlinkoDemo } from "@/components/birthday-plinko-demo";
import { BirthdayWheelDemo } from "@/components/birthday-wheel-demo";
import { BirthdayMorseDemo } from "@/components/birthday-morse-demo";
import { BirthdayBinaryDemo } from "@/components/birthday-binary-demo";
import { BirthdayChemistryDemo } from "@/components/birthday-chemistry-demo";
import { BirthdayChineseDemo } from "@/components/birthday-chinese-demo";
import { BirthdayArabicDemo } from "@/components/birthday-arabic-demo";
import { BirthdayRandomOrdersDemo } from "@/components/birthday-random-orders-demo";
import { BirthdayRomanDemo } from "@/components/birthday-roman-demo";
import { BirthdaySliderDemo } from "@/components/birthday-slider-demo";
import { BirthdayVibesDemo } from "@/components/birthday-vibes-demo";
import { BirthdayWordsDemo } from "@/components/birthday-words-demo";
import { PaymentApplePayDemo } from "@/components/payment-apple-pay-demo";
import { PaymentCancelDemo } from "@/components/payment-cancel-demo";
import { PaymentCancelTwoDemo } from "@/components/payment-cancel-two-demo";
import { PaymentCancelThreeDemo } from "@/components/payment-cancel-three-demo";
import { PaymentCardDemo } from "@/components/payment-card-demo";
import { PaymentNoTipDemo } from "@/components/payment-no-tip-demo";
import { PaymentSplitDemo } from "@/components/payment-split-demo";
import { PasswordTwoFactorDemo } from "@/components/password-two-factor-demo";
import { PasswordTwoFactorTwoDemo } from "@/components/password-two-factor-two-demo";
import { PasswordTwoFactorThreeDemo } from "@/components/password-two-factor-three-demo";
import { AuthOtpDemo } from "@/components/auth-otp-demo";
import { AuthOtpTwoDemo } from "@/components/auth-otp-two-demo";
import { AuthFallingNumbersDemo } from "@/components/auth-falling-numbers-demo";
import { AuthSnakeDemo } from "@/components/auth-snake-demo";
import { AuthPayToProveDemo } from "@/components/auth-pay-to-prove-demo";
import { AuthFishingDemo } from "@/components/auth-fishing-demo";
import { OtherUrlShortenerDemo } from "@/components/other-url-shortener-demo";
import { OtherFileCompressorDemo } from "@/components/other-file-compressor-demo";
import { OtherFileCompressorTwoDemo } from "@/components/other-file-compressor-two-demo";
import { OtherAiChipDemo } from "@/components/other-ai-chip-demo";
import { OtherGoogleAiDemo } from "@/components/other-google-ai-demo";
import { OtherGoogleAiTwoDemo } from "@/components/other-google-ai-two-demo";
import { OtherAsianDemo } from "@/components/other-asian-demo";
import { OtherOnlyfansDemo } from "@/components/other-onlyfans-demo";
import { OtherFileUnzipDemo } from "@/components/other-file-unzip-demo";
import { OtherMcdonaldsJobApplicationDemo } from "@/components/other-mcdonalds-job-application-demo";
import { OtherIngredientAnalysisDemo } from "@/components/other-ingredient-analysis-demo";
import { OtherBackendDemo } from "@/components/other-backend-demo";
import { OtherAsianParentsTranslatorDemo } from "@/components/other-asian-parents-translator-demo";
import { OtherTimerDemo } from "@/components/other-timer-demo";
import type { Build } from "@/lib/builds";
import { buildHref } from "@/lib/builds";

function BuildDemo({ path }: { path: string }) {
  const id = path.replace(/^form[12]\//, "form/");
  if (id === "form/slider") {
    return <BirthdaySliderDemo />;
  }
  if (id === "form/angry-cake") {
    return <BirthdayAngryCakeDemo />;
  }
  if (id === "form/lottery") {
    return <BirthdayLotteryDemo />;
  }
  if (id === "form/words") {
    return <BirthdayWordsDemo />;
  }
  if (id === "form/roman") {
    return <BirthdayRomanDemo />;
  }
  if (id === "form/vibes") {
    return <BirthdayVibesDemo />;
  }
  if (id === "form/arabic") {
    return <BirthdayArabicDemo />;
  }
  if (id === "form/chinese") {
    return <BirthdayChineseDemo />;
  }
  if (id === "form/chemistry") {
    return <BirthdayChemistryDemo />;
  }
  if (id === "form/binary") {
    return <BirthdayBinaryDemo />;
  }
  if (id === "form/morse") {
    return <BirthdayMorseDemo />;
  }
  if (id === "form/random-orders") {
    return <BirthdayRandomOrdersDemo />;
  }
  if (id === "form/wheel-of-fortune") {
    return <BirthdayWheelDemo />;
  }
  if (id === "form/bounce") {
    return <BirthdayBounceDemo />;
  }
  if (id === "form/click") {
    return <BirthdayClickDemo />;
  }
  if (id === "form/click-2") {
    return <BirthdayClickTwoDemo />;
  }
  if (id === "form/drop-the-cake") {
    return <BirthdayPlinkoDemo />;
  }
  if (id === "form/math") {
    return <BirthdayMathDemo />;
  }
  if (path === "payment/apple-pay") {
    return <PaymentApplePayDemo />;
  }
  if (path === "payment/no-tip") {
    return <PaymentNoTipDemo />;
  }
  if (path === "payment/card") {
    return <PaymentCardDemo />;
  }
  if (path === "payment/cancel") {
    return <PaymentCancelDemo />;
  }
  if (path === "payment/cancel-2") {
    return <PaymentCancelTwoDemo />;
  }
  if (path === "payment/cancel-3") {
    return <PaymentCancelThreeDemo />;
  }
  if (path === "payment/split") {
    return <PaymentSplitDemo />;
  }
  if (path === "authentication/two-factor") {
    return <PasswordTwoFactorDemo />;
  }
  if (path === "authentication/two-factor-2") {
    return <PasswordTwoFactorTwoDemo />;
  }
  if (path === "authentication/two-factor-3") {
    return <PasswordTwoFactorThreeDemo />;
  }
  if (path === "authentication/otp-hint") {
    return <AuthOtpDemo />;
  }
  if (path === "authentication/rotary-phone") {
    return <AuthOtpTwoDemo />;
  }
  if (path === "authentication/falling-numbers") {
    return <AuthFallingNumbersDemo />;
  }
  if (path === "authentication/snake") {
    return <AuthSnakeDemo />;
  }
  if (path === "authentication/pay-to-prove") {
    return <AuthPayToProveDemo />;
  }
  if (path === "authentication/fishing") {
    return <AuthFishingDemo />;
  }
  if (path === "other/url-shortener") {
    return <OtherUrlShortenerDemo />;
  }
  if (path === "other/file-compressor") {
    return <OtherFileCompressorDemo />;
  }
  if (path === "other/file-compressor-2") {
    return <OtherFileCompressorTwoDemo />;
  }
  if (path === "other/ai-chip") {
    return <OtherAiChipDemo />;
  }
  if (path === "other/google-ai-name") {
    return <OtherGoogleAiDemo />;
  }
  if (path === "other/google-ai-name-2") {
    return <OtherGoogleAiTwoDemo />;
  }
  if (path === "other/asian") {
    return <OtherAsianDemo />;
  }
  if (path === "other/onlyfans") {
    return <OtherOnlyfansDemo />;
  }
  if (path === "other/file-unzip") {
    return <OtherFileUnzipDemo />;
  }
  if (path === "other/mcdonalds-job-application") {
    return <OtherMcdonaldsJobApplicationDemo />;
  }
  if (path === "other/ingredient-analysis") {
    return <OtherIngredientAnalysisDemo />;
  }
  if (path === "other/backend") {
    return <OtherBackendDemo />;
  }
  if (path === "other/asian-parents-translator") {
    return <OtherAsianParentsTranslatorDemo />;
  }
  if (path === "other/timer") {
    return <OtherTimerDemo />;
  }

  return (
    <div className="flex h-full w-full items-center justify-center bg-zinc-50">
      <span className="text-sm text-zinc-400">preview</span>
    </div>
  );
}

type BuildShortcutProps = {
  build: Build;
};

export function BuildShortcut({ build }: BuildShortcutProps) {
  return (
    <Link
      href={buildHref(build)}
      className="group flex h-full w-full max-w-56 cursor-pointer flex-col overflow-hidden rounded-2xl border border-zinc-200 bg-white transition duration-200 ease-out hover:-translate-y-1 hover:border-zinc-900 hover:shadow-md"
    >
      <div className="aspect-square w-full shrink-0 overflow-hidden border-b border-zinc-200">
        <BuildDemo path={build.path} />
      </div>
      <div className="flex flex-1 flex-col px-3 py-3 text-left">
        <h2 className="font-display text-xl tracking-tight text-zinc-900">
          {build.title}
        </h2>
        <p className="mt-1 text-sm text-zinc-600 sm:text-md">
          {build.description}
        </p>
      </div>
    </Link>
  );
}
