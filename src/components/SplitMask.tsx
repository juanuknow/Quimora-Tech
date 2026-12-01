import type { ElementType } from "react";
import { useInView } from "../lib/hooks";

type SplitMaskProps = {
  /** Texto del título. `\n` marca un salto de línea que solo aplica desde `md`. */
  text: string;
  /** Etiqueta semántica del título. */
  as?: "h1" | "h2" | "h3";
  className?: string;
  /** Para `aria-labelledby` de la sección que lo contiene. */
  id?: string;
  /**
   * Anima al montar en lugar de al entrar en el viewport. Para el título por
   * encima del pliegue: no depende de la hidratación, así que no retrasa el LCP.
   */
  immediate?: boolean;
};

/**
 * Título con revelado "split text mask": cada palabra sube desde detrás de una
 * máscara que la recorta, en cascada. Réplica sin dependencias de
 * motion.dev/examples/js-split-text-mask (`splitText` es de Motion+).
 *
 * El recorte, la curva y el escalonado viven en `styles.css` (`.split-*`). La
 * división es por palabra, no por línea: así no hay que medir el layout ni
 * volver a dividir al redimensionar, y el resultado visual es el mismo.
 *
 * Accesibilidad: los lectores de pantalla reciben el texto completo en un
 * `sr-only`; las palabras animadas se ocultan con `aria-hidden`.
 */
export function SplitMask({
  text,
  as = "h2",
  className = "",
  id,
  immediate = false,
}: SplitMaskProps) {
  const { ref, inView } = useInView<HTMLElement>(0.2);
  const Tag = as as ElementType;
  const lines = text.split("\n");
  let index = 0;

  return (
    <Tag
      ref={ref}
      id={id}
      className={`${immediate ? "split-immediate" : ""} ${className}`}
      data-split-in={inView ? "true" : "false"}
    >
      <span className="sr-only">{text.replace(/\n/g, " ")}</span>
      <span aria-hidden="true">
        {lines.map((line, lineIndex) => (
          <span key={lineIndex}>
            {lineIndex > 0 && <br className="hidden md:block" />}
            {line
              .split(/\s+/)
              .filter(Boolean)
              .map((word, wordIndex) => (
                <span key={wordIndex}>
                  {(wordIndex > 0 || lineIndex > 0) && " "}
                  <span className="split-word">
                    <span style={{ ["--i" as string]: index++ }}>{word}</span>
                  </span>
                </span>
              ))}
          </span>
        ))}
      </span>
    </Tag>
  );
}
