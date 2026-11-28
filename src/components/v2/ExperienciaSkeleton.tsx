'use client';

/* ESQUELETO TEMPORAL de /[locale]/experiencia (sitio v2, U1): la sección Experience de la home publicada en su layout
   sin escena. La reemplaza el worktree B (U3/U5). */
import Experience from '../sections/Experience';
import TransitionZone from '../motion/TransitionZone';
import '../sections/experience-senal.css';
import '../sections/experience-phone.css';

export default function ExperienciaSkeleton() {
  return (
    <div className="pt-16 lg:pt-20">
      <TransitionZone sectionId="experience" zIndex={50} overflowClip>
        <Experience />
      </TransitionZone>
    </div>
  );
}
