"use client";

import { createClient } from "@/core/supabase/client";
import { deleteUnitImage, UNIT_IMAGE_MAX_BYTES, UNIT_IMAGE_TYPES, uploadUnitImage } from "@/domains/units";
import { Spinner } from "@/ui/primitives/spinner";
import { toast } from "@/ui/primitives/toast";
import { cn } from "cn";
import { useTranslations } from "next-intl";
import { useTransition } from "react";
import { FileRejection, useDropzone } from "react-dropzone";
import { setUnitImageAction } from "../actions/set-unit-image.action";

/* Props -------------------------------------------------------------------- */

/* Component ---------------------------------------------------------------- */
// TODO: Usar componente Attachment do Shadcn
/**
 * Botão de upload de imagem da unidade.
 *
 * Envia o arquivo para o Supabase Storage e usa a Server Action para gravar
 * a URL no banco.
 */
export function UnitImageUpload({ unitId }: { unitId: string }) {
  // Hooks
  const texts = useTranslations("core.entities.unit.actions.image");
  const errorTexts = useTranslations("core.error.imageUpload");

  // Estado do upload
  const [isPending, startTransition] = useTransition();

  // Erro
  const showError = (code: Parameters<typeof errorTexts>[0]) => {
    toast.add({
      type: "error",
      title: texts("error.title"),
      description: errorTexts(code),
    });
  };

  /**
   * Função para lidar com o envio do arquivo de imagem.
   */
  function uploadFile(file: File) {
    startTransition(async () => {
      const supabase = createClient();

      // Executar upload no Supabase Storage
      const upload = await uploadUnitImage(supabase, unitId, file);
      if (!upload.success) return showError(upload.code);

      // Executar Server Action para gravar a URL no banco
      const result = await setUnitImageAction(unitId, upload.path);
      if (!result.success) {
        await deleteUnitImage(supabase, upload.path);
        return showError(result.code);
      }

      // Exibir mensagem de sucesso
      toast.add({
        type: "success",
        title: texts("success.title"),
      });
    });
  }

  /**
   * Função para lidar com o evento de drop de arquivos.
   * @param accepted - Arquivos aceitos.
   * @param rejections - Arquivos rejeitados.
   */
  function handleDrop(accepted: File[], rejections: FileRejection[]) {
    // Se houver arquivos aceitos, enviar o primeiro arquivo
    if (rejections.length > 0) {
      return showError(rejections[0].errors[0].code === "file-too-large" ? "tooLarge" : "invalidType");
    }
    if (accepted[0]) uploadFile(accepted[0]);
  }

  const { getRootProps, getInputProps, isDragActive, isDragReject } = useDropzone({
    onDrop: handleDrop,
    accept: Object.fromEntries(UNIT_IMAGE_TYPES.map((type) => [type, []])),
    maxSize: UNIT_IMAGE_MAX_BYTES,
    maxFiles: 1,
    multiple: false,
    disabled: isPending,
  });

  return (
    <div
      {...getRootProps({
        className: cn(
          "flex cursor-pointer flex-col items-center gap-1 rounded-lg border-2 border-dashed p-6 text-center text-sm transition-colors",
          isDragActive && "border-primary bg-primary/10", //
          isDragReject && "border-destructive bg-destructive/10",
          isPending && "cursor-wait opacity-60",
        ),
      })}
    >
      <input {...getInputProps()} />
      {isPending ? (
        <>
          <Spinner />
          <span>{texts("loading")}</span>
        </>
      ) : (
        <>
          <span>{isDragActive ? texts("dropHere") : texts("dragHint")}</span>
          <span className="text-xs text-muted-foreground">{texts("formats")}</span>
        </>
      )}
    </div>
  );
}
