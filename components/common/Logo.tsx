import Image from "next/image";

interface LogoProps {
  className?: string;
  width?: number;
  height?: number;
}

export default function Logo({ className, width = 200, height = 100 }: LogoProps) {
  const imageProps: React.ComponentProps<typeof Image> = {
    src: "/golden-logo.png",
    alt: "Niqabis logo",
    width,
    height,
    priority: true,
  };

  if (className) {
    imageProps.className = className;
  }

  return <Image {...imageProps} />;
}

