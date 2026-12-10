import { z } from "zod";

export const REVIEW_BUCKET = "product-review-submissions";
export const REVIEW_IMAGE_MAX_BYTES = 2 * 1024 * 1024;
export const REVIEW_REQUEST_MAX_BYTES = REVIEW_IMAGE_MAX_BYTES + 32 * 1024;
export const REVIEW_SUCCESS = "Sua avaliação foi enviada com sucesso.";
export const REVIEW_SUCCESS_DESCRIPTION =
  "Vamos analisar sua avaliação para ver se ela está em conformidade para ser aprovada.";
export const REVIEW_UNAVAILABLE =
  "Não foi possível enviar sua avaliação agora. Seu comentário continua no formulário. Tente novamente.";
export const REVIEW_STATUSES = {
  pending: "Pendentes",
  approved: "Aprovadas",
  rejected: "Rejeitadas",
} as const;
export type ReviewSubmissionStatus = keyof typeof REVIEW_STATUSES;
export const reviewSubmissionSchema = z.object({
  request_id: z
    .string()
    .uuid("Atualize o formulário e tente novamente.")
    .transform((v) => v.toLowerCase()),
  product_id: z
    .string()
    .uuid("Produto inválido.")
    .transform((v) => v.toLowerCase()),
  name: z.string().trim().min(2, "Informe seu nome.").max(80, "Use até 80 caracteres no nome."),
  email: z
    .string()
    .trim()
    .max(254, "Use um e-mail de até 254 caracteres.")
    .refine(
      (v) => !v || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v),
      "Informe um e-mail válido ou deixe o campo vazio.",
    ),
  rating: z.coerce
    .number()
    .int("Escolha sua nota de 1 a 5 estrelas.")
    .min(1, "Escolha sua nota de 1 a 5 estrelas.")
    .max(5, "Escolha sua nota de 1 a 5 estrelas."),
  title: z.string().trim().max(120, "Use até 120 caracteres no título."),
  text: z
    .string()
    .trim()
    .min(3, "Escreva seu comentário com pelo menos 3 caracteres.")
    .max(2000, "Use até 2.000 caracteres no comentário."),
});
export type ReviewSubmissionFields = z.infer<typeof reviewSubmissionSchema>;
export type ReviewSubmissionItem = {
  id: string;
  product_id: string;
  product_name: string;
  name: string;
  rating: number;
  title: string;
  excerpt: string;
  status: ReviewSubmissionStatus;
  created_at: string;
  moderated_at: string | null;
};
export type ReviewSubmissionDetail = ReviewSubmissionItem & {
  email: string | null;
  text: string;
  has_image: boolean;
  moderation_note: string;
};
export type ReviewSubmissionList = {
  items: ReviewSubmissionItem[];
  total: number;
  page: number;
  page_size: number;
};
