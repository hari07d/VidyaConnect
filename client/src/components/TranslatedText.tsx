import { ReactNode } from "react";
import { useTranslation } from "@/hooks/use-language";
import MorphingText from "./MorphingText";

interface TranslatedTextProps {
  textKey: string;
  as?: keyof JSX.IntrinsicElements;
  className?: string;
}

export default function TranslatedText({ textKey, as = "span", className = "" }: TranslatedTextProps) {
  const { t } = useTranslation();
  const Component = as;

  return (
    <Component className={className}>
      <MorphingText>{t(textKey)}</MorphingText>
    </Component>
  );
}