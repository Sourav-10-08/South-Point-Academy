/** Standard result shape returned by Server Actions used with forms. */
export type ActionResult = {
  success: boolean;
  message: string;
  /** Field-level validation errors keyed by field name. */
  errors?: Record<string, string[]>;
};

export const ok = (message: string): ActionResult => ({
  success: true,
  message,
});

export const fail = (
  message: string,
  errors?: Record<string, string[]>
): ActionResult => ({ success: false, message, errors });

/** Friendly message shown when Supabase has not been configured yet. */
export const NOT_CONFIGURED_MESSAGE =
  "The backend is not configured yet. Add your Supabase keys to .env.local to enable this feature.";
