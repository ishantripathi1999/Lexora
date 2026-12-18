import {
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import type { SettingsPanelProps } from "@/features/settings/types";

export default function SettingsPanel({
  title,
  description,
  children,
}: SettingsPanelProps) {
  return (
    <section className="w-full max-w-[690px]">
      <CardHeader className="gap-1 px-0 pb-0">
        <CardTitle className="text-[19px] font-semibold leading-normal">
          {title}
        </CardTitle>
        <CardDescription className="text-[13px] text-muted-foreground">
          {description}
        </CardDescription>
      </CardHeader>
      <CardContent className="px-0 pt-[6px]">{children}</CardContent>
      <div className="mt-[18px] flex justify-end">
        <Button className="h-8 rounded-md border border-primary bg-primary px-[10px] text-[13px] font-semibold text-primary-foreground hover:bg-primary/90">
          Save changes
        </Button>
      </div>
    </section>
  );
}
