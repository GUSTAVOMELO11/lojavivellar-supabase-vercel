import { lazy, Suspense, useEffect, useRef, useState, type CSSProperties } from "react";
import { CheckCircle2, ImagePlus, Loader2, Star, Trash2 } from "lucide-react";
import { toast } from "sonner";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import type { Product, StoreSettings } from "@/lib/product-types";
import type { ReviewColors } from "@/lib/product-reviews";
import { ROOT_STOREFRONT_ID } from "@/lib/storefront-urls";
import { optimizeReviewImage } from "@/lib/review-image-upload";
import {
  REVIEW_IMAGE_MAX_BYTES,
  REVIEW_SUCCESS,
  REVIEW_SUCCESS_DESCRIPTION,
  REVIEW_UNAVAILABLE,
  reviewSubmissionSchema,
} from "@/lib/review-submissions";
import "./ProductReviewSubmission.css";
const ContactReviewSubmission = lazy(() => import("./ContactReviewSubmission"));
type Props = {
  product: Product;
  store: StoreSettings | undefined;
  preview: boolean;
  colors: ReviewColors;
  onClose: () => void;
};
function newRequestId() {
  if (typeof crypto.randomUUID === "function") return crypto.randomUUID();
  const bytes = crypto.getRandomValues(new Uint8Array(16));
  bytes[6] = (bytes[6]! & 15) | 64;
  bytes[8] = (bytes[8]! & 63) | 128;
  const hex = [...bytes].map((n) => n.toString(16).padStart(2, "0")).join("");
  return `${hex.slice(0, 8)}-${hex.slice(8, 12)}-${hex.slice(12, 16)}-${hex.slice(16, 20)}-${hex.slice(20)}`;
}
export default function ProductReviewSubmission(props: Props) {
  if (props.store?.id !== ROOT_STOREFRONT_ID)
    return (
      <Suspense fallback={<p role="status">Abrindo formulário…</p>}>
        <ContactReviewSubmission {...props} />
      </Suspense>
    );
  return <ReviewSubmissionForm {...props} />;
}
function ReviewSubmissionForm({ product, preview, colors, onClose }: Props) {
  const [name, setName] = useState(""),
    [email, setEmail] = useState(""),
    [rating, setRating] = useState(0),
    [hover, setHover] = useState(0),
    [title, setTitle] = useState(""),
    [text, setText] = useState("");
  const [image, setImage] = useState<File | null>(null),
    [imageUrl, setImageUrl] = useState(""),
    [optimizing, setOptimizing] = useState(false),
    [sending, setSending] = useState(false),
    [success, setSuccess] = useState(false),
    [error, setError] = useState("");
  const attempt = useRef<string | null>(null),
    busy = useRef(false),
    mounted = useRef(true),
    selection = useRef(0),
    form = useRef<HTMLFormElement>(null);
  useEffect(() => {
    mounted.current = true;
    return () => {
      mounted.current = false;
      selection.current++;
    };
  }, []);
  useEffect(() => {
    if (!image) {
      setImageUrl("");
      return;
    }
    const url = URL.createObjectURL(image);
    setImageUrl(url);
    return () => URL.revokeObjectURL(url);
  }, [image]);
  const changed = () => {
    attempt.current = null;
    setError("");
  };
  async function chooseImage(file: File | undefined) {
    const token = ++selection.current;
    changed();
    if (!file) {
      setImage(null);
      return;
    }
    const fallback = /\.(jpe?g|png|webp)$/i.exec(file.name)?.[1]?.toLowerCase();
    const type =
      file.type ||
      (fallback === "jpg" || fallback === "jpeg"
        ? "image/jpeg"
        : fallback
          ? "image/" + fallback
          : "");
    if (!["image/jpeg", "image/png", "image/webp"].includes(type) || file.size > 10 * 1024 * 1024) {
      setError("Escolha uma imagem JPG, PNG ou WebP de até 10 MB para otimizar.");
      return;
    }
    setOptimizing(true);
    try {
      const source =
        type === file.type
          ? file
          : new File([file], file.name, { type, lastModified: file.lastModified });
      const optimized = await optimizeReviewImage(source, 800);
      if (!mounted.current || token !== selection.current) return;
      if (optimized.size > REVIEW_IMAGE_MAX_BYTES) {
        setError("A imagem ainda está muito grande. Escolha uma foto de até 2 MB.");
        return;
      }
      setImage(optimized);
    } finally {
      if (mounted.current && token === selection.current) setOptimizing(false);
    }
  }
  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (preview || busy.current || optimizing || success) return;
    setError("");
    const id = attempt.current ?? newRequestId();
    const result = reviewSubmissionSchema.safeParse({
      request_id: id,
      product_id: product.id,
      name,
      email,
      rating,
      title,
      text,
    });
    if (!result.success) {
      setError(result.error.issues[0]?.message ?? "Confira os dados da avaliação.");
      if (!rating) form.current?.querySelector<HTMLInputElement>('input[name="rating"]')?.focus();
      return;
    }
    attempt.current = id;
    busy.current = true;
    setSending(true);
    const data = new FormData();
    for (const [key, value] of Object.entries(result.data)) data.append(key, String(value));
    if (image) data.append("image", image);
    const controller = new AbortController(),
      timeout = setTimeout(() => controller.abort(), 30000);
    try {
      const response = await fetch("/api/public/reviews/submit", {
        method: "POST",
        body: data,
        credentials: "same-origin",
        signal: controller.signal,
      });
      const saved = (await response.json().catch(() => null)) as {
        ok?: boolean;
        error?: string;
      } | null;
      if (!response.ok || saved?.ok !== true) {
        if (mounted.current) setError(saved?.error || REVIEW_UNAVAILABLE);
        return;
      }
      if (mounted.current) {
        setSuccess(true);
        toast.success(REVIEW_SUCCESS, { description: REVIEW_SUCCESS_DESCRIPTION });
      }
    } catch {
      if (mounted.current) setError(REVIEW_UNAVAILABLE);
    } finally {
      clearTimeout(timeout);
      busy.current = false;
      if (mounted.current) setSending(false);
    }
  }
  const style = {
    background: colors.card,
    color: colors.heading,
    fontFamily: "var(--font-sn-body,sans-serif)",
    "--review-form-stars": colors.stars,
    "--review-form-button": colors.button,
    "--review-form-button-text": colors.button_text,
  } as CSSProperties;
  return (
    <Dialog
      open
      onOpenChange={(open) => {
        if (!open && !busy.current) onClose();
      }}
    >
      <DialogContent
        closeLabel="Fechar"
        className="review-submission max-h-[90svh] max-w-[440px] overflow-y-auto"
        style={style}
      >
        <DialogHeader>
          <DialogTitle>Escrever uma avaliação</DialogTitle>
          <DialogDescription style={{ color: colors.text }}>
            Sua avaliação será analisada pela loja antes de aparecer neste produto.
          </DialogDescription>
        </DialogHeader>
        {success ? (
          <div className="review-submission-success" role="status">
            <CheckCircle2 size={38} aria-hidden />
            <h3>{REVIEW_SUCCESS}</h3>
            <p>{REVIEW_SUCCESS_DESCRIPTION}</p>
            <button type="button" onClick={onClose}>
              Concluir
            </button>
          </div>
        ) : (
          <form
            ref={form}
            onSubmit={submit}
            className="review-submission-form"
            noValidate
            lang="pt-BR"
          >
            <fieldset disabled={sending}>
              <label>
                Seu nome <span aria-hidden>*</span>
                <input
                  autoComplete="name"
                  required
                  maxLength={80}
                  placeholder="Seu nome"
                  value={name}
                  onChange={(e) => {
                    changed();
                    setName(e.target.value);
                  }}
                />
              </label>
              <label>
                E-mail (opcional)
                <input
                  type="email"
                  autoComplete="email"
                  maxLength={254}
                  placeholder="Seu e-mail"
                  value={email}
                  onChange={(e) => {
                    changed();
                    setEmail(e.target.value);
                  }}
                />
                <small>Seu e-mail não será publicado.</small>
              </label>
              <fieldset className="review-submission-rating">
                <legend>
                  Sua nota <span aria-hidden>*</span>
                </legend>
                <div className="review-submission-stars" onMouseLeave={() => setHover(0)}>
                  {[1, 2, 3, 4, 5].map((n) => (
                    <label
                      key={n}
                      title={`${n} ${n === 1 ? "estrela" : "estrelas"}`}
                      onMouseEnter={() => setHover(n)}
                    >
                      <input
                        type="radio"
                        name="rating"
                        value={n}
                        checked={rating === n}
                        onChange={() => {
                          changed();
                          setRating(n);
                        }}
                        aria-label={`${n} ${n === 1 ? "estrela" : "estrelas"}`}
                      />
                      <Star
                        size={21}
                        aria-hidden
                        fill={n <= (hover || rating) ? "currentColor" : "none"}
                      />
                    </label>
                  ))}
                </div>
                <span className="review-submission-rating-value" aria-live="polite">
                  {rating}/5
                </span>
              </fieldset>
              <div className="review-submission-upload">
                <label className="review-submission-upload-button">
                  <ImagePlus size={16} aria-hidden />
                  Adicionar imagem
                  <input
                    type="file"
                    accept="image/jpeg,image/png,image/webp,.jpg,.jpeg,.png,.webp"
                    disabled={sending || optimizing}
                    onChange={(e) => {
                      const file = e.target.files?.[0];
                      e.target.value = "";
                      void chooseImage(file);
                    }}
                    aria-label="Adicionar imagem à avaliação"
                  />
                </label>
                <small>Uma imagem opcional. JPG, PNG ou WebP.</small>
              </div>
              {optimizing && (
                <p role="status" className="review-submission-progress">
                  <Loader2 size={15} aria-hidden />
                  Preparando imagem…
                </p>
              )}
              {imageUrl && (
                <div className="review-submission-image">
                  <img
                    src={imageUrl}
                    width="80"
                    height="80"
                    alt="Prévia da imagem da sua avaliação"
                  />
                  <button
                    type="button"
                    aria-label="Remover imagem"
                    disabled={optimizing}
                    onClick={() => {
                      selection.current++;
                      changed();
                      setImage(null);
                    }}
                  >
                    <Trash2 size={15} aria-hidden />
                    Remover
                  </button>
                </div>
              )}
              <label>
                Título da avaliação (opcional)
                <input
                  maxLength={120}
                  placeholder="Dê um título à sua avaliação"
                  value={title}
                  onChange={(e) => {
                    changed();
                    setTitle(e.target.value);
                  }}
                />
              </label>
              <label>
                Seu comentário <span aria-hidden>*</span>
                <textarea
                  required
                  minLength={3}
                  maxLength={2000}
                  rows={5}
                  placeholder="Conte como foi sua experiência com o produto"
                  value={text}
                  onChange={(e) => {
                    changed();
                    setText(e.target.value);
                  }}
                />
              </label>
            </fieldset>
            {error && (
              <p role="alert" className="review-submission-error">
                {error}
              </p>
            )}
            {preview && (
              <p className="review-submission-preview">
                Prévia do formulário. O envio está desativado no editor.
              </p>
            )}
            <button
              type="submit"
              className="review-submission-send"
              disabled={preview || sending || optimizing}
            >
              {sending ? (
                <>
                  <Loader2 size={16} aria-hidden />
                  Enviando…
                </>
              ) : (
                "Enviar avaliação"
              )}
            </button>
          </form>
        )}
      </DialogContent>
    </Dialog>
  );
}
