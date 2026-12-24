import { z } from 'zod'

const entity = z.object({
  id: z.string().regex(/^(light|fan|switch)\.[a-z0-9_]+$/),
  label: z.string().trim().min(1),
}).strict()

const dashboard = z.object({
  schema_version: z.literal(1),
  title: z.string().trim().min(1),
  theme: z.enum(['dark', 'light']).default('dark'),
  default_view: z.string(),
  views: z.array(z.object({
    id: z.string().regex(/^[a-z][a-z0-9_-]*$/),
    title: z.string().trim().min(1),
    columns: z.number().int().min(1).max(4).default(3),
    cards: z.array(z.object({
      type: z.literal('controls'),
      title: z.string().trim().min(1),
      entities: z.array(entity).min(1),
    }).strict()).min(1),
  }).strict()).min(1),
}).strict().superRefine((config, ctx) => {
  const ids = new Set<string>()
  config.views.forEach((view, index) => {
    if (ids.has(view.id)) ctx.addIssue({ code: 'custom', path: ['views', index, 'id'], message: 'Duplicate view ID' })
    ids.add(view.id)
  })
  if (!ids.has(config.default_view)) ctx.addIssue({ code: 'custom', path: ['default_view'], message: 'Unknown view ID' })
})

export type DashboardConfig = z.output<typeof dashboard>
export const parseDashboard = (data: unknown): DashboardConfig => dashboard.parse(data)
