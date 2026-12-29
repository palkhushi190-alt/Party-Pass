import Image from "next/image";

import { cn } from "@/lib/utils";

interface ProfileAvatarProps {
  src?: string;
  name: string;
  size?: "sm" | "md" | "lg";
  className?: string;
}

export function ProfileAvatar({
  src,
  name,
  size = "md",
  className,
}: ProfileAvatarProps) {
  const sizeClasses = {
    sm: "h-8 w-8 text-xs",
    md: "h-10 w-10 text-sm",
    lg: "h-14 w-14 text-base",
  };

  return (
    <div
      className={cn(
        "inline-flex items-center justify-center overflow-hidden rounded-full border border-white/10 bg-gradient-to-br from-violet-500 to-orange-400 font-semibold text-white shadow-md",
        sizeClasses[size],
        className,
      )}
    >
      {src ? (
        <Image
          src={src}
          alt={name}
          width={56}
          height={56}
          unoptimized
          className="h-full w-full object-cover"
        />
      ) : (
        <span>{name.slice(0, 1).toUpperCase()}</span>
      )}
    </div>
  );
}
