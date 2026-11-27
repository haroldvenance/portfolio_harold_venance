import Image from "next/image";

/**
 * Logo Zalatech à deux variantes :
 *  - /zala.png   → mode clair
 *  - /sombre.png → mode sombre
 * Le CSS (data-theme sur <html>) affiche la bonne variante : aucun saut au chargement.
 */
export default function ZalaLogo({ height = 40, alt }: { height?: number; alt: string }) {
  const width = Math.round((height * 1146) / 308);
  const style = { height, width: "auto" } as const;
  return (
    <span className="zala-logo">
      <Image className="logo-light" src="/zala.png" alt={alt} width={width} height={height} style={style} />
      <Image className="logo-dark" src="/sombre.png" alt={alt} width={width} height={height} style={style} />
    </span>
  );
}
