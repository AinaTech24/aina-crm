/**
 * My pay — the signed-in person's OWN pay, as the web's /dashboard/my-pay shows
 * it. Every endpoint is pinned to the session user on the server; no capability
 * applies (the web nav shows My pay to everyone).
 *
 *  GET  /api/me/pay/payslips          payslips (approved / paid runs), incentives, loans
 *  GET  /api/me/pay/payslips/:runId   one payslip: the run's frozen lines and totals
 *  GET  /api/me/pay/claims            own expense claims          POST: claim one
 *  PATCH /api/me/pay/claims/:id       { action: "withdraw" }
 *  GET  /api/me/pay/declaration       this year's tax declaration PUT: save / submit
 *
 * Nothing here recalculates pay: every figure is the server's.
 * Salary is sensitive, so these queries leave the cache soon after their screen
 * closes (short gcTime) — the persisted cache keeps them only briefly.
 */

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { api, ApiError } from "../../api/client";

const GC = 2 * 60_000;
export const MY_PAY_KEY = ["my-pay"] as const;

export interface PayslipRow {
  runId: string;
  /** First of the month, "YYYY-MM-DD". */
  period: string;
  status: "approved" | "paid" | string;
  onHold: boolean;
  gross: number | null;
  net: number | null;
}
export interface IncentiveRow { id: string; plan: string; periodStart: string; periodEnd: string; amount: number; status: string; summary: string | null }
export interface LoanRow { id: string; kind: string; principal: number; emi: number; status: string; balance: number }
export interface MyPay { payslips: PayslipRow[]; incentives: IncentiveRow[]; loans: LoanRow[] }

export interface PayLine { code: string; label: string; amount: number; why: string }
export interface Payslip {
  runId: string;
  period: string;
  status: string;
  firm: string;
  employee: { name: string; employeeCode: string | null; department: string | null; workState: string | null };
  payableDays: number;
  baseDays: number;
  lopDays: number;
  earnings: PayLine[];
  deductions: PayLine[];
  employer: PayLine[];
  gross: number;
  totalDeductions: number;
  net: number;
}

export interface ClaimRow {
  id: string;
  category: string;
  claimDate: string;
  amount: number;
  billNumber: string | null;
  description: string | null;
  status: string;
  decisionNote: string | null;
  /** "Nov 2026" once the claim is on an approved / paid run. */
  inRun: string | null;
}

export type Regime = "new" | "old";
export interface Declaration {
  rentPaid?: number;
  metro?: boolean;
  landlordName?: string;
  landlordPan?: string;
  sec80c?: number;
  sec80dSelf?: number;
  sec80dParents?: number;
  seniorSelf?: boolean;
  seniorParents?: boolean;
  homeLoanInterest?: number;
  nps80ccd1b?: number;
  otherDeductions?: number;
  prevIncome?: number;
  prevTds?: number;
}
export type ProofKey = "rentPaid" | "sec80c" | "sec80dSelf" | "sec80dParents" | "homeLoanInterest" | "nps80ccd1b" | "otherDeductions";
export interface Proof { status: "submitted" | "verified" | "rejected"; amount?: number; note?: string }
export interface TaxDeclaration {
  fyLabel: string;
  proofDeadline: string;
  regime: Regime;
  declared: Declaration;
  proofs: Partial<Record<ProofKey, Proof>>;
  submitted: boolean;
  proofItems: Array<{ key: ProofKey; label: string; hint: string }>;
  warnings: string[];
  /** The year's tax for the SAVED declaration (null until payroll has a salary). */
  projection: { yearNew: number; yearOld: number; monthlyTds: number; alreadyDeducted: number } | null;
}

/** The server answered, but has no such endpoint yet (an older CRM build). */
export const isMissingEndpoint = (e: unknown) => e instanceof ApiError && (e.status === 404 || e.status === 405);

export function useMyPay() {
  return useQuery({ queryKey: [...MY_PAY_KEY, "slips"], queryFn: () => api.get<MyPay>("/api/me/pay/payslips"), gcTime: GC });
}

export function usePayslip(runId: string | undefined) {
  return useQuery({
    queryKey: [...MY_PAY_KEY, "slip", runId],
    queryFn: () => api.get<Payslip>(`/api/me/pay/payslips/${encodeURIComponent(runId!)}`),
    enabled: !!runId,
    gcTime: GC,
  });
}

export function useMyClaims() {
  return useQuery({
    queryKey: [...MY_PAY_KEY, "claims"],
    queryFn: () => api.get<{ claims: ClaimRow[] }>("/api/me/pay/claims"),
    gcTime: GC,
    retry: (n, e) => !isMissingEndpoint(e) && n < 2,
  });
}

export function useMyDeclaration() {
  return useQuery({
    queryKey: [...MY_PAY_KEY, "tax"],
    queryFn: () => api.get<TaxDeclaration>("/api/me/pay/declaration"),
    gcTime: GC,
    retry: (n, e) => !isMissingEndpoint(e) && n < 2,
  });
}

export interface NewClaim { category: string; claimDate: string; amount: number; billNumber?: string; description: string }

export function useCreateClaim() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (b: NewClaim) => api.post<{ id: string }>("/api/me/pay/claims", b),
    onSuccess: () => qc.invalidateQueries({ queryKey: [...MY_PAY_KEY, "claims"] }),
  });
}

export function useWithdrawClaim() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => api.patch(`/api/me/pay/claims/${encodeURIComponent(id)}`, { action: "withdraw" }),
    onSuccess: () => qc.invalidateQueries({ queryKey: [...MY_PAY_KEY, "claims"] }),
  });
}

export function useSaveDeclaration() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (b: { regime: Regime; declared: Declaration; submit: boolean; proofs?: Partial<Record<ProofKey, { amount: number }>> }) =>
      api.put("/api/me/pay/declaration", b),
    onSuccess: () => qc.invalidateQueries({ queryKey: [...MY_PAY_KEY, "tax"] }),
  });
}
