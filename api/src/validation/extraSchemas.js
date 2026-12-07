import { z } from "zod";
import { objectIdSchema, phoneSchema, stakeSchema } from "../lib/shared/schemas/index.js";

/** admin / agent account management (superadmin only) */
export const adminAccountCreateSchema = z.object({
  name: z.string().trim().min(2, "Name is required").max(40),
  phone: phoneSchema,
  email: z.string().trim().email("Enter a valid email").optional().or(z.literal("")),
  password: z.string().min(8, "Password must be at least 8 characters"),
  role: z.enum(["admin", "agent"]),
  permissions: z.array(z.string()).default([]),
});

export const adminAccountUpdateSchema = z.object({
  name: z.string().trim().min(2).max(40).optional(),
  phone: phoneSchema.optional(),
  email: z.string().trim().email("Enter a valid email").optional().or(z.literal("")),
  password: z.string().min(8, "Password must be at least 8 characters").optional(),
  role: z.enum(["admin", "agent"]).optional(),
  permissions: z.array(z.string()).optional(),
});

/** admin wallet adjustment — bonus (credit) / penalty (debit) */
export const adminAdjustmentSchema = z
  .object({
    userId: objectIdSchema.optional(),
    phone: phoneSchema.optional(),
    amountPaise: z.number({ invalid_type_error: "Amount is required" }).int().positive("Amount must be greater than 0"),
    note: z.string().trim().max(200).optional(),
  })
  .refine((d) => d.userId || d.phone, { message: "Enter a user id or a mobile number" });

export const depositClaimSchema = z.object({
  amountPaise: z.number({ invalid_type_error: "Amount is required" }).int().min(1000, "Minimum deposit is ₹10"),
  utr: z.string().trim().min(6, "UTR must be at least 6 characters").max(30),
  proofImageKey: z.string().max(200).optional(),
});

/** gateway deposits are whole rupees only (the gateway takes rupees, no paise) */
export const gatewayDepositSchema = z.object({
  amountPaise: z
    .number({ invalid_type_error: "Amount is required" })
    .int()
    .min(1000, "Minimum deposit is ₹10")
    .max(5000000, "Maximum deposit is ₹50,000"),
});

export const withdrawRequestSchema = z.object({
  amountPaise: z
    .number({ invalid_type_error: "Amount is required" })
    .int()
    .min(30000, "Minimum withdrawal is ₹300"),
  upiId: z.string().trim().regex(/^[\w.-]{2,64}@[a-zA-Z]{2,32}$/, "Enter a valid UPI ID"),
});

/** ad-hoc referral code (account created without one) */
export const referralApplySchema = z.object({
  code: z.string().trim().min(3, "Enter a referral code").max(16),
});

/** redeem referral balance -> playable balance (Adda Ludo limits: ₹200 – ₹10,000) */
export const referralRedeemSchema = z.object({
  amountPaise: z
    .number({ invalid_type_error: "Amount is required" })
    .int()
    .min(20000, "Minimum redeem is ₹200")
    .max(1000000, "Maximum redeem is ₹10,000"),
});

export const KYC_STATUS = ["not_submitted", "pending", "verified", "rejected"];

export const adminUserActionSchema = z.object({
  userId: objectIdSchema,
  action: z.enum(["ban", "unban"]),
  reason: z.string().trim().max(200).optional(),
});

export const adminKycReviewSchema = z.object({
  userId: objectIdSchema,
  action: z.enum(["approve", "reject"]),
  note: z.string().trim().max(200).optional(),
});

export const adminSettingsSchema = z.object({
  depositUpiId: z.string().trim().regex(/^[\w.-]{2,64}@[a-zA-Z]{2,32}$/, "Enter a valid UPI ID").optional(),
  depositUpiName: z.string().trim().max(60).optional(),
  depositMinPaise: z.number().int().min(1000).optional(),
  withdrawalMinPaise: z.number().int().min(30000).optional(),
  /** gateway applies below this amount; manual UPI/UTR at or above it */
  depositGatewayMaxPaise: z.number().int().min(1000).optional(),
  maintenanceMode: z.boolean().optional(),
  /** support WhatsApp number, digits with country code (e.g. 919876543210) */
  supportWhatsapp: z
    .string()
    .trim()
    .regex(/^\+?\d{10,15}$/, "Enter the number with country code, digits only")
    .or(z.literal(""))
    .optional(),
  /** withdrawals master switch + the note shown to players while it is off */
  withdrawalsEnabled: z.boolean().optional(),
  withdrawalNote: z.string().trim().max(300).optional(),
});

/** Admin demo battle — open lobby or running list, clearly marked as simulated. */
export const adminDummySchema = z.object({
  stake: stakeSchema,
  name: z.string().trim().min(2, "Enter a name").max(40).optional(),
  mobile: z.string().trim().max(15).optional(),
  kind: z.enum(["open", "running"]).default("open"),
  opponentName: z.string().trim().min(2, "Enter an opponent name").max(40).optional(),
});


export { validate } from "../lib/shared/schemas/index.js";