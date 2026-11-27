import React from "react";

interface HushWordmarkProps {
  variant?: "pink" | "white" | "ink";
  className?: string;
  ariaLabel?: string;
}

/**
 * Custom chunky, rounded, Y2K-futuristic HUSH wordmark.
 * Hand-sculpted solid vector paths with balanced inflated strokes and distinct negative spaces.
 * Strictly flat fill (#DB859F on white, #FFFFFF on pink, #111111 on light accents) with zero gradients or shadows.
 */
export function HushWordmark({
  variant = "pink",
  className = "h-8 w-auto",
  ariaLabel = "HUSH",
}: HushWordmarkProps) {
  const fill =
    variant === "white"
      ? "#FFFFFF"
      : variant === "ink"
        ? "#111111"
        : "#DB859F";

  return (
    <svg
      viewBox="0 0 836 220"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      role="img"
      aria-label={ariaLabel}
    >
      {/* H — Chunky inflatable pill columns with organically bridged waist */}
      <path
        d="M52 24C71.8823 24 88 40.1177 88 60V74C88 83.9411 96.0589 92 106 92H128C137.941 92 146 83.9411 146 74V60C146 40.1177 162.118 24 182 24C201.882 24 218 40.1177 218 60V160C218 179.882 201.882 196 182 196C162.118 196 146 179.882 146 160V146C146 136.059 137.941 128 128 128H106C96.0589 128 88 136.059 88 146V160C88 179.882 71.8823 196 52 196C32.1177 196 16 179.882 16 160V60C16 40.1177 32.1177 24 52 24Z"
        fill={fill}
      />

      {/* U — Deep bulbous capsule base with tight sculptural pill counter */}
      <path
        d="M270 24C289.882 24 306 40.1177 306 60V116C306 126.493 314.507 135 325 135C335.493 135 344 126.493 344 116V60C344 40.1177 360.118 24 380 24C399.882 24 416 40.1177 416 60V118C416 163.287 379.287 200 334 200H316C270.713 200 234 163.287 234 118V60C234 40.1177 250.118 24 270 24Z"
        fill={fill}
      />

      {/* S — Balanced sculptural Y2K bubble S with thick matching spine and crisp negative pockets */}
      <path
        d="M434 64C434 32 468 20 519 20C570 20 603 41 603 73C603 91 588 103 567 103C550 103 541 94 530 87C520 81 510 78 500 80C491 82 488 86 490 90C493 95 508 98 536 102C584 109 607 128 607 159C607 190 572 202 519 202C465 202 431 180 431 148C431 130 446 118 467 118C484 118 494 127 506 135C517 142 529 145 539 143C548 141 552 136 549 131C545 125 529 122 500 118C454 111 434 93 434 64Z"
        fill={fill}
      />

      {/* H — Mirror-balanced chunky sculptural H with generous right breathing room */}
      <path
        d="M654 24C673.882 24 690 40.1177 690 60V74C690 83.9411 698.059 92 708 92H730C739.941 92 748 83.9411 748 74V60C748 40.1177 764.118 24 784 24C803.882 24 820 40.1177 820 60V160C820 179.882 803.882 196 784 196C764.118 196 748 179.882 748 160V146C748 136.059 739.941 128 730 128H708C698.059 128 690 136.059 690 146V160C690 179.882 673.882 196 654 196C634.118 196 618 179.882 618 160V60C618 40.1177 634.118 24 654 24Z"
        fill={fill}
      />
    </svg>
  );
}
