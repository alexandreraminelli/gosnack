import Image from "next/image";

/* Props -------------------------------------------------------------------- */
/**
 * Props de {@link ContentWithSideImage}.
 */
interface Props {
  image: string;
  imageAlt?: string;

  children: React.ReactNode;
}

/* Component ---------------------------------------------------------------- */
/**
 * Componente de layout que exibe um conteúdo com uma imagem lateral.
 */
export function ContentWithSideImage({ image, imageAlt = "", children }: Props) {
  return (
    <div className="flex flex-col md:flex-row items-center md:items-start gap-10 justify-around">
      {/* Conteúdo principal */}
      <main>{children}</main>

      {/* Imagem */}
      <aside className="dark:bg-accent p-4 rounded-xl max-w-2/5 md:self-start md:sticky md:top-20 transition-all">
        <Image src={image} alt={imageAlt} width={500} height={500} className="object-cover" />
      </aside>
    </div>
  );
}
