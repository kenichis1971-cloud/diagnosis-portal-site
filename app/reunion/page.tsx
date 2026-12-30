import { createPageMetadata } from "@/app/metadata";
import { ColumnGuide } from "@/components/ColumnGuide";
import { DiagnosisIntro } from "@/components/DiagnosisIntro";
import { RelatedDiagnoses } from "@/components/RelatedDiagnoses";
import { diagnoses } from "@/data/diagnoses";

const diagnosis = diagnoses.find((item) => item.slug === "reunion")!;

export const metadata = createPageMetadata({
  title: "復縁可能性診断のご紹介",
  description: diagnosis.description,
  path: "/reunion",
});

export default function ReunionPage() {
  return (
    <>
      <DiagnosisIntro diagnosis={diagnosis} heroClassName="reunion-hero">
        <p>
          復縁可能性診断は、独立した専門診断サイトで公開しています。全10問の回答を通じて、
          元恋人との距離感やご自身の気持ちを振り返り、これからの向き合い方を整理できます。
          復縁の成功確率や相手の気持ちを判定・保証するものではありません。
          下のボタンから専門サイトへ進めます。
        </p>
      </DiagnosisIntro>
      <RelatedDiagnoses
        currentSlug="reunion"
        relatedSlugs={["love", "meeting-style", "sexual-worries"]}
      />
      <ColumnGuide themeSlug="reunion" variant="theme" />
    </>
  );
}
