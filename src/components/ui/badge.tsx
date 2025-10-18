import React from 'react';

interface BadgeProps {
  className?: string;
  children?: React.ReactNode;
  startIcon?: React.ReactNode;
  endIcon?: React.ReactNode;
  variant?: "default" | "secondary" | "destructive" | "outline" | "success" | "filled" | "underline";
  color?: "primary" | "secondary" | "success" | "error" | "warning" | "info" | "default";
  rounded?: "rounded" | "rounded-md" | "rounded-lg" | "rounded-xl" | "rounded-full";
}

export const Badge = ({ className = "", variant = "default", color = "default", rounded = "rounded-full", children, startIcon, endIcon, ...props }: BadgeProps) => {
  let classes = `inline-flex items-center px-2.5 py-0.5 text-xs font-semibold transition-colors ${className}`;

  // Rounded
  classes += ` ${rounded}`;

  // Base variant
  let bg = "";
  let text = "text-foreground";
  let border = "";

  if (variant === "outline") {
    bg = "";
    border = "border border-input";
  } else if (variant === "underline") {
    classes += " border-0 border-b-2 rounded-none bg-transparent";
    border = "border-border";
  } else if (variant === "destructive") {
    bg = "bg-destructive";
    text = "text-destructive-foreground";
  } else if (variant === "success") {
    bg = "bg-emerald-500";
    text = "text-white";
  } else if (variant === "filled") {
    bg = "bg-muted";
    text = "text-foreground";
  } else {
    bg = "bg-secondary";
    text = "text-secondary-foreground";
  }

  // Override with color
  if (color === "primary") {
    if (variant === "outline") {
      border = "border border-primary";
      text = "text-primary";
    } else if (variant === "underline") {
      border = "border-primary";
      text = "text-primary";
    } else {
      bg = "bg-primary";
      text = "text-primary-foreground";
    }
  } else if (color === "secondary") {
    if (variant === "outline") {
      border = "border border-secondary";
      text = "text-secondary-foreground";
    } else if (variant === "underline") {
      border = "border-secondary";
      text = "text-secondary-foreground";
    } else {
      bg = "bg-secondary";
      text = "text-secondary-foreground";
    }
  } else if (color === "success") {
    if (variant === "outline") {
      border = "border border-emerald-500";
      text = "text-emerald-700";
    } else if (variant === "underline") {
      border = "border-emerald-500";
      text = "text-emerald-700";
    } else {
      bg = "bg-emerald-500";
      text = "text-white";
    }
  } else if (color === "error") {
    if (variant === "outline") {
      border = "border border-destructive";
      text = "text-destructive-foreground";
    } else if (variant === "underline") {
      border = "border-destructive";
      text = "text-destructive-foreground";
    } else {
      bg = "bg-destructive";
      text = "text-destructive-foreground";
    }
  } else if (color === "warning") {
    if (variant === "outline") {
      border = "border border-yellow-500";
      text = "text-yellow-900";
    } else if (variant === "underline") {
      border = "border-yellow-500";
      text = "text-yellow-900";
    } else {
      bg = "bg-yellow-500";
      text = "text-black";
    }
  } else if (color === "info") {
    if (variant === "outline") {
      border = "border border-blue-500";
      text = "text-blue-700";
    } else if (variant === "underline") {
      border = "border-blue-500";
      text = "text-blue-700";
    } else {
      bg = "bg-blue-500";
      text = "text-white";
    }
  }

  classes += ` ${bg} ${text} ${border}`;

  return (
    <div className={classes} {...props}>
      {startIcon}
      {children}
      {endIcon}
    </div>
  );
};
