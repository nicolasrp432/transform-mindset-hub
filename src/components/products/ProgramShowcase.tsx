import Image from "next/image";
import { Play, BookOpen, Sparkles } from "lucide-react";
import styles from "./product-showcase.module.css";

interface ProgramShowcaseProps {
  title: string;
  detail: string;
  digital?: boolean;
  imageSrc?: string;
  imageAlt?: string;
  badge?: string;
  eyebrow?: string;
}

export default function ProgramShowcase({
  title,
  detail,
  digital = false,
  imageSrc,
  imageAlt,
  badge,
  eyebrow,
}: ProgramShowcaseProps) {
  const src =
    imageSrc ??
    (digital ? "/images/editorial/agenda-sanctuary.webp" : "/images/ainara-seated.webp");
  const alt =
    imageAlt ??
    (digital
      ? "Composición editorial del espacio de reflexión diaria"
      : `Composición editorial de ${title}`);

  return (
    <figure className={`${styles.scene} ${styles.programScene}`}>
      <span className={styles.edition}>
        {badge ?? (digital ? "TU ESPACIO DE ESCRITURA" : "AINARA · FORMACIÓN ONLINE")}
      </span>
      <div className={styles.deviceStage}>
        <div className={styles.device}>
          <div className={styles.deviceHeader}>
            <span>{digital ? "REFLEXIÓN DIARIA" : "MITRA"}</span>
            <span aria-hidden="true">● ● ●</span>
          </div>
          <div className={styles.screenPhoto}>
            <Image
              src={src}
              alt={alt}
              fill
              sizes="(max-width:760px) 75vw, 400px"
              priority
              className="object-cover"
            />
            <span className={styles.play} aria-hidden="true">
              {digital ? <BookOpen /> : <Play fill="currentColor" />}
            </span>
          </div>
          <div className={styles.screenCopy}>
            <span>{eyebrow ?? (digital ? "UN MOMENTO PARA TI" : "DESDE LA RAÍZ")}</span>
            <strong>{title}</strong>
            <p>{detail}</p>
          </div>
        </div>
        <div className={styles.floatingNote}>
          <Sparkles size={18} aria-hidden="true" />
          <span>
            Tu proceso.
            <br />
            <strong>A tu ritmo.</strong>
          </span>
        </div>
      </div>
      <figcaption className={styles.caption}>
        <small>Composición editorial · Acceso digital inmediato</small>
      </figcaption>
    </figure>
  );
}
