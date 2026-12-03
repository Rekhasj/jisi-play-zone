// Big sister and little brother holding hands: the two kids behind the "JiSi" name.
// Size it by height (a class like "h-12", or `height` in px); the width follows the picture.
// hd: the full-size file, for banners and print exports. The website uses the smaller one.
export function JiSiKids({ className = "", hd = false, height }: { className?: string; hd?: boolean; height?: number }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={hd ? "/kids-hd.webp" : "/kids.webp"}
      alt=""
      aria-hidden
      className={`inline-block w-auto max-w-none ${className}`}
      style={height ? { height } : undefined}
    />
  );
}
