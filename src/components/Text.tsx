import { cn } from "@/lib/utils";
import { Slot } from "@radix-ui/react-slot";
import type { ComponentPropsWithoutRef, ElementType } from "react";

const sizeClasses = {
  heading1: "clamp-[text,2.5rem,5rem] leading-[1] ",
  heading2: "clamp-[text,2rem,3.75rem] leading-[1.05] ",
  heading3: "clamp-[text,1.75rem,2.5rem] leading-[1] ",
  heading4: "clamp-[text,1.3rem,1.875rem] leading-[1] ",
  heading5: "clamp-[text,1.125rem,1.12rem] leading-[1] ",
  p: "clamp-[text,0.765rem,1rem] leading-[1.25] ",
  text: "text-[0.75rem] leading-[1]",
};

export type Size = keyof typeof sizeClasses;

export interface TextProps extends ComponentPropsWithoutRef<"p"> {
  asChild?: boolean;
  as?: ElementType;
  size?: Size;
  className?: string;
}

export default function Text({
  asChild,
  as: Tag = "p",
  size = "p",
  className,
  children,
  ...props
}: TextProps) {
  const sizeClass = sizeClasses[size];
  const Component = asChild ? Slot : Tag;

  return (
    <Component className={cn(sizeClass, className)} {...props}>
      {children}
    </Component>
  );
}
