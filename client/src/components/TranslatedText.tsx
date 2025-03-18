import { ReactNode } from "react";
import { useTranslation } from "@/hooks/use-language";
import AnimatedText from "./AnimatedText";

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
      <AnimatedText>{t(textKey)}</AnimatedText>
    </Component>
  );
}
