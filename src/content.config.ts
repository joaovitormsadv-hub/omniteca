import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const historias = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/historias' }),
  schema: z.object({
    titulo: z.string().max(90),
    chamada: z.string().min(1).max(90).optional(), // título curto, só para a chamada da capa
    linhaFina: z.string().max(200),
    categoria: z.enum(['historia', 'ciencia', 'expedicoes']),
    data: z.coerce.date(),
    destaque: z.boolean().default(false),
    foto: z
      .object({
        arquivo: z.string(), // nome do arquivo no Wikimedia Commons, ex.: "RMS_Titanic_3.jpg"
        descricao: z.string(),
        credito: z.string(),
        licenca: z.string(), // ex.: "Domínio público", "CC BY 4.0"
        licencaUrl: z.string().url().optional(),
      })
      .optional(),
    fontes: z.array(z.object({ nome: z.string().trim().min(1), url: z.string().url().startsWith('https://') })).min(2),
    rascunho: z.boolean().default(false),
  }),
});

export const collections = { historias };
