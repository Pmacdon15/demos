import { z } from 'zod'

export const MAX_DATA_LENGTH = 200

export const dataValueSchema = z
	.string()
	.trim()
	.min(1, 'Value is required')
	.max(MAX_DATA_LENGTH, 'Value is too long')

export const dataIdSchema = z.number().int().positive()
