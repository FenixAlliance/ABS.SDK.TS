import { createClient as x, createConfig as F, formDataBodySerializer as u } from "@hey-api/client-fetch";
const r = x(F()), fe = (e) => (e.client ?? r).get({
  url: "/api/v2/AccountingService/AccountGroups",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Ie = (e) => (e.client ?? r).post({
  url: "/api/v2/AccountingService/AccountGroups",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), je = (e) => (e.client ?? r).get({
  url: "/api/v2/AccountingService/AccountGroups/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Ae = (e) => (e.client ?? r).delete({
  url: "/api/v2/AccountingService/AccountGroups/{accountGroupId}",
  ...e
}), Ge = (e) => (e.client ?? r).get({
  url: "/api/v2/AccountingService/AccountGroups/{accountGroupId}",
  ...e
}), Le = (e) => (e.client ?? r).patch({
  url: "/api/v2/AccountingService/AccountGroups/{accountGroupId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Re = (e) => (e.client ?? r).put({
  url: "/api/v2/AccountingService/AccountGroups/{accountGroupId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), be = (e) => (e.client ?? r).get({
  url: "/api/v2/AccountingService/AccountingPeriods",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), ke = (e) => (e.client ?? r).post({
  url: "/api/v2/AccountingService/AccountingPeriods",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), we = (e) => (e.client ?? r).get({
  url: "/api/v2/AccountingService/AccountingPeriods/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Me = (e) => (e.client ?? r).delete({
  url: "/api/v2/AccountingService/AccountingPeriods/{accountingPeriodId}",
  ...e
}), Ee = (e) => (e.client ?? r).get({
  url: "/api/v2/AccountingService/AccountingPeriods/{accountingPeriodId}",
  ...e
}), De = (e) => (e.client ?? r).patch({
  url: "/api/v2/AccountingService/AccountingPeriods/{accountingPeriodId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Be = (e) => (e.client ?? r).put({
  url: "/api/v2/AccountingService/AccountingPeriods/{accountingPeriodId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), $e = (e) => (e.client ?? r).get({
  url: "/api/v2/AccountingService/Summary/Incomes/Sum",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), xe = (e) => (e.client ?? r).get({
  url: "/api/v2/AccountingService/Summary/Expenses/Sum",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Fe = (e) => (e.client ?? r).get({
  url: "/api/v2/AccountingService/Summary/Debits/Sum",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Ue = (e) => (e.client ?? r).get({
  url: "/api/v2/AccountingService/Summary/Credits/Sum",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Oe = (e) => (e.client ?? r).get({
  url: "/api/v2/AccountingService/Accounts",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), We = (e) => (e.client ?? r).post({
  url: "/api/v2/AccountingService/Accounts",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), He = (e) => (e.client ?? r).get({
  url: "/api/v2/AccountingService/Accounts/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), qe = (e) => (e.client ?? r).get({
  url: "/api/v2/AccountingService/Accounts/Root",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Ve = (e) => (e.client ?? r).delete({
  url: "/api/v2/AccountingService/Accounts/{accountId}",
  ...e
}), _e = (e) => (e.client ?? r).get({
  url: "/api/v2/AccountingService/Accounts/{accountId}",
  ...e
}), Je = (e) => (e.client ?? r).patch({
  url: "/api/v2/AccountingService/Accounts/{accountId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), ze = (e) => (e.client ?? r).put({
  url: "/api/v2/AccountingService/Accounts/{accountId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Qe = (e) => (e.client ?? r).post({
  url: "/api/v2/AccountingService/Accounts/Root/Balance",
  ...e
}), Ne = (e) => (e.client ?? r).post({
  url: "/api/v2/AccountingService/Accounts/{accountId}/Balance",
  ...e
}), Ke = (e) => (e.client ?? r).get({
  url: "/api/v2/AccountingService/Accounts/{accountId}/Children",
  ...e
}), Ye = (e) => (e.client ?? r).get({
  url: "/api/v2/AccountingService/Accounts/{accountId}/Entries",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Ze = (e) => (e.client ?? r).post({
  url: "/api/v2/AccountingService/Accounts/{accountId}/Entries",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Xe = (e) => (e.client ?? r).get({
  url: "/api/v2/AccountingService/Accounts/{accountId}/Entries/Debit",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), pe = (e) => (e.client ?? r).get({
  url: "/api/v2/AccountingService/Accounts/{accountId}/Entries/Credit",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), oe = (e) => (e.client ?? r).delete({
  url: "/api/v2/AccountingService/Accounts/{accountId}/Entries/{entryId}",
  ...e
}), er = (e) => (e.client ?? r).get({
  url: "/api/v2/AccountingService/Accounts/{accountId}/Entries/{entryId}",
  ...e
}), rr = (e) => (e.client ?? r).patch({
  url: "/api/v2/AccountingService/Accounts/{accountId}/Entries/{entryId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), ar = (e) => (e.client ?? r).put({
  url: "/api/v2/AccountingService/Accounts/{accountId}/Entries/{entryId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), tr = (e) => (e.client ?? r).get({
  url: "/api/v2/AccountingService/Accounts/{accountId}/Debits",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), cr = (e) => (e.client ?? r).post({
  url: "/api/v2/AccountingService/Accounts/{accountId}/Debits",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), lr = (e) => (e.client ?? r).get({
  url: "/api/v2/AccountingService/Accounts/{accountId}/Debits/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), nr = (e) => (e.client ?? r).get({
  url: "/api/v2/AccountingService/Accounts/{accountId}/Credits",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), ur = (e) => (e.client ?? r).post({
  url: "/api/v2/AccountingService/Accounts/{accountId}/Credits",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), ir = (e) => (e.client ?? r).get({
  url: "/api/v2/AccountingService/Accounts/{accountId}/Credits/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), sr = (e) => (e.client ?? r).get({
  url: "/api/v2/AccountingService/Accounts/Aggregate/Balance",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), dr = (e) => (e.client ?? r).post({
  url: "/api/v2/AccountingService/Accounts/Aggregate",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), gr = (e) => (e.client ?? r).get({
  url: "/api/v2/AccountingService/Accounts/Types",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), vr = (e) => (e.client ?? r).post({
  url: "/api/v2/AccountingService/Accounts/Types",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), hr = (e) => (e.client ?? r).get({
  url: "/api/v2/AccountingService/Accounts/Types/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), mr = (e) => (e.client ?? r).delete({
  url: "/api/v2/AccountingService/Accounts/Types/{accountTypeId}",
  ...e
}), Cr = (e) => (e.client ?? r).get({
  url: "/api/v2/AccountingService/Accounts/Types/{accountTypeId}",
  ...e
}), Sr = (e) => (e.client ?? r).patch({
  url: "/api/v2/AccountingService/Accounts/Types/{accountTypeId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), yr = (e) => (e.client ?? r).put({
  url: "/api/v2/AccountingService/Accounts/Types/{accountTypeId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Tr = (e) => (e.client ?? r).get({
  url: "/api/v2/AccountingService/Accounts/Relations",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Pr = (e) => (e.client ?? r).post({
  url: "/api/v2/AccountingService/Accounts/Relations",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), fr = (e) => (e.client ?? r).get({
  url: "/api/v2/AccountingService/Accounts/Relations/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Ir = (e) => (e.client ?? r).delete({
  url: "/api/v2/AccountingService/Accounts/Relations/{accountRelationId}",
  ...e
}), jr = (e) => (e.client ?? r).patch({
  url: "/api/v2/AccountingService/Accounts/Relations/{accountRelationId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Ar = (e) => (e.client ?? r).put({
  url: "/api/v2/AccountingService/Accounts/Relations/{accountRelationId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Gr = (e) => ((e == null ? void 0 : e.client) ?? r).get({
  url: "/api/v2/AccountingService/Accounts/ChartsOfAccounts",
  ...e
}), Lr = (e) => (e.client ?? r).post({
  url: "/api/v2/AccountingService/Accounts/ChartsOfAccounts/Seed",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Rr = (e) => (e.client ?? r).get({
  url: "/api/v2/AccountingService/Banking",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), br = (e) => (e.client ?? r).post({
  url: "/api/v2/AccountingService/Banking",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), kr = (e) => (e.client ?? r).get({
  url: "/api/v2/AccountingService/Banking/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), wr = (e) => (e.client ?? r).delete({
  url: "/api/v2/AccountingService/Banking/{bankId}",
  ...e
}), Mr = (e) => (e.client ?? r).get({
  url: "/api/v2/AccountingService/Banking/{bankId}",
  ...e
}), Er = (e) => (e.client ?? r).patch({
  url: "/api/v2/AccountingService/Banking/{bankId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Dr = (e) => (e.client ?? r).put({
  url: "/api/v2/AccountingService/Banking/{bankId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Br = (e) => (e.client ?? r).get({
  url: "/api/v2/AccountingService/Banking/{bankId}/Accounts",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), $r = (e) => (e.client ?? r).post({
  url: "/api/v2/AccountingService/Banking/{bankId}/Accounts",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), xr = (e) => (e.client ?? r).get({
  url: "/api/v2/AccountingService/Banking/{bankId}/Accounts/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Fr = (e) => (e.client ?? r).delete({
  url: "/api/v2/AccountingService/Banking/{bankId}/Accounts/{accountId}",
  ...e
}), Ur = (e) => (e.client ?? r).get({
  url: "/api/v2/AccountingService/Banking/{bankId}/Accounts/{accountId}",
  ...e
}), Or = (e) => (e.client ?? r).patch({
  url: "/api/v2/AccountingService/Banking/{bankId}/Accounts/{accountId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Wr = (e) => (e.client ?? r).put({
  url: "/api/v2/AccountingService/Banking/{bankId}/Accounts/{accountId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Hr = (e) => (e.client ?? r).get({
  url: "/api/v2/AccountingService/Banking/{bankId}/Guarantees",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), qr = (e) => (e.client ?? r).post({
  url: "/api/v2/AccountingService/Banking/{bankId}/Guarantees",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Vr = (e) => (e.client ?? r).get({
  url: "/api/v2/AccountingService/Banking/{bankId}/Guarantees/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), _r = (e) => (e.client ?? r).delete({
  url: "/api/v2/AccountingService/Banking/{bankId}/Guarantees/{guaranteeId}",
  ...e
}), Jr = (e) => (e.client ?? r).get({
  url: "/api/v2/AccountingService/Banking/{bankId}/Guarantees/{guaranteeId}",
  ...e
}), zr = (e) => (e.client ?? r).patch({
  url: "/api/v2/AccountingService/Banking/{bankId}/Guarantees/{guaranteeId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Qr = (e) => (e.client ?? r).put({
  url: "/api/v2/AccountingService/Banking/{bankId}/Guarantees/{guaranteeId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Nr = (e) => (e.client ?? r).get({
  url: "/api/v2/AccountingService/Banking/{bankId}/Transactions",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Kr = (e) => (e.client ?? r).post({
  url: "/api/v2/AccountingService/Banking/{bankId}/Transactions",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Yr = (e) => (e.client ?? r).get({
  url: "/api/v2/AccountingService/Banking/{bankId}/Transactions/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Zr = (e) => (e.client ?? r).delete({
  url: "/api/v2/AccountingService/Banking/{bankId}/Transactions/{transactionId}",
  ...e
}), Xr = (e) => (e.client ?? r).get({
  url: "/api/v2/AccountingService/Banking/{bankId}/Transactions/{transactionId}",
  ...e
}), pr = (e) => (e.client ?? r).patch({
  url: "/api/v2/AccountingService/Banking/{bankId}/Transactions/{transactionId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), or = (e) => (e.client ?? r).put({
  url: "/api/v2/AccountingService/Banking/{bankId}/Transactions/{transactionId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), ea = (e) => (e.client ?? r).get({
  url: "/api/v2/AccountingService/BankProfiles",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), ra = (e) => (e.client ?? r).get({
  url: "/api/v2/AccountingService/BankProfiles/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), aa = (e) => (e.client ?? r).get({
  url: "/api/v2/AccountingService/BillableLines/{billableLineId}/Taxes",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), ta = (e) => (e.client ?? r).post({
  url: "/api/v2/AccountingService/BillableLines/{billableLineId}/Taxes",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), ca = (e) => (e.client ?? r).get({
  url: "/api/v2/AccountingService/BillableLines/{billableLineId}/Taxes/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), la = (e) => (e.client ?? r).delete({
  url: "/api/v2/AccountingService/BillableLines/{billableLineId}/Taxes/{taxId}",
  ...e
}), na = (e) => (e.client ?? r).patch({
  url: "/api/v2/AccountingService/BillableLines/{billableLineId}/Taxes/{taxId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), ua = (e) => (e.client ?? r).put({
  url: "/api/v2/AccountingService/BillableLines/{billableLineId}/Taxes/{taxId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), ia = (e) => (e.client ?? r).delete({
  url: "/api/v2/AccountingService/BillingProfiles/{billingProfileId}",
  ...e
}), sa = (e) => (e.client ?? r).get({
  url: "/api/v2/AccountingService/BillingProfiles/{billingProfileId}",
  ...e
}), da = (e) => (e.client ?? r).patch({
  url: "/api/v2/AccountingService/BillingProfiles/{billingProfileId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), ga = (e) => (e.client ?? r).put({
  url: "/api/v2/AccountingService/BillingProfiles/{billingProfileId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), va = (e) => (e.client ?? r).get({
  url: "/api/v2/AccountingService/BillingProfiles",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), ha = (e) => (e.client ?? r).post({
  url: "/api/v2/AccountingService/BillingProfiles",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), ma = (e) => (e.client ?? r).get({
  url: "/api/v2/AccountingService/BillingProfiles/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Ca = (e) => (e.client ?? r).delete({
  url: "/api/v2/AccountingService/Budgets/{budgetId}",
  ...e
}), Sa = (e) => (e.client ?? r).get({
  url: "/api/v2/AccountingService/Budgets/{budgetId}",
  ...e
}), ya = (e) => (e.client ?? r).patch({
  url: "/api/v2/AccountingService/Budgets/{budgetId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Ta = (e) => (e.client ?? r).put({
  url: "/api/v2/AccountingService/Budgets/{budgetId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Pa = (e) => (e.client ?? r).get({
  url: "/api/v2/AccountingService/Budgets",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), fa = (e) => (e.client ?? r).post({
  url: "/api/v2/AccountingService/Budgets",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Ia = (e) => (e.client ?? r).get({
  url: "/api/v2/AccountingService/Budgets/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), ja = (e) => (e.client ?? r).get({
  url: "/api/v2/AccountingService/Budgets/{budgetId}/AccountEntries",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Aa = (e) => (e.client ?? r).post({
  url: "/api/v2/AccountingService/Budgets/{budgetId}/AccountEntries",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Ga = (e) => (e.client ?? r).delete({
  url: "/api/v2/AccountingService/Budgets/{budgetId}/AccountEntries/{entryId}",
  ...e
}), La = (e) => (e.client ?? r).get({
  url: "/api/v2/AccountingService/Budgets/{budgetId}/AccountEntries/{entryId}",
  ...e
}), Ra = (e) => (e.client ?? r).patch({
  url: "/api/v2/AccountingService/Budgets/{budgetId}/AccountEntries/{entryId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), ba = (e) => (e.client ?? r).put({
  url: "/api/v2/AccountingService/Budgets/{budgetId}/AccountEntries/{entryId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), ka = (e) => (e.client ?? r).get({
  url: "/api/v2/AccountingService/Commissions/Commissions",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), wa = (e) => (e.client ?? r).post({
  url: "/api/v2/AccountingService/Commissions/Commissions",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Ma = (e) => (e.client ?? r).get({
  url: "/api/v2/AccountingService/Commissions/Commissions/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Ea = (e) => (e.client ?? r).delete({
  url: "/api/v2/AccountingService/Commissions/Commissions/{commissionId}",
  ...e
}), Da = (e) => (e.client ?? r).get({
  url: "/api/v2/AccountingService/Commissions/Commissions/{commissionId}",
  ...e
}), Ba = (e) => (e.client ?? r).patch({
  url: "/api/v2/AccountingService/Commissions/Commissions/{commissionId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), $a = (e) => (e.client ?? r).put({
  url: "/api/v2/AccountingService/Commissions/Commissions/{commissionId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), xa = (e) => (e.client ?? r).get({
  url: "/api/v2/AccountingService/Commissions/PaymentCommissions",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Fa = (e) => (e.client ?? r).post({
  url: "/api/v2/AccountingService/Commissions/PaymentCommissions",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Ua = (e) => (e.client ?? r).get({
  url: "/api/v2/AccountingService/Commissions/PaymentCommissions/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Oa = (e) => (e.client ?? r).delete({
  url: "/api/v2/AccountingService/Commissions/PaymentCommissions/{paymentCommissionId}",
  ...e
}), Wa = (e) => (e.client ?? r).get({
  url: "/api/v2/AccountingService/Commissions/PaymentCommissions/{paymentCommissionId}",
  ...e
}), Ha = (e) => (e.client ?? r).patch({
  url: "/api/v2/AccountingService/Commissions/PaymentCommissions/{paymentCommissionId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), qa = (e) => (e.client ?? r).put({
  url: "/api/v2/AccountingService/Commissions/PaymentCommissions/{paymentCommissionId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Va = (e) => (e.client ?? r).get({
  url: "/api/v2/AccountingService/CostCentres",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), _a = (e) => (e.client ?? r).post({
  url: "/api/v2/AccountingService/CostCentres",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Ja = (e) => (e.client ?? r).get({
  url: "/api/v2/AccountingService/CostCentres/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), za = (e) => (e.client ?? r).delete({
  url: "/api/v2/AccountingService/CostCentres/{costCentreId}",
  ...e
}), Qa = (e) => (e.client ?? r).get({
  url: "/api/v2/AccountingService/CostCentres/{costCentreId}",
  ...e
}), Na = (e) => (e.client ?? r).patch({
  url: "/api/v2/AccountingService/CostCentres/{costCentreId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Ka = (e) => (e.client ?? r).put({
  url: "/api/v2/AccountingService/CostCentres/{costCentreId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Ya = (e) => (e.client ?? r).get({
  url: "/api/v2/AccountingService/CostCentres/CostCentreGroups",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Za = (e) => (e.client ?? r).post({
  url: "/api/v2/AccountingService/CostCentres/CostCentreGroups",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Xa = (e) => (e.client ?? r).get({
  url: "/api/v2/AccountingService/CostCentres/CostCentreGroups/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), pa = (e) => (e.client ?? r).delete({
  url: "/api/v2/AccountingService/CostCentres/CostCentreGroups/{groupId}",
  ...e
}), oa = (e) => (e.client ?? r).get({
  url: "/api/v2/AccountingService/CostCentres/CostCentreGroups/{groupId}",
  ...e
}), et = (e) => (e.client ?? r).patch({
  url: "/api/v2/AccountingService/CostCentres/CostCentreGroups/{groupId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), rt = (e) => (e.client ?? r).put({
  url: "/api/v2/AccountingService/CostCentres/CostCentreGroups/{groupId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), at = (e) => (e.client ?? r).get({
  url: "/api/v2/AccountingService/CostCentres/CostCentreBudgets",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), tt = (e) => (e.client ?? r).post({
  url: "/api/v2/AccountingService/CostCentres/CostCentreBudgets",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), ct = (e) => (e.client ?? r).delete({
  url: "/api/v2/AccountingService/CostCentres/CostCentreBudgets/{budgetId}",
  ...e
}), lt = (e) => (e.client ?? r).get({
  url: "/api/v2/AccountingService/CostCentres/CostCentreBudgets/{budgetId}",
  ...e
}), nt = (e) => (e.client ?? r).patch({
  url: "/api/v2/AccountingService/CostCentres/CostCentreBudgets/{budgetId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), ut = (e) => (e.client ?? r).put({
  url: "/api/v2/AccountingService/CostCentres/CostCentreBudgets/{budgetId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), it = (e) => (e.client ?? r).get({
  url: "/api/v2/AccountingService/ExpenseClaims",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), st = (e) => (e.client ?? r).post({
  url: "/api/v2/AccountingService/ExpenseClaims",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), dt = (e) => (e.client ?? r).get({
  url: "/api/v2/AccountingService/ExpenseClaims/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), gt = (e) => (e.client ?? r).delete({
  url: "/api/v2/AccountingService/ExpenseClaims/{expenseClaimId}",
  ...e
}), vt = (e) => (e.client ?? r).get({
  url: "/api/v2/AccountingService/ExpenseClaims/{expenseClaimId}",
  ...e
}), ht = (e) => (e.client ?? r).patch({
  url: "/api/v2/AccountingService/ExpenseClaims/{expenseClaimId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), mt = (e) => (e.client ?? r).put({
  url: "/api/v2/AccountingService/ExpenseClaims/{expenseClaimId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Ct = (e) => (e.client ?? r).get({
  url: "/api/v2/AccountingService/ExpenseTypes",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), St = (e) => (e.client ?? r).post({
  url: "/api/v2/AccountingService/ExpenseTypes",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), yt = (e) => (e.client ?? r).get({
  url: "/api/v2/AccountingService/ExpenseTypes/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Tt = (e) => (e.client ?? r).delete({
  url: "/api/v2/AccountingService/ExpenseTypes/{expenseTypeId}",
  ...e
}), Pt = (e) => (e.client ?? r).get({
  url: "/api/v2/AccountingService/ExpenseTypes/{expenseTypeId}",
  ...e
}), ft = (e) => (e.client ?? r).patch({
  url: "/api/v2/AccountingService/ExpenseTypes/{expenseTypeId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), It = (e) => (e.client ?? r).put({
  url: "/api/v2/AccountingService/ExpenseTypes/{expenseTypeId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), jt = (e) => ((e == null ? void 0 : e.client) ?? r).get({
  url: "/version",
  ...e
}), At = (e) => ((e == null ? void 0 : e.client) ?? r).get({
  url: "/health",
  ...e
}), Gt = (e) => ((e == null ? void 0 : e.client) ?? r).get({
  url: "/hello",
  ...e
}), Lt = (e) => (e.client ?? r).post({
  url: "/register",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Rt = (e) => (e.client ?? r).post({
  url: "/login",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), bt = (e) => (e.client ?? r).post({
  url: "/refresh",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), kt = (e) => (e.client ?? r).get({
  url: "/confirmEmail",
  ...e
}), wt = (e) => (e.client ?? r).post({
  url: "/resendConfirmationEmail",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Mt = (e) => (e.client ?? r).post({
  url: "/forgotPassword",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Et = (e) => (e.client ?? r).post({
  url: "/resetPassword",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Dt = (e) => (e.client ?? r).post({
  url: "/manage/2fa",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Bt = (e) => ((e == null ? void 0 : e.client) ?? r).get({
  url: "/manage/info",
  ...e
}), $t = (e) => (e.client ?? r).post({
  url: "/manage/info",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), xt = (e) => ((e == null ? void 0 : e.client) ?? r).post({
  ...u,
  url: "/Account/PerformExternalLogin",
  ...e,
  headers: {
    "Content-Type": null,
    ...e == null ? void 0 : e.headers
  }
}), Ft = (e) => ((e == null ? void 0 : e.client) ?? r).post({
  ...u,
  url: "/Account/Logout",
  ...e,
  headers: {
    "Content-Type": null,
    ...e == null ? void 0 : e.headers
  }
}), Ut = (e) => ((e == null ? void 0 : e.client) ?? r).post({
  ...u,
  url: "/Account/Manage/LinkExternalLogin",
  ...e,
  headers: {
    "Content-Type": null,
    ...e == null ? void 0 : e.headers
  }
}), Ot = (e) => ((e == null ? void 0 : e.client) ?? r).post({
  url: "/Account/Manage/DownloadPersonalData",
  ...e
}), Wt = (e) => (e.client ?? r).get({
  url: "/api/v2/AccountingService/FinancialBooks",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Ht = (e) => (e.client ?? r).post({
  url: "/api/v2/AccountingService/FinancialBooks",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), qt = (e) => (e.client ?? r).get({
  url: "/api/v2/AccountingService/FinancialBooks/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Vt = (e) => (e.client ?? r).delete({
  url: "/api/v2/AccountingService/FinancialBooks/{financialBookId}",
  ...e
}), _t = (e) => (e.client ?? r).get({
  url: "/api/v2/AccountingService/FinancialBooks/{financialBookId}",
  ...e
}), Jt = (e) => (e.client ?? r).patch({
  url: "/api/v2/AccountingService/FinancialBooks/{financialBookId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), zt = (e) => (e.client ?? r).put({
  url: "/api/v2/AccountingService/FinancialBooks/{financialBookId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Qt = (e) => (e.client ?? r).get({
  url: "/api/v2/AccountingService/Fiscals/Authorities",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Nt = (e) => (e.client ?? r).post({
  url: "/api/v2/AccountingService/Fiscals/Authorities",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Kt = (e) => (e.client ?? r).get({
  url: "/api/v2/AccountingService/Fiscals/Authorities/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Yt = (e) => (e.client ?? r).delete({
  url: "/api/v2/AccountingService/Fiscals/Authorities/{authorityId}",
  ...e
}), Zt = (e) => (e.client ?? r).get({
  url: "/api/v2/AccountingService/Fiscals/Authorities/{authorityId}",
  ...e
}), Xt = (e) => (e.client ?? r).patch({
  url: "/api/v2/AccountingService/Fiscals/Authorities/{authorityId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), pt = (e) => (e.client ?? r).put({
  url: "/api/v2/AccountingService/Fiscals/Authorities/{authorityId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), ot = (e) => (e.client ?? r).get({
  url: "/api/v2/AccountingService/Fiscals/Authorities/{authorityId}/FiscalYears",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), ec = (e) => (e.client ?? r).get({
  url: "/api/v2/AccountingService/Fiscals/Authorities/{fiscalAuthorityId}/FiscalYears/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), rc = (e) => (e.client ?? r).get({
  url: "/api/v2/AccountingService/Fiscals/Authorities/{fiscalAuthorityId}/FiscalYears/{fiscalYearId}",
  ...e
}), ac = (e) => (e.client ?? r).post({
  url: "/api/v2/AccountingService/Fiscals/Authorities/FiscalYears",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), tc = (e) => (e.client ?? r).delete({
  url: "/api/v2/AccountingService/Fiscals/Authorities/FiscalYears/{fiscalYearId}",
  ...e
}), cc = (e) => (e.client ?? r).patch({
  url: "/api/v2/AccountingService/Fiscals/Authorities/FiscalYears/{fiscalYearId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), lc = (e) => (e.client ?? r).put({
  url: "/api/v2/AccountingService/Fiscals/Authorities/FiscalYears/{fiscalYearId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), nc = (e) => (e.client ?? r).get({
  url: "/api/v2/AccountingService/Fiscals/Authorities/{authorityId}/EnumerationRanges",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), uc = (e) => (e.client ?? r).get({
  url: "/api/v2/AccountingService/Fiscals/Authorities/{fiscalAuthorityId}/EnumerationRanges/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), ic = (e) => (e.client ?? r).get({
  url: "/api/v2/AccountingService/Fiscals/Authorities/{fiscalAuthorityId}/EnumerationRanges/{enumerationRangeId}",
  ...e
}), sc = (e) => (e.client ?? r).post({
  url: "/api/v2/AccountingService/Fiscals/Authorities/EnumerationRanges",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), dc = (e) => (e.client ?? r).delete({
  url: "/api/v2/AccountingService/Fiscals/Authorities/EnumerationRanges/{enumerationRangeId}",
  ...e
}), gc = (e) => (e.client ?? r).patch({
  url: "/api/v2/AccountingService/Fiscals/Authorities/EnumerationRanges/{enumerationRangeId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), vc = (e) => (e.client ?? r).put({
  url: "/api/v2/AccountingService/Fiscals/Authorities/EnumerationRanges/{enumerationRangeId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), hc = (e) => (e.client ?? r).get({
  url: "/api/v2/AccountingService/Fiscals/Authorities/{authorityId}/IdentificationTypes",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), mc = (e) => (e.client ?? r).get({
  url: "/api/v2/AccountingService/Fiscals/Authorities/{authorityId}/IdentificationTypes/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Cc = (e) => (e.client ?? r).get({
  url: "/api/v2/AccountingService/Fiscals/Authorities/{fiscalAuthorityId}/IdentificationTypes/{identificationTypeId}",
  ...e
}), Sc = (e) => (e.client ?? r).post({
  url: "/api/v2/AccountingService/Fiscals/Authorities/IdentificationTypes",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), yc = (e) => (e.client ?? r).delete({
  url: "/api/v2/AccountingService/Fiscals/Authorities/IdentificationTypes/{identificationTypeId}",
  ...e
}), Tc = (e) => (e.client ?? r).patch({
  url: "/api/v2/AccountingService/Fiscals/Authorities/IdentificationTypes/{identificationTypeId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Pc = (e) => (e.client ?? r).put({
  url: "/api/v2/AccountingService/Fiscals/Authorities/IdentificationTypes/{identificationTypeId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), fc = (e) => (e.client ?? r).get({
  url: "/api/v2/AccountingService/Fiscals/Authorities/{authorityId}/FiscalYears/{fiscalYearId}/FiscalPeriods",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Ic = (e) => (e.client ?? r).get({
  url: "/api/v2/AccountingService/Fiscals/Authorities/{fiscalAuthorityId}/FiscalYears/{fiscalYearId}/FiscalPeriods/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), jc = (e) => (e.client ?? r).get({
  url: "/api/v2/AccountingService/Fiscals/Authorities/{fiscalAuthorityId}/FiscalYears/{fiscalYearId}/FiscalPeriods/{fiscalPeriodId}",
  ...e
}), Ac = (e) => (e.client ?? r).post({
  url: "/api/v2/AccountingService/Fiscals/Authorities/FiscalPeriods",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Gc = (e) => (e.client ?? r).delete({
  url: "/api/v2/AccountingService/Fiscals/Authorities/FiscalPeriods/{fiscalPeriodId}",
  ...e
}), Lc = (e) => (e.client ?? r).patch({
  url: "/api/v2/AccountingService/Fiscals/Authorities/FiscalPeriods/{fiscalPeriodId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Rc = (e) => (e.client ?? r).put({
  url: "/api/v2/AccountingService/Fiscals/Authorities/FiscalPeriods/{fiscalPeriodId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), bc = (e) => (e.client ?? r).post({
  url: "/api/v2/AccountingService/Fiscals/Authorities/FiscalPeriods/{fiscalPeriodId}/Open",
  ...e
}), kc = (e) => (e.client ?? r).post({
  url: "/api/v2/AccountingService/Fiscals/Authorities/FiscalPeriods/{fiscalPeriodId}/Close",
  ...e
}), wc = (e) => (e.client ?? r).get({
  url: "/api/v2/AccountingService/Fiscals/Authorities/{authorityId}/FiscalRegimes",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Mc = (e) => (e.client ?? r).get({
  url: "/api/v2/AccountingService/Fiscals/Authorities/{fiscalAuthorityId}/FiscalRegimes/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Ec = (e) => (e.client ?? r).get({
  url: "/api/v2/AccountingService/Fiscals/Authorities/{fiscalAuthorityId}/FiscalRegimes/{regimeId}",
  ...e
}), Dc = (e) => (e.client ?? r).post({
  url: "/api/v2/AccountingService/Fiscals/Authorities/FiscalRegimes",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Bc = (e) => (e.client ?? r).delete({
  url: "/api/v2/AccountingService/Fiscals/Authorities/FiscalRegimes/{regimeId}",
  ...e
}), $c = (e) => (e.client ?? r).patch({
  url: "/api/v2/AccountingService/Fiscals/Authorities/FiscalRegimes/{regimeId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), xc = (e) => (e.client ?? r).put({
  url: "/api/v2/AccountingService/Fiscals/Authorities/FiscalRegimes/{regimeId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Fc = (e) => (e.client ?? r).get({
  url: "/api/v2/AccountingService/Fiscals/Authorities/{authorityId}/FiscalResponsibilities",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Uc = (e) => (e.client ?? r).get({
  url: "/api/v2/AccountingService/Fiscals/Authorities/{fiscalAuthorityId}/FiscalResponsibilities/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Oc = (e) => (e.client ?? r).get({
  url: "/api/v2/AccountingService/Fiscals/Authorities/{fiscalAuthorityId}/FiscalResponsibilities/{fiscalResponsibilityId}",
  ...e
}), Wc = (e) => (e.client ?? r).post({
  url: "/api/v2/AccountingService/Fiscals/Authorities/FiscalResponsibilities",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Hc = (e) => (e.client ?? r).delete({
  url: "/api/v2/AccountingService/Fiscals/Authorities/FiscalResponsibilities/{fiscalResponsibilityId}",
  ...e
}), qc = (e) => (e.client ?? r).patch({
  url: "/api/v2/AccountingService/Fiscals/Authorities/FiscalResponsibilities/{fiscalResponsibilityId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Vc = (e) => (e.client ?? r).put({
  url: "/api/v2/AccountingService/Fiscals/Authorities/FiscalResponsibilities/{fiscalResponsibilityId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), _c = (e) => (e.client ?? r).get({
  url: "/api/v2/AccountingService/Fiscals/Authorities/{fiscalAuthorityId}/FiscalResponsibilities/{fiscalResponsibilityId}/FiscalResponsibilityRecords",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Jc = (e) => (e.client ?? r).get({
  url: "/api/v2/AccountingService/Fiscals/Authorities/{fiscalAuthorityId}/FiscalResponsibilities/{fiscalResponsibilityId}/FiscalResponsibilityRecords/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), zc = (e) => (e.client ?? r).get({
  url: "/api/v2/AccountingService/Fiscals/Authorities/{fiscalAuthorityId}/FiscalResponsibilities/{fiscalResponsibilityId}/FiscalResponsibilityRecords/{fiscalResponsibilityRecordId}",
  ...e
}), Qc = (e) => (e.client ?? r).post({
  url: "/api/v2/AccountingService/Fiscals/Authorities/FiscalResponsibilityRecords",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Nc = (e) => (e.client ?? r).delete({
  url: "/api/v2/AccountingService/Fiscals/Authorities/FiscalResponsibilityRecords/{fiscalResponsibilityRecordId}",
  ...e
}), Kc = (e) => (e.client ?? r).patch({
  url: "/api/v2/AccountingService/Fiscals/Authorities/FiscalResponsibilityRecords/{fiscalResponsibilityRecordId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Yc = (e) => (e.client ?? r).put({
  url: "/api/v2/AccountingService/Fiscals/Authorities/FiscalResponsibilityRecords/{fiscalResponsibilityRecordId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Zc = (e) => (e.client ?? r).get({
  url: "/api/v2/AccountingService/FiscalYears",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Xc = (e) => (e.client ?? r).post({
  url: "/api/v2/AccountingService/FiscalYears",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), pc = (e) => (e.client ?? r).get({
  url: "/api/v2/AccountingService/FiscalYears/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), oc = (e) => (e.client ?? r).delete({
  url: "/api/v2/AccountingService/FiscalYears/{fiscalYearId}",
  ...e
}), el = (e) => (e.client ?? r).get({
  url: "/api/v2/AccountingService/FiscalYears/{fiscalYearId}",
  ...e
}), rl = (e) => (e.client ?? r).patch({
  url: "/api/v2/AccountingService/FiscalYears/{fiscalYearId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), al = (e) => (e.client ?? r).put({
  url: "/api/v2/AccountingService/FiscalYears/{fiscalYearId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), tl = (e) => (e.client ?? r).get({
  url: "/api/v2/AccountingService/Grants",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), cl = (e) => (e.client ?? r).post({
  url: "/api/v2/AccountingService/Grants",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), ll = (e) => (e.client ?? r).get({
  url: "/api/v2/AccountingService/Grants/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), nl = (e) => (e.client ?? r).delete({
  url: "/api/v2/AccountingService/Grants/{grantId}",
  ...e
}), ul = (e) => (e.client ?? r).get({
  url: "/api/v2/AccountingService/Grants/{grantId}",
  ...e
}), il = (e) => (e.client ?? r).patch({
  url: "/api/v2/AccountingService/Grants/{grantId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), sl = (e) => (e.client ?? r).put({
  url: "/api/v2/AccountingService/Grants/{grantId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), dl = (e) => (e.client ?? r).get({
  url: "/api/v2/AccountingService/InvoiceEnumerationRanges",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), gl = (e) => (e.client ?? r).post({
  url: "/api/v2/AccountingService/InvoiceEnumerationRanges",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), vl = (e) => (e.client ?? r).delete({
  url: "/api/v2/AccountingService/InvoiceEnumerationRanges/{rangeId}",
  ...e
}), hl = (e) => (e.client ?? r).get({
  url: "/api/v2/AccountingService/InvoiceEnumerationRanges/{rangeId}",
  ...e
}), ml = (e) => (e.client ?? r).patch({
  url: "/api/v2/AccountingService/InvoiceEnumerationRanges/{rangeId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Cl = (e) => (e.client ?? r).put({
  url: "/api/v2/AccountingService/InvoiceEnumerationRanges/{rangeId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Sl = (e) => (e.client ?? r).get({
  url: "/api/v2/AccountingService/Journals",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), yl = (e) => (e.client ?? r).post({
  url: "/api/v2/AccountingService/Journals",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Tl = (e) => (e.client ?? r).get({
  url: "/api/v2/AccountingService/Journals/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Pl = (e) => (e.client ?? r).delete({
  url: "/api/v2/AccountingService/Journals/{journalId}",
  ...e
}), fl = (e) => (e.client ?? r).get({
  url: "/api/v2/AccountingService/Journals/{journalId}",
  ...e
}), Il = (e) => (e.client ?? r).patch({
  url: "/api/v2/AccountingService/Journals/{journalId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), jl = (e) => (e.client ?? r).put({
  url: "/api/v2/AccountingService/Journals/{journalId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Al = (e) => (e.client ?? r).post({
  url: "/api/v2/AccountingService/Journals/{journalId}/AssignToBook",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Gl = (e) => (e.client ?? r).get({
  url: "/api/v2/AccountingService/Journals/{journalId}/Entries",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Ll = (e) => (e.client ?? r).post({
  url: "/api/v2/AccountingService/Journals/{journalId}/Entries",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Rl = (e) => (e.client ?? r).get({
  url: "/api/v2/AccountingService/Journals/{journalId}/Entries/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), bl = (e) => (e.client ?? r).delete({
  url: "/api/v2/AccountingService/Journals/{journalId}/Entries/{entryId}",
  ...e
}), kl = (e) => (e.client ?? r).get({
  url: "/api/v2/AccountingService/Journals/{journalId}/Entries/{entryId}",
  ...e
}), wl = (e) => (e.client ?? r).patch({
  url: "/api/v2/AccountingService/Journals/{journalId}/Entries/{entryId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Ml = (e) => (e.client ?? r).put({
  url: "/api/v2/AccountingService/Journals/{journalId}/Entries/{entryId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), El = (e) => (e.client ?? r).get({
  url: "/api/v2/AccountingService/Journals/{journalId}/Entries/Aggregate/Debits",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Dl = (e) => (e.client ?? r).get({
  url: "/api/v2/AccountingService/Journals/{journalId}/Entries/Aggregate/Credits",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Bl = (e) => (e.client ?? r).post({
  url: "/api/v2/AccountingService/Journals/{journalId}/Entries/{entryId}/Post",
  ...e
}), $l = (e) => (e.client ?? r).post({
  url: "/api/v2/AccountingService/Journals/{journalId}/Entries/{entryId}/Reverse",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), xl = (e) => (e.client ?? r).delete({
  url: "/api/v2/AccountingService/JournalTypes/{journalTypeId}",
  ...e
}), Fl = (e) => (e.client ?? r).get({
  url: "/api/v2/AccountingService/JournalTypes/{journalTypeId}",
  ...e
}), Ul = (e) => (e.client ?? r).patch({
  url: "/api/v2/AccountingService/JournalTypes/{journalTypeId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Ol = (e) => (e.client ?? r).put({
  url: "/api/v2/AccountingService/JournalTypes/{journalTypeId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Wl = (e) => (e.client ?? r).get({
  url: "/api/v2/AccountingService/JournalTypes",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Hl = (e) => (e.client ?? r).post({
  url: "/api/v2/AccountingService/JournalTypes",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), ql = (e) => (e.client ?? r).get({
  url: "/api/v2/AccountingService/JournalTypes/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Vl = (e) => (e.client ?? r).get({
  url: "/api/v2/AccountingService/Ledgers",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), _l = (e) => (e.client ?? r).post({
  url: "/api/v2/AccountingService/Ledgers",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Jl = (e) => (e.client ?? r).get({
  url: "/api/v2/AccountingService/Ledgers/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), zl = (e) => (e.client ?? r).delete({
  url: "/api/v2/AccountingService/Ledgers/{ledgerId}",
  ...e
}), Ql = (e) => (e.client ?? r).get({
  url: "/api/v2/AccountingService/Ledgers/{ledgerId}",
  ...e
}), Nl = (e) => (e.client ?? r).patch({
  url: "/api/v2/AccountingService/Ledgers/{ledgerId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Kl = (e) => (e.client ?? r).put({
  url: "/api/v2/AccountingService/Ledgers/{ledgerId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Yl = (e) => (e.client ?? r).get({
  url: "/api/v2/AccountingService/LedgerTypes",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Zl = (e) => (e.client ?? r).post({
  url: "/api/v2/AccountingService/LedgerTypes",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Xl = (e) => (e.client ?? r).get({
  url: "/api/v2/AccountingService/LedgerTypes/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), pl = (e) => (e.client ?? r).delete({
  url: "/api/v2/AccountingService/LedgerTypes/{ledgerTypeId}",
  ...e
}), ol = (e) => (e.client ?? r).get({
  url: "/api/v2/AccountingService/LedgerTypes/{ledgerTypeId}",
  ...e
}), en = (e) => (e.client ?? r).patch({
  url: "/api/v2/AccountingService/LedgerTypes/{ledgerTypeId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), rn = (e) => (e.client ?? r).put({
  url: "/api/v2/AccountingService/LedgerTypes/{ledgerTypeId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), an = (e) => (e.client ?? r).delete({
  url: "/api/v2/AccountingService/Loans/{loanId}",
  ...e
}), tn = (e) => (e.client ?? r).get({
  url: "/api/v2/AccountingService/Loans/{loanId}",
  ...e
}), cn = (e) => (e.client ?? r).patch({
  url: "/api/v2/AccountingService/Loans/{loanId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), ln = (e) => (e.client ?? r).put({
  url: "/api/v2/AccountingService/Loans/{loanId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), nn = (e) => (e.client ?? r).get({
  url: "/api/v2/AccountingService/Loans",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), un = (e) => (e.client ?? r).post({
  url: "/api/v2/AccountingService/Loans",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), sn = (e) => (e.client ?? r).get({
  url: "/api/v2/AccountingService/Loans/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), dn = (e) => (e.client ?? r).get({
  url: "/api/v2/AccountingService/Loans/Applications",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), gn = (e) => (e.client ?? r).post({
  url: "/api/v2/AccountingService/Loans/Applications",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), vn = (e) => (e.client ?? r).get({
  url: "/api/v2/AccountingService/Loans/Applications/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), hn = (e) => (e.client ?? r).delete({
  url: "/api/v2/AccountingService/Loans/Applications/{applicationId}",
  ...e
}), mn = (e) => (e.client ?? r).get({
  url: "/api/v2/AccountingService/Loans/Applications/{applicationId}",
  ...e
}), Cn = (e) => (e.client ?? r).patch({
  url: "/api/v2/AccountingService/Loans/Applications/{applicationId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Sn = (e) => (e.client ?? r).put({
  url: "/api/v2/AccountingService/Loans/Applications/{applicationId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), yn = (e) => (e.client ?? r).get({
  url: "/api/v2/AccountingService/Loans/Types",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Tn = (e) => (e.client ?? r).post({
  url: "/api/v2/AccountingService/Loans/Types",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Pn = (e) => (e.client ?? r).get({
  url: "/api/v2/AccountingService/Loans/Types/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), fn = (e) => (e.client ?? r).delete({
  url: "/api/v2/AccountingService/Loans/Types/{loanTypeId}",
  ...e
}), In = (e) => (e.client ?? r).get({
  url: "/api/v2/AccountingService/Loans/Types/{loanTypeId}",
  ...e
}), jn = (e) => (e.client ?? r).patch({
  url: "/api/v2/AccountingService/Loans/Types/{loanTypeId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), An = (e) => (e.client ?? r).put({
  url: "/api/v2/AccountingService/Loans/Types/{loanTypeId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Gn = (e) => (e.client ?? r).get({
  url: "/api/v2/AccountingService/PostingExecutions",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Ln = (e) => (e.client ?? r).get({
  url: "/api/v2/AccountingService/PostingExecutions/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Rn = (e) => (e.client ?? r).get({
  url: "/api/v2/AccountingService/Receipts",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), bn = (e) => (e.client ?? r).post({
  url: "/api/v2/AccountingService/Receipts",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), kn = (e) => (e.client ?? r).get({
  url: "/api/v2/AccountingService/Receipts/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), wn = (e) => (e.client ?? r).delete({
  url: "/api/v2/AccountingService/Receipts/{receiptId}",
  ...e
}), Mn = (e) => (e.client ?? r).get({
  url: "/api/v2/AccountingService/Receipts/{receiptId}",
  ...e
}), En = (e) => (e.client ?? r).patch({
  url: "/api/v2/AccountingService/Receipts/{receiptId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Dn = (e) => (e.client ?? r).put({
  url: "/api/v2/AccountingService/Receipts/{receiptId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Bn = (e) => (e.client ?? r).get({
  url: "/api/v2/AccountingService/Reports/TrialBalance",
  ...e
}), $n = (e) => (e.client ?? r).get({
  url: "/api/v2/AccountingService/Shares/Classes",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), xn = (e) => (e.client ?? r).post({
  url: "/api/v2/AccountingService/Shares/Classes",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Fn = (e) => (e.client ?? r).get({
  url: "/api/v2/AccountingService/Shares/Classes/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Un = (e) => (e.client ?? r).delete({
  url: "/api/v2/AccountingService/Shares/Classes/{shareClassId}",
  ...e
}), On = (e) => (e.client ?? r).get({
  url: "/api/v2/AccountingService/Shares/Classes/{shareClassId}",
  ...e
}), Wn = (e) => (e.client ?? r).patch({
  url: "/api/v2/AccountingService/Shares/Classes/{shareClassId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Hn = (e) => (e.client ?? r).put({
  url: "/api/v2/AccountingService/Shares/Classes/{shareClassId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), qn = (e) => (e.client ?? r).get({
  url: "/api/v2/AccountingService/Shares/Issuances",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Vn = (e) => (e.client ?? r).post({
  url: "/api/v2/AccountingService/Shares/Issuances",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), _n = (e) => (e.client ?? r).get({
  url: "/api/v2/AccountingService/Shares/Issuances/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Jn = (e) => (e.client ?? r).get({
  url: "/api/v2/AccountingService/Shares/Issuances/Sum",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), zn = (e) => (e.client ?? r).delete({
  url: "/api/v2/AccountingService/Shares/Issuances/{issuanceId}",
  ...e
}), Qn = (e) => (e.client ?? r).get({
  url: "/api/v2/AccountingService/Shares/Issuances/{issuanceId}",
  ...e
}), Nn = (e) => (e.client ?? r).patch({
  url: "/api/v2/AccountingService/Shares/Issuances/{issuanceId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Kn = (e) => (e.client ?? r).put({
  url: "/api/v2/AccountingService/Shares/Issuances/{issuanceId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Yn = (e) => (e.client ?? r).get({
  url: "/api/v2/AccountingService/Shares/Transfers",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Zn = (e) => (e.client ?? r).post({
  url: "/api/v2/AccountingService/Shares/Transfers",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Xn = (e) => (e.client ?? r).get({
  url: "/api/v2/AccountingService/Shares/Transfers/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), pn = (e) => (e.client ?? r).delete({
  url: "/api/v2/AccountingService/Shares/Transfers/{transferId}",
  ...e
}), on = (e) => (e.client ?? r).get({
  url: "/api/v2/AccountingService/Shares/Transfers/{transferId}",
  ...e
}), eu = (e) => (e.client ?? r).patch({
  url: "/api/v2/AccountingService/Shares/Transfers/{transferId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), ru = (e) => (e.client ?? r).put({
  url: "/api/v2/AccountingService/Shares/Transfers/{transferId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), au = (e) => (e.client ?? r).get({
  url: "/api/v2/AccountingService/Shares/TransferReasons",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), tu = (e) => (e.client ?? r).post({
  url: "/api/v2/AccountingService/Shares/TransferReasons",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), cu = (e) => (e.client ?? r).get({
  url: "/api/v2/AccountingService/Shares/TransferReasons/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), lu = (e) => (e.client ?? r).delete({
  url: "/api/v2/AccountingService/Shares/TransferReasons/{reasonId}",
  ...e
}), nu = (e) => (e.client ?? r).get({
  url: "/api/v2/AccountingService/Shares/TransferReasons/{reasonId}",
  ...e
}), uu = (e) => (e.client ?? r).patch({
  url: "/api/v2/AccountingService/Shares/TransferReasons/{reasonId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), iu = (e) => (e.client ?? r).put({
  url: "/api/v2/AccountingService/Shares/TransferReasons/{reasonId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), su = (e) => (e.client ?? r).get({
  url: "/api/v2/AccountingService/TaxClasses",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), du = (e) => (e.client ?? r).post({
  url: "/api/v2/AccountingService/TaxClasses",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), gu = (e) => (e.client ?? r).get({
  url: "/api/v2/AccountingService/TaxClasses/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), vu = (e) => (e.client ?? r).delete({
  url: "/api/v2/AccountingService/TaxClasses/{id}",
  ...e
}), hu = (e) => (e.client ?? r).get({
  url: "/api/v2/AccountingService/TaxClasses/{id}",
  ...e
}), mu = (e) => (e.client ?? r).patch({
  url: "/api/v2/AccountingService/TaxClasses/{id}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Cu = (e) => (e.client ?? r).put({
  url: "/api/v2/AccountingService/TaxClasses/{id}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Su = (e) => (e.client ?? r).get({
  url: "/api/v2/AccountingService/TaxPolicies",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), yu = (e) => (e.client ?? r).post({
  url: "/api/v2/AccountingService/TaxPolicies",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Tu = (e) => (e.client ?? r).get({
  url: "/api/v2/AccountingService/TaxPolicies/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Pu = (e) => (e.client ?? r).get({
  url: "/api/v2/AccountingService/TaxPolicies/ByAuthority/{authorityId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), fu = (e) => (e.client ?? r).delete({
  url: "/api/v2/AccountingService/TaxPolicies/{id}",
  ...e
}), Iu = (e) => (e.client ?? r).get({
  url: "/api/v2/AccountingService/TaxPolicies/{id}",
  ...e
}), ju = (e) => (e.client ?? r).patch({
  url: "/api/v2/AccountingService/TaxPolicies/{id}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Au = (e) => (e.client ?? r).put({
  url: "/api/v2/AccountingService/TaxPolicies/{id}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Gu = (e) => (e.client ?? r).get({
  url: "/api/v2/AccountingService/TaxPolicies/{taxPolicyId}/ItemTaxPolicyRecords",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Lu = (e) => (e.client ?? r).post({
  url: "/api/v2/AccountingService/TaxPolicies/{taxPolicyId}/ItemTaxPolicyRecords",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Ru = (e) => (e.client ?? r).delete({
  url: "/api/v2/AccountingService/TaxPolicies/{taxPolicyId}/ItemTaxPolicyRecords/{itemTaxPolicyRecordId}",
  ...e
}), bu = (e) => (e.client ?? r).get({
  url: "/api/v2/AccountingService/TaxPolicies/{taxPolicyId}/ItemTaxPolicyRecords/{itemTaxPolicyRecordId}",
  ...e
}), ku = (e) => (e.client ?? r).patch({
  url: "/api/v2/AccountingService/TaxPolicies/{taxPolicyId}/ItemTaxPolicyRecords/{itemTaxPolicyRecordId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), wu = (e) => (e.client ?? r).put({
  url: "/api/v2/AccountingService/TaxPolicies/{taxPolicyId}/ItemTaxPolicyRecords/{itemTaxPolicyRecordId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Mu = (e) => (e.client ?? r).get({
  url: "/api/v2/AccountingService/TaxPolicies/{taxPolicyId}/AppliedTaxPolicyRecords",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Eu = (e) => (e.client ?? r).post({
  url: "/api/v2/AccountingService/TaxPolicies/{taxPolicyId}/AppliedTaxPolicyRecords",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Du = (e) => (e.client ?? r).get({
  url: "/api/v2/AccountingService/TaxPolicies/{taxPolicyId}/AppliedTaxPolicyRecords/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Bu = (e) => (e.client ?? r).delete({
  url: "/api/v2/AccountingService/TaxPolicies/{taxPolicyId}/AppliedTaxPolicyRecords/{appliedTaxPolicyRecordId}",
  ...e
}), $u = (e) => (e.client ?? r).get({
  url: "/api/v2/AccountingService/TaxPolicies/{taxPolicyId}/AppliedTaxPolicyRecords/{appliedTaxPolicyRecordId}",
  ...e
}), xu = (e) => (e.client ?? r).patch({
  url: "/api/v2/AccountingService/TaxPolicies/{taxPolicyId}/AppliedTaxPolicyRecords/{appliedTaxPolicyRecordId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Fu = (e) => (e.client ?? r).put({
  url: "/api/v2/AccountingService/TaxPolicies/{taxPolicyId}/AppliedTaxPolicyRecords/{appliedTaxPolicyRecordId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Uu = (e) => (e.client ?? r).get({
  url: "/api/v2/AccountingService/TaxRates",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Ou = (e) => (e.client ?? r).post({
  url: "/api/v2/AccountingService/TaxRates",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Wu = (e) => (e.client ?? r).get({
  url: "/api/v2/AccountingService/TaxRates/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Hu = (e) => (e.client ?? r).delete({
  url: "/api/v2/AccountingService/TaxRates/{id}",
  ...e
}), qu = (e) => (e.client ?? r).get({
  url: "/api/v2/AccountingService/TaxRates/{id}",
  ...e
}), Vu = (e) => (e.client ?? r).patch({
  url: "/api/v2/AccountingService/TaxRates/{id}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), _u = (e) => (e.client ?? r).put({
  url: "/api/v2/AccountingService/TaxRates/{id}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Ju = (e) => (e.client ?? r).get({
  url: "/api/v2/AccountingService/Transactions",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), zu = (e) => (e.client ?? r).post({
  url: "/api/v2/AccountingService/Transactions",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Qu = (e) => (e.client ?? r).get({
  url: "/api/v2/AccountingService/Transactions/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Nu = (e) => (e.client ?? r).delete({
  url: "/api/v2/AccountingService/Transactions/{transactionId}",
  ...e
}), Ku = (e) => (e.client ?? r).get({
  url: "/api/v2/AccountingService/Transactions/{transactionId}",
  ...e
}), Yu = (e) => (e.client ?? r).patch({
  url: "/api/v2/AccountingService/Transactions/{transactionId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Zu = (e) => (e.client ?? r).put({
  url: "/api/v2/AccountingService/Transactions/{transactionId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Xu = (e) => (e.client ?? r).get({
  url: "/api/v2/AccountingService/Transactions/Categories",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), pu = (e) => (e.client ?? r).post({
  url: "/api/v2/AccountingService/Transactions/Categories",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), ou = (e) => (e.client ?? r).get({
  url: "/api/v2/AccountingService/Transactions/Categories/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), ei = (e) => (e.client ?? r).delete({
  url: "/api/v2/AccountingService/Transactions/Categories/{categoryId}",
  ...e
}), ri = (e) => (e.client ?? r).get({
  url: "/api/v2/AccountingService/Transactions/Categories/{categoryId}",
  ...e
}), ai = (e) => (e.client ?? r).patch({
  url: "/api/v2/AccountingService/Transactions/Categories/{categoryId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), ti = (e) => (e.client ?? r).put({
  url: "/api/v2/AccountingService/Transactions/Categories/{categoryId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), RCe = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  accountGroupsCreateAccountGroup: Ie,
  accountGroupsDeleteAccountGroup: Ae,
  accountGroupsGetAccountGroup: Ge,
  accountGroupsGetAccountGroups: fe,
  accountGroupsGetAccountGroupsCount: je,
  accountGroupsPatchAccountGroup: Le,
  accountGroupsUpdateAccountGroup: Re,
  accountingPeriodsCreateAccountingPeriod: ke,
  accountingPeriodsDeleteAccountingPeriod: Me,
  accountingPeriodsGetAccountingPeriod: Ee,
  accountingPeriodsGetAccountingPeriods: be,
  accountingPeriodsGetAccountingPeriodsCount: we,
  accountingPeriodsPatchAccountingPeriod: De,
  accountingPeriodsUpdateAccountingPeriod: Be,
  accountingSummaryGetCreditsSum: Ue,
  accountingSummaryGetDebitsSum: Fe,
  accountingSummaryGetExpensesSum: xe,
  accountingSummaryGetIncomesSum: $e,
  accountsAggregateAccountsBalance: sr,
  accountsBalanceAccount: Ne,
  accountsBalanceRootAccount: Qe,
  accountsCreateAccount: We,
  accountsCreateAccountCredit: ur,
  accountsCreateAccountDebit: cr,
  accountsCreateAccountEntry: Ze,
  accountsCreateAccountRelation: Pr,
  accountsCreateAccountType: vr,
  accountsDeleteAccount: Ve,
  accountsDeleteAccountEntry: oe,
  accountsDeleteAccountRelation: Ir,
  accountsDeleteAccountType: mr,
  accountsGetAccountAggregate: dr,
  accountsGetAccountCredits: nr,
  accountsGetAccountCreditsCount: ir,
  accountsGetAccountDebits: tr,
  accountsGetAccountDebitsCount: lr,
  accountsGetAccountDetails: _e,
  accountsGetAccountEntries: Ye,
  accountsGetAccountEntry: er,
  accountsGetAccountRelations: Tr,
  accountsGetAccountRelationsCount: fr,
  accountsGetAccountTypeById: Cr,
  accountsGetAccountTypes: gr,
  accountsGetAccountTypesCount: hr,
  accountsGetAccounts: Oe,
  accountsGetAccountsCount: He,
  accountsGetChartsOfAccounts: Gr,
  accountsGetChildAccounts: Ke,
  accountsGetCreditAccountEntries: pe,
  accountsGetDebitAccountEntries: Xe,
  accountsGetRootAccounts: qe,
  accountsPatchAccount: Je,
  accountsPatchAccountEntry: rr,
  accountsPatchAccountRelation: jr,
  accountsPatchAccountType: Sr,
  accountsSeedChartOfAccounts: Lr,
  accountsUpdateAccount: ze,
  accountsUpdateAccountEntry: ar,
  accountsUpdateAccountRelation: Ar,
  accountsUpdateAccountType: yr,
  bankProfilesGetBankProfiles: ea,
  bankProfilesGetBankProfilesCount: ra,
  bankingCreateBank: br,
  bankingCreateBankAccount: $r,
  bankingCreateBankGuarantee: qr,
  bankingCreateBankTransaction: Kr,
  bankingDeleteBank: wr,
  bankingDeleteBankAccount: Fr,
  bankingDeleteBankGuarantee: _r,
  bankingDeleteBankTransaction: Zr,
  bankingGetBank: Mr,
  bankingGetBankAccount: Ur,
  bankingGetBankAccounts: Br,
  bankingGetBankAccountsCount: xr,
  bankingGetBankGuarantee: Jr,
  bankingGetBankGuarantees: Hr,
  bankingGetBankGuaranteesCount: Vr,
  bankingGetBankTransaction: Xr,
  bankingGetBankTransactions: Nr,
  bankingGetBankTransactionsCount: Yr,
  bankingGetBanks: Rr,
  bankingGetBanksCount: kr,
  bankingPatchBank: Er,
  bankingPatchBankAccount: Or,
  bankingPatchBankGuarantee: zr,
  bankingPatchBankTransaction: pr,
  bankingUpdateBank: Dr,
  bankingUpdateBankAccount: Wr,
  bankingUpdateBankGuarantee: Qr,
  bankingUpdateBankTransaction: or,
  billableLineTaxesCreateBillableLineTax: ta,
  billableLineTaxesDeleteBillableLineTax: la,
  billableLineTaxesGetBillableLineTaxes: aa,
  billableLineTaxesGetBillableLineTaxesCount: ca,
  billableLineTaxesPatchBillableLineTax: na,
  billableLineTaxesUpdateBillableLineTax: ua,
  billingProfilesCreateBillingProfile: ha,
  billingProfilesDeleteBillingProfile: ia,
  billingProfilesGetBillingProfileById: sa,
  billingProfilesGetBillingProfiles: va,
  billingProfilesGetBillingProfilesCount: ma,
  billingProfilesPatchBillingProfile: da,
  billingProfilesUpdateBillingProfile: ga,
  budgetsCreateBudget: fa,
  budgetsCreateBudgetAccountEntry: Aa,
  budgetsDeleteBudget: Ca,
  budgetsDeleteBudgetAccountEntry: Ga,
  budgetsGetBudgetAccountEntriesCollection: ja,
  budgetsGetBudgetAccountEntry: La,
  budgetsGetBudgetDetails: Sa,
  budgetsGetBudgets: Pa,
  budgetsGetBudgetsCount: Ia,
  budgetsPatchBudget: ya,
  budgetsPatchBudgetAccountEntry: Ra,
  budgetsUpdateBudget: Ta,
  budgetsUpdateBudgetAccountEntry: ba,
  commissionsCreateCommission: wa,
  commissionsCreatePaymentCommission: Fa,
  commissionsDeleteCommission: Ea,
  commissionsDeletePaymentCommission: Oa,
  commissionsGetCommission: Da,
  commissionsGetCommissions: ka,
  commissionsGetCommissionsCount: Ma,
  commissionsGetPaymentCommission: Wa,
  commissionsGetPaymentCommissions: xa,
  commissionsGetPaymentCommissionsCount: Ua,
  commissionsPatchCommission: Ba,
  commissionsPatchPaymentCommission: Ha,
  commissionsUpdateCommission: $a,
  commissionsUpdatePaymentCommission: qa,
  costCentresCreateCostCentre: _a,
  costCentresCreateCostCentreBudget: tt,
  costCentresCreateCostCentreGroup: Za,
  costCentresDeleteCostCentre: za,
  costCentresDeleteCostCentreBudget: ct,
  costCentresDeleteCostCentreGroup: pa,
  costCentresGetCostCentre: Qa,
  costCentresGetCostCentreBudget: lt,
  costCentresGetCostCentreBudgets: at,
  costCentresGetCostCentreGroup: oa,
  costCentresGetCostCentreGroups: Ya,
  costCentresGetCostCentreGroupsCount: Xa,
  costCentresGetCostCentres: Va,
  costCentresGetCostCentresCount: Ja,
  costCentresPatchCostCentre: Na,
  costCentresPatchCostCentreBudget: nt,
  costCentresPatchCostCentreGroup: et,
  costCentresUpdateCostCentre: Ka,
  costCentresUpdateCostCentreBudget: ut,
  costCentresUpdateCostCentreGroup: rt,
  expenseClaimsCreateExpenseClaim: st,
  expenseClaimsDeleteExpenseClaim: gt,
  expenseClaimsGetExpenseClaim: vt,
  expenseClaimsGetExpenseClaims: it,
  expenseClaimsGetExpenseClaimsCount: dt,
  expenseClaimsPatchExpenseClaim: ht,
  expenseClaimsUpdateExpenseClaim: mt,
  expenseTypesCreateExpenseType: St,
  expenseTypesDeleteExpenseType: Tt,
  expenseTypesGetExpenseType: Pt,
  expenseTypesGetExpenseTypes: Ct,
  expenseTypesGetExpenseTypesCount: yt,
  expenseTypesPatchExpenseType: ft,
  expenseTypesUpdateExpenseType: It,
  financialBooksCreateFinancialBook: Ht,
  financialBooksDeleteFinancialBook: Vt,
  financialBooksGetFinancialBookDetails: _t,
  financialBooksGetFinancialBooks: Wt,
  financialBooksGetFinancialBooksCount: qt,
  financialBooksPatchFinancialBook: Jt,
  financialBooksUpdateFinancialBook: zt,
  fiscalAuthoritiesCreateFiscalAuthority: Nt,
  fiscalAuthoritiesDeleteFiscalAuthority: Yt,
  fiscalAuthoritiesGetFiscalAuthorities: Qt,
  fiscalAuthoritiesGetFiscalAuthoritiesCount: Kt,
  fiscalAuthoritiesGetFiscalAuthority: Zt,
  fiscalAuthoritiesPatchFiscalAuthority: Xt,
  fiscalAuthoritiesUpdateFiscalAuthority: pt,
  fiscalAuthorityYearsCreateFiscalYear: ac,
  fiscalAuthorityYearsDeleteFiscalYear: tc,
  fiscalAuthorityYearsGetFiscalYear: rc,
  fiscalAuthorityYearsGetFiscalYears: ot,
  fiscalAuthorityYearsGetFiscalYearsCount: ec,
  fiscalAuthorityYearsPatchFiscalAuthorityYear: cc,
  fiscalAuthorityYearsUpdateFiscalYear: lc,
  fiscalEnumerationRangesCreateInvoiceEnumerationRange: sc,
  fiscalEnumerationRangesDeleteInvoiceEnumerationRange: dc,
  fiscalEnumerationRangesGetInvoiceEnumerationRange: ic,
  fiscalEnumerationRangesGetInvoiceEnumerationRanges: nc,
  fiscalEnumerationRangesGetInvoiceEnumerationRangesCount: uc,
  fiscalEnumerationRangesPatchFiscalEnumerationRange: gc,
  fiscalEnumerationRangesUpdateInvoiceEnumerationRange: vc,
  fiscalIdentificationTypesCreateFiscalIdentificationType: Sc,
  fiscalIdentificationTypesDeleteFiscalIdentificationType: yc,
  fiscalIdentificationTypesGetFiscalIdentificationType: Cc,
  fiscalIdentificationTypesGetFiscalIdentificationTypes: hc,
  fiscalIdentificationTypesGetFiscalIdentificationTypesCount: mc,
  fiscalIdentificationTypesPatchFiscalIdentificationType: Tc,
  fiscalIdentificationTypesUpdateFiscalIdentificationType: Pc,
  fiscalPeriodsCloseFiscalPeriod: kc,
  fiscalPeriodsCreateFiscalPeriod: Ac,
  fiscalPeriodsDeleteFiscalPeriod: Gc,
  fiscalPeriodsGetFiscalPeriod: jc,
  fiscalPeriodsGetFiscalPeriods: fc,
  fiscalPeriodsGetFiscalPeriodsCount: Ic,
  fiscalPeriodsOpenFiscalPeriod: bc,
  fiscalPeriodsPatchFiscalPeriod: Lc,
  fiscalPeriodsUpdateFiscalPeriod: Rc,
  fiscalRegimesCreateFiscalRegime: Dc,
  fiscalRegimesDeleteFiscalRegime: Bc,
  fiscalRegimesGetFiscalRegime: Ec,
  fiscalRegimesGetFiscalRegimes: wc,
  fiscalRegimesGetFiscalRegimesCount: Mc,
  fiscalRegimesPatchFiscalRegime: $c,
  fiscalRegimesUpdateFiscalRegime: xc,
  fiscalResponsibilitiesCreateFiscalResponsibility: Wc,
  fiscalResponsibilitiesDeleteFiscalResponsibility: Hc,
  fiscalResponsibilitiesGetFiscalResponsibilities: Fc,
  fiscalResponsibilitiesGetFiscalResponsibilitiesCount: Uc,
  fiscalResponsibilitiesGetFiscalResponsibility: Oc,
  fiscalResponsibilitiesPatchFiscalResponsibility: qc,
  fiscalResponsibilitiesUpdateFiscalResponsibility: Vc,
  fiscalResponsibilityRecordsCreateFiscalResponsibilityRecord: Qc,
  fiscalResponsibilityRecordsDeleteFiscalResponsibilityRecord: Nc,
  fiscalResponsibilityRecordsGetFiscalResponsibilityRecord: zc,
  fiscalResponsibilityRecordsGetFiscalResponsibilityRecords: _c,
  fiscalResponsibilityRecordsGetFiscalResponsibilityRecordsCount: Jc,
  fiscalResponsibilityRecordsPatchFiscalResponsibilityRecord: Kc,
  fiscalResponsibilityRecordsUpdateFiscalResponsibilityRecord: Yc,
  fiscalYearsCreateFiscalYear: Xc,
  fiscalYearsDeleteFiscalYear: oc,
  fiscalYearsGetFiscalYearDetails: el,
  fiscalYearsGetFiscalYears: Zc,
  fiscalYearsGetFiscalYearsCount: pc,
  fiscalYearsPatchFiscalYear: rl,
  fiscalYearsUpdateFiscalYear: al,
  grantsCreateGrant: cl,
  grantsDeleteGrant: nl,
  grantsGetGrantDetails: ul,
  grantsGetGrants: tl,
  grantsGetGrantsCount: ll,
  grantsPatchGrant: il,
  grantsUpdateGrant: sl,
  invoiceEnumerationRangesCreateInvoiceEnumerationRange: gl,
  invoiceEnumerationRangesDeleteInvoiceEnumerationRange: vl,
  invoiceEnumerationRangesGetInvoiceEnumerationRangeDetails: hl,
  invoiceEnumerationRangesGetInvoiceEnumerationRanges: dl,
  invoiceEnumerationRangesPatchInvoiceEnumerationRange: ml,
  invoiceEnumerationRangesUpdateInvoiceEnumerationRange: Cl,
  journalTypesCreateJournalType: Hl,
  journalTypesDeleteJournalType: xl,
  journalTypesGetJournalTypeDetails: Fl,
  journalTypesGetJournalTypes: Wl,
  journalTypesGetJournalTypesCount: ql,
  journalTypesPatchJournalType: Ul,
  journalTypesUpdateJournalType: Ol,
  journalsAggregateJournalEntryCredits: Dl,
  journalsAggregateJournalEntryDebits: El,
  journalsAssignJournalToBook: Al,
  journalsCountJournals: Tl,
  journalsCreateJournal: yl,
  journalsCreateJournalEntry: Ll,
  journalsDeleteJournal: Pl,
  journalsDeleteJournalEntry: bl,
  journalsGetJournalDetails: fl,
  journalsGetJournalEntries: Gl,
  journalsGetJournalEntriesCount: Rl,
  journalsGetJournalEntryDetails: kl,
  journalsGetJournals: Sl,
  journalsPatchJournal: Il,
  journalsPatchJournalEntry: wl,
  journalsPostJournalEntry: Bl,
  journalsReverseJournalEntry: $l,
  journalsUpdateJournal: jl,
  journalsUpdateJournalEntry: Ml,
  ledgerTypesCreateLedgerType: Zl,
  ledgerTypesDeleteLedgerType: pl,
  ledgerTypesGetLedgerTypeDetails: ol,
  ledgerTypesGetLedgerTypes: Yl,
  ledgerTypesGetLedgerTypesCount: Xl,
  ledgerTypesPatchLedgerType: en,
  ledgerTypesUpdateLedgerType: rn,
  ledgersCreateLedger: _l,
  ledgersDeleteLedger: zl,
  ledgersGetLedgerDetails: Ql,
  ledgersGetLedgers: Vl,
  ledgersGetLedgersCount: Jl,
  ledgersPatchLedger: Nl,
  ledgersUpdateLedger: Kl,
  loansCreateLoan: un,
  loansCreateLoanApplication: gn,
  loansCreateLoanType: Tn,
  loansDeleteLoan: an,
  loansDeleteLoanApplication: hn,
  loansDeleteLoanType: fn,
  loansGetLoanApplicationDetails: mn,
  loansGetLoanApplications: dn,
  loansGetLoanApplicationsCount: vn,
  loansGetLoanDetails: tn,
  loansGetLoanTypeById: In,
  loansGetLoanTypes: yn,
  loansGetLoanTypesCount: Pn,
  loansGetLoans: nn,
  loansGetLoansCount: sn,
  loansPatchLoan: cn,
  loansPatchLoanApplication: Cn,
  loansPatchLoanType: jn,
  loansUpdateLoan: ln,
  loansUpdateLoanApplication: Sn,
  loansUpdateLoanType: An,
  platformGetHealth: At,
  platformGetHello: Gt,
  platformGetManageInfo: Bt,
  platformGetVersion: jt,
  platformMapIdentityApiConfirmEmail: kt,
  platformPostAccountLogout: Ft,
  platformPostAccountManageDownloadPersonalData: Ot,
  platformPostAccountManageLinkExternalLogin: Ut,
  platformPostAccountPerformExternalLogin: xt,
  platformPostForgotPassword: Mt,
  platformPostLogin: Rt,
  platformPostManage2Fa: Dt,
  platformPostManageInfo: $t,
  platformPostRefresh: bt,
  platformPostRegister: Lt,
  platformPostResendConfirmationEmail: wt,
  platformPostResetPassword: Et,
  postingExecutionsCountPostingExecutions: Ln,
  postingExecutionsGetPostingExecutions: Gn,
  receiptsCreateReceipt: bn,
  receiptsDeleteReceipt: wn,
  receiptsGetReceiptDetails: Mn,
  receiptsGetReceipts: Rn,
  receiptsGetReceiptsCount: kn,
  receiptsPatchReceipt: En,
  receiptsUpdateReceipt: Dn,
  reportsGetTrialBalance: Bn,
  sharesCreateShareClass: xn,
  sharesCreateShareIssuance: Vn,
  sharesCreateShareTransfer: Zn,
  sharesCreateShareTransferReason: tu,
  sharesDeleteShareClass: Un,
  sharesDeleteShareIssuance: zn,
  sharesDeleteShareTransfer: pn,
  sharesDeleteShareTransferReason: lu,
  sharesGetShareClass: On,
  sharesGetShareClasses: $n,
  sharesGetShareClassesCount: Fn,
  sharesGetShareIssuance: Qn,
  sharesGetShareIssuances: qn,
  sharesGetShareIssuancesCount: _n,
  sharesGetShareIssuancesSum: Jn,
  sharesGetShareTransfer: on,
  sharesGetShareTransferReason: nu,
  sharesGetShareTransferReasons: au,
  sharesGetShareTransferReasonsCount: cu,
  sharesGetShareTransfers: Yn,
  sharesGetShareTransfersCount: Xn,
  sharesPatchShareClass: Wn,
  sharesPatchShareIssuance: Nn,
  sharesPatchShareTransfer: eu,
  sharesPatchShareTransferReason: uu,
  sharesUpdateShareClass: Hn,
  sharesUpdateShareIssuance: Kn,
  sharesUpdateShareTransfer: ru,
  sharesUpdateShareTransferReason: iu,
  taxClassesCreateTaxClass: du,
  taxClassesDeleteTaxClass: vu,
  taxClassesGetTaxClass: hu,
  taxClassesGetTaxClasses: su,
  taxClassesGetTaxClassesCount: gu,
  taxClassesPatchTaxClass: mu,
  taxClassesUpdateTaxClass: Cu,
  taxPoliciesCreateAppliedTaxPolicyRecord: Eu,
  taxPoliciesCreateItemTaxPolicyRecord: Lu,
  taxPoliciesCreateTaxPolicy: yu,
  taxPoliciesDeleteAppliedTaxPolicyRecord: Bu,
  taxPoliciesDeleteItemTaxPolicyRecord: Ru,
  taxPoliciesDeleteTaxPolicy: fu,
  taxPoliciesGetAppliedTaxPolicyRecord: $u,
  taxPoliciesGetAppliedTaxPolicyRecords: Mu,
  taxPoliciesGetAppliedTaxPolicyRecordsCount: Du,
  taxPoliciesGetItemTaxPolicyRecord: bu,
  taxPoliciesGetItemTaxPolicyRecords: Gu,
  taxPoliciesGetTaxPolicies: Su,
  taxPoliciesGetTaxPoliciesByAuthority: Pu,
  taxPoliciesGetTaxPoliciesCount: Tu,
  taxPoliciesGetTaxPolicy: Iu,
  taxPoliciesPatchAppliedTaxPolicyRecord: xu,
  taxPoliciesPatchItemTaxPolicyRecord: ku,
  taxPoliciesPatchTaxPolicy: ju,
  taxPoliciesUpdateAppliedTaxPolicyRecord: Fu,
  taxPoliciesUpdateItemTaxPolicyRecord: wu,
  taxPoliciesUpdateTaxPolicy: Au,
  taxRatesCreateTaxRate: Ou,
  taxRatesDeleteTaxRate: Hu,
  taxRatesGetTaxRate: qu,
  taxRatesGetTaxRates: Uu,
  taxRatesGetTaxRatesCount: Wu,
  taxRatesPatchTaxRate: Vu,
  taxRatesUpdateTaxRate: _u,
  transactionsCreateTransaction: zu,
  transactionsCreateTransactionCategory: pu,
  transactionsDeleteTransaction: Nu,
  transactionsDeleteTransactionCategory: ei,
  transactionsGetTransaction: Ku,
  transactionsGetTransactionCategories: Xu,
  transactionsGetTransactionCategoriesCount: ou,
  transactionsGetTransactionCategory: ri,
  transactionsGetTransactions: Ju,
  transactionsGetTransactionsCount: Qu,
  transactionsPatchTransaction: Yu,
  transactionsPatchTransactionCategory: ai,
  transactionsUpdateTransaction: Zu,
  transactionsUpdateTransactionCategory: ti
}, Symbol.toStringTag, { value: "Module" })), _ = x(F()), ci = (e) => (e.client ?? _).get({
  url: "/api/v2/ActivitiesService/ActivityFeeds",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), li = (e) => (e.client ?? _).get({
  url: "/api/v2/ActivitiesService/ActivityFeeds/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), ni = (e) => (e.client ?? _).get({
  url: "/api/v2/ActivitiesService/ActivityFeeds/{activityFeedId}",
  ...e
}), ui = (e) => (e.client ?? _).get({
  url: "/api/v2/ActivitiesService/ActivityFeeds/{activityFeedId}/Activities",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), ii = (e) => (e.client ?? _).post({
  url: "/api/v2/ActivitiesService/ActivityFeeds/{activityFeedId}/Activities",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), si = (e) => (e.client ?? _).get({
  url: "/api/v2/ActivitiesService/ActivityFeeds/{activityFeedId}/Activities/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), di = (e) => (e.client ?? _).delete({
  url: "/api/v2/ActivitiesService/ActivityFeeds/{activityFeedId}/Activities/{activityId}",
  ...e
}), gi = (e) => (e.client ?? _).get({
  url: "/api/v2/ActivitiesService/ActivityFeeds/{activityFeedId}/Activities/{activityId}",
  ...e
}), vi = (e) => (e.client ?? _).patch({
  url: "/api/v2/ActivitiesService/ActivityFeeds/{activityFeedId}/Activities/{activityId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), hi = (e) => (e.client ?? _).put({
  url: "/api/v2/ActivitiesService/ActivityFeeds/{activityFeedId}/Activities/{activityId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), mi = (e) => (e.client ?? _).get({
  url: "/api/v2/ActivitiesService/Activities/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Ci = (e) => (e.client ?? _).get({
  url: "/api/v2/ActivitiesService/ActivityTypes",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Si = (e) => (e.client ?? _).post({
  url: "/api/v2/ActivitiesService/ActivityTypes",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), yi = (e) => (e.client ?? _).get({
  url: "/api/v2/ActivitiesService/ActivityTypes/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Ti = (e) => (e.client ?? _).delete({
  url: "/api/v2/ActivitiesService/ActivityTypes/{activityTypeId}",
  ...e
}), Pi = (e) => (e.client ?? _).get({
  url: "/api/v2/ActivitiesService/ActivityTypes/{activityTypeId}",
  ...e
}), fi = (e) => (e.client ?? _).patch({
  url: "/api/v2/ActivitiesService/ActivityTypes/{activityTypeId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Ii = (e) => (e.client ?? _).put({
  url: "/api/v2/ActivitiesService/ActivityTypes/{activityTypeId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), ji = (e) => ((e == null ? void 0 : e.client) ?? _).get({
  url: "/version",
  ...e
}), Ai = (e) => ((e == null ? void 0 : e.client) ?? _).get({
  url: "/health",
  ...e
}), Gi = (e) => ((e == null ? void 0 : e.client) ?? _).get({
  url: "/hello",
  ...e
}), Li = (e) => (e.client ?? _).post({
  url: "/register",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Ri = (e) => (e.client ?? _).post({
  url: "/login",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), bi = (e) => (e.client ?? _).post({
  url: "/refresh",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), ki = (e) => (e.client ?? _).get({
  url: "/confirmEmail",
  ...e
}), wi = (e) => (e.client ?? _).post({
  url: "/resendConfirmationEmail",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Mi = (e) => (e.client ?? _).post({
  url: "/forgotPassword",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Ei = (e) => (e.client ?? _).post({
  url: "/resetPassword",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Di = (e) => (e.client ?? _).post({
  url: "/manage/2fa",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Bi = (e) => ((e == null ? void 0 : e.client) ?? _).get({
  url: "/manage/info",
  ...e
}), $i = (e) => (e.client ?? _).post({
  url: "/manage/info",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), xi = (e) => ((e == null ? void 0 : e.client) ?? _).post({
  ...u,
  url: "/Account/PerformExternalLogin",
  ...e,
  headers: {
    "Content-Type": null,
    ...e == null ? void 0 : e.headers
  }
}), Fi = (e) => ((e == null ? void 0 : e.client) ?? _).post({
  ...u,
  url: "/Account/Logout",
  ...e,
  headers: {
    "Content-Type": null,
    ...e == null ? void 0 : e.headers
  }
}), Ui = (e) => ((e == null ? void 0 : e.client) ?? _).post({
  ...u,
  url: "/Account/Manage/LinkExternalLogin",
  ...e,
  headers: {
    "Content-Type": null,
    ...e == null ? void 0 : e.headers
  }
}), Oi = (e) => ((e == null ? void 0 : e.client) ?? _).post({
  url: "/Account/Manage/DownloadPersonalData",
  ...e
}), bCe = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  activityFeedsCountActivityTypes: yi,
  activityFeedsCreateActivity: ii,
  activityFeedsCreateActivityType: Si,
  activityFeedsDeleteActivity: di,
  activityFeedsDeleteActivityType: Ti,
  activityFeedsGetActivities: ui,
  activityFeedsGetActivitiesCount: si,
  activityFeedsGetActivity: gi,
  activityFeedsGetActivityFeed: ni,
  activityFeedsGetActivityFeeds: ci,
  activityFeedsGetActivityFeedsCount: li,
  activityFeedsGetActivityRecordsCount: mi,
  activityFeedsGetActivityTypeById: Pi,
  activityFeedsGetActivityTypes: Ci,
  activityFeedsPatchActivity: vi,
  activityFeedsPatchActivityType: fi,
  activityFeedsUpdateActivity: hi,
  activityFeedsUpdateActivityType: Ii,
  platformGetHealth: Ai,
  platformGetHello: Gi,
  platformGetManageInfo: Bi,
  platformGetVersion: ji,
  platformMapIdentityApiConfirmEmail: ki,
  platformPostAccountLogout: Fi,
  platformPostAccountManageDownloadPersonalData: Oi,
  platformPostAccountManageLinkExternalLogin: Ui,
  platformPostAccountPerformExternalLogin: xi,
  platformPostForgotPassword: Mi,
  platformPostLogin: Ri,
  platformPostManage2Fa: Di,
  platformPostManageInfo: $i,
  platformPostRefresh: bi,
  platformPostRegister: Li,
  platformPostResendConfirmationEmail: wi,
  platformPostResetPassword: Ei
}, Symbol.toStringTag, { value: "Module" })), re = x(F()), Wi = (e) => (e.client ?? re).get({
  url: "/api/v2/AnalyticsService/Datasets",
  ...e
}), Hi = (e) => ((e == null ? void 0 : e.client) ?? re).get({
  url: "/version",
  ...e
}), qi = (e) => ((e == null ? void 0 : e.client) ?? re).get({
  url: "/health",
  ...e
}), Vi = (e) => ((e == null ? void 0 : e.client) ?? re).get({
  url: "/hello",
  ...e
}), _i = (e) => (e.client ?? re).post({
  url: "/register",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Ji = (e) => (e.client ?? re).post({
  url: "/login",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), zi = (e) => (e.client ?? re).post({
  url: "/refresh",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Qi = (e) => (e.client ?? re).get({
  url: "/confirmEmail",
  ...e
}), Ni = (e) => (e.client ?? re).post({
  url: "/resendConfirmationEmail",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Ki = (e) => (e.client ?? re).post({
  url: "/forgotPassword",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Yi = (e) => (e.client ?? re).post({
  url: "/resetPassword",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Zi = (e) => (e.client ?? re).post({
  url: "/manage/2fa",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Xi = (e) => ((e == null ? void 0 : e.client) ?? re).get({
  url: "/manage/info",
  ...e
}), pi = (e) => (e.client ?? re).post({
  url: "/manage/info",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), oi = (e) => ((e == null ? void 0 : e.client) ?? re).post({
  ...u,
  url: "/Account/PerformExternalLogin",
  ...e,
  headers: {
    "Content-Type": null,
    ...e == null ? void 0 : e.headers
  }
}), es = (e) => ((e == null ? void 0 : e.client) ?? re).post({
  ...u,
  url: "/Account/Logout",
  ...e,
  headers: {
    "Content-Type": null,
    ...e == null ? void 0 : e.headers
  }
}), rs = (e) => ((e == null ? void 0 : e.client) ?? re).post({
  ...u,
  url: "/Account/Manage/LinkExternalLogin",
  ...e,
  headers: {
    "Content-Type": null,
    ...e == null ? void 0 : e.headers
  }
}), as = (e) => ((e == null ? void 0 : e.client) ?? re).post({
  url: "/Account/Manage/DownloadPersonalData",
  ...e
}), ts = (e) => (e.client ?? re).post({
  url: "/api/v2/AnalyticsService/Queries/Execute",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), kCe = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  datasetsGetCatalog: Wi,
  platformGetHealth: qi,
  platformGetHello: Vi,
  platformGetManageInfo: Xi,
  platformGetVersion: Hi,
  platformMapIdentityApiConfirmEmail: Qi,
  platformPostAccountLogout: es,
  platformPostAccountManageDownloadPersonalData: as,
  platformPostAccountManageLinkExternalLogin: rs,
  platformPostAccountPerformExternalLogin: oi,
  platformPostForgotPassword: Ki,
  platformPostLogin: Ji,
  platformPostManage2Fa: Zi,
  platformPostManageInfo: pi,
  platformPostRefresh: zi,
  platformPostRegister: _i,
  platformPostResendConfirmationEmail: Ni,
  platformPostResetPassword: Yi,
  queriesExecute: ts
}, Symbol.toStringTag, { value: "Module" })), Z = x(F()), cs = (e) => (e.client ?? Z).get({
  url: "/api/v2/ApprovalsService/Pending",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), ls = (e) => (e.client ?? Z).get({
  url: "/api/v2/ApprovalsService/Pending/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), ns = (e) => (e.client ?? Z).get({
  url: "/api/v2/ApprovalsService/{ticketId}",
  ...e
}), us = (e) => (e.client ?? Z).post({
  url: "/api/v2/ApprovalsService/{ticketId}/Decide",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), is = (e) => (e.client ?? Z).post({
  url: "/api/v2/ApprovalsService/{ticketId}/Cancel",
  ...e
}), ss = (e) => (e.client ?? Z).post({
  url: "/api/v2/ApprovalsService/{ticketId}/Reassign",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), ds = (e) => ((e == null ? void 0 : e.client) ?? Z).get({
  url: "/version",
  ...e
}), gs = (e) => ((e == null ? void 0 : e.client) ?? Z).get({
  url: "/health",
  ...e
}), vs = (e) => ((e == null ? void 0 : e.client) ?? Z).get({
  url: "/hello",
  ...e
}), hs = (e) => (e.client ?? Z).post({
  url: "/register",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), ms = (e) => (e.client ?? Z).post({
  url: "/login",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Cs = (e) => (e.client ?? Z).post({
  url: "/refresh",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Ss = (e) => (e.client ?? Z).get({
  url: "/confirmEmail",
  ...e
}), ys = (e) => (e.client ?? Z).post({
  url: "/resendConfirmationEmail",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Ts = (e) => (e.client ?? Z).post({
  url: "/forgotPassword",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Ps = (e) => (e.client ?? Z).post({
  url: "/resetPassword",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), fs = (e) => (e.client ?? Z).post({
  url: "/manage/2fa",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Is = (e) => ((e == null ? void 0 : e.client) ?? Z).get({
  url: "/manage/info",
  ...e
}), js = (e) => (e.client ?? Z).post({
  url: "/manage/info",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), As = (e) => ((e == null ? void 0 : e.client) ?? Z).post({
  ...u,
  url: "/Account/PerformExternalLogin",
  ...e,
  headers: {
    "Content-Type": null,
    ...e == null ? void 0 : e.headers
  }
}), Gs = (e) => ((e == null ? void 0 : e.client) ?? Z).post({
  ...u,
  url: "/Account/Logout",
  ...e,
  headers: {
    "Content-Type": null,
    ...e == null ? void 0 : e.headers
  }
}), Ls = (e) => ((e == null ? void 0 : e.client) ?? Z).post({
  ...u,
  url: "/Account/Manage/LinkExternalLogin",
  ...e,
  headers: {
    "Content-Type": null,
    ...e == null ? void 0 : e.headers
  }
}), Rs = (e) => ((e == null ? void 0 : e.client) ?? Z).post({
  url: "/Account/Manage/DownloadPersonalData",
  ...e
}), wCe = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  approvalsCancelApproval: is,
  approvalsDecideApproval: us,
  approvalsGetApprovalDetail: ns,
  approvalsGetPendingApprovals: cs,
  approvalsGetPendingApprovalsCount: ls,
  approvalsReassignApproval: ss,
  platformGetHealth: gs,
  platformGetHello: vs,
  platformGetManageInfo: Is,
  platformGetVersion: ds,
  platformMapIdentityApiConfirmEmail: Ss,
  platformPostAccountLogout: Gs,
  platformPostAccountManageDownloadPersonalData: Rs,
  platformPostAccountManageLinkExternalLogin: Ls,
  platformPostAccountPerformExternalLogin: As,
  platformPostForgotPassword: Ts,
  platformPostLogin: ms,
  platformPostManage2Fa: fs,
  platformPostManageInfo: js,
  platformPostRefresh: Cs,
  platformPostRegister: hs,
  platformPostResendConfirmationEmail: ys,
  platformPostResetPassword: Ps
}, Symbol.toStringTag, { value: "Module" })), P = x(F()), bs = (e) => (e.client ?? P).get({
  url: "/api/v2/AssetsService/AssetCategories",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), ks = (e) => (e.client ?? P).post({
  url: "/api/v2/AssetsService/AssetCategories",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), ws = (e) => (e.client ?? P).delete({
  url: "/api/v2/AssetsService/AssetCategories/{categoryId}",
  ...e
}), Ms = (e) => (e.client ?? P).get({
  url: "/api/v2/AssetsService/AssetCategories/{categoryId}",
  ...e
}), Es = (e) => (e.client ?? P).patch({
  url: "/api/v2/AssetsService/AssetCategories/{categoryId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Ds = (e) => (e.client ?? P).put({
  url: "/api/v2/AssetsService/AssetCategories/{categoryId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Bs = (e) => (e.client ?? P).get({
  url: "/api/v2/AssetsService/AssetCategories/count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), $s = (e) => (e.client ?? P).get({
  url: "/api/v2/AssetsService/Assets",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), xs = (e) => (e.client ?? P).post({
  url: "/api/v2/AssetsService/Assets",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Fs = (e) => (e.client ?? P).get({
  url: "/api/v2/AssetsService/Assets/count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Us = (e) => (e.client ?? P).delete({
  url: "/api/v2/AssetsService/Assets/{assetId}",
  ...e
}), Os = (e) => (e.client ?? P).get({
  url: "/api/v2/AssetsService/Assets/{assetId}",
  ...e
}), Ws = (e) => (e.client ?? P).patch({
  url: "/api/v2/AssetsService/Assets/{assetId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Hs = (e) => (e.client ?? P).put({
  url: "/api/v2/AssetsService/Assets/{assetId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), qs = (e) => (e.client ?? P).get({
  url: "/api/v2/AssetsService/Assets/Categories",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Vs = (e) => (e.client ?? P).post({
  url: "/api/v2/AssetsService/Assets/Categories",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), _s = (e) => (e.client ?? P).get({
  url: "/api/v2/AssetsService/Assets/Categories/count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Js = (e) => (e.client ?? P).delete({
  url: "/api/v2/AssetsService/Assets/Categories/{categoryId}",
  ...e
}), zs = (e) => (e.client ?? P).get({
  url: "/api/v2/AssetsService/Assets/Categories/{categoryId}",
  ...e
}), Qs = (e) => (e.client ?? P).patch({
  url: "/api/v2/AssetsService/Assets/Categories/{categoryId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Ns = (e) => (e.client ?? P).put({
  url: "/api/v2/AssetsService/Assets/Categories/{categoryId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Ks = (e) => (e.client ?? P).get({
  url: "/api/v2/AssetsService/Assets/{assetId}/Repairs",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Ys = (e) => (e.client ?? P).post({
  url: "/api/v2/AssetsService/Assets/{assetId}/Repairs",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Zs = (e) => (e.client ?? P).get({
  url: "/api/v2/AssetsService/Assets/{assetId}/Repairs/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Xs = (e) => (e.client ?? P).delete({
  url: "/api/v2/AssetsService/Assets/{assetId}/Repairs/{repairId}",
  ...e
}), ps = (e) => (e.client ?? P).get({
  url: "/api/v2/AssetsService/Assets/{assetId}/Repairs/{repairId}",
  ...e
}), os = (e) => (e.client ?? P).patch({
  url: "/api/v2/AssetsService/Assets/{assetId}/Repairs/{repairId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), ed = (e) => (e.client ?? P).put({
  url: "/api/v2/AssetsService/Assets/{assetId}/Repairs/{repairId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), rd = (e) => (e.client ?? P).get({
  url: "/api/v2/AssetsService/Assets/{assetId}/ValueAmends",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), ad = (e) => (e.client ?? P).post({
  url: "/api/v2/AssetsService/Assets/{assetId}/ValueAmends",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), td = (e) => (e.client ?? P).get({
  url: "/api/v2/AssetsService/Assets/{assetId}/ValueAmends/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), cd = (e) => (e.client ?? P).delete({
  url: "/api/v2/AssetsService/Assets/{assetId}/ValueAmends/{amendId}",
  ...e
}), ld = (e) => (e.client ?? P).get({
  url: "/api/v2/AssetsService/Assets/{assetId}/ValueAmends/{amendId}",
  ...e
}), nd = (e) => (e.client ?? P).patch({
  url: "/api/v2/AssetsService/Assets/{assetId}/ValueAmends/{amendId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), ud = (e) => (e.client ?? P).put({
  url: "/api/v2/AssetsService/Assets/{assetId}/ValueAmends/{amendId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), id = (e) => (e.client ?? P).get({
  url: "/api/v2/AssetsService/Assets/{assetId}/DepreciationRecords",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), sd = (e) => (e.client ?? P).post({
  url: "/api/v2/AssetsService/Assets/{assetId}/DepreciationRecords",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), dd = (e) => (e.client ?? P).get({
  url: "/api/v2/AssetsService/Assets/{assetId}/DepreciationRecords/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), gd = (e) => (e.client ?? P).delete({
  url: "/api/v2/AssetsService/Assets/{assetId}/DepreciationRecords/{recordId}",
  ...e
}), vd = (e) => (e.client ?? P).get({
  url: "/api/v2/AssetsService/Assets/{assetId}/DepreciationRecords/{recordId}",
  ...e
}), hd = (e) => (e.client ?? P).patch({
  url: "/api/v2/AssetsService/Assets/{assetId}/DepreciationRecords/{recordId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), md = (e) => (e.client ?? P).put({
  url: "/api/v2/AssetsService/Assets/{assetId}/DepreciationRecords/{recordId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Cd = (e) => (e.client ?? P).get({
  url: "/api/v2/AssetsService/Assets/{assetId}/Transfers",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Sd = (e) => (e.client ?? P).post({
  url: "/api/v2/AssetsService/Assets/{assetId}/Transfers",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), yd = (e) => (e.client ?? P).get({
  url: "/api/v2/AssetsService/Assets/{assetId}/Transfers/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Td = (e) => (e.client ?? P).delete({
  url: "/api/v2/AssetsService/Assets/{assetId}/Transfers/{transferId}",
  ...e
}), Pd = (e) => (e.client ?? P).get({
  url: "/api/v2/AssetsService/Assets/{assetId}/Transfers/{transferId}",
  ...e
}), fd = (e) => (e.client ?? P).patch({
  url: "/api/v2/AssetsService/Assets/{assetId}/Transfers/{transferId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Id = (e) => (e.client ?? P).put({
  url: "/api/v2/AssetsService/Assets/{assetId}/Transfers/{transferId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), jd = (e) => (e.client ?? P).get({
  url: "/api/v2/AssetsService/AssetTransfers",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Ad = (e) => (e.client ?? P).post({
  url: "/api/v2/AssetsService/AssetTransfers",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Gd = (e) => (e.client ?? P).get({
  url: "/api/v2/AssetsService/AssetTransfers/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Ld = (e) => (e.client ?? P).delete({
  url: "/api/v2/AssetsService/AssetTransfers/{transferId}",
  ...e
}), Rd = (e) => (e.client ?? P).get({
  url: "/api/v2/AssetsService/AssetTransfers/{transferId}",
  ...e
}), bd = (e) => (e.client ?? P).patch({
  url: "/api/v2/AssetsService/AssetTransfers/{transferId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), kd = (e) => (e.client ?? P).put({
  url: "/api/v2/AssetsService/AssetTransfers/{transferId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), wd = (e) => (e.client ?? P).get({
  url: "/api/v2/AssetsService/AssetTypes",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Md = (e) => (e.client ?? P).post({
  url: "/api/v2/AssetsService/AssetTypes",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Ed = (e) => (e.client ?? P).delete({
  url: "/api/v2/AssetsService/AssetTypes/{typeId}",
  ...e
}), Dd = (e) => (e.client ?? P).get({
  url: "/api/v2/AssetsService/AssetTypes/{typeId}",
  ...e
}), Bd = (e) => (e.client ?? P).patch({
  url: "/api/v2/AssetsService/AssetTypes/{typeId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), $d = (e) => (e.client ?? P).put({
  url: "/api/v2/AssetsService/AssetTypes/{typeId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), xd = (e) => (e.client ?? P).get({
  url: "/api/v2/AssetsService/AssetTypes/count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Fd = (e) => ((e == null ? void 0 : e.client) ?? P).get({
  url: "/version",
  ...e
}), Ud = (e) => ((e == null ? void 0 : e.client) ?? P).get({
  url: "/health",
  ...e
}), Od = (e) => ((e == null ? void 0 : e.client) ?? P).get({
  url: "/hello",
  ...e
}), Wd = (e) => (e.client ?? P).post({
  url: "/register",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Hd = (e) => (e.client ?? P).post({
  url: "/login",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), qd = (e) => (e.client ?? P).post({
  url: "/refresh",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Vd = (e) => (e.client ?? P).get({
  url: "/confirmEmail",
  ...e
}), _d = (e) => (e.client ?? P).post({
  url: "/resendConfirmationEmail",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Jd = (e) => (e.client ?? P).post({
  url: "/forgotPassword",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), zd = (e) => (e.client ?? P).post({
  url: "/resetPassword",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Qd = (e) => (e.client ?? P).post({
  url: "/manage/2fa",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Nd = (e) => ((e == null ? void 0 : e.client) ?? P).get({
  url: "/manage/info",
  ...e
}), Kd = (e) => (e.client ?? P).post({
  url: "/manage/info",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Yd = (e) => ((e == null ? void 0 : e.client) ?? P).post({
  ...u,
  url: "/Account/PerformExternalLogin",
  ...e,
  headers: {
    "Content-Type": null,
    ...e == null ? void 0 : e.headers
  }
}), Zd = (e) => ((e == null ? void 0 : e.client) ?? P).post({
  ...u,
  url: "/Account/Logout",
  ...e,
  headers: {
    "Content-Type": null,
    ...e == null ? void 0 : e.headers
  }
}), Xd = (e) => ((e == null ? void 0 : e.client) ?? P).post({
  ...u,
  url: "/Account/Manage/LinkExternalLogin",
  ...e,
  headers: {
    "Content-Type": null,
    ...e == null ? void 0 : e.headers
  }
}), pd = (e) => ((e == null ? void 0 : e.client) ?? P).post({
  url: "/Account/Manage/DownloadPersonalData",
  ...e
}), MCe = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  assetCategoriesCreateAssetCategory: ks,
  assetCategoriesDeleteAssetCategory: ws,
  assetCategoriesGetAssetCategories: bs,
  assetCategoriesGetAssetCategoriesCount: Bs,
  assetCategoriesGetAssetCategory: Ms,
  assetCategoriesPatchAssetCategory: Es,
  assetCategoriesUpdateAssetCategory: Ds,
  assetTransfersCreateAssetTransfer: Ad,
  assetTransfersDeleteAssetTransfer: Ld,
  assetTransfersGetAssetTransfer: Rd,
  assetTransfersGetAssetTransfers: jd,
  assetTransfersGetAssetTransfersCount: Gd,
  assetTransfersPatchAssetTransfer: bd,
  assetTransfersUpdateAssetTransfer: kd,
  assetTypesCreateAssetType: Md,
  assetTypesDeleteAssetType: Ed,
  assetTypesGetAssetType: Dd,
  assetTypesGetAssetTypes: wd,
  assetTypesGetAssetTypesCount: xd,
  assetTypesPatchAssetType: Bd,
  assetTypesUpdateAssetType: $d,
  assetsCreateAsset: xs,
  assetsCreateAssetAssetCategory: Vs,
  assetsCreateAssetDepreciationRecord: sd,
  assetsCreateAssetRepair: Ys,
  assetsCreateAssetTransfer: Sd,
  assetsCreateAssetValueAmend: ad,
  assetsDeleteAsset: Us,
  assetsDeleteAssetAssetCategory: Js,
  assetsDeleteAssetDepreciationRecord: gd,
  assetsDeleteAssetRepair: Xs,
  assetsDeleteAssetTransfer: Td,
  assetsDeleteAssetValueAmend: cd,
  assetsGetAsset: Os,
  assetsGetAssetAssetCategories: qs,
  assetsGetAssetAssetCategoriesCount: _s,
  assetsGetAssetAssetCategory: zs,
  assetsGetAssetDepreciationRecord: vd,
  assetsGetAssetDepreciationRecords: id,
  assetsGetAssetDepreciationRecordsCount: dd,
  assetsGetAssetRepair: ps,
  assetsGetAssetRepairs: Ks,
  assetsGetAssetRepairsCount: Zs,
  assetsGetAssetTransfer: Pd,
  assetsGetAssetTransfers: Cd,
  assetsGetAssetTransfersCount: yd,
  assetsGetAssetValueAmend: ld,
  assetsGetAssetValueAmends: rd,
  assetsGetAssetValueAmendsCount: td,
  assetsGetAssets: $s,
  assetsGetAssetsCount: Fs,
  assetsPatchAsset: Ws,
  assetsPatchAssetAssetCategory: Qs,
  assetsPatchAssetDepreciationRecord: hd,
  assetsPatchAssetRepair: os,
  assetsPatchAssetTransfer: fd,
  assetsPatchAssetValueAmend: nd,
  assetsUpdateAsset: Hs,
  assetsUpdateAssetAssetCategory: Ns,
  assetsUpdateAssetDepreciationRecord: md,
  assetsUpdateAssetRepair: ed,
  assetsUpdateAssetTransfer: Id,
  assetsUpdateAssetValueAmend: ud,
  platformGetHealth: Ud,
  platformGetHello: Od,
  platformGetManageInfo: Nd,
  platformGetVersion: Fd,
  platformMapIdentityApiConfirmEmail: Vd,
  platformPostAccountLogout: Zd,
  platformPostAccountManageDownloadPersonalData: pd,
  platformPostAccountManageLinkExternalLogin: Xd,
  platformPostAccountPerformExternalLogin: Yd,
  platformPostForgotPassword: Jd,
  platformPostLogin: Hd,
  platformPostManage2Fa: Qd,
  platformPostManageInfo: Kd,
  platformPostRefresh: qd,
  platformPostRegister: Wd,
  platformPostResendConfirmationEmail: _d,
  platformPostResetPassword: zd
}, Symbol.toStringTag, { value: "Module" })), q = x(F()), od = (e) => (e.client ?? q).get({
  url: "/api/v2/BlockchainsService/Blockchains",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), eg = (e) => (e.client ?? q).post({
  url: "/api/v2/BlockchainsService/Blockchains",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), rg = (e) => (e.client ?? q).get({
  url: "/api/v2/BlockchainsService/Blockchains/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), ag = (e) => (e.client ?? q).delete({
  url: "/api/v2/BlockchainsService/Blockchains/{id}",
  ...e
}), tg = (e) => (e.client ?? q).get({
  url: "/api/v2/BlockchainsService/Blockchains/{id}",
  ...e
}), cg = (e) => (e.client ?? q).patch({
  url: "/api/v2/BlockchainsService/Blockchains/{id}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), lg = (e) => (e.client ?? q).put({
  url: "/api/v2/BlockchainsService/Blockchains/{id}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), ng = (e) => (e.client ?? q).get({
  url: "/api/v2/BlockchainsService/Blockchains/{blockchainId}/Blocks",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), ug = (e) => (e.client ?? q).post({
  url: "/api/v2/BlockchainsService/Blockchains/{blockchainId}/Blocks",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), ig = (e) => (e.client ?? q).get({
  url: "/api/v2/BlockchainsService/Blockchains/{blockchainId}/Blocks/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), sg = (e) => (e.client ?? q).delete({
  url: "/api/v2/BlockchainsService/Blockchains/{blockchainId}/Blocks/{blockId}",
  ...e
}), dg = (e) => (e.client ?? q).get({
  url: "/api/v2/BlockchainsService/Blockchains/{blockchainId}/Blocks/{blockId}",
  ...e
}), gg = (e) => (e.client ?? q).patch({
  url: "/api/v2/BlockchainsService/Blockchains/{blockchainId}/Blocks/{blockId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), vg = (e) => (e.client ?? q).put({
  url: "/api/v2/BlockchainsService/Blockchains/{blockchainId}/Blocks/{blockId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), hg = (e) => ((e == null ? void 0 : e.client) ?? q).get({
  url: "/version",
  ...e
}), mg = (e) => ((e == null ? void 0 : e.client) ?? q).get({
  url: "/health",
  ...e
}), Cg = (e) => ((e == null ? void 0 : e.client) ?? q).get({
  url: "/hello",
  ...e
}), Sg = (e) => (e.client ?? q).post({
  url: "/register",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), yg = (e) => (e.client ?? q).post({
  url: "/login",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Tg = (e) => (e.client ?? q).post({
  url: "/refresh",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Pg = (e) => (e.client ?? q).get({
  url: "/confirmEmail",
  ...e
}), fg = (e) => (e.client ?? q).post({
  url: "/resendConfirmationEmail",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Ig = (e) => (e.client ?? q).post({
  url: "/forgotPassword",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), jg = (e) => (e.client ?? q).post({
  url: "/resetPassword",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Ag = (e) => (e.client ?? q).post({
  url: "/manage/2fa",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Gg = (e) => ((e == null ? void 0 : e.client) ?? q).get({
  url: "/manage/info",
  ...e
}), Lg = (e) => (e.client ?? q).post({
  url: "/manage/info",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Rg = (e) => ((e == null ? void 0 : e.client) ?? q).post({
  ...u,
  url: "/Account/PerformExternalLogin",
  ...e,
  headers: {
    "Content-Type": null,
    ...e == null ? void 0 : e.headers
  }
}), bg = (e) => ((e == null ? void 0 : e.client) ?? q).post({
  ...u,
  url: "/Account/Logout",
  ...e,
  headers: {
    "Content-Type": null,
    ...e == null ? void 0 : e.headers
  }
}), kg = (e) => ((e == null ? void 0 : e.client) ?? q).post({
  ...u,
  url: "/Account/Manage/LinkExternalLogin",
  ...e,
  headers: {
    "Content-Type": null,
    ...e == null ? void 0 : e.headers
  }
}), wg = (e) => ((e == null ? void 0 : e.client) ?? q).post({
  url: "/Account/Manage/DownloadPersonalData",
  ...e
}), Mg = (e) => (e.client ?? q).get({
  url: "/api/v2/BlockchainsService/NonFungibleTokens",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Eg = (e) => (e.client ?? q).post({
  url: "/api/v2/BlockchainsService/NonFungibleTokens",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Dg = (e) => (e.client ?? q).get({
  url: "/api/v2/BlockchainsService/NonFungibleTokens/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Bg = (e) => (e.client ?? q).delete({
  url: "/api/v2/BlockchainsService/NonFungibleTokens/{id}",
  ...e
}), $g = (e) => (e.client ?? q).get({
  url: "/api/v2/BlockchainsService/NonFungibleTokens/{id}",
  ...e
}), xg = (e) => (e.client ?? q).patch({
  url: "/api/v2/BlockchainsService/NonFungibleTokens/{id}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Fg = (e) => (e.client ?? q).put({
  url: "/api/v2/BlockchainsService/NonFungibleTokens/{id}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), ECe = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  blockchainsCreateBlockchain: eg,
  blockchainsCreateBlockchainBlock: ug,
  blockchainsDeleteBlockchain: ag,
  blockchainsDeleteBlockchainBlock: sg,
  blockchainsGetBlockchainBlockById: dg,
  blockchainsGetBlockchainBlocks: ng,
  blockchainsGetBlockchainBlocksCount: ig,
  blockchainsGetBlockchainById: tg,
  blockchainsGetBlockchains: od,
  blockchainsGetBlockchainsCount: rg,
  blockchainsPatchBlockchain: cg,
  blockchainsPatchBlockchainBlock: gg,
  blockchainsUpdateBlockchain: lg,
  blockchainsUpdateBlockchainBlock: vg,
  nonFungibleTokensCreateNonFungibleToken: Eg,
  nonFungibleTokensDeleteNonFungibleToken: Bg,
  nonFungibleTokensGetNonFungibleTokenById: $g,
  nonFungibleTokensGetNonFungibleTokens: Mg,
  nonFungibleTokensGetNonFungibleTokensCount: Dg,
  nonFungibleTokensPatchNonFungibleToken: xg,
  nonFungibleTokensUpdateNonFungibleToken: Fg,
  platformGetHealth: mg,
  platformGetHello: Cg,
  platformGetManageInfo: Gg,
  platformGetVersion: hg,
  platformMapIdentityApiConfirmEmail: Pg,
  platformPostAccountLogout: bg,
  platformPostAccountManageDownloadPersonalData: wg,
  platformPostAccountManageLinkExternalLogin: kg,
  platformPostAccountPerformExternalLogin: Rg,
  platformPostForgotPassword: Ig,
  platformPostLogin: yg,
  platformPostManage2Fa: Ag,
  platformPostManageInfo: Lg,
  platformPostRefresh: Tg,
  platformPostRegister: Sg,
  platformPostResendConfirmationEmail: fg,
  platformPostResetPassword: jg
}, Symbol.toStringTag, { value: "Module" })), y = x(F()), Ug = (e) => (e.client ?? y).get({
  url: "/api/v2/CartService/Carts/{cartId}",
  ...e
}), Og = (e) => (e.client ?? y).patch({
  url: "/api/v2/CartService/Carts/{cartId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Wg = (e) => (e.client ?? y).put({
  url: "/api/v2/CartService/Carts/{cartId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Hg = (e) => (e.client ?? y).get({
  url: "/api/v2/CartService/Carts/{cartId}/Currency",
  ...e
}), qg = (e) => (e.client ?? y).put({
  url: "/api/v2/CartService/Carts/{cartId}/Currency",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Vg = (e) => (e.client ?? y).get({
  url: "/api/v2/CartService/Carts/{cartId}/Country",
  ...e
}), _g = (e) => (e.client ?? y).put({
  url: "/api/v2/CartService/Carts/{cartId}/Country",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Jg = (e) => (e.client ?? y).post({
  url: "/api/v2/CartService/Carts/{cartId}/Submit",
  ...e
}), zg = (e) => ((e == null ? void 0 : e.client) ?? y).get({
  url: "/api/v2/CartService/Carts/ActingCart",
  ...e
}), Qg = (e) => ((e == null ? void 0 : e.client) ?? y).get({
  url: "/api/v2/CartService/Carts/GuestCart",
  ...e
}), Ng = (e) => ((e == null ? void 0 : e.client) ?? y).get({
  url: "/api/v2/CartService/Carts/UserCart",
  ...e
}), Kg = (e) => (e.client ?? y).get({
  url: "/api/v2/CartService/Carts/BusinessCart/{tenantId}",
  ...e
}), Yg = (e) => (e.client ?? y).delete({
  url: "/api/v2/CartService/Carts/{cartId}/Items",
  ...e
}), Zg = (e) => (e.client ?? y).get({
  url: "/api/v2/CartService/Carts/{cartId}/Items",
  ...e
}), Xg = (e) => (e.client ?? y).delete({
  url: "/api/v2/CartService/Carts/{cartId}/Items/{itemId}",
  ...e
}), pg = (e) => (e.client ?? y).post({
  url: "/api/v2/CartService/Carts/{cartId}/Items/{itemId}",
  ...e
}), og = (e) => (e.client ?? y).put({
  url: "/api/v2/CartService/Carts/{cartId}/Items/{itemId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), ev = (e) => (e.client ?? y).get({
  url: "/api/v2/CartService/Carts/{cartId}/Contains/{itemId}",
  ...e
}), rv = (e) => (e.client ?? y).put({
  url: "/api/v2/CartService/Carts/{cartId}/Items/{itemId}/Increase",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), av = (e) => (e.client ?? y).put({
  url: "/api/v2/CartService/Carts/{cartId}/Items/{itemId}/Decrease",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), tv = (e) => (e.client ?? y).get({
  url: "/api/v2/CartService/Carts/{cartId}/Lines",
  ...e
}), cv = (e) => (e.client ?? y).delete({
  url: "/api/v2/CartService/Carts/{cartId}/Lines/{lineId}",
  ...e
}), lv = (e) => (e.client ?? y).get({
  url: "/api/v2/CartService/Carts/{cartId}/Lines/{lineId}",
  ...e
}), nv = (e) => (e.client ?? y).put({
  url: "/api/v2/CartService/Carts/{cartId}/Lines/{lineId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), uv = (e) => (e.client ?? y).put({
  url: "/api/v2/CartService/Carts/{cartId}/Lines/{lineId}/Increase",
  ...e
}), iv = (e) => (e.client ?? y).put({
  url: "/api/v2/CartService/Carts/{cartId}/Lines/{lineId}/Decrease",
  ...e
}), sv = (e) => (e.client ?? y).get({
  url: "/api/v2/CartService/Carts/{cartId}/WishLists",
  ...e
}), dv = (e) => (e.client ?? y).post({
  url: "/api/v2/CartService/Carts/{cartId}/WishLists",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), gv = (e) => (e.client ?? y).get({
  url: "/api/v2/CartService/Carts/{cartId}/WishLists/Contains/{itemId}",
  ...e
}), vv = (e) => (e.client ?? y).get({
  url: "/api/v2/CartService/Carts/{cartId}/WishLists/{wishListId}/Exists",
  ...e
}), hv = (e) => (e.client ?? y).head({
  url: "/api/v2/CartService/Carts/{cartId}/WishLists/{wishListId}/Exists",
  ...e
}), mv = (e) => (e.client ?? y).delete({
  url: "/api/v2/CartService/Carts/{cartId}/WishLists/{wishListId}",
  ...e
}), Cv = (e) => (e.client ?? y).get({
  url: "/api/v2/CartService/Carts/{cartId}/WishLists/{wishListId}",
  ...e
}), Sv = (e) => (e.client ?? y).put({
  url: "/api/v2/CartService/Carts/{cartId}/WishLists/{wishListId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), yv = (e) => (e.client ?? y).get({
  url: "/api/v2/CartService/Carts/{cartId}/WishLists/{wishListId}/Records",
  ...e
}), Tv = (e) => (e.client ?? y).post({
  url: "/api/v2/CartService/Carts/{cartId}/WishLists/{wishListId}/Records",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Pv = (e) => (e.client ?? y).delete({
  url: "/api/v2/CartService/Carts/{cartId}/WishLists/{wishListId}/Records/{recordId}",
  ...e
}), fv = (e) => (e.client ?? y).get({
  url: "/api/v2/CartService/Carts/{cartId}/WishLists/{wishListId}/Records/{recordId}",
  ...e
}), Iv = (e) => (e.client ?? y).get({
  url: "/api/v2/CartService/Carts/{cartId}/Compare",
  ...e
}), jv = (e) => (e.client ?? y).get({
  url: "/api/v2/CartService/Carts/{cartId}/RecentlyViewed",
  ...e
}), Av = (e) => (e.client ?? y).delete({
  url: "/api/v2/CartService/Carts/{cartId}/Compare/{itemId}",
  ...e
}), Gv = (e) => (e.client ?? y).get({
  url: "/api/v2/CartService/Carts/{cartId}/Compare/{itemId}",
  ...e
}), Lv = (e) => (e.client ?? y).post({
  url: "/api/v2/CartService/Carts/{cartId}/Compare/{itemId}",
  ...e
}), Rv = (e) => (e.client ?? y).get({
  url: "/api/v2/CartService/Carts/{cartId}/Compare/Contains/{itemId}",
  ...e
}), bv = (e) => (e.client ?? y).get({
  url: "/api/v2/CartService/Compare/{cartId}",
  ...e
}), kv = (e) => (e.client ?? y).get({
  url: "/api/v2/CartService/Compare/{recordId}/Details",
  ...e
}), wv = (e) => ((e == null ? void 0 : e.client) ?? y).post({
  url: "/api/v2/CartService/Compare",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Mv = (e) => (e.client ?? y).delete({
  url: "/api/v2/CartService/Compare/{recordId}",
  ...e
}), Ev = (e) => ((e == null ? void 0 : e.client) ?? y).get({
  url: "/version",
  ...e
}), Dv = (e) => ((e == null ? void 0 : e.client) ?? y).get({
  url: "/health",
  ...e
}), Bv = (e) => ((e == null ? void 0 : e.client) ?? y).get({
  url: "/hello",
  ...e
}), $v = (e) => (e.client ?? y).post({
  url: "/register",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), xv = (e) => (e.client ?? y).post({
  url: "/login",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Fv = (e) => (e.client ?? y).post({
  url: "/refresh",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Uv = (e) => (e.client ?? y).get({
  url: "/confirmEmail",
  ...e
}), Ov = (e) => (e.client ?? y).post({
  url: "/resendConfirmationEmail",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Wv = (e) => (e.client ?? y).post({
  url: "/forgotPassword",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Hv = (e) => (e.client ?? y).post({
  url: "/resetPassword",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), qv = (e) => (e.client ?? y).post({
  url: "/manage/2fa",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Vv = (e) => ((e == null ? void 0 : e.client) ?? y).get({
  url: "/manage/info",
  ...e
}), _v = (e) => (e.client ?? y).post({
  url: "/manage/info",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Jv = (e) => ((e == null ? void 0 : e.client) ?? y).post({
  ...u,
  url: "/Account/PerformExternalLogin",
  ...e,
  headers: {
    "Content-Type": null,
    ...e == null ? void 0 : e.headers
  }
}), zv = (e) => ((e == null ? void 0 : e.client) ?? y).post({
  ...u,
  url: "/Account/Logout",
  ...e,
  headers: {
    "Content-Type": null,
    ...e == null ? void 0 : e.headers
  }
}), Qv = (e) => ((e == null ? void 0 : e.client) ?? y).post({
  ...u,
  url: "/Account/Manage/LinkExternalLogin",
  ...e,
  headers: {
    "Content-Type": null,
    ...e == null ? void 0 : e.headers
  }
}), Nv = (e) => ((e == null ? void 0 : e.client) ?? y).post({
  url: "/Account/Manage/DownloadPersonalData",
  ...e
}), Kv = (e) => ((e == null ? void 0 : e.client) ?? y).post({
  url: "/api/v2/CartService/Records/AddItem",
  ...e
}), Yv = (e) => (e.client ?? y).get({
  url: "/api/v2/CartService/Records/{cartId}",
  ...e
}), Zv = (e) => ((e == null ? void 0 : e.client) ?? y).delete({
  url: "/api/v2/CartService/Records",
  ...e
}), Xv = (e) => ((e == null ? void 0 : e.client) ?? y).post({
  url: "/api/v2/CartService/Records",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), pv = (e) => (e.client ?? y).get({
  url: "/api/v2/CartService/Records/IsInCart",
  ...e
}), ov = (e) => (e.client ?? y).post({
  url: "/api/v2/CartService/Records/ClearCart",
  ...e
}), eh = (e) => (e.client ?? y).get({
  url: "/api/v2/CartService/Records/{recordId}/Details",
  ...e
}), rh = (e) => (e.client ?? y).delete({
  url: "/api/v2/CartService/Records/{recordId}",
  ...e
}), ah = (e) => (e.client ?? y).patch({
  url: "/api/v2/CartService/Records/{recordId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), th = (e) => (e.client ?? y).put({
  url: "/api/v2/CartService/Records/{recordId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), ch = (e) => (e.client ?? y).put({
  url: "/api/v2/CartService/Records/{recordId}/Increase",
  ...e
}), lh = (e) => (e.client ?? y).put({
  url: "/api/v2/CartService/Records/{recordId}/Decrease",
  ...e
}), nh = (e) => ((e == null ? void 0 : e.client) ?? y).get({
  url: "/api/v2/CartService/WishLists/Contains",
  ...e
}), uh = (e) => ((e == null ? void 0 : e.client) ?? y).get({
  url: "/api/v2/CartService/WishLists/Exists",
  ...e
}), ih = (e) => ((e == null ? void 0 : e.client) ?? y).head({
  url: "/api/v2/CartService/WishLists/Exists",
  ...e
}), sh = (e) => ((e == null ? void 0 : e.client) ?? y).post({
  url: "/api/v2/CartService/WishLists",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), dh = (e) => (e.client ?? y).delete({
  url: "/api/v2/CartService/WishLists/{wishListId}",
  ...e
}), gh = (e) => (e.client ?? y).patch({
  url: "/api/v2/CartService/WishLists/{wishListId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), vh = (e) => (e.client ?? y).put({
  url: "/api/v2/CartService/WishLists/{wishListId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), hh = (e) => (e.client ?? y).get({
  url: "/api/v2/CartService/WishLists/{cartId}",
  ...e
}), mh = (e) => (e.client ?? y).get({
  url: "/api/v2/CartService/WishLists/{wishListId}/Records",
  ...e
}), Ch = (e) => (e.client ?? y).get({
  url: "/api/v2/CartService/WishLists/{wishListId}/Details",
  ...e
}), Sh = (e) => ((e == null ? void 0 : e.client) ?? y).post({
  url: "/api/v2/CartService/WishLists/Records",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), yh = (e) => (e.client ?? y).delete({
  url: "/api/v2/CartService/WishLists/Records/{recordId}",
  ...e
}), DCe = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  cartsAddItemToCart: pg,
  cartsAddItemToCartCompareTable: Lv,
  cartsAddItemToWishList: Tv,
  cartsCartWishListExistsHead: hv,
  cartsClearCartRecords: Yg,
  cartsCreateWishList: dv,
  cartsDecreaseCartItemQuantity: av,
  cartsDecreaseCartLine: iv,
  cartsDeleteCartWishList: mv,
  cartsDeleteCartWishListRecord: Pv,
  cartsGetActingCart: zg,
  cartsGetCartById: Ug,
  cartsGetCartCompareRecord: Gv,
  cartsGetCartCompareRecords: Iv,
  cartsGetCartCountry: Vg,
  cartsGetCartCurrency: Hg,
  cartsGetCartItems: Zg,
  cartsGetCartLine: lv,
  cartsGetCartLines: tv,
  cartsGetCartRecentlyViewedRecords: jv,
  cartsGetCartWishList: sv,
  cartsGetCartWishListDetails: Cv,
  cartsGetCartWishListItem: fv,
  cartsGetCartWishListItems: yv,
  cartsGetGuestCart: Qg,
  cartsGetTenantCart: Kg,
  cartsGetUserCart: Ng,
  cartsIncreaseCartLine: uv,
  cartsIncreaseItemCartRecordQuantity: rv,
  cartsIsItemAlreadyInCart: ev,
  cartsIsItemInCompareTable: Rv,
  cartsIsItemInWishLists: gv,
  cartsPatchCart: Og,
  cartsRemoveCartLine: cv,
  cartsRemoveItemFromCart: Xg,
  cartsRemoveItemFromCompareTable: Av,
  cartsSetCartCountry: _g,
  cartsSetCartCurrency: qg,
  cartsSubmitCart: Jg,
  cartsUpdateCart: Wg,
  cartsUpdateCartLine: nv,
  cartsUpdateItemCartRecord: og,
  cartsUpdateItemToWishList: Sv,
  cartsWishListExists: vv,
  compareAddItemToCompareTable: wv,
  compareGetItemToCompareRecord: kv,
  compareGetItemToCompareRecords: bv,
  compareRemoveItemFromCompareTable: Mv,
  platformGetHealth: Dv,
  platformGetHello: Bv,
  platformGetManageInfo: Vv,
  platformGetVersion: Ev,
  platformMapIdentityApiConfirmEmail: Uv,
  platformPostAccountLogout: zv,
  platformPostAccountManageDownloadPersonalData: Nv,
  platformPostAccountManageLinkExternalLogin: Qv,
  platformPostAccountPerformExternalLogin: Jv,
  platformPostForgotPassword: Wv,
  platformPostLogin: xv,
  platformPostManage2Fa: qv,
  platformPostManageInfo: _v,
  platformPostRefresh: Fv,
  platformPostRegister: $v,
  platformPostResendConfirmationEmail: Ov,
  platformPostResetPassword: Hv,
  recordsAddItemToCart: Kv,
  recordsAddProductToCart: Xv,
  recordsClearCart: ov,
  recordsDecreaseItemCartRecord: lh,
  recordsGetItemCartRecord: eh,
  recordsGetItemsInCart: Yv,
  recordsIncreaseItemCartRecord: ch,
  recordsIsItemAlreadyInCart: pv,
  recordsPatchItemCartRecord: ah,
  recordsRemoveProductFromCartByParams: Zv,
  recordsRemoveProductFromCartByRecordId: rh,
  recordsUpdateItemCartRecord: th,
  wishListsAddProductToWishList: Sh,
  wishListsCreateWishList: sh,
  wishListsDeleteWishList: dh,
  wishListsDeleteWishListRecord: yh,
  wishListsGetCartWishListDetails: Ch,
  wishListsGetCartWishListItems: mh,
  wishListsGetWishList: hh,
  wishListsIsProductInWishLists: nh,
  wishListsPatchWishList: gh,
  wishListsUpdateProductToWishList: vh,
  wishListsWishListExists: uh,
  wishListsWishListExistsHead: ih
}, Symbol.toStringTag, { value: "Module" })), n = x(F()), Th = (e) => ((e == null ? void 0 : e.client) ?? n).get({
  url: "/version",
  ...e
}), Ph = (e) => ((e == null ? void 0 : e.client) ?? n).get({
  url: "/health",
  ...e
}), fh = (e) => ((e == null ? void 0 : e.client) ?? n).get({
  url: "/hello",
  ...e
}), Ih = (e) => (e.client ?? n).post({
  url: "/register",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), jh = (e) => (e.client ?? n).post({
  url: "/login",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Ah = (e) => (e.client ?? n).post({
  url: "/refresh",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Gh = (e) => (e.client ?? n).get({
  url: "/confirmEmail",
  ...e
}), Lh = (e) => (e.client ?? n).post({
  url: "/resendConfirmationEmail",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Rh = (e) => (e.client ?? n).post({
  url: "/forgotPassword",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), bh = (e) => (e.client ?? n).post({
  url: "/resetPassword",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), kh = (e) => (e.client ?? n).post({
  url: "/manage/2fa",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), wh = (e) => ((e == null ? void 0 : e.client) ?? n).get({
  url: "/manage/info",
  ...e
}), Mh = (e) => (e.client ?? n).post({
  url: "/manage/info",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Eh = (e) => ((e == null ? void 0 : e.client) ?? n).post({
  ...u,
  url: "/Account/PerformExternalLogin",
  ...e,
  headers: {
    "Content-Type": null,
    ...e == null ? void 0 : e.headers
  }
}), Dh = (e) => ((e == null ? void 0 : e.client) ?? n).post({
  ...u,
  url: "/Account/Logout",
  ...e,
  headers: {
    "Content-Type": null,
    ...e == null ? void 0 : e.headers
  }
}), Bh = (e) => ((e == null ? void 0 : e.client) ?? n).post({
  ...u,
  url: "/Account/Manage/LinkExternalLogin",
  ...e,
  headers: {
    "Content-Type": null,
    ...e == null ? void 0 : e.headers
  }
}), $h = (e) => ((e == null ? void 0 : e.client) ?? n).post({
  url: "/Account/Manage/DownloadPersonalData",
  ...e
}), xh = (e) => ((e == null ? void 0 : e.client) ?? n).get({
  url: "/api/v2/CatalogService/ItemAttachments",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Fh = (e) => (e.client ?? n).post({
  url: "/api/v2/CatalogService/ItemAttachments",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Uh = (e) => (e.client ?? n).delete({
  url: "/api/v2/CatalogService/ItemAttachments/{itemAttachmentId}",
  ...e
}), Oh = (e) => (e.client ?? n).get({
  url: "/api/v2/CatalogService/ItemAttachments/{itemAttachmentId}",
  ...e
}), Wh = (e) => (e.client ?? n).patch({
  url: "/api/v2/CatalogService/ItemAttachments/{itemAttachmentId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Hh = (e) => (e.client ?? n).put({
  url: "/api/v2/CatalogService/ItemAttachments/{itemAttachmentId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), qh = (e) => ((e == null ? void 0 : e.client) ?? n).get({
  url: "/api/v2/CatalogService/ItemAttributeOptions",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Vh = (e) => (e.client ?? n).post({
  url: "/api/v2/CatalogService/ItemAttributeOptions",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), _h = (e) => ((e == null ? void 0 : e.client) ?? n).get({
  url: "/api/v2/CatalogService/ItemAttributeOptions/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Jh = (e) => (e.client ?? n).delete({
  url: "/api/v2/CatalogService/ItemAttributeOptions/{itemAttributeOptionId}",
  ...e
}), zh = (e) => (e.client ?? n).get({
  url: "/api/v2/CatalogService/ItemAttributeOptions/{itemAttributeOptionId}",
  ...e
}), Qh = (e) => (e.client ?? n).patch({
  url: "/api/v2/CatalogService/ItemAttributeOptions/{itemAttributeOptionId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Nh = (e) => (e.client ?? n).put({
  url: "/api/v2/CatalogService/ItemAttributeOptions/{itemAttributeOptionId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Kh = (e) => ((e == null ? void 0 : e.client) ?? n).get({
  url: "/api/v2/CatalogService/ItemAttributes/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Yh = (e) => ((e == null ? void 0 : e.client) ?? n).get({
  url: "/api/v2/CatalogService/ItemAttributes",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Zh = (e) => (e.client ?? n).post({
  url: "/api/v2/CatalogService/ItemAttributes",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Xh = (e) => (e.client ?? n).delete({
  url: "/api/v2/CatalogService/ItemAttributes/{itemAttributeId}",
  ...e
}), ph = (e) => (e.client ?? n).get({
  url: "/api/v2/CatalogService/ItemAttributes/{itemAttributeId}",
  ...e
}), oh = (e) => (e.client ?? n).patch({
  url: "/api/v2/CatalogService/ItemAttributes/{itemAttributeId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), em = (e) => (e.client ?? n).put({
  url: "/api/v2/CatalogService/ItemAttributes/{itemAttributeId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), rm = (e) => ((e == null ? void 0 : e.client) ?? n).get({
  url: "/api/v2/CatalogService/ItemBrands",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), am = (e) => (e.client ?? n).post({
  url: "/api/v2/CatalogService/ItemBrands",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), tm = (e) => (e.client ?? n).delete({
  url: "/api/v2/CatalogService/ItemBrands/{itemBrandId}",
  ...e
}), cm = (e) => (e.client ?? n).get({
  url: "/api/v2/CatalogService/ItemBrands/{itemBrandId}",
  ...e
}), lm = (e) => (e.client ?? n).patch({
  url: "/api/v2/CatalogService/ItemBrands/{itemBrandId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), nm = (e) => (e.client ?? n).put({
  url: "/api/v2/CatalogService/ItemBrands/{itemBrandId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), um = (e) => ((e == null ? void 0 : e.client) ?? n).get({
  url: "/api/v2/CatalogService/ItemBundles",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), im = (e) => (e.client ?? n).post({
  url: "/api/v2/CatalogService/ItemBundles",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), sm = (e) => ((e == null ? void 0 : e.client) ?? n).get({
  url: "/api/v2/CatalogService/ItemBundles/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), dm = (e) => (e.client ?? n).delete({
  url: "/api/v2/CatalogService/ItemBundles/{itemBundleId}",
  ...e
}), gm = (e) => (e.client ?? n).get({
  url: "/api/v2/CatalogService/ItemBundles/{itemBundleId}",
  ...e
}), vm = (e) => (e.client ?? n).patch({
  url: "/api/v2/CatalogService/ItemBundles/{itemBundleId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), hm = (e) => (e.client ?? n).put({
  url: "/api/v2/CatalogService/ItemBundles/{itemBundleId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), mm = (e) => ((e == null ? void 0 : e.client) ?? n).get({
  url: "/api/v2/CatalogService/ItemCategories/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Cm = (e) => (e.client ?? n).delete({
  url: "/api/v2/CatalogService/ItemCategories/{itemCategoryId}",
  ...e
}), Sm = (e) => (e.client ?? n).get({
  url: "/api/v2/CatalogService/ItemCategories/{itemCategoryId}",
  ...e
}), ym = (e) => (e.client ?? n).patch({
  url: "/api/v2/CatalogService/ItemCategories/{itemCategoryId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Tm = (e) => (e.client ?? n).put({
  url: "/api/v2/CatalogService/ItemCategories/{itemCategoryId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Pm = (e) => ((e == null ? void 0 : e.client) ?? n).get({
  url: "/api/v2/CatalogService/ItemCategories",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), fm = (e) => (e.client ?? n).post({
  url: "/api/v2/CatalogService/ItemCategories",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Im = (e) => ((e == null ? void 0 : e.client) ?? n).get({
  url: "/api/v2/CatalogService/ItemFamilies",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), jm = (e) => (e.client ?? n).post({
  url: "/api/v2/CatalogService/ItemFamilies",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Am = (e) => ((e == null ? void 0 : e.client) ?? n).get({
  url: "/api/v2/CatalogService/ItemFamilies/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Gm = (e) => (e.client ?? n).delete({
  url: "/api/v2/CatalogService/ItemFamilies/{itemFamilyId}",
  ...e
}), Lm = (e) => (e.client ?? n).get({
  url: "/api/v2/CatalogService/ItemFamilies/{itemFamilyId}",
  ...e
}), Rm = (e) => (e.client ?? n).patch({
  url: "/api/v2/CatalogService/ItemFamilies/{itemFamilyId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), bm = (e) => (e.client ?? n).put({
  url: "/api/v2/CatalogService/ItemFamilies/{itemFamilyId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), km = (e) => ((e == null ? void 0 : e.client) ?? n).get({
  url: "/api/v2/CatalogService/ItemGoogleCategories",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), wm = (e) => ((e == null ? void 0 : e.client) ?? n).get({
  url: "/api/v2/CatalogService/ItemGoogleCategories/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Mm = (e) => ((e == null ? void 0 : e.client) ?? n).get({
  url: "/api/v2/CatalogService/ItemGoogleCategories/All",
  ...e
}), Em = (e) => ((e == null ? void 0 : e.client) ?? n).get({
  url: "/api/v2/CatalogService/ItemGoogleCategories/Primary",
  ...e
}), Dm = (e) => (e.client ?? n).get({
  url: "/api/v2/CatalogService/ItemGoogleCategories/{itemCategoryId}",
  ...e
}), Bm = (e) => (e.client ?? n).get({
  url: "/api/v2/CatalogService/ItemGoogleCategories/{itemCategoryId}/Children",
  ...e
}), $m = (e) => ((e == null ? void 0 : e.client) ?? n).get({
  url: "/api/v2/CatalogService/ItemGoogleCategories/tree",
  ...e
}), xm = (e) => (e.client ?? n).post({
  url: "/api/v2/CatalogService/ItemGoogleCategories/tree",
  ...e
}), Fm = (e) => ((e == null ? void 0 : e.client) ?? n).get({
  url: "/api/v2/CatalogService/ItemImages",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Um = (e) => (e.client ?? n).post({
  url: "/api/v2/CatalogService/ItemImages",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Om = (e) => (e.client ?? n).delete({
  url: "/api/v2/CatalogService/ItemImages/{itemImageId}",
  ...e
}), Wm = (e) => (e.client ?? n).get({
  url: "/api/v2/CatalogService/ItemImages/{itemImageId}",
  ...e
}), Hm = (e) => (e.client ?? n).patch({
  url: "/api/v2/CatalogService/ItemImages/{itemImageId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), qm = (e) => (e.client ?? n).put({
  url: "/api/v2/CatalogService/ItemImages/{itemImageId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Vm = (e) => ((e == null ? void 0 : e.client) ?? n).get({
  url: "/api/v2/CatalogService/ItemQuestions",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), _m = (e) => (e.client ?? n).post({
  url: "/api/v2/CatalogService/ItemQuestions",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Jm = (e) => (e.client ?? n).delete({
  url: "/api/v2/CatalogService/ItemQuestions/{itemQuestionId}",
  ...e
}), zm = (e) => (e.client ?? n).get({
  url: "/api/v2/CatalogService/ItemQuestions/{itemQuestionId}",
  ...e
}), Qm = (e) => (e.client ?? n).patch({
  url: "/api/v2/CatalogService/ItemQuestions/{itemQuestionId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Nm = (e) => (e.client ?? n).put({
  url: "/api/v2/CatalogService/ItemQuestions/{itemQuestionId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Km = (e) => ((e == null ? void 0 : e.client) ?? n).get({
  url: "/api/v2/CatalogService/ItemRefundPolicies",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Ym = (e) => (e.client ?? n).post({
  url: "/api/v2/CatalogService/ItemRefundPolicies",
  ...e
}), Zm = (e) => ((e == null ? void 0 : e.client) ?? n).get({
  url: "/api/v2/CatalogService/ItemRefundPolicies/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Xm = (e) => (e.client ?? n).delete({
  url: "/api/v2/CatalogService/ItemRefundPolicies/{itemRefundPolicyId}",
  ...e
}), pm = (e) => (e.client ?? n).get({
  url: "/api/v2/CatalogService/ItemRefundPolicies/{itemRefundPolicyId}",
  ...e
}), om = (e) => ((e == null ? void 0 : e.client) ?? n).get({
  url: "/api/v2/CatalogService/ItemReturnPolicies",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), eC = (e) => (e.client ?? n).post({
  url: "/api/v2/CatalogService/ItemReturnPolicies",
  ...e
}), rC = (e) => ((e == null ? void 0 : e.client) ?? n).get({
  url: "/api/v2/CatalogService/ItemReturnPolicies/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), aC = (e) => (e.client ?? n).delete({
  url: "/api/v2/CatalogService/ItemReturnPolicies/{itemReturnPolicyId}",
  ...e
}), tC = (e) => (e.client ?? n).get({
  url: "/api/v2/CatalogService/ItemReturnPolicies/{itemReturnPolicyId}",
  ...e
}), cC = (e) => (e.client ?? n).get({
  url: "/api/v2/CatalogService/ItemReviews",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), lC = (e) => (e.client ?? n).post({
  url: "/api/v2/CatalogService/ItemReviews",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), nC = (e) => (e.client ?? n).delete({
  url: "/api/v2/CatalogService/ItemReviews/{itemReviewId}",
  ...e
}), uC = (e) => (e.client ?? n).get({
  url: "/api/v2/CatalogService/ItemReviews/{itemReviewId}",
  ...e
}), iC = (e) => (e.client ?? n).patch({
  url: "/api/v2/CatalogService/ItemReviews/{itemReviewId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), sC = (e) => (e.client ?? n).put({
  url: "/api/v2/CatalogService/ItemReviews/{itemReviewId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), dC = (e) => ((e == null ? void 0 : e.client) ?? n).get({
  url: "/api/v2/CatalogService/Items",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), gC = (e) => (e.client ?? n).post({
  url: "/api/v2/CatalogService/Items",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), vC = (e) => ((e == null ? void 0 : e.client) ?? n).get({
  url: "/api/v2/CatalogService/Items/MaxPrice",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), hC = (e) => ((e == null ? void 0 : e.client) ?? n).get({
  url: "/api/v2/CatalogService/Items/MinPrice",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), mC = (e) => ((e == null ? void 0 : e.client) ?? n).get({
  url: "/api/v2/CatalogService/Items/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), CC = (e) => (e.client ?? n).delete({
  url: "/api/v2/CatalogService/Items/{itemId}",
  ...e
}), SC = (e) => (e.client ?? n).get({
  url: "/api/v2/CatalogService/Items/{itemId}",
  ...e
}), yC = (e) => (e.client ?? n).patch({
  url: "/api/v2/CatalogService/Items/{itemId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), TC = (e) => (e.client ?? n).put({
  url: "/api/v2/CatalogService/Items/{itemId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), PC = (e) => (e.client ?? n).get({
  url: "/api/v2/CatalogService/Items/{itemId}/Extended",
  ...e
}), fC = (e) => ((e == null ? void 0 : e.client) ?? n).get({
  url: "/api/v2/CatalogService/Items/Public",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), IC = (e) => ((e == null ? void 0 : e.client) ?? n).get({
  url: "/api/v2/CatalogService/Items/Public/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), jC = (e) => (e.client ?? n).get({
  url: "/api/v2/CatalogService/Items/Public/{itemId}",
  ...e
}), AC = (e) => (e.client ?? n).post({
  url: "/api/v2/CatalogService/Items/Batch",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), GC = (e) => (e.client ?? n).post({
  url: "/api/v2/CatalogService/Items/BulkUpsert",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), LC = (e) => (e.client ?? n).post({
  url: "/api/v2/CatalogService/Items/RecalculatePrices",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), RC = (e) => (e.client ?? n).get({
  url: "/api/v2/CatalogService/Items/{itemId}/Tags",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), bC = (e) => (e.client ?? n).get({
  url: "/api/v2/CatalogService/Items/{itemId}/Tags/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), kC = (e) => (e.client ?? n).delete({
  url: "/api/v2/CatalogService/Items/{itemId}/Tags/{itemTagId}",
  ...e
}), wC = (e) => (e.client ?? n).get({
  url: "/api/v2/CatalogService/Items/{itemId}/Tags/{itemTagId}",
  ...e
}), MC = (e) => (e.client ?? n).post({
  url: "/api/v2/CatalogService/Items/{itemId}/Tags/{itemTagId}",
  ...e
}), EC = (e) => (e.client ?? n).get({
  url: "/api/v2/CatalogService/Items/{itemId}/Types",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), DC = (e) => (e.client ?? n).delete({
  url: "/api/v2/CatalogService/Items/{itemId}/Types/{itemTypeId}",
  ...e
}), BC = (e) => (e.client ?? n).get({
  url: "/api/v2/CatalogService/Items/{itemId}/Types/{itemTypeId}",
  ...e
}), $C = (e) => (e.client ?? n).post({
  url: "/api/v2/CatalogService/Items/{itemId}/Types/{itemTypeId}",
  ...e
}), xC = (e) => (e.client ?? n).get({
  url: "/api/v2/CatalogService/Items/{itemId}/Images/Primary",
  ...e
}), FC = (e) => (e.client ?? n).post({
  ...u,
  url: "/api/v2/CatalogService/Items/{itemId}/Images/Primary",
  ...e,
  headers: {
    "Content-Type": null,
    ...e == null ? void 0 : e.headers
  }
}), UC = (e) => (e.client ?? n).get({
  url: "/api/v2/CatalogService/Items/{itemId}/Images",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), OC = (e) => (e.client ?? n).delete({
  url: "/api/v2/CatalogService/Items/{itemId}/Images/{itemImageId}",
  ...e
}), WC = (e) => (e.client ?? n).get({
  url: "/api/v2/CatalogService/Items/{itemId}/Images/{itemImageId}",
  ...e
}), HC = (e) => (e.client ?? n).post({
  url: "/api/v2/CatalogService/Items/{itemId}/Images/{itemImageId}",
  ...e
}), qC = (e) => (e.client ?? n).get({
  url: "/api/v2/CatalogService/Items/{itemId}/Brands",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), VC = (e) => (e.client ?? n).delete({
  url: "/api/v2/CatalogService/Items/{itemId}/Brands/{itemBrandId}",
  ...e
}), _C = (e) => (e.client ?? n).get({
  url: "/api/v2/CatalogService/Items/{itemId}/Brands/{itemBrandId}",
  ...e
}), JC = (e) => (e.client ?? n).post({
  url: "/api/v2/CatalogService/Items/{itemId}/Brands/{itemBrandId}",
  ...e
}), zC = (e) => (e.client ?? n).get({
  url: "/api/v2/CatalogService/Items/{itemId}/Reviews",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), QC = (e) => (e.client ?? n).post({
  url: "/api/v2/CatalogService/Items/{itemId}/Reviews",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), NC = (e) => (e.client ?? n).delete({
  url: "/api/v2/CatalogService/Items/{itemId}/Reviews/{itemReviewId}",
  ...e
}), KC = (e) => (e.client ?? n).get({
  url: "/api/v2/CatalogService/Items/{itemId}/Reviews/{itemReviewId}",
  ...e
}), YC = (e) => (e.client ?? n).get({
  url: "/api/v2/CatalogService/Items/{itemId}/Questions",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), ZC = (e) => (e.client ?? n).post({
  url: "/api/v2/CatalogService/Items/{itemId}/Questions",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), XC = (e) => (e.client ?? n).delete({
  url: "/api/v2/CatalogService/Items/{itemId}/Questions/{itemQuestionId}",
  ...e
}), pC = (e) => (e.client ?? n).get({
  url: "/api/v2/CatalogService/Items/{itemId}/Questions/{itemQuestionId}",
  ...e
}), oC = (e) => (e.client ?? n).get({
  url: "/api/v2/CatalogService/Items/{itemId}/Categories",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), eS = (e) => (e.client ?? n).delete({
  url: "/api/v2/CatalogService/Items/{itemId}/Categories/{itemCategoryId}",
  ...e
}), rS = (e) => (e.client ?? n).get({
  url: "/api/v2/CatalogService/Items/{itemId}/Categories/{itemCategoryId}",
  ...e
}), aS = (e) => (e.client ?? n).post({
  url: "/api/v2/CatalogService/Items/{itemId}/Categories/{itemCategoryId}",
  ...e
}), tS = (e) => (e.client ?? n).get({
  url: "/api/v2/CatalogService/Items/{itemId}/Attachments",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), cS = (e) => (e.client ?? n).delete({
  url: "/api/v2/CatalogService/Items/{itemId}/Attachments/{itemAttachmentId}",
  ...e
}), lS = (e) => (e.client ?? n).get({
  url: "/api/v2/CatalogService/Items/{itemId}/Attachments/{itemAttachmentId}",
  ...e
}), nS = (e) => (e.client ?? n).post({
  url: "/api/v2/CatalogService/Items/{itemId}/Attachments/{itemAttachmentId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), uS = (e) => (e.client ?? n).get({
  url: "/api/v2/CatalogService/Items/{itemId}/TaxPolicies",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), iS = (e) => (e.client ?? n).delete({
  url: "/api/v2/CatalogService/Items/{itemId}/TaxPolicies/{itemTaxPolicyId}",
  ...e
}), sS = (e) => (e.client ?? n).get({
  url: "/api/v2/CatalogService/Items/{itemId}/TaxPolicies/{itemTaxPolicyId}",
  ...e
}), dS = (e) => (e.client ?? n).post({
  url: "/api/v2/CatalogService/Items/{itemId}/TaxPolicies/{itemTaxPolicyId}",
  ...e
}), gS = (e) => (e.client ?? n).get({
  url: "/api/v2/CatalogService/Items/{itemId}/PriceRules",
  ...e
}), vS = (e) => (e.client ?? n).delete({
  url: "/api/v2/CatalogService/Items/{itemId}/PriceRules/{itemPriceRuleId}",
  ...e
}), hS = (e) => (e.client ?? n).get({
  url: "/api/v2/CatalogService/Items/{itemId}/PriceRules/{itemPriceRuleId}",
  ...e
}), mS = (e) => (e.client ?? n).post({
  url: "/api/v2/CatalogService/Items/{itemId}/PriceRules/{itemPriceRuleId}",
  ...e
}), CS = (e) => (e.client ?? n).get({
  url: "/api/v2/CatalogService/Items/{itemId}/ReturnPolicies",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), SS = (e) => (e.client ?? n).delete({
  url: "/api/v2/CatalogService/Items/{itemId}/ReturnPolicies/{itemReturnPolicyId}",
  ...e
}), yS = (e) => (e.client ?? n).get({
  url: "/api/v2/CatalogService/Items/{itemId}/ReturnPolicies/{itemReturnPolicyId}",
  ...e
}), TS = (e) => (e.client ?? n).post({
  url: "/api/v2/CatalogService/Items/{itemId}/ReturnPolicies/{itemReturnPolicyId}",
  ...e
}), PS = (e) => (e.client ?? n).get({
  url: "/api/v2/CatalogService/Items/{itemId}/RefundPolicies",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), fS = (e) => (e.client ?? n).delete({
  url: "/api/v2/CatalogService/Items/{itemId}/RefundPolicies/{itemRefundPolicyId}",
  ...e
}), IS = (e) => (e.client ?? n).get({
  url: "/api/v2/CatalogService/Items/{itemId}/RefundPolicies/{itemRefundPolicyId}",
  ...e
}), jS = (e) => (e.client ?? n).post({
  url: "/api/v2/CatalogService/Items/{itemId}/RefundPolicies/{itemRefundPolicyId}",
  ...e
}), AS = (e) => (e.client ?? n).get({
  url: "/api/v2/CatalogService/Items/{itemId}/ShippingPolicies",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), GS = (e) => (e.client ?? n).delete({
  url: "/api/v2/CatalogService/Items/{itemId}/ShippingPolicies/{itemShippingPolicyId}",
  ...e
}), LS = (e) => (e.client ?? n).get({
  url: "/api/v2/CatalogService/Items/{itemId}/ShippingPolicies/{itemShippingPolicyId}",
  ...e
}), RS = (e) => (e.client ?? n).post({
  url: "/api/v2/CatalogService/Items/{itemId}/ShippingPolicies/{itemShippingPolicyId}",
  ...e
}), bS = (e) => (e.client ?? n).get({
  url: "/api/v2/CatalogService/Items/{itemId}/WarrantyPolicies",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), kS = (e) => (e.client ?? n).delete({
  url: "/api/v2/CatalogService/Items/{itemId}/WarrantyPolicies/{itemWarrantyPolicyId}",
  ...e
}), wS = (e) => (e.client ?? n).get({
  url: "/api/v2/CatalogService/Items/{itemId}/WarrantyPolicies/{itemWarrantyPolicyId}",
  ...e
}), MS = (e) => (e.client ?? n).post({
  url: "/api/v2/CatalogService/Items/{itemId}/WarrantyPolicies/{itemWarrantyPolicyId}",
  ...e
}), ES = (e) => (e.client ?? n).get({
  url: "/api/v2/CatalogService/Items/{itemId}/AttributeOptions",
  ...e
}), DS = (e) => (e.client ?? n).delete({
  url: "/api/v2/CatalogService/Items/{itemId}/AttributeOptions/{itemAttributeOptionId}",
  ...e
}), BS = (e) => (e.client ?? n).get({
  url: "/api/v2/CatalogService/Items/{itemId}/AttributeOptions/{itemAttributeOptionId}",
  ...e
}), $S = (e) => (e.client ?? n).post({
  url: "/api/v2/CatalogService/Items/{itemId}/AttributeOptions/{itemAttributeOptionId}",
  ...e
}), xS = (e) => (e.client ?? n).get({
  url: "/api/v2/CatalogService/Items/{itemId}/GoogleCategories",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), FS = (e) => (e.client ?? n).delete({
  url: "/api/v2/CatalogService/Items/{itemId}/GoogleCategories/{itemGoogleCategoryId}",
  ...e
}), US = (e) => (e.client ?? n).get({
  url: "/api/v2/CatalogService/Items/{itemId}/GoogleCategories/{itemGoogleCategoryId}",
  ...e
}), OS = (e) => (e.client ?? n).post({
  url: "/api/v2/CatalogService/Items/{itemId}/GoogleCategories/{itemGoogleCategoryId}",
  ...e
}), WS = (e) => ((e == null ? void 0 : e.client) ?? n).get({
  url: "/api/v2/CatalogService/ItemShippingPolicies",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), HS = (e) => (e.client ?? n).post({
  url: "/api/v2/CatalogService/ItemShippingPolicies",
  ...e
}), qS = (e) => ((e == null ? void 0 : e.client) ?? n).get({
  url: "/api/v2/CatalogService/ItemShippingPolicies/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), VS = (e) => (e.client ?? n).delete({
  url: "/api/v2/CatalogService/ItemShippingPolicies/{itemShippingPolicyId}",
  ...e
}), _S = (e) => (e.client ?? n).get({
  url: "/api/v2/CatalogService/ItemShippingPolicies/{itemShippingPolicyId}",
  ...e
}), JS = (e) => ((e == null ? void 0 : e.client) ?? n).get({
  url: "/api/v2/CatalogService/ItemTags",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), zS = (e) => (e.client ?? n).post({
  url: "/api/v2/CatalogService/ItemTags",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), QS = (e) => (e.client ?? n).delete({
  url: "/api/v2/CatalogService/ItemTags/{itemTagId}",
  ...e
}), NS = (e) => (e.client ?? n).get({
  url: "/api/v2/CatalogService/ItemTags/{itemTagId}",
  ...e
}), KS = (e) => (e.client ?? n).patch({
  url: "/api/v2/CatalogService/ItemTags/{itemTagId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), YS = (e) => (e.client ?? n).put({
  url: "/api/v2/CatalogService/ItemTags/{itemTagId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), ZS = (e) => ((e == null ? void 0 : e.client) ?? n).get({
  url: "/api/v2/CatalogService/ItemTaxPolicies",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), XS = (e) => (e.client ?? n).post({
  url: "/api/v2/CatalogService/ItemTaxPolicies",
  ...e
}), pS = (e) => ((e == null ? void 0 : e.client) ?? n).get({
  url: "/api/v2/CatalogService/ItemTaxPolicies/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), oS = (e) => (e.client ?? n).delete({
  url: "/api/v2/CatalogService/ItemTaxPolicies/{itemTaxPolicyId}",
  ...e
}), ey = (e) => (e.client ?? n).get({
  url: "/api/v2/CatalogService/ItemTaxPolicies/{itemTaxPolicyId}",
  ...e
}), ry = (e) => ((e == null ? void 0 : e.client) ?? n).get({
  url: "/api/v2/CatalogService/ItemTypes/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), ay = (e) => ((e == null ? void 0 : e.client) ?? n).get({
  url: "/api/v2/CatalogService/ItemTypes",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), ty = (e) => (e.client ?? n).post({
  url: "/api/v2/CatalogService/ItemTypes",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), cy = (e) => (e.client ?? n).delete({
  url: "/api/v2/CatalogService/ItemTypes/{itemTypeID}",
  ...e
}), ly = (e) => (e.client ?? n).get({
  url: "/api/v2/CatalogService/ItemTypes/{itemTypeID}",
  ...e
}), ny = (e) => (e.client ?? n).patch({
  url: "/api/v2/CatalogService/ItemTypes/{itemTypeID}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), uy = (e) => (e.client ?? n).put({
  url: "/api/v2/CatalogService/ItemTypes/{itemTypeID}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), iy = (e) => ((e == null ? void 0 : e.client) ?? n).get({
  url: "/api/v2/CatalogService/ItemWarrantyPolicies",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), sy = (e) => (e.client ?? n).post({
  url: "/api/v2/CatalogService/ItemWarrantyPolicies",
  ...e
}), dy = (e) => ((e == null ? void 0 : e.client) ?? n).get({
  url: "/api/v2/CatalogService/ItemWarrantyPolicies/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), gy = (e) => (e.client ?? n).delete({
  url: "/api/v2/CatalogService/ItemWarrantyPolicies/{itemWarrantyPolicyId}",
  ...e
}), vy = (e) => (e.client ?? n).get({
  url: "/api/v2/CatalogService/ItemWarrantyPolicies/{itemWarrantyPolicyId}",
  ...e
}), hy = (e) => ((e == null ? void 0 : e.client) ?? n).get({
  url: "/api/v2/CatalogService/Merchants",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), my = (e) => ((e == null ? void 0 : e.client) ?? n).get({
  url: "/api/v2/CatalogService/Merchants/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Cy = (e) => (e.client ?? n).get({
  url: "/api/v2/CatalogService/Merchants/{merchantId}",
  ...e
}), BCe = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  itemAttachmentsCreateItemAttachment: Fh,
  itemAttachmentsDeleteItemAttachment: Uh,
  itemAttachmentsGetItemAttachmentById: Oh,
  itemAttachmentsGetItemAttachments: xh,
  itemAttachmentsPatchItemAttachment: Wh,
  itemAttachmentsUpdateItemAttachment: Hh,
  itemAttributeOptionsCreateItemAttributeOption: Vh,
  itemAttributeOptionsDeleteItemAttributeOption: Jh,
  itemAttributeOptionsGetItemAttributeOptionById: zh,
  itemAttributeOptionsGetItemAttributeOptions: qh,
  itemAttributeOptionsGetItemAttributeOptionsCount: _h,
  itemAttributeOptionsPatchItemAttributeOption: Qh,
  itemAttributeOptionsUpdateItemAttributeOption: Nh,
  itemAttributesCountItemAttributes: Kh,
  itemAttributesCreateItemAttribute: Zh,
  itemAttributesDeleteItemAttribute: Xh,
  itemAttributesGetItemAttributeById: ph,
  itemAttributesGetItemAttributes: Yh,
  itemAttributesPatchItemAttribute: oh,
  itemAttributesUpdateItemAttribute: em,
  itemBrandsCreateItemBrand: am,
  itemBrandsDeleteItemBrand: tm,
  itemBrandsGetItemBrandById: cm,
  itemBrandsGetItemBrands: rm,
  itemBrandsPatchItemBrand: lm,
  itemBrandsUpdateItemBrand: nm,
  itemBundlesCreateItemBundle: im,
  itemBundlesDeleteItemBundle: dm,
  itemBundlesGetItemBundleById: gm,
  itemBundlesGetItemBundles: um,
  itemBundlesGetItemBundlesCount: sm,
  itemBundlesPatchItemBundle: vm,
  itemBundlesUpdateItemBundle: hm,
  itemCategoriesCountItemCategories: mm,
  itemCategoriesCreateItemCategory: fm,
  itemCategoriesDeleteItemCategory: Cm,
  itemCategoriesGetItemCategories: Pm,
  itemCategoriesGetItemCategoryById: Sm,
  itemCategoriesPatchItemCategory: ym,
  itemCategoriesUpdateItemCategory: Tm,
  itemFamiliesCreateItemFamily: jm,
  itemFamiliesDeleteItemFamily: Gm,
  itemFamiliesGetItemFamilies: Im,
  itemFamiliesGetItemFamiliesCount: Am,
  itemFamiliesGetItemFamilyById: Lm,
  itemFamiliesPatchItemFamily: Rm,
  itemFamiliesUpdateItemFamily: bm,
  itemGoogleCategoriesGetAllItemGoogleCategories: Mm,
  itemGoogleCategoriesGetChildrenItemGoogleCategoriesById: Bm,
  itemGoogleCategoriesGetItemGoogleCategories: km,
  itemGoogleCategoriesGetItemGoogleCategoriesCount: wm,
  itemGoogleCategoriesGetItemGoogleCategoriesTree: $m,
  itemGoogleCategoriesGetItemGoogleCategoryById: Dm,
  itemGoogleCategoriesGetRootItemGoogleCategories: Em,
  itemGoogleCategoriesMapItemGoogleCategoriesTree: xm,
  itemImagesCreateItemImage: Um,
  itemImagesDeleteItemImage: Om,
  itemImagesGetItemImageById: Wm,
  itemImagesGetItemImages: Fm,
  itemImagesPatchItemImage: Hm,
  itemImagesUpdateItemImage: qm,
  itemQuestionsCreateItemQuestion: _m,
  itemQuestionsDeleteItemQuestion: Jm,
  itemQuestionsGetItemQuestionById: zm,
  itemQuestionsGetItemQuestions: Vm,
  itemQuestionsPatchItemQuestion: Qm,
  itemQuestionsUpdateItemQuestion: Nm,
  itemRefundPoliciesCountItemRefundPolicies: Zm,
  itemRefundPoliciesGetItemRefundPolicies: Km,
  itemRefundPoliciesGetItemRefundPolicyById: pm,
  itemRefundPoliciesRelateItemToRefundPolicy: Ym,
  itemRefundPoliciesRemoveRefundPolicyFromItem: Xm,
  itemReturnPoliciesCountItemReturnPolicies: rC,
  itemReturnPoliciesGetItemReturnPolicies: om,
  itemReturnPoliciesGetItemReturnPolicyById: tC,
  itemReturnPoliciesRelateItemToReturnPolicy: eC,
  itemReturnPoliciesRemoveReturnPolicyFromItem: aC,
  itemReviewsCreateItemReview: lC,
  itemReviewsDeleteItemReview: nC,
  itemReviewsGetItemReviewById: uC,
  itemReviewsGetItemReviews: cC,
  itemReviewsPatchItemReview: iC,
  itemReviewsUpdateItemReview: sC,
  itemShippingPoliciesCountItemShippingPolicies: qS,
  itemShippingPoliciesGetCatalogItemShippingPolicies: WS,
  itemShippingPoliciesGetCatalogItemShippingPolicyById: _S,
  itemShippingPoliciesRelateItemToShippingPolicy: HS,
  itemShippingPoliciesRemoveShippingPolicyFromItem: VS,
  itemTagsCreateItemTag: zS,
  itemTagsDeleteItemTag: QS,
  itemTagsGetItemTagById: NS,
  itemTagsGetItemTags: JS,
  itemTagsPatchItemTag: KS,
  itemTagsUpdateItemTag: YS,
  itemTaxPoliciesCountItemTaxPolicies: pS,
  itemTaxPoliciesGetItemTaxPolicies: ZS,
  itemTaxPoliciesGetItemTaxPolicyById: ey,
  itemTaxPoliciesRelateItemToTaxPolicy: XS,
  itemTaxPoliciesRemoveTaxPolicyFromItem: oS,
  itemTypesCountItemTypes: ry,
  itemTypesCreateItemType: ty,
  itemTypesDeleteItemType: cy,
  itemTypesGetItemTypeById: ly,
  itemTypesGetItemTypes: ay,
  itemTypesPatchItemType: ny,
  itemTypesUpdateItemType: uy,
  itemWarrantyPoliciesCountItemWarrantyPolicies: dy,
  itemWarrantyPoliciesGetItemWarrantyPolicies: iy,
  itemWarrantyPoliciesGetItemWarrantyPolicyById: vy,
  itemWarrantyPoliciesRelateItemToWarrantyPolicy: sy,
  itemWarrantyPoliciesRemoveWarrantyPolicyFromItem: gy,
  itemsBatchUpdateStockItems: AC,
  itemsBulkUpsertStockItems: GC,
  itemsCountStockItemTagsByItemId: bC,
  itemsCountStockItemsByBusiness: mC,
  itemsCreateStockItem: gC,
  itemsDeleteStockItem: CC,
  itemsGetExtendedStockItemById: PC,
  itemsGetProductPrimaryImage: xC,
  itemsGetPublicStockItemById: jC,
  itemsGetPublicStockItems: fC,
  itemsGetPublicStockItemsCount: IC,
  itemsGetStockItemAttachmentById: lS,
  itemsGetStockItemAttachmentsByItemId: tS,
  itemsGetStockItemAttributeOptionById: BS,
  itemsGetStockItemAttributeOptionsByItemId: ES,
  itemsGetStockItemBrandById: _C,
  itemsGetStockItemBrandsByItemId: qC,
  itemsGetStockItemById: SC,
  itemsGetStockItemCategoriesByItemId: oC,
  itemsGetStockItemCategoryById: rS,
  itemsGetStockItemGoogleCategoriesByItemId: xS,
  itemsGetStockItemGoogleCategoryById: US,
  itemsGetStockItemImageById: WC,
  itemsGetStockItemImagesByItemId: UC,
  itemsGetStockItemPriceRuleById: hS,
  itemsGetStockItemPriceRulesByItemId: gS,
  itemsGetStockItemQuestionById: pC,
  itemsGetStockItemQuestionsByItemId: YC,
  itemsGetStockItemRefundPoliciesByItemId: PS,
  itemsGetStockItemRefundPolicyById: IS,
  itemsGetStockItemReturnPoliciesByItemId: CS,
  itemsGetStockItemReturnPolicyById: yS,
  itemsGetStockItemReviewById: KC,
  itemsGetStockItemReviewsByItemId: zC,
  itemsGetStockItemShippingPoliciesByItemId: AS,
  itemsGetStockItemShippingPolicyById: LS,
  itemsGetStockItemTagById: wC,
  itemsGetStockItemTagsByItemId: RC,
  itemsGetStockItemTaxPoliciesByItemId: uS,
  itemsGetStockItemTaxPolicyById: sS,
  itemsGetStockItemTypeById: BC,
  itemsGetStockItemTypesByItemId: EC,
  itemsGetStockItemWarrantyPoliciesByItemId: bS,
  itemsGetStockItemWarrantyPolicyById: wS,
  itemsGetStockItemsOdataMaxPrice: vC,
  itemsGetStockItemsOdataMinPrice: hC,
  itemsGetStockItemsQuery: dC,
  itemsPatchStockItem: yC,
  itemsRecalculateStockItemPrices: LC,
  itemsRelateAttachmentToStockItem: nS,
  itemsRelateAttributeOptionToStockItem: $S,
  itemsRelateBrandToStockItem: JC,
  itemsRelateCategoryToStockItem: aS,
  itemsRelateGoogleCategoryToStockItem: OS,
  itemsRelateImageToStockItem: HC,
  itemsRelatePriceRuleToStockItem: mS,
  itemsRelateQuestionToStockItem: ZC,
  itemsRelateRefundPolicyToStockItem: jS,
  itemsRelateReturnPolicyToStockItem: TS,
  itemsRelateReviewToStockItem: QC,
  itemsRelateShippingPolicyToStockItem: RS,
  itemsRelateTagToStockItem: MC,
  itemsRelateTaxPolicyToStockItem: dS,
  itemsRelateTypeToStockItem: $C,
  itemsRelateWarrantyPolicyToStockItem: MS,
  itemsRemoveAttachmentFromStockItem: cS,
  itemsRemoveAttributeOptionFromStockItem: DS,
  itemsRemoveBrandFromStockItem: VC,
  itemsRemoveCategoryFromStockItem: eS,
  itemsRemoveGoogleCategoryFromStockItem: FS,
  itemsRemoveImageFromStockItem: OC,
  itemsRemovePriceRuleFromStockItem: vS,
  itemsRemoveQuestionFromStockItem: XC,
  itemsRemoveRefundPolicyFromStockItem: fS,
  itemsRemoveReturnPolicyFromStockItem: SS,
  itemsRemoveReviewFromStockItem: NC,
  itemsRemoveShippingPolicyFromStockItem: GS,
  itemsRemoveTagFromStockItem: kC,
  itemsRemoveTaxPolicyFromStockItem: iS,
  itemsRemoveTypeFromStockItem: DC,
  itemsRemoveWarrantyPolicyFromStockItem: kS,
  itemsUpdateProductPrimaryImage: FC,
  itemsUpdateStockItem: TC,
  merchantsGetMerchantById: Cy,
  merchantsGetMerchants: hy,
  merchantsGetMerchantsCount: my,
  platformGetHealth: Ph,
  platformGetHello: fh,
  platformGetManageInfo: wh,
  platformGetVersion: Th,
  platformMapIdentityApiConfirmEmail: Gh,
  platformPostAccountLogout: Dh,
  platformPostAccountManageDownloadPersonalData: $h,
  platformPostAccountManageLinkExternalLogin: Bh,
  platformPostAccountPerformExternalLogin: Eh,
  platformPostForgotPassword: Rh,
  platformPostLogin: jh,
  platformPostManage2Fa: kh,
  platformPostManageInfo: Mh,
  platformPostRefresh: Ah,
  platformPostRegister: Ih,
  platformPostResendConfirmationEmail: Lh,
  platformPostResetPassword: bh
}, Symbol.toStringTag, { value: "Module" })), w = x(F()), Sy = (e) => (e.client ?? w).get({
  url: "/api/v2/CommunicationsService/Sessions",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), yy = (e) => (e.client ?? w).post({
  url: "/api/v2/CommunicationsService/Sessions",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Ty = (e) => (e.client ?? w).get({
  url: "/api/v2/CommunicationsService/Sessions/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Py = (e) => (e.client ?? w).get({
  url: "/api/v2/CommunicationsService/Sessions/{sessionId}",
  ...e
}), fy = (e) => (e.client ?? w).post({
  url: "/api/v2/CommunicationsService/Sessions/{sessionId}/End",
  ...e
}), Iy = (e) => (e.client ?? w).post({
  url: "/api/v2/CommunicationsService/Sessions/{sessionId}/Cancel",
  ...e
}), jy = (e) => (e.client ?? w).get({
  url: "/api/v2/CommunicationsService/Sessions/{sessionId}/Participants",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Ay = (e) => (e.client ?? w).post({
  url: "/api/v2/CommunicationsService/Sessions/{sessionId}/Participants",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Gy = (e) => (e.client ?? w).get({
  url: "/api/v2/CommunicationsService/Sessions/{sessionId}/Participants/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Ly = (e) => (e.client ?? w).put({
  url: "/api/v2/CommunicationsService/Sessions/{sessionId}/Participants/{participantId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Ry = (e) => (e.client ?? w).post({
  url: "/api/v2/CommunicationsService/Sessions/{sessionId}/Participants/{participantId}/Remove",
  ...e
}), by = (e) => (e.client ?? w).post({
  url: "/api/v2/CommunicationsService/Sessions/{sessionId}/Participants/{participantId}/Leave",
  ...e
}), ky = (e) => (e.client ?? w).post({
  url: "/api/v2/CommunicationsService/Sessions/{sessionId}/Participants/{participantId}/MediaGrant",
  ...e
}), wy = (e) => (e.client ?? w).post({
  url: "/api/v2/CommunicationsService/Sessions/{sessionId}/Participants/{participantId}/MediaGrant/Revoke",
  ...e
}), My = (e) => (e.client ?? w).post({
  url: "/api/v2/CommunicationsService/Sessions/{sessionId}/Participants/{participantId}/Admit",
  ...e
}), Ey = (e) => (e.client ?? w).post({
  url: "/api/v2/CommunicationsService/Sessions/{sessionId}/Participants/{participantId}/Deny",
  ...e
}), Dy = (e) => (e.client ?? w).post({
  url: "/api/v2/CommunicationsService/Sessions/{sessionId}/Join",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), By = (e) => (e.client ?? w).get({
  url: "/api/v2/CommunicationsService/Sessions/{sessionId}/Admissions",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), $y = (e) => (e.client ?? w).get({
  url: "/api/v2/CommunicationsService/Sessions/{sessionId}/Admissions/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), xy = (e) => (e.client ?? w).get({
  url: "/api/v2/CommunicationsService/Sessions/{sessionId}/Participation",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Fy = (e) => (e.client ?? w).get({
  url: "/api/v2/CommunicationsService/Sessions/{sessionId}/Participation/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Uy = (e) => (e.client ?? w).get({
  url: "/api/v2/CommunicationsService/Sessions/{sessionId}/Participants/{participantId}/Participation",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Oy = (e) => (e.client ?? w).get({
  url: "/api/v2/CommunicationsService/Sessions/{sessionId}/Participants/{participantId}/Participation/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Wy = (e) => (e.client ?? w).get({
  url: "/api/v2/CommunicationsService/Providers",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Hy = (e) => (e.client ?? w).post({
  url: "/api/v2/CommunicationsService/Providers",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), qy = (e) => (e.client ?? w).get({
  url: "/api/v2/CommunicationsService/Providers/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Vy = (e) => (e.client ?? w).get({
  url: "/api/v2/CommunicationsService/Providers/{registrationId}",
  ...e
}), _y = (e) => (e.client ?? w).put({
  url: "/api/v2/CommunicationsService/Providers/{registrationId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Jy = (e) => (e.client ?? w).get({
  url: "/api/v2/CommunicationsService/Providers/EffectAttempts/Unsettled",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), zy = (e) => (e.client ?? w).get({
  url: "/api/v2/CommunicationsService/Providers/{registrationId}/Readiness",
  ...e
}), Qy = (e) => (e.client ?? w).post({
  url: "/api/v2/CommunicationsService/Providers/{registrationId}/Enable",
  ...e
}), Ny = (e) => (e.client ?? w).post({
  url: "/api/v2/CommunicationsService/Providers/{registrationId}/Disable",
  ...e
}), Ky = (e) => (e.client ?? w).post({
  url: "/api/v2/CommunicationsService/Providers/{registrationId}/Suspend",
  ...e
}), Yy = (e) => (e.client ?? w).get({
  url: "/api/v2/CommunicationsService/Sessions/{sessionId}/Bindings",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Zy = (e) => (e.client ?? w).post({
  url: "/api/v2/CommunicationsService/Sessions/{sessionId}/Bindings",
  ...e
}), Xy = (e) => (e.client ?? w).get({
  url: "/api/v2/CommunicationsService/Composition",
  ...e
}), py = (e) => ((e == null ? void 0 : e.client) ?? w).get({
  url: "/version",
  ...e
}), oy = (e) => ((e == null ? void 0 : e.client) ?? w).get({
  url: "/health",
  ...e
}), eT = (e) => ((e == null ? void 0 : e.client) ?? w).get({
  url: "/hello",
  ...e
}), rT = (e) => (e.client ?? w).post({
  url: "/register",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), aT = (e) => (e.client ?? w).post({
  url: "/login",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), tT = (e) => (e.client ?? w).post({
  url: "/refresh",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), cT = (e) => (e.client ?? w).get({
  url: "/confirmEmail",
  ...e
}), lT = (e) => (e.client ?? w).post({
  url: "/resendConfirmationEmail",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), nT = (e) => (e.client ?? w).post({
  url: "/forgotPassword",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), uT = (e) => (e.client ?? w).post({
  url: "/resetPassword",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), iT = (e) => (e.client ?? w).post({
  url: "/manage/2fa",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), sT = (e) => ((e == null ? void 0 : e.client) ?? w).get({
  url: "/manage/info",
  ...e
}), dT = (e) => (e.client ?? w).post({
  url: "/manage/info",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), gT = (e) => ((e == null ? void 0 : e.client) ?? w).post({
  ...u,
  url: "/Account/PerformExternalLogin",
  ...e,
  headers: {
    "Content-Type": null,
    ...e == null ? void 0 : e.headers
  }
}), vT = (e) => ((e == null ? void 0 : e.client) ?? w).post({
  ...u,
  url: "/Account/Logout",
  ...e,
  headers: {
    "Content-Type": null,
    ...e == null ? void 0 : e.headers
  }
}), hT = (e) => ((e == null ? void 0 : e.client) ?? w).post({
  ...u,
  url: "/Account/Manage/LinkExternalLogin",
  ...e,
  headers: {
    "Content-Type": null,
    ...e == null ? void 0 : e.headers
  }
}), mT = (e) => ((e == null ? void 0 : e.client) ?? w).post({
  url: "/Account/Manage/DownloadPersonalData",
  ...e
}), $Ce = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  communicationsAdmitParticipant: My,
  communicationsBindSessionResource: Zy,
  communicationsCancelSession: Iy,
  communicationsDenyParticipant: Ey,
  communicationsDisableProviderRegistration: Ny,
  communicationsEnableProviderRegistration: Qy,
  communicationsEndSession: fy,
  communicationsGetAdmissions: By,
  communicationsGetAdmissionsCount: $y,
  communicationsGetComposition: Xy,
  communicationsGetParticipantParticipation: Uy,
  communicationsGetParticipantParticipationCount: Oy,
  communicationsGetParticipants: jy,
  communicationsGetParticipantsCount: Gy,
  communicationsGetParticipation: xy,
  communicationsGetParticipationCount: Fy,
  communicationsGetProviderReadiness: zy,
  communicationsGetProviderRegistration: Vy,
  communicationsGetProviderRegistrations: Wy,
  communicationsGetProviderRegistrationsCount: qy,
  communicationsGetSession: Py,
  communicationsGetSessionBindings: Yy,
  communicationsGetSessions: Sy,
  communicationsGetSessionsCount: Ty,
  communicationsGetUnsettledProviderEffectAttempts: Jy,
  communicationsInviteParticipant: Ay,
  communicationsIssueParticipantMediaGrant: ky,
  communicationsJoinSession: Dy,
  communicationsLeaveSession: by,
  communicationsRegisterProvider: Hy,
  communicationsRemoveParticipant: Ry,
  communicationsRevokeParticipantMediaGrant: wy,
  communicationsStartSession: yy,
  communicationsSuspendProviderRegistration: Ky,
  communicationsUpdateParticipant: Ly,
  communicationsUpdateProviderRegistration: _y,
  platformGetHealth: oy,
  platformGetHello: eT,
  platformGetManageInfo: sT,
  platformGetVersion: py,
  platformMapIdentityApiConfirmEmail: cT,
  platformPostAccountLogout: vT,
  platformPostAccountManageDownloadPersonalData: mT,
  platformPostAccountManageLinkExternalLogin: hT,
  platformPostAccountPerformExternalLogin: gT,
  platformPostForgotPassword: nT,
  platformPostLogin: aT,
  platformPostManage2Fa: iT,
  platformPostManageInfo: dT,
  platformPostRefresh: tT,
  platformPostRegister: rT,
  platformPostResendConfirmationEmail: lT,
  platformPostResetPassword: uT
}, Symbol.toStringTag, { value: "Module" })), s = x(F()), CT = (e) => ((e == null ? void 0 : e.client) ?? s).get({
  url: "/api/v2/ContentService/BlogPostAuthors",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), ST = (e) => (e.client ?? s).get({
  url: "/api/v2/ContentService/BlogPostAuthors/{authorId}",
  ...e
}), yT = (e) => (e.client ?? s).get({
  url: "/api/v2/ContentService/BlogPostAuthors/{authorId}/BlogPosts",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), TT = (e) => (e.client ?? s).get({
  url: "/api/v2/ContentService/BlogPostAuthors/{authorId}/BlogPosts/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), PT = (e) => (e.client ?? s).get({
  url: "/api/v2/ContentService/BlogPostCategories/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), fT = (e) => (e.client ?? s).get({
  url: "/api/v2/ContentService/BlogPostCategories",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), IT = (e) => (e.client ?? s).post({
  url: "/api/v2/ContentService/BlogPostCategories",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), jT = (e) => (e.client ?? s).delete({
  url: "/api/v2/ContentService/BlogPostCategories/{blogPostCategoryId}",
  ...e
}), AT = (e) => (e.client ?? s).get({
  url: "/api/v2/ContentService/BlogPostCategories/{blogPostCategoryId}",
  ...e
}), GT = (e) => (e.client ?? s).patch({
  url: "/api/v2/ContentService/BlogPostCategories/{blogPostCategoryId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), LT = (e) => (e.client ?? s).put({
  url: "/api/v2/ContentService/BlogPostCategories/{blogPostCategoryId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), RT = (e) => ((e == null ? void 0 : e.client) ?? s).get({
  url: "/api/v2/ContentService/BlogPosts",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), bT = (e) => (e.client ?? s).post({
  url: "/api/v2/ContentService/BlogPosts",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), kT = (e) => ((e == null ? void 0 : e.client) ?? s).get({
  url: "/api/v2/ContentService/BlogPosts/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), wT = (e) => (e.client ?? s).delete({
  url: "/api/v2/ContentService/BlogPosts/{blogPostId}",
  ...e
}), MT = (e) => (e.client ?? s).get({
  url: "/api/v2/ContentService/BlogPosts/{blogPostId}",
  ...e
}), ET = (e) => (e.client ?? s).patch({
  url: "/api/v2/ContentService/BlogPosts/{blogPostId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), DT = (e) => (e.client ?? s).put({
  url: "/api/v2/ContentService/BlogPosts/{blogPostId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), BT = (e) => (e.client ?? s).get({
  url: "/api/v2/ContentService/BlogPosts/Public",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), $T = (e) => (e.client ?? s).get({
  url: "/api/v2/ContentService/BlogPosts/Public/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), xT = (e) => (e.client ?? s).get({
  url: "/api/v2/ContentService/BlogPosts/Public/{blogPostId}",
  ...e
}), FT = (e) => (e.client ?? s).get({
  url: "/api/v2/ContentService/BlogPosts/{blogPostId}/Tags",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), UT = (e) => (e.client ?? s).post({
  url: "/api/v2/ContentService/BlogPosts/{blogPostId}/Tags",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), OT = (e) => (e.client ?? s).delete({
  url: "/api/v2/ContentService/BlogPosts/{blogPostId}/Tags/{tagId}",
  ...e
}), WT = (e) => (e.client ?? s).post({
  url: "/api/v2/ContentService/BlogPosts/{blogPostId}/Tags/{tagId}",
  ...e
}), HT = (e) => (e.client ?? s).get({
  url: "/api/v2/ContentService/BlogPosts/{blogPostId}/Categories",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), qT = (e) => (e.client ?? s).post({
  url: "/api/v2/ContentService/BlogPosts/{blogPostId}/Categories",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), VT = (e) => (e.client ?? s).delete({
  url: "/api/v2/ContentService/BlogPosts/{blogPostId}/Categories/{categoryId}",
  ...e
}), _T = (e) => (e.client ?? s).post({
  url: "/api/v2/ContentService/BlogPosts/{blogPostId}/Categories/{categoryId}",
  ...e
}), JT = (e) => (e.client ?? s).get({
  url: "/api/v2/ContentService/BlogPosts/{blogPostId}/Comments",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), zT = (e) => (e.client ?? s).post({
  url: "/api/v2/ContentService/BlogPosts/{blogPostId}/Comments",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), QT = (e) => (e.client ?? s).get({
  url: "/api/v2/ContentService/BlogPosts/{blogPostId}/Comments/{commentId}/Replies",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), NT = (e) => (e.client ?? s).post({
  url: "/api/v2/ContentService/BlogPosts/{blogPostId}/Comments/{commentId}/Reply",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), KT = (e) => (e.client ?? s).delete({
  url: "/api/v2/ContentService/BlogPosts/{blogPostId}/Comments/{commentId}",
  ...e
}), YT = (e) => (e.client ?? s).get({
  url: "/api/v2/ContentService/BlogPostTags",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), ZT = (e) => (e.client ?? s).post({
  url: "/api/v2/ContentService/BlogPostTags",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), XT = (e) => (e.client ?? s).get({
  url: "/api/v2/ContentService/BlogPostTags/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), pT = (e) => (e.client ?? s).delete({
  url: "/api/v2/ContentService/BlogPostTags/{blogPostTagId}",
  ...e
}), oT = (e) => (e.client ?? s).get({
  url: "/api/v2/ContentService/BlogPostTags/{blogPostTagId}",
  ...e
}), eP = (e) => (e.client ?? s).patch({
  url: "/api/v2/ContentService/BlogPostTags/{blogPostTagId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), rP = (e) => (e.client ?? s).put({
  url: "/api/v2/ContentService/BlogPostTags/{blogPostTagId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), aP = (e) => (e.client ?? s).get({
  url: "/api/v2/ContentService/BusinessDomains",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), tP = (e) => (e.client ?? s).post({
  url: "/api/v2/ContentService/BusinessDomains",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), cP = (e) => (e.client ?? s).get({
  url: "/api/v2/ContentService/BusinessDomains/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), lP = (e) => (e.client ?? s).delete({
  url: "/api/v2/ContentService/BusinessDomains/{businessDomainId}",
  ...e
}), nP = (e) => (e.client ?? s).get({
  url: "/api/v2/ContentService/BusinessDomains/{businessDomainId}",
  ...e
}), uP = (e) => (e.client ?? s).put({
  url: "/api/v2/ContentService/BusinessDomains/{businessDomainId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), iP = (e) => (e.client ?? s).post({
  url: "/api/v2/ContentService/BusinessDomains/{businessDomainId}/Verify",
  ...e
}), sP = (e) => ((e == null ? void 0 : e.client) ?? s).get({
  url: "/version",
  ...e
}), dP = (e) => ((e == null ? void 0 : e.client) ?? s).get({
  url: "/health",
  ...e
}), gP = (e) => ((e == null ? void 0 : e.client) ?? s).get({
  url: "/hello",
  ...e
}), vP = (e) => (e.client ?? s).post({
  url: "/register",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), hP = (e) => (e.client ?? s).post({
  url: "/login",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), mP = (e) => (e.client ?? s).post({
  url: "/refresh",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), CP = (e) => (e.client ?? s).get({
  url: "/confirmEmail",
  ...e
}), SP = (e) => (e.client ?? s).post({
  url: "/resendConfirmationEmail",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), yP = (e) => (e.client ?? s).post({
  url: "/forgotPassword",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), TP = (e) => (e.client ?? s).post({
  url: "/resetPassword",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), PP = (e) => (e.client ?? s).post({
  url: "/manage/2fa",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), fP = (e) => ((e == null ? void 0 : e.client) ?? s).get({
  url: "/manage/info",
  ...e
}), IP = (e) => (e.client ?? s).post({
  url: "/manage/info",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), jP = (e) => ((e == null ? void 0 : e.client) ?? s).post({
  ...u,
  url: "/Account/PerformExternalLogin",
  ...e,
  headers: {
    "Content-Type": null,
    ...e == null ? void 0 : e.headers
  }
}), AP = (e) => ((e == null ? void 0 : e.client) ?? s).post({
  ...u,
  url: "/Account/Logout",
  ...e,
  headers: {
    "Content-Type": null,
    ...e == null ? void 0 : e.headers
  }
}), GP = (e) => ((e == null ? void 0 : e.client) ?? s).post({
  ...u,
  url: "/Account/Manage/LinkExternalLogin",
  ...e,
  headers: {
    "Content-Type": null,
    ...e == null ? void 0 : e.headers
  }
}), LP = (e) => ((e == null ? void 0 : e.client) ?? s).post({
  url: "/Account/Manage/DownloadPersonalData",
  ...e
}), RP = (e) => (e.client ?? s).get({
  url: "/api/v2/ContentService/LocalizationStrings",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), bP = (e) => (e.client ?? s).post({
  url: "/api/v2/ContentService/LocalizationStrings",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), kP = (e) => (e.client ?? s).get({
  url: "/api/v2/ContentService/LocalizationStrings/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), wP = (e) => (e.client ?? s).delete({
  url: "/api/v2/ContentService/LocalizationStrings/{localizationStringId}",
  ...e
}), MP = (e) => (e.client ?? s).get({
  url: "/api/v2/ContentService/LocalizationStrings/{localizationStringId}",
  ...e
}), EP = (e) => (e.client ?? s).put({
  url: "/api/v2/ContentService/LocalizationStrings/{localizationStringId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), DP = (e) => (e.client ?? s).get({
  url: "/api/v2/ContentService/MenuContexts",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), BP = (e) => (e.client ?? s).post({
  url: "/api/v2/ContentService/MenuContexts",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), $P = (e) => (e.client ?? s).get({
  url: "/api/v2/ContentService/MenuContexts/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), xP = (e) => (e.client ?? s).delete({
  url: "/api/v2/ContentService/MenuContexts/{menuContextId}",
  ...e
}), FP = (e) => (e.client ?? s).get({
  url: "/api/v2/ContentService/MenuContexts/{menuContextId}",
  ...e
}), UP = (e) => (e.client ?? s).put({
  url: "/api/v2/ContentService/MenuContexts/{menuContextId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), OP = (e) => (e.client ?? s).get({
  url: "/api/v2/ContentService/Portals",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), WP = (e) => (e.client ?? s).post({
  url: "/api/v2/ContentService/Portals",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), HP = (e) => (e.client ?? s).get({
  url: "/api/v2/ContentService/Portals/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), qP = (e) => ((e == null ? void 0 : e.client) ?? s).get({
  url: "/api/v2/ContentService/Portals/Root",
  ...e
}), VP = (e) => ((e == null ? void 0 : e.client) ?? s).get({
  url: "/api/v2/ContentService/Portals/Current",
  ...e
}), _P = (e) => ((e == null ? void 0 : e.client) ?? s).post({
  url: "/api/v2/ContentService/Portals/Initialize",
  ...e
}), JP = (e) => ((e == null ? void 0 : e.client) ?? s).get({
  url: "/api/v2/ContentService/Portals/Current/Options",
  ...e
}), zP = (e) => (e.client ?? s).get({
  url: "/api/v2/ContentService/Portals/Search",
  ...e
}), QP = (e) => (e.client ?? s).delete({
  url: "/api/v2/ContentService/Portals/{portalId}",
  ...e
}), NP = (e) => (e.client ?? s).get({
  url: "/api/v2/ContentService/Portals/{portalId}",
  ...e
}), KP = (e) => (e.client ?? s).patch({
  url: "/api/v2/ContentService/Portals/{portalId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), YP = (e) => (e.client ?? s).put({
  url: "/api/v2/ContentService/Portals/{portalId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), ZP = (e) => (e.client ?? s).get({
  url: "/api/v2/ContentService/Portals/{portalId}/Settings",
  ...e
}), XP = (e) => (e.client ?? s).put({
  url: "/api/v2/ContentService/Portals/{portalId}/Settings",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), pP = (e) => (e.client ?? s).get({
  url: "/api/v2/ContentService/Portals/{portalId}/Settings/Full",
  ...e
}), oP = (e) => (e.client ?? s).get({
  url: "/api/v2/ContentService/Portals/{portalId}/Options",
  ...e
}), ef = (e) => (e.client ?? s).get({
  url: "/api/v2/ContentService/Portals/{portalId}/DomainBindings",
  ...e
}), rf = (e) => (e.client ?? s).delete({
  url: "/api/v2/ContentService/Portals/{portalId}/DomainBindings/{businessDomainId}",
  ...e
}), af = (e) => (e.client ?? s).post({
  url: "/api/v2/ContentService/Portals/{portalId}/DomainBindings/{businessDomainId}",
  ...e
}), tf = (e) => ((e == null ? void 0 : e.client) ?? s).post({
  url: "/api/v2/ContentService/Themes/BaseWebContent",
  ...e
}), cf = (e) => (e.client ?? s).get({
  url: "/api/v2/ContentService/WebComponents",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), lf = (e) => (e.client ?? s).post({
  url: "/api/v2/ContentService/WebComponents",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), nf = (e) => (e.client ?? s).get({
  url: "/api/v2/ContentService/WebComponents/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), uf = (e) => (e.client ?? s).delete({
  url: "/api/v2/ContentService/WebComponents/{webComponentId}",
  ...e
}), sf = (e) => (e.client ?? s).get({
  url: "/api/v2/ContentService/WebComponents/{webComponentId}",
  ...e
}), df = (e) => (e.client ?? s).put({
  url: "/api/v2/ContentService/WebComponents/{webComponentId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), gf = (e) => (e.client ?? s).get({
  url: "/api/v2/ContentService/WebContents/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), vf = (e) => (e.client ?? s).get({
  url: "/api/v2/ContentService/WebContents",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), hf = (e) => (e.client ?? s).post({
  url: "/api/v2/ContentService/WebContents",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), mf = (e) => (e.client ?? s).delete({
  url: "/api/v2/ContentService/WebContents/{webContentId}",
  ...e
}), Cf = (e) => (e.client ?? s).get({
  url: "/api/v2/ContentService/WebContents/{webContentId}",
  ...e
}), Sf = (e) => (e.client ?? s).patch({
  url: "/api/v2/ContentService/WebContents/{webContentId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), yf = (e) => (e.client ?? s).put({
  url: "/api/v2/ContentService/WebContents/{webContentId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Tf = (e) => (e.client ?? s).get({
  url: "/api/v2/ContentService/WebPageCategories",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Pf = (e) => (e.client ?? s).post({
  url: "/api/v2/ContentService/WebPageCategories",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), ff = (e) => (e.client ?? s).get({
  url: "/api/v2/ContentService/WebPageCategories/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), If = (e) => (e.client ?? s).delete({
  url: "/api/v2/ContentService/WebPageCategories/{webPageCategoryId}",
  ...e
}), jf = (e) => (e.client ?? s).get({
  url: "/api/v2/ContentService/WebPageCategories/{webPageCategoryId}",
  ...e
}), Af = (e) => (e.client ?? s).patch({
  url: "/api/v2/ContentService/WebPageCategories/{webPageCategoryId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Gf = (e) => (e.client ?? s).put({
  url: "/api/v2/ContentService/WebPageCategories/{webPageCategoryId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Lf = (e) => (e.client ?? s).get({
  url: "/api/v2/ContentService/WebPages/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Rf = (e) => (e.client ?? s).get({
  url: "/api/v2/ContentService/WebPages",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), bf = (e) => (e.client ?? s).post({
  url: "/api/v2/ContentService/WebPages",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), kf = (e) => (e.client ?? s).delete({
  url: "/api/v2/ContentService/WebPages/{webPageId}",
  ...e
}), wf = (e) => (e.client ?? s).get({
  url: "/api/v2/ContentService/WebPages/{webPageId}",
  ...e
}), Mf = (e) => (e.client ?? s).patch({
  url: "/api/v2/ContentService/WebPages/{webPageId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Ef = (e) => (e.client ?? s).put({
  url: "/api/v2/ContentService/WebPages/{webPageId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Df = (e) => (e.client ?? s).get({
  url: "/api/v2/ContentService/WebPages/{webPageId}/Tags",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Bf = (e) => (e.client ?? s).post({
  url: "/api/v2/ContentService/WebPages/{webPageId}/Tags",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), $f = (e) => (e.client ?? s).delete({
  url: "/api/v2/ContentService/WebPages/{webPageId}/Tags/{tagId}",
  ...e
}), xf = (e) => (e.client ?? s).post({
  url: "/api/v2/ContentService/WebPages/{webPageId}/Tags/{tagId}",
  ...e
}), Ff = (e) => (e.client ?? s).get({
  url: "/api/v2/ContentService/WebPages/{webPageId}/Categories",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Uf = (e) => (e.client ?? s).post({
  url: "/api/v2/ContentService/WebPages/{webPageId}/Categories",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Of = (e) => (e.client ?? s).delete({
  url: "/api/v2/ContentService/WebPages/{webPageId}/Categories/{categoryId}",
  ...e
}), Wf = (e) => (e.client ?? s).post({
  url: "/api/v2/ContentService/WebPages/{webPageId}/Categories/{categoryId}",
  ...e
}), Hf = (e) => (e.client ?? s).get({
  url: "/api/v2/ContentService/WebPageTags",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), qf = (e) => (e.client ?? s).post({
  url: "/api/v2/ContentService/WebPageTags",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Vf = (e) => (e.client ?? s).get({
  url: "/api/v2/ContentService/WebPageTags/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), _f = (e) => (e.client ?? s).delete({
  url: "/api/v2/ContentService/WebPageTags/{webPageTagId}",
  ...e
}), Jf = (e) => (e.client ?? s).get({
  url: "/api/v2/ContentService/WebPageTags/{webPageTagId}",
  ...e
}), zf = (e) => (e.client ?? s).patch({
  url: "/api/v2/ContentService/WebPageTags/{webPageTagId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Qf = (e) => (e.client ?? s).put({
  url: "/api/v2/ContentService/WebPageTags/{webPageTagId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Nf = (e) => (e.client ?? s).get({
  url: "/api/v2/ContentService/WebsiteThemes",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Kf = (e) => (e.client ?? s).post({
  url: "/api/v2/ContentService/WebsiteThemes",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Yf = (e) => (e.client ?? s).get({
  url: "/api/v2/ContentService/WebsiteThemes/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Zf = (e) => (e.client ?? s).delete({
  url: "/api/v2/ContentService/WebsiteThemes/{id}",
  ...e
}), Xf = (e) => (e.client ?? s).get({
  url: "/api/v2/ContentService/WebsiteThemes/{id}",
  ...e
}), pf = (e) => (e.client ?? s).patch({
  url: "/api/v2/ContentService/WebsiteThemes/{id}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), of = (e) => (e.client ?? s).put({
  url: "/api/v2/ContentService/WebsiteThemes/{id}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), eI = (e) => (e.client ?? s).get({
  url: "/api/v2/ContentService/WebTemplates",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), rI = (e) => (e.client ?? s).post({
  url: "/api/v2/ContentService/WebTemplates",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), aI = (e) => (e.client ?? s).get({
  url: "/api/v2/ContentService/WebTemplates/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), tI = (e) => (e.client ?? s).delete({
  url: "/api/v2/ContentService/WebTemplates/{webTemplateId}",
  ...e
}), cI = (e) => (e.client ?? s).get({
  url: "/api/v2/ContentService/WebTemplates/{webTemplateId}",
  ...e
}), lI = (e) => (e.client ?? s).patch({
  url: "/api/v2/ContentService/WebTemplates/{webTemplateId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), nI = (e) => (e.client ?? s).put({
  url: "/api/v2/ContentService/WebTemplates/{webTemplateId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), xCe = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  blogPostAuthorsCountBlogPostsByAuthor: TT,
  blogPostAuthorsGetBlogAuthorById: ST,
  blogPostAuthorsGetBlogAuthors: CT,
  blogPostAuthorsGetBlogPostsByAuthor: yT,
  blogPostCategoriesCountBlogPostCategories: PT,
  blogPostCategoriesCreateBlogPostCategory: IT,
  blogPostCategoriesDeleteBlogPostCategory: jT,
  blogPostCategoriesGetBlogPostCategories: fT,
  blogPostCategoriesGetBlogPostCategoryById: AT,
  blogPostCategoriesPatchBlogPostCategory: GT,
  blogPostCategoriesUpdateBlogPostCategory: LT,
  blogPostTagsCountBlogPostTags: XT,
  blogPostTagsCreateBlogPostTag: ZT,
  blogPostTagsDeleteBlogPostTag: pT,
  blogPostTagsGetBlogPostTagById: oT,
  blogPostTagsGetBlogPostTags: YT,
  blogPostTagsPatchBlogPostTag: eP,
  blogPostTagsUpdateBlogPostTag: rP,
  blogPostsCountPublicBlogPosts: $T,
  blogPostsCreateBlogPost: bT,
  blogPostsCreateCategoryForBlogPost: qT,
  blogPostsCreateCommentForBlogPost: zT,
  blogPostsCreateTagForBlogPost: UT,
  blogPostsDeleteBlogPost: wT,
  blogPostsDeleteCommentFromBlogPost: KT,
  blogPostsGetBlogPostById: MT,
  blogPostsGetBlogPosts: RT,
  blogPostsGetBlogPostsCount: kT,
  blogPostsGetCategoriesForBlogPost: HT,
  blogPostsGetCommentsForBlogPost: JT,
  blogPostsGetPublicBlogPostById: xT,
  blogPostsGetPublicBlogPosts: BT,
  blogPostsGetRepliesForComment: QT,
  blogPostsGetTagsForBlogPost: FT,
  blogPostsPatchBlogPost: ET,
  blogPostsRelateCategoryToBlogPost: _T,
  blogPostsRelateTagToBlogPost: WT,
  blogPostsReplyToComment: NT,
  blogPostsUnrelateCategoryFromBlogPost: VT,
  blogPostsUnrelateTagFromBlogPost: OT,
  blogPostsUpdateBlogPost: DT,
  businessDomainsCreateBusinessDomain: tP,
  businessDomainsDeleteBusinessDomain: lP,
  businessDomainsGetBusinessDomainById: nP,
  businessDomainsGetBusinessDomains: aP,
  businessDomainsGetBusinessDomainsCount: cP,
  businessDomainsUpdateBusinessDomain: uP,
  businessDomainsVerifyBusinessDomain: iP,
  localizationStringsCountLocalizationStrings: kP,
  localizationStringsCreateLocalizationString: bP,
  localizationStringsDeleteLocalizationString: wP,
  localizationStringsGetLocalizationStringById: MP,
  localizationStringsGetLocalizationStrings: RP,
  localizationStringsUpdateLocalizationString: EP,
  menuContextsCountMenuContexts: $P,
  menuContextsCreateMenuContext: BP,
  menuContextsDeleteMenuContext: xP,
  menuContextsGetMenuContextById: FP,
  menuContextsGetMenuContexts: DP,
  menuContextsUpdateMenuContext: UP,
  platformGetHealth: dP,
  platformGetHello: gP,
  platformGetManageInfo: fP,
  platformGetVersion: sP,
  platformMapIdentityApiConfirmEmail: CP,
  platformPostAccountLogout: AP,
  platformPostAccountManageDownloadPersonalData: LP,
  platformPostAccountManageLinkExternalLogin: GP,
  platformPostAccountPerformExternalLogin: jP,
  platformPostForgotPassword: yP,
  platformPostLogin: hP,
  platformPostManage2Fa: PP,
  platformPostManageInfo: IP,
  platformPostRefresh: mP,
  platformPostRegister: vP,
  platformPostResendConfirmationEmail: SP,
  platformPostResetPassword: TP,
  portalsBindWebPortalDomain: af,
  portalsCountPortals: HP,
  portalsCreateWebPortal: WP,
  portalsDeleteWebPortal: QP,
  portalsGetCurrentWebPortal: VP,
  portalsGetCurrentWebPortalOptions: JP,
  portalsGetPortals: OP,
  portalsGetRootWebPortal: qP,
  portalsGetWebPortalById: NP,
  portalsGetWebPortalDomainBindings: ef,
  portalsGetWebPortalFullSettings: pP,
  portalsGetWebPortalOptions: oP,
  portalsGetWebPortalSettings: ZP,
  portalsInitializeCurrentWebPortal: _P,
  portalsPatchWebPortal: KP,
  portalsSearchWebPortal: zP,
  portalsUnbindWebPortalDomain: rf,
  portalsUpdateWebPortal: YP,
  portalsUpdateWebPortalSettings: XP,
  themesUpdateBaseWebContent: tf,
  webComponentsCountWebComponents: nf,
  webComponentsCreateWebComponent: lf,
  webComponentsDeleteWebComponent: uf,
  webComponentsGetWebComponentById: sf,
  webComponentsGetWebComponents: cf,
  webComponentsUpdateWebComponent: df,
  webContentsCountWebContents: gf,
  webContentsCreateWebContent: hf,
  webContentsDeleteWebContent: mf,
  webContentsGetWebContentById: Cf,
  webContentsGetWebContents: vf,
  webContentsPatchWebContent: Sf,
  webContentsUpdateWebContent: yf,
  webPageCategoriesCountWebPageCategories: ff,
  webPageCategoriesCreateWebPageCategory: Pf,
  webPageCategoriesDeleteWebPageCategory: If,
  webPageCategoriesGetWebPageCategories: Tf,
  webPageCategoriesGetWebPageCategoryById: jf,
  webPageCategoriesPatchWebPageCategory: Af,
  webPageCategoriesUpdateWebPageCategory: Gf,
  webPageTagsCountWebPageTags: Vf,
  webPageTagsCreateWebPageTag: qf,
  webPageTagsDeleteWebPageTag: _f,
  webPageTagsGetWebPageTagById: Jf,
  webPageTagsGetWebPageTags: Hf,
  webPageTagsPatchWebPageTag: zf,
  webPageTagsUpdateWebPageTag: Qf,
  webPagesCountWebPages: Lf,
  webPagesCreateWebPage: bf,
  webPagesCreateWebPageCategoryRelation: Uf,
  webPagesCreateWebPageTagRelation: Bf,
  webPagesDeleteWebPage: kf,
  webPagesGetCategoriesByWebPage: Ff,
  webPagesGetTagsByWebPage: Df,
  webPagesGetWebPageById: wf,
  webPagesGetWebPages: Rf,
  webPagesPatchWebPage: Mf,
  webPagesRelateWebPageToCategory: Wf,
  webPagesRelateWebPageToTag: xf,
  webPagesUnrelateWebPageCategory: Of,
  webPagesUnrelateWebPageTag: $f,
  webPagesUpdateWebPage: Ef,
  webTemplatesCountWebTemplates: aI,
  webTemplatesCreateWebTemplate: rI,
  webTemplatesDeleteWebTemplate: tI,
  webTemplatesGetWebTemplateById: cI,
  webTemplatesGetWebTemplates: eI,
  webTemplatesPatchWebTemplate: lI,
  webTemplatesUpdateWebTemplate: nI,
  websiteThemesCreateWebsiteTheme: Kf,
  websiteThemesDeleteWebsiteTheme: Zf,
  websiteThemesGetWebsiteThemeById: Xf,
  websiteThemesGetWebsiteThemes: Nf,
  websiteThemesGetWebsiteThemesCount: Yf,
  websiteThemesPatchWebsiteTheme: pf,
  websiteThemesUpdateWebsiteTheme: of
}, Symbol.toStringTag, { value: "Module" })), h = x(F()), uI = (e) => (e.client ?? h).get({
  url: "/api/v2/CrmService/ContactGroups",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), iI = (e) => (e.client ?? h).post({
  url: "/api/v2/CrmService/ContactGroups",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), sI = (e) => (e.client ?? h).get({
  url: "/api/v2/CrmService/ContactGroups/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), dI = (e) => (e.client ?? h).delete({
  url: "/api/v2/CrmService/ContactGroups/{id}",
  ...e
}), gI = (e) => (e.client ?? h).get({
  url: "/api/v2/CrmService/ContactGroups/{id}",
  ...e
}), vI = (e) => (e.client ?? h).patch({
  url: "/api/v2/CrmService/ContactGroups/{id}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), hI = (e) => (e.client ?? h).put({
  url: "/api/v2/CrmService/ContactGroups/{id}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), mI = (e) => (e.client ?? h).get({
  url: "/api/v2/CrmService/ContactProfiles",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), CI = (e) => (e.client ?? h).post({
  url: "/api/v2/CrmService/ContactProfiles",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), SI = (e) => (e.client ?? h).get({
  url: "/api/v2/CrmService/ContactProfiles/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), yI = (e) => (e.client ?? h).get({
  url: "/api/v2/CrmService/ContactProfiles/Patients/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), TI = (e) => (e.client ?? h).get({
  url: "/api/v2/CrmService/ContactProfiles/Partners/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), PI = (e) => (e.client ?? h).delete({
  url: "/api/v2/CrmService/ContactProfiles/{id}",
  ...e
}), fI = (e) => (e.client ?? h).get({
  url: "/api/v2/CrmService/ContactProfiles/{id}",
  ...e
}), II = (e) => (e.client ?? h).patch({
  url: "/api/v2/CrmService/ContactProfiles/{id}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), jI = (e) => (e.client ?? h).put({
  url: "/api/v2/CrmService/ContactProfiles/{id}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), AI = (e) => (e.client ?? h).get({
  url: "/api/v2/CrmService/ContactRelations",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), GI = (e) => (e.client ?? h).post({
  url: "/api/v2/CrmService/ContactRelations",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), LI = (e) => (e.client ?? h).get({
  url: "/api/v2/CrmService/ContactRelations/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), RI = (e) => (e.client ?? h).delete({
  url: "/api/v2/CrmService/ContactRelations/{id}",
  ...e
}), bI = (e) => (e.client ?? h).get({
  url: "/api/v2/CrmService/ContactRelations/{id}",
  ...e
}), kI = (e) => (e.client ?? h).patch({
  url: "/api/v2/CrmService/ContactRelations/{id}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), wI = (e) => (e.client ?? h).put({
  url: "/api/v2/CrmService/ContactRelations/{id}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), MI = (e) => (e.client ?? h).get({
  url: "/api/v2/CrmService/ContactRelationTypes",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), EI = (e) => (e.client ?? h).post({
  url: "/api/v2/CrmService/ContactRelationTypes",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), DI = (e) => (e.client ?? h).get({
  url: "/api/v2/CrmService/ContactRelationTypes/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), BI = (e) => (e.client ?? h).delete({
  url: "/api/v2/CrmService/ContactRelationTypes/{id}",
  ...e
}), $I = (e) => (e.client ?? h).get({
  url: "/api/v2/CrmService/ContactRelationTypes/{id}",
  ...e
}), xI = (e) => (e.client ?? h).patch({
  url: "/api/v2/CrmService/ContactRelationTypes/{id}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), FI = (e) => (e.client ?? h).put({
  url: "/api/v2/CrmService/ContactRelationTypes/{id}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), UI = (e) => (e.client ?? h).get({
  url: "/api/v2/CrmService/Contacts",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), OI = (e) => (e.client ?? h).post({
  url: "/api/v2/CrmService/Contacts",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), WI = (e) => (e.client ?? h).get({
  url: "/api/v2/CrmService/Contacts/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), HI = (e) => (e.client ?? h).get({
  url: "/api/v2/CrmService/Contacts/Extended",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), qI = (e) => (e.client ?? h).delete({
  url: "/api/v2/CrmService/Contacts/{contactId}",
  ...e
}), VI = (e) => (e.client ?? h).get({
  url: "/api/v2/CrmService/Contacts/{contactId}",
  ...e
}), _I = (e) => (e.client ?? h).patch({
  url: "/api/v2/CrmService/Contacts/{contactId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), JI = (e) => (e.client ?? h).put({
  url: "/api/v2/CrmService/Contacts/{contactId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), zI = (e) => (e.client ?? h).get({
  url: "/api/v2/CrmService/Contacts/{contactId}/Extended",
  ...e
}), QI = (e) => (e.client ?? h).get({
  url: "/api/v2/CrmService/Contacts/Individuals",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), NI = (e) => (e.client ?? h).get({
  url: "/api/v2/CrmService/Contacts/Individuals/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), KI = (e) => (e.client ?? h).get({
  url: "/api/v2/CrmService/Contacts/Individuals/Extended",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), YI = (e) => (e.client ?? h).get({
  url: "/api/v2/CrmService/Contacts/Individuals/{contactId}",
  ...e
}), ZI = (e) => (e.client ?? h).get({
  url: "/api/v2/CrmService/Contacts/Organizations",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), XI = (e) => (e.client ?? h).get({
  url: "/api/v2/CrmService/Contacts/Organizations/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), pI = (e) => (e.client ?? h).get({
  url: "/api/v2/CrmService/Contacts/Organizations/Extended",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), oI = (e) => (e.client ?? h).get({
  url: "/api/v2/CrmService/Contacts/Organizations/{contactId}",
  ...e
}), e2 = (e) => (e.client ?? h).get({
  url: "/api/v2/CrmService/Contacts/{contactId}/Cart",
  ...e
}), r2 = (e) => (e.client ?? h).get({
  url: "/api/v2/CrmService/Contacts/{contactId}/Avatar",
  ...e
}), a2 = (e) => (e.client ?? h).post({
  ...u,
  url: "/api/v2/CrmService/Contacts/{contactId}/Avatar",
  ...e,
  headers: {
    "Content-Type": null,
    ...e == null ? void 0 : e.headers
  }
}), t2 = (e) => (e.client ?? h).get({
  url: "/api/v2/CrmService/Contacts/{contactId}/Wallet",
  ...e
}), c2 = (e) => (e.client ?? h).get({
  url: "/api/v2/CrmService/Contacts/{contactId}/Profiles",
  ...e
}), l2 = (e) => (e.client ?? h).post({
  url: "/api/v2/CrmService/Contacts/{contactId}/Profiles",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), n2 = (e) => (e.client ?? h).get({
  url: "/api/v2/CrmService/Contacts/{contactId}/Profiles/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), u2 = (e) => (e.client ?? h).delete({
  url: "/api/v2/CrmService/Contacts/{contactId}/Profiles/{profileId}",
  ...e
}), i2 = (e) => (e.client ?? h).put({
  url: "/api/v2/CrmService/Contacts/{contactId}/Profiles/{profileId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), s2 = (e) => (e.client ?? h).get({
  url: "/api/v2/CrmService/Contacts/{contactId}/SocialProfile",
  ...e
}), d2 = (e) => (e.client ?? h).get({
  url: "/api/v2/CrmService/Contacts/Individuals/{contactId}/Organizations",
  ...e
}), g2 = (e) => (e.client ?? h).get({
  url: "/api/v2/CrmService/Contacts/Individuals/{contactId}/Individuals",
  ...e
}), v2 = (e) => (e.client ?? h).get({
  url: "/api/v2/CrmService/Contacts/Organizations/{contactId}/Individuals",
  ...e
}), h2 = (e) => (e.client ?? h).get({
  url: "/api/v2/CrmService/Contacts/Organizations/{contactId}/Organizations",
  ...e
}), m2 = (e) => (e.client ?? h).post({
  url: "/api/v2/CrmService/Contacts/Organizations/Upsert",
  ...e
}), C2 = (e) => (e.client ?? h).post({
  url: "/api/v2/CrmService/Contacts/Individuals/Upsert",
  ...e
}), S2 = (e) => (e.client ?? h).post({
  url: "/api/v2/CrmService/Contacts/Related",
  ...e
}), y2 = (e) => (e.client ?? h).post({
  url: "/api/v2/CrmService/Contacts/{contactId}/Emails/Preview",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), T2 = (e) => (e.client ?? h).post({
  url: "/api/v2/CrmService/Contacts/{contactId}/Emails/Send",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), P2 = (e) => (e.client ?? h).get({
  url: "/api/v2/CrmService/Contacts/{contactId}/Emails",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), f2 = (e) => (e.client ?? h).get({
  url: "/api/v2/CrmService/Contacts/{contactId}/Emails/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), I2 = (e) => (e.client ?? h).post({
  url: "/api/v2/CrmService/Contacts/{contactId}/Emails/Addresses",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), j2 = (e) => (e.client ?? h).delete({
  url: "/api/v2/CrmService/Contacts/{contactId}/Emails/{emailId}",
  ...e
}), A2 = (e) => (e.client ?? h).patch({
  url: "/api/v2/CrmService/Contacts/{contactId}/Emails/{emailId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), G2 = (e) => (e.client ?? h).put({
  url: "/api/v2/CrmService/Contacts/{contactId}/Emails/{emailId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), L2 = (e) => (e.client ?? h).post({
  url: "/api/v2/CrmService/Contacts/{contactId}/Emails/{emailId}/Verify",
  ...e
}), R2 = (e) => (e.client ?? h).get({
  url: "/api/v2/CrmService/ContactSources",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), b2 = (e) => (e.client ?? h).post({
  url: "/api/v2/CrmService/ContactSources",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), k2 = (e) => (e.client ?? h).get({
  url: "/api/v2/CrmService/ContactSources/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), w2 = (e) => (e.client ?? h).delete({
  url: "/api/v2/CrmService/ContactSources/{id}",
  ...e
}), M2 = (e) => (e.client ?? h).get({
  url: "/api/v2/CrmService/ContactSources/{id}",
  ...e
}), E2 = (e) => (e.client ?? h).patch({
  url: "/api/v2/CrmService/ContactSources/{id}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), D2 = (e) => (e.client ?? h).put({
  url: "/api/v2/CrmService/ContactSources/{id}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), B2 = (e) => ((e == null ? void 0 : e.client) ?? h).get({
  url: "/version",
  ...e
}), $2 = (e) => ((e == null ? void 0 : e.client) ?? h).get({
  url: "/health",
  ...e
}), x2 = (e) => ((e == null ? void 0 : e.client) ?? h).get({
  url: "/hello",
  ...e
}), F2 = (e) => (e.client ?? h).post({
  url: "/register",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), U2 = (e) => (e.client ?? h).post({
  url: "/login",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), O2 = (e) => (e.client ?? h).post({
  url: "/refresh",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), W2 = (e) => (e.client ?? h).get({
  url: "/confirmEmail",
  ...e
}), H2 = (e) => (e.client ?? h).post({
  url: "/resendConfirmationEmail",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), q2 = (e) => (e.client ?? h).post({
  url: "/forgotPassword",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), V2 = (e) => (e.client ?? h).post({
  url: "/resetPassword",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), _2 = (e) => (e.client ?? h).post({
  url: "/manage/2fa",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), J2 = (e) => ((e == null ? void 0 : e.client) ?? h).get({
  url: "/manage/info",
  ...e
}), z2 = (e) => (e.client ?? h).post({
  url: "/manage/info",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Q2 = (e) => ((e == null ? void 0 : e.client) ?? h).post({
  ...u,
  url: "/Account/PerformExternalLogin",
  ...e,
  headers: {
    "Content-Type": null,
    ...e == null ? void 0 : e.headers
  }
}), N2 = (e) => ((e == null ? void 0 : e.client) ?? h).post({
  ...u,
  url: "/Account/Logout",
  ...e,
  headers: {
    "Content-Type": null,
    ...e == null ? void 0 : e.headers
  }
}), K2 = (e) => ((e == null ? void 0 : e.client) ?? h).post({
  ...u,
  url: "/Account/Manage/LinkExternalLogin",
  ...e,
  headers: {
    "Content-Type": null,
    ...e == null ? void 0 : e.headers
  }
}), Y2 = (e) => ((e == null ? void 0 : e.client) ?? h).post({
  url: "/Account/Manage/DownloadPersonalData",
  ...e
}), Z2 = (e) => (e.client ?? h).get({
  url: "/api/v2/CrmService/Contacts/{contactId}/Options",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), X2 = (e) => (e.client ?? h).post({
  url: "/api/v2/CrmService/Contacts/{contactId}/Options",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), p2 = (e) => (e.client ?? h).get({
  url: "/api/v2/CrmService/Contacts/{contactId}/Options/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), o2 = (e) => (e.client ?? h).delete({
  url: "/api/v2/CrmService/Contacts/{contactId}/Options/{optionId}",
  ...e
}), ej = (e) => (e.client ?? h).get({
  url: "/api/v2/CrmService/Contacts/{contactId}/Options/{optionId}",
  ...e
}), rj = (e) => (e.client ?? h).patch({
  url: "/api/v2/CrmService/Contacts/{contactId}/Options/{optionId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), aj = (e) => (e.client ?? h).put({
  url: "/api/v2/CrmService/Contacts/{contactId}/Options/{optionId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), tj = (e) => (e.client ?? h).get({
  url: "/api/v2/CrmService/Contacts/{contactId}/Options/Key/{key}",
  ...e
}), cj = (e) => (e.client ?? h).patch({
  url: "/api/v2/CrmService/Contacts/{contactId}/Options/Key/{key}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), lj = (e) => (e.client ?? h).put({
  url: "/api/v2/CrmService/Contacts/{contactId}/Options/Upsert/{key}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), nj = (e) => (e.client ?? h).post({
  url: "/api/v2/CrmService/Sync",
  ...e
}), uj = (e) => (e.client ?? h).post({
  url: "/api/v2/CrmService/Sync/Me",
  ...e
}), ij = (e) => (e.client ?? h).post({
  url: "/api/v2/CrmService/Sync/User",
  ...e
}), sj = (e) => (e.client ?? h).post({
  url: "/api/v2/CrmService/Sync/Tenant",
  ...e
}), FCe = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  contactGroupsCreateContactGroup: iI,
  contactGroupsDeleteContactGroup: dI,
  contactGroupsGetContactGroupById: gI,
  contactGroupsGetContactGroups: uI,
  contactGroupsGetContactGroupsCount: sI,
  contactGroupsPatchContactGroup: vI,
  contactGroupsUpdateContactGroup: hI,
  contactProfilesCreateContactProfile: CI,
  contactProfilesDeleteContactProfile: PI,
  contactProfilesGetContactProfileById: fI,
  contactProfilesGetContactProfiles: mI,
  contactProfilesGetContactProfilesCount: SI,
  contactProfilesGetPartnerProfilesCount: TI,
  contactProfilesGetPatientProfilesCount: yI,
  contactProfilesPatchContactProfile: II,
  contactProfilesUpdateContactProfile: jI,
  contactRelationTypesCreateContactRelationType: EI,
  contactRelationTypesDeleteContactRelationType: BI,
  contactRelationTypesGetContactRelationTypeById: $I,
  contactRelationTypesGetContactRelationTypes: MI,
  contactRelationTypesGetContactRelationTypesCount: DI,
  contactRelationTypesPatchContactRelationType: xI,
  contactRelationTypesUpdateContactRelationType: FI,
  contactRelationsCreateContactRelation: GI,
  contactRelationsDeleteContactRelation: RI,
  contactRelationsGetContactRelationById: bI,
  contactRelationsGetContactRelations: AI,
  contactRelationsGetContactRelationsCount: LI,
  contactRelationsPatchContactRelation: kI,
  contactRelationsUpdateContactRelation: wI,
  contactSourcesCreateContactSource: b2,
  contactSourcesDeleteContactSource: w2,
  contactSourcesGetContactSourceById: M2,
  contactSourcesGetContactSources: R2,
  contactSourcesGetContactSourcesCount: k2,
  contactSourcesPatchContactSource: E2,
  contactSourcesUpdateContactSource: D2,
  contactsCreateContact: OI,
  contactsCreateContactEmail: I2,
  contactsCreateProfileForContact: l2,
  contactsDeleteContact: qI,
  contactsDeleteContactEmail: j2,
  contactsDeleteProfileForContact: u2,
  contactsGetBusinessOwnedIndividual: YI,
  contactsGetBusinessOwnedIndividuals: QI,
  contactsGetBusinessOwnedIndividualsCount: NI,
  contactsGetBusinessOwnedOrganization: oI,
  contactsGetBusinessOwnedOrganizations: ZI,
  contactsGetBusinessOwnedOrganizationsCount: XI,
  contactsGetContact: VI,
  contactsGetContactAvatar: r2,
  contactsGetContactCart: e2,
  contactsGetContactEmails: P2,
  contactsGetContactEmailsCount: f2,
  contactsGetContactSocialProfile: s2,
  contactsGetContactWallet: t2,
  contactsGetContacts: UI,
  contactsGetContactsCount: WI,
  contactsGetExtendedBusinessOwnedIndividuals: KI,
  contactsGetExtendedBusinessOwnedOrganizations: pI,
  contactsGetExtendedContact: zI,
  contactsGetExtendedContacts: HI,
  contactsGetIndividualRelatedIndividuals: g2,
  contactsGetIndividualRelatedOrganizations: d2,
  contactsGetOrganizationRelatedIndividuals: v2,
  contactsGetOrganizationRelatedOrganizations: h2,
  contactsGetProfilesForContact: c2,
  contactsGetProfilesForContactCount: n2,
  contactsPatchContact: _I,
  contactsPatchContactEmail: A2,
  contactsPreviewContactEmailTemplate: y2,
  contactsSendContactEmail: T2,
  contactsUpdateContact: JI,
  contactsUpdateContactAvatar: a2,
  contactsUpdateContactEmail: G2,
  contactsUpdateProfileForContact: i2,
  contactsUpsertCurrentUserRelatedContact: S2,
  contactsUpsertTenantOntoAnotherTenantContactList: m2,
  contactsUpsertUserOntoAnotherTenantContactList: C2,
  contactsVerifyContactEmail: L2,
  optionsCreateContactOption: X2,
  optionsDeleteContactOption: o2,
  optionsGetContactOptionById: ej,
  optionsGetContactOptionByKey: tj,
  optionsGetContactOptions: Z2,
  optionsGetContactOptionsCount: p2,
  optionsPatchContactOption: rj,
  optionsPatchContactOptionByKey: cj,
  optionsUpdateContactOption: aj,
  optionsUpsertContactOption: lj,
  platformGetHealth: $2,
  platformGetHello: x2,
  platformGetManageInfo: J2,
  platformGetVersion: B2,
  platformMapIdentityApiConfirmEmail: W2,
  platformPostAccountLogout: N2,
  platformPostAccountManageDownloadPersonalData: Y2,
  platformPostAccountManageLinkExternalLogin: K2,
  platformPostAccountPerformExternalLogin: Q2,
  platformPostForgotPassword: q2,
  platformPostLogin: U2,
  platformPostManage2Fa: _2,
  platformPostManageInfo: z2,
  platformPostRefresh: O2,
  platformPostRegister: F2,
  platformPostResendConfirmationEmail: H2,
  platformPostResetPassword: V2,
  syncSyncCurrentHolderToCurrentTenantCrm: nj,
  syncSyncCurrentHolderToTenantCrm: uj,
  syncSyncHolderToTenantCrm: ij,
  syncSyncTenantToTenantCrm: sj
}, Symbol.toStringTag, { value: "Module" })), $ = x(F()), dj = (e) => (e.client ?? $).get({
  url: "/api/v2/DealsService/DealUnitFlows",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), gj = (e) => (e.client ?? $).post({
  url: "/api/v2/DealsService/DealUnitFlows",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), vj = (e) => (e.client ?? $).get({
  url: "/api/v2/DealsService/DealUnitFlows/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), hj = (e) => (e.client ?? $).delete({
  url: "/api/v2/DealsService/DealUnitFlows/{dealUnitFlowId}",
  ...e
}), mj = (e) => (e.client ?? $).get({
  url: "/api/v2/DealsService/DealUnitFlows/{dealUnitFlowId}",
  ...e
}), Cj = (e) => (e.client ?? $).patch({
  url: "/api/v2/DealsService/DealUnitFlows/{dealUnitFlowId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Sj = (e) => (e.client ?? $).put({
  url: "/api/v2/DealsService/DealUnitFlows/{dealUnitFlowId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), yj = (e) => (e.client ?? $).get({
  url: "/api/v2/DealsService/DealUnitFlows/{dealUnitFlowId}/Stages",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Tj = (e) => (e.client ?? $).post({
  url: "/api/v2/DealsService/DealUnitFlows/{dealUnitFlowId}/Stages",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Pj = (e) => (e.client ?? $).get({
  url: "/api/v2/DealsService/DealUnitFlows/{dealUnitFlowId}/Stages/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), fj = (e) => (e.client ?? $).delete({
  url: "/api/v2/DealsService/DealUnitFlows/{dealUnitFlowId}/Stages/{dealUnitFlowStageId}",
  ...e
}), Ij = (e) => (e.client ?? $).get({
  url: "/api/v2/DealsService/DealUnitFlows/{dealUnitFlowId}/Stages/{dealUnitFlowStageId}",
  ...e
}), jj = (e) => (e.client ?? $).patch({
  url: "/api/v2/DealsService/DealUnitFlows/{dealUnitFlowId}/Stages/{dealUnitFlowStageId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Aj = (e) => (e.client ?? $).put({
  url: "/api/v2/DealsService/DealUnitFlows/{dealUnitFlowId}/Stages/{dealUnitFlowStageId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Gj = (e) => (e.client ?? $).get({
  url: "/api/v2/DealsService/DealUnits",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Lj = (e) => (e.client ?? $).post({
  url: "/api/v2/DealsService/DealUnits",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Rj = (e) => (e.client ?? $).get({
  url: "/api/v2/DealsService/DealUnits/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), bj = (e) => (e.client ?? $).get({
  url: "/api/v2/DealsService/DealUnits/Extended",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), kj = (e) => (e.client ?? $).delete({
  url: "/api/v2/DealsService/DealUnits/{dealUnitId}",
  ...e
}), wj = (e) => (e.client ?? $).get({
  url: "/api/v2/DealsService/DealUnits/{dealUnitId}",
  ...e
}), Mj = (e) => (e.client ?? $).patch({
  url: "/api/v2/DealsService/DealUnits/{dealUnitId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Ej = (e) => (e.client ?? $).put({
  url: "/api/v2/DealsService/DealUnits/{dealUnitId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Dj = (e) => (e.client ?? $).get({
  url: "/api/v2/DealsService/DealUnits/{dealUnitId}/Extended",
  ...e
}), Bj = (e) => (e.client ?? $).put({
  url: "/api/v2/DealsService/DealUnits/{dealUnitId}/Calculate",
  ...e
}), $j = (e) => (e.client ?? $).put({
  url: "/api/v2/DealsService/DealUnits/{dealUnitId}/Close",
  ...e
}), xj = (e) => (e.client ?? $).get({
  url: "/api/v2/DealsService/DealUnits/{dealUnitId}/Lines",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Fj = (e) => (e.client ?? $).post({
  url: "/api/v2/DealsService/DealUnits/{dealUnitId}/Lines",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Uj = (e) => (e.client ?? $).get({
  url: "/api/v2/DealsService/DealUnits/{dealUnitId}/Lines/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Oj = (e) => (e.client ?? $).delete({
  url: "/api/v2/DealsService/DealUnits/{dealUnitId}/Lines/{dealUnitLineId}",
  ...e
}), Wj = (e) => (e.client ?? $).get({
  url: "/api/v2/DealsService/DealUnits/{dealUnitId}/Lines/{dealUnitLineId}",
  ...e
}), Hj = (e) => (e.client ?? $).patch({
  url: "/api/v2/DealsService/DealUnits/{dealUnitId}/Lines/{dealUnitLineId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), qj = (e) => (e.client ?? $).put({
  url: "/api/v2/DealsService/DealUnits/{dealUnitId}/Lines/{dealUnitLineId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Vj = (e) => (e.client ?? $).put({
  url: "/api/v2/DealsService/DealUnits/{dealUnitId}/Lines/{dealUnitLineId}/Calculate",
  ...e
}), _j = (e) => ((e == null ? void 0 : e.client) ?? $).get({
  url: "/version",
  ...e
}), Jj = (e) => ((e == null ? void 0 : e.client) ?? $).get({
  url: "/health",
  ...e
}), zj = (e) => ((e == null ? void 0 : e.client) ?? $).get({
  url: "/hello",
  ...e
}), Qj = (e) => (e.client ?? $).post({
  url: "/register",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Nj = (e) => (e.client ?? $).post({
  url: "/login",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Kj = (e) => (e.client ?? $).post({
  url: "/refresh",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Yj = (e) => (e.client ?? $).get({
  url: "/confirmEmail",
  ...e
}), Zj = (e) => (e.client ?? $).post({
  url: "/resendConfirmationEmail",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Xj = (e) => (e.client ?? $).post({
  url: "/forgotPassword",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), pj = (e) => (e.client ?? $).post({
  url: "/resetPassword",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), oj = (e) => (e.client ?? $).post({
  url: "/manage/2fa",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), eA = (e) => ((e == null ? void 0 : e.client) ?? $).get({
  url: "/manage/info",
  ...e
}), rA = (e) => (e.client ?? $).post({
  url: "/manage/info",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), aA = (e) => ((e == null ? void 0 : e.client) ?? $).post({
  ...u,
  url: "/Account/PerformExternalLogin",
  ...e,
  headers: {
    "Content-Type": null,
    ...e == null ? void 0 : e.headers
  }
}), tA = (e) => ((e == null ? void 0 : e.client) ?? $).post({
  ...u,
  url: "/Account/Logout",
  ...e,
  headers: {
    "Content-Type": null,
    ...e == null ? void 0 : e.headers
  }
}), cA = (e) => ((e == null ? void 0 : e.client) ?? $).post({
  ...u,
  url: "/Account/Manage/LinkExternalLogin",
  ...e,
  headers: {
    "Content-Type": null,
    ...e == null ? void 0 : e.headers
  }
}), lA = (e) => ((e == null ? void 0 : e.client) ?? $).post({
  url: "/Account/Manage/DownloadPersonalData",
  ...e
}), UCe = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  dealUnitFlowsCreateDealUnitFlow: gj,
  dealUnitFlowsCreateDealUnitFlowStage: Tj,
  dealUnitFlowsDeleteDealUnitFlow: hj,
  dealUnitFlowsDeleteDealUnitFlowStage: fj,
  dealUnitFlowsGetDealUnitFlow: mj,
  dealUnitFlowsGetDealUnitFlowStage: Ij,
  dealUnitFlowsGetDealUnitFlowStages: yj,
  dealUnitFlowsGetDealUnitFlowStagesCount: Pj,
  dealUnitFlowsGetDealUnitFlows: dj,
  dealUnitFlowsGetDealUnitFlowsCount: vj,
  dealUnitFlowsPatchDealUnitFlow: Cj,
  dealUnitFlowsPatchDealUnitFlowStage: jj,
  dealUnitFlowsUpdateDealUnitFlow: Sj,
  dealUnitFlowsUpdateDealUnitFlowStage: Aj,
  dealUnitsCalculateDealUnit: Bj,
  dealUnitsCalculateDealUnitLine: Vj,
  dealUnitsCloseDealUnit: $j,
  dealUnitsCreateDealUnit: Lj,
  dealUnitsCreateGetDealUnitLines: Fj,
  dealUnitsDeleteDealUnit: kj,
  dealUnitsDeleteDealUnitPrice: Oj,
  dealUnitsGetDealUnit: wj,
  dealUnitsGetDealUnitLines: xj,
  dealUnitsGetDealUnitLinesCount: Uj,
  dealUnitsGetDealUnitPrice: Wj,
  dealUnitsGetDealUnits: Gj,
  dealUnitsGetDealUnitsCount: Rj,
  dealUnitsGetExtendedDealUnit: Dj,
  dealUnitsGetExtendedDealUnits: bj,
  dealUnitsPatchDealUnit: Mj,
  dealUnitsPatchDealUnitLine: Hj,
  dealUnitsUpdateDealUnit: Ej,
  dealUnitsUpdateDealUnitPrice: qj,
  platformGetHealth: Jj,
  platformGetHello: zj,
  platformGetManageInfo: eA,
  platformGetVersion: _j,
  platformMapIdentityApiConfirmEmail: Yj,
  platformPostAccountLogout: tA,
  platformPostAccountManageDownloadPersonalData: lA,
  platformPostAccountManageLinkExternalLogin: cA,
  platformPostAccountPerformExternalLogin: aA,
  platformPostForgotPassword: Xj,
  platformPostLogin: Nj,
  platformPostManage2Fa: oj,
  platformPostManageInfo: rA,
  platformPostRefresh: Kj,
  platformPostRegister: Qj,
  platformPostResendConfirmationEmail: Zj,
  platformPostResetPassword: pj
}, Symbol.toStringTag, { value: "Module" })), te = x(F()), nA = (e) => ((e == null ? void 0 : e.client) ?? te).get({
  url: "/version",
  ...e
}), uA = (e) => ((e == null ? void 0 : e.client) ?? te).get({
  url: "/health",
  ...e
}), iA = (e) => ((e == null ? void 0 : e.client) ?? te).get({
  url: "/hello",
  ...e
}), sA = (e) => (e.client ?? te).post({
  url: "/register",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), dA = (e) => (e.client ?? te).post({
  url: "/login",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), gA = (e) => (e.client ?? te).post({
  url: "/refresh",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), vA = (e) => (e.client ?? te).get({
  url: "/confirmEmail",
  ...e
}), hA = (e) => (e.client ?? te).post({
  url: "/resendConfirmationEmail",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), mA = (e) => (e.client ?? te).post({
  url: "/forgotPassword",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), CA = (e) => (e.client ?? te).post({
  url: "/resetPassword",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), SA = (e) => (e.client ?? te).post({
  url: "/manage/2fa",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), yA = (e) => ((e == null ? void 0 : e.client) ?? te).get({
  url: "/manage/info",
  ...e
}), TA = (e) => (e.client ?? te).post({
  url: "/manage/info",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), PA = (e) => ((e == null ? void 0 : e.client) ?? te).post({
  ...u,
  url: "/Account/PerformExternalLogin",
  ...e,
  headers: {
    "Content-Type": null,
    ...e == null ? void 0 : e.headers
  }
}), fA = (e) => ((e == null ? void 0 : e.client) ?? te).post({
  ...u,
  url: "/Account/Logout",
  ...e,
  headers: {
    "Content-Type": null,
    ...e == null ? void 0 : e.headers
  }
}), IA = (e) => ((e == null ? void 0 : e.client) ?? te).post({
  ...u,
  url: "/Account/Manage/LinkExternalLogin",
  ...e,
  headers: {
    "Content-Type": null,
    ...e == null ? void 0 : e.headers
  }
}), jA = (e) => ((e == null ? void 0 : e.client) ?? te).post({
  url: "/Account/Manage/DownloadPersonalData",
  ...e
}), OCe = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  platformGetHealth: uA,
  platformGetHello: iA,
  platformGetManageInfo: yA,
  platformGetVersion: nA,
  platformMapIdentityApiConfirmEmail: vA,
  platformPostAccountLogout: fA,
  platformPostAccountManageDownloadPersonalData: jA,
  platformPostAccountManageLinkExternalLogin: IA,
  platformPostAccountPerformExternalLogin: PA,
  platformPostForgotPassword: mA,
  platformPostLogin: dA,
  platformPostManage2Fa: SA,
  platformPostManageInfo: TA,
  platformPostRefresh: gA,
  platformPostRegister: sA,
  platformPostResendConfirmationEmail: hA,
  platformPostResetPassword: CA
}, Symbol.toStringTag, { value: "Module" })), K = x(F()), AA = (e) => ((e == null ? void 0 : e.client) ?? K).post({
  url: "/api/v2/ForexService/Documents/Reprice",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), GA = (e) => (e.client ?? K).get({
  url: "/api/v2/ForexService/Exchange/Latest",
  ...e
}), LA = (e) => (e.client ?? K).get({
  url: "/api/v2/ForexService/Exchange/History",
  ...e
}), RA = (e) => (e.client ?? K).get({
  url: "/api/v3/ForexService/Exchange/Latest",
  ...e
}), bA = (e) => (e.client ?? K).get({
  url: "/api/v3/ForexService/Exchange/History",
  ...e
}), kA = (e) => ((e == null ? void 0 : e.client) ?? K).get({
  url: "/version",
  ...e
}), wA = (e) => ((e == null ? void 0 : e.client) ?? K).get({
  url: "/health",
  ...e
}), MA = (e) => ((e == null ? void 0 : e.client) ?? K).get({
  url: "/hello",
  ...e
}), EA = (e) => (e.client ?? K).post({
  url: "/register",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), DA = (e) => (e.client ?? K).post({
  url: "/login",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), BA = (e) => (e.client ?? K).post({
  url: "/refresh",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), $A = (e) => (e.client ?? K).get({
  url: "/confirmEmail",
  ...e
}), xA = (e) => (e.client ?? K).post({
  url: "/resendConfirmationEmail",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), FA = (e) => (e.client ?? K).post({
  url: "/forgotPassword",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), UA = (e) => (e.client ?? K).post({
  url: "/resetPassword",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), OA = (e) => (e.client ?? K).post({
  url: "/manage/2fa",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), WA = (e) => ((e == null ? void 0 : e.client) ?? K).get({
  url: "/manage/info",
  ...e
}), HA = (e) => (e.client ?? K).post({
  url: "/manage/info",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), qA = (e) => ((e == null ? void 0 : e.client) ?? K).post({
  ...u,
  url: "/Account/PerformExternalLogin",
  ...e,
  headers: {
    "Content-Type": null,
    ...e == null ? void 0 : e.headers
  }
}), VA = (e) => ((e == null ? void 0 : e.client) ?? K).post({
  ...u,
  url: "/Account/Logout",
  ...e,
  headers: {
    "Content-Type": null,
    ...e == null ? void 0 : e.headers
  }
}), _A = (e) => ((e == null ? void 0 : e.client) ?? K).post({
  ...u,
  url: "/Account/Manage/LinkExternalLogin",
  ...e,
  headers: {
    "Content-Type": null,
    ...e == null ? void 0 : e.headers
  }
}), JA = (e) => ((e == null ? void 0 : e.client) ?? K).post({
  url: "/Account/Manage/DownloadPersonalData",
  ...e
}), zA = (e) => ((e == null ? void 0 : e.client) ?? K).get({
  url: "/api/v2/ForexService/Rates/Latest",
  ...e
}), QA = (e) => (e.client ?? K).get({
  url: "/api/v2/ForexService/Rates/Latest/{currencyId}",
  ...e
}), NA = (e) => ((e == null ? void 0 : e.client) ?? K).get({
  url: "/api/v2/ForexService/Rates/History",
  ...e
}), KA = (e) => (e.client ?? K).get({
  url: "/api/v2/ForexService/Rates/History/{currencyId}",
  ...e
}), YA = (e) => (e.client ?? K).get({
  url: "/api/v2/ForexService/Rates/History/{currencyId}/Series",
  ...e
}), ZA = (e) => ((e == null ? void 0 : e.client) ?? K).post({
  url: "/api/v2/ForexService/Sets/Repair",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), WCe = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  documentsRepriceUnissuedDocuments: AA,
  exchangeExchangeAmount: GA,
  exchangeExchangeAmountHistorical: LA,
  exchangeVExchangeAmountHistoricalV3: bA,
  exchangeVExchangeAmountV3: RA,
  platformGetHealth: wA,
  platformGetHello: MA,
  platformGetManageInfo: WA,
  platformGetVersion: kA,
  platformMapIdentityApiConfirmEmail: $A,
  platformPostAccountLogout: VA,
  platformPostAccountManageDownloadPersonalData: JA,
  platformPostAccountManageLinkExternalLogin: _A,
  platformPostAccountPerformExternalLogin: qA,
  platformPostForgotPassword: FA,
  platformPostLogin: DA,
  platformPostManage2Fa: OA,
  platformPostManageInfo: HA,
  platformPostRefresh: BA,
  platformPostRegister: EA,
  platformPostResendConfirmationEmail: xA,
  platformPostResetPassword: UA,
  ratesGetForexRateSeries: YA,
  ratesGetHistoricalCurrencyRate: KA,
  ratesGetHistoricalCurrencyRates: NA,
  ratesGetLatestCurrencyRate: QA,
  ratesGetLatestCurrencyRatesModel: zA,
  setsRepairForeignExchangeSets: ZA
}, Symbol.toStringTag, { value: "Module" })), H = x(F()), XA = (e) => ((e == null ? void 0 : e.client) ?? H).get({
  url: "/api/v2/GlobeService/Countries",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), pA = (e) => ((e == null ? void 0 : e.client) ?? H).get({
  url: "/api/v2/GlobeService/Countries/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), oA = (e) => (e.client ?? H).get({
  url: "/api/v2/GlobeService/Countries/Search",
  ...e
}), eG = (e) => (e.client ?? H).get({
  url: "/api/v2/GlobeService/Countries/{countryId}",
  ...e
}), rG = (e) => (e.client ?? H).get({
  url: "/api/v2/GlobeService/Countries/{countryId}/States",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), aG = (e) => (e.client ?? H).get({
  url: "/api/v2/GlobeService/Countries/{countryId}/States/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), tG = (e) => (e.client ?? H).get({
  url: "/api/v2/GlobeService/Countries/{countryId}/States/{countryStateId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), cG = (e) => (e.client ?? H).get({
  url: "/api/v2/GlobeService/Countries/{countryId}/States/{countryStateId}/Cities",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), lG = (e) => (e.client ?? H).get({
  url: "/api/v2/GlobeService/Countries/{countryId}/States/{countryStateId}/Cities/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), nG = (e) => (e.client ?? H).get({
  url: "/api/v2/GlobeService/Countries/{countryId}/Timezones",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), uG = (e) => (e.client ?? H).get({
  url: "/api/v2/GlobeService/Countries/{countryId}/Timezones/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), iG = (e) => (e.client ?? H).get({
  url: "/api/v2/GlobeService/Countries/{countryId}/Currencies",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), sG = (e) => (e.client ?? H).get({
  url: "/api/v2/GlobeService/Countries/{countryId}/TopLevelDomains",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), dG = (e) => (e.client ?? H).get({
  url: "/api/v2/GlobeService/Countries/{countryId}/TopLevelDomains/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), gG = (e) => (e.client ?? H).get({
  url: "/api/v2/GlobeService/Countries/{countryId}/CallingCodes",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), vG = (e) => (e.client ?? H).get({
  url: "/api/v2/GlobeService/Countries/{countryId}/CallingCodes/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), hG = (e) => ((e == null ? void 0 : e.client) ?? H).get({
  url: "/api/v2/GlobeService/Currencies",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), mG = (e) => ((e == null ? void 0 : e.client) ?? H).get({
  url: "/api/v2/GlobeService/Currencies/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), CG = (e) => (e.client ?? H).get({
  url: "/api/v2/GlobeService/Currencies/{currencyId}",
  ...e
}), SG = (e) => ((e == null ? void 0 : e.client) ?? H).get({
  url: "/version",
  ...e
}), yG = (e) => ((e == null ? void 0 : e.client) ?? H).get({
  url: "/health",
  ...e
}), TG = (e) => ((e == null ? void 0 : e.client) ?? H).get({
  url: "/hello",
  ...e
}), PG = (e) => (e.client ?? H).post({
  url: "/register",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), fG = (e) => (e.client ?? H).post({
  url: "/login",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), IG = (e) => (e.client ?? H).post({
  url: "/refresh",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), jG = (e) => (e.client ?? H).get({
  url: "/confirmEmail",
  ...e
}), AG = (e) => (e.client ?? H).post({
  url: "/resendConfirmationEmail",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), GG = (e) => (e.client ?? H).post({
  url: "/forgotPassword",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), LG = (e) => (e.client ?? H).post({
  url: "/resetPassword",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), RG = (e) => (e.client ?? H).post({
  url: "/manage/2fa",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), bG = (e) => ((e == null ? void 0 : e.client) ?? H).get({
  url: "/manage/info",
  ...e
}), kG = (e) => (e.client ?? H).post({
  url: "/manage/info",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), wG = (e) => ((e == null ? void 0 : e.client) ?? H).post({
  ...u,
  url: "/Account/PerformExternalLogin",
  ...e,
  headers: {
    "Content-Type": null,
    ...e == null ? void 0 : e.headers
  }
}), MG = (e) => ((e == null ? void 0 : e.client) ?? H).post({
  ...u,
  url: "/Account/Logout",
  ...e,
  headers: {
    "Content-Type": null,
    ...e == null ? void 0 : e.headers
  }
}), EG = (e) => ((e == null ? void 0 : e.client) ?? H).post({
  ...u,
  url: "/Account/Manage/LinkExternalLogin",
  ...e,
  headers: {
    "Content-Type": null,
    ...e == null ? void 0 : e.headers
  }
}), DG = (e) => ((e == null ? void 0 : e.client) ?? H).post({
  url: "/Account/Manage/DownloadPersonalData",
  ...e
}), BG = (e) => ((e == null ? void 0 : e.client) ?? H).get({
  url: "/api/v2/GlobeService/Languages",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), $G = (e) => ((e == null ? void 0 : e.client) ?? H).get({
  url: "/api/v2/GlobeService/Languages/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), xG = (e) => (e.client ?? H).get({
  url: "/api/v2/GlobeService/Languages/{languageId}",
  ...e
}), FG = (e) => ((e == null ? void 0 : e.client) ?? H).get({
  url: "/api/v2/GlobeService/Timezones",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), UG = (e) => ((e == null ? void 0 : e.client) ?? H).get({
  url: "/api/v2/GlobeService/Timezones/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), OG = (e) => (e.client ?? H).get({
  url: "/api/v2/GlobeService/Timezones/{timeZoneId}",
  ...e
}), HCe = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  countriesCountCallingCodesByCountry: vG,
  countriesCountCitiesByState: lG,
  countriesCountCountries: pA,
  countriesCountCountryStates: aG,
  countriesCountTimezonesByCountry: uG,
  countriesCountTopLevelDomainsByCountry: dG,
  countriesGetAllCountries: XA,
  countriesGetCallingCodesByCountryId: gG,
  countriesGetCitiesByCountryStateId: cG,
  countriesGetCountryById: eG,
  countriesGetCountryStateById: tG,
  countriesGetCountryStates: rG,
  countriesGetEnabledCurrenciesByCountryId: iG,
  countriesGetTimeZonesByCountryId: nG,
  countriesGetTopLevelDomainsByCountryId: sG,
  countriesSearchCountriesByName: oA,
  currenciesCountCurrencies: mG,
  currenciesGetCurrencyById: CG,
  currenciesGetEnabledCurrencies: hG,
  languagesCountLanguages: $G,
  languagesGetLanguageById: xG,
  languagesGetLanguages: BG,
  platformGetHealth: yG,
  platformGetHello: TG,
  platformGetManageInfo: bG,
  platformGetVersion: SG,
  platformMapIdentityApiConfirmEmail: jG,
  platformPostAccountLogout: MG,
  platformPostAccountManageDownloadPersonalData: DG,
  platformPostAccountManageLinkExternalLogin: EG,
  platformPostAccountPerformExternalLogin: wG,
  platformPostForgotPassword: GG,
  platformPostLogin: fG,
  platformPostManage2Fa: RG,
  platformPostManageInfo: kG,
  platformPostRefresh: IG,
  platformPostRegister: PG,
  platformPostResendConfirmationEmail: AG,
  platformPostResetPassword: LG,
  timezonesCountTimezones: UG,
  timezonesGetTimeZoneById: OG,
  timezonesGetTimeZones: FG
}, Symbol.toStringTag, { value: "Module" })), l = x(F()), WG = (e) => (e.client ?? l).get({
  url: "/api/v2/HrmsService/AppraisalStages",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), HG = (e) => (e.client ?? l).post({
  url: "/api/v2/HrmsService/AppraisalStages",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), qG = (e) => (e.client ?? l).get({
  url: "/api/v2/HrmsService/AppraisalStages/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), VG = (e) => (e.client ?? l).delete({
  url: "/api/v2/HrmsService/AppraisalStages/{stageId}",
  ...e
}), _G = (e) => (e.client ?? l).get({
  url: "/api/v2/HrmsService/AppraisalStages/{stageId}",
  ...e
}), JG = (e) => (e.client ?? l).put({
  url: "/api/v2/HrmsService/AppraisalStages/{stageId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), zG = (e) => (e.client ?? l).get({
  url: "/api/v2/HrmsService/AppraisalWorkflows",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), QG = (e) => (e.client ?? l).post({
  url: "/api/v2/HrmsService/AppraisalWorkflows",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), NG = (e) => (e.client ?? l).get({
  url: "/api/v2/HrmsService/AppraisalWorkflows/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), KG = (e) => (e.client ?? l).delete({
  url: "/api/v2/HrmsService/AppraisalWorkflows/{workflowId}",
  ...e
}), YG = (e) => (e.client ?? l).get({
  url: "/api/v2/HrmsService/AppraisalWorkflows/{workflowId}",
  ...e
}), ZG = (e) => (e.client ?? l).put({
  url: "/api/v2/HrmsService/AppraisalWorkflows/{workflowId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), XG = (e) => (e.client ?? l).get({
  url: "/api/v2/HrmsService/EmployeeAppraisalSessions",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), pG = (e) => (e.client ?? l).post({
  url: "/api/v2/HrmsService/EmployeeAppraisalSessions",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), oG = (e) => (e.client ?? l).get({
  url: "/api/v2/HrmsService/EmployeeAppraisalSessions/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), eL = (e) => (e.client ?? l).delete({
  url: "/api/v2/HrmsService/EmployeeAppraisalSessions/{sessionId}",
  ...e
}), rL = (e) => (e.client ?? l).get({
  url: "/api/v2/HrmsService/EmployeeAppraisalSessions/{sessionId}",
  ...e
}), aL = (e) => (e.client ?? l).patch({
  url: "/api/v2/HrmsService/EmployeeAppraisalSessions/{sessionId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), tL = (e) => (e.client ?? l).put({
  url: "/api/v2/HrmsService/EmployeeAppraisalSessions/{sessionId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), cL = (e) => (e.client ?? l).get({
  url: "/api/v2/HrmsService/Employees",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), lL = (e) => (e.client ?? l).post({
  url: "/api/v2/HrmsService/Employees",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), nL = (e) => (e.client ?? l).get({
  url: "/api/v2/HrmsService/Employees/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), uL = (e) => (e.client ?? l).delete({
  url: "/api/v2/HrmsService/Employees/{employeeId}",
  ...e
}), iL = (e) => (e.client ?? l).get({
  url: "/api/v2/HrmsService/Employees/{employeeId}",
  ...e
}), sL = (e) => (e.client ?? l).patch({
  url: "/api/v2/HrmsService/Employees/{employeeId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), dL = (e) => (e.client ?? l).put({
  url: "/api/v2/HrmsService/Employees/{employeeId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), gL = (e) => (e.client ?? l).get({
  url: "/api/v2/HrmsService/EmployeeTypes",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), vL = (e) => (e.client ?? l).post({
  url: "/api/v2/HrmsService/EmployeeTypes",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), hL = (e) => (e.client ?? l).get({
  url: "/api/v2/HrmsService/EmployeeTypes/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), mL = (e) => (e.client ?? l).delete({
  url: "/api/v2/HrmsService/EmployeeTypes/{employeeTypeId}",
  ...e
}), CL = (e) => (e.client ?? l).get({
  url: "/api/v2/HrmsService/EmployeeTypes/{employeeTypeId}",
  ...e
}), SL = (e) => (e.client ?? l).patch({
  url: "/api/v2/HrmsService/EmployeeTypes/{employeeTypeId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), yL = (e) => (e.client ?? l).put({
  url: "/api/v2/HrmsService/EmployeeTypes/{employeeTypeId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), TL = (e) => (e.client ?? l).get({
  url: "/api/v2/HrmsService/Employers",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), PL = (e) => (e.client ?? l).post({
  url: "/api/v2/HrmsService/Employers",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), fL = (e) => (e.client ?? l).get({
  url: "/api/v2/HrmsService/Employers/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), IL = (e) => (e.client ?? l).delete({
  url: "/api/v2/HrmsService/Employers/{employerId}",
  ...e
}), jL = (e) => (e.client ?? l).get({
  url: "/api/v2/HrmsService/Employers/{employerId}",
  ...e
}), AL = (e) => (e.client ?? l).patch({
  url: "/api/v2/HrmsService/Employers/{employerId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), GL = (e) => (e.client ?? l).put({
  url: "/api/v2/HrmsService/Employers/{employerId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), LL = (e) => (e.client ?? l).post({
  url: "/api/v2/HrmsService/Employers/{employerId}/Publish",
  ...e
}), RL = (e) => (e.client ?? l).post({
  url: "/api/v2/HrmsService/Employers/{employerId}/Unpublish",
  ...e
}), bL = (e) => ((e == null ? void 0 : e.client) ?? l).get({
  url: "/version",
  ...e
}), kL = (e) => ((e == null ? void 0 : e.client) ?? l).get({
  url: "/health",
  ...e
}), wL = (e) => ((e == null ? void 0 : e.client) ?? l).get({
  url: "/hello",
  ...e
}), ML = (e) => (e.client ?? l).post({
  url: "/register",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), EL = (e) => (e.client ?? l).post({
  url: "/login",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), DL = (e) => (e.client ?? l).post({
  url: "/refresh",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), BL = (e) => (e.client ?? l).get({
  url: "/confirmEmail",
  ...e
}), $L = (e) => (e.client ?? l).post({
  url: "/resendConfirmationEmail",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), xL = (e) => (e.client ?? l).post({
  url: "/forgotPassword",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), FL = (e) => (e.client ?? l).post({
  url: "/resetPassword",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), UL = (e) => (e.client ?? l).post({
  url: "/manage/2fa",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), OL = (e) => ((e == null ? void 0 : e.client) ?? l).get({
  url: "/manage/info",
  ...e
}), WL = (e) => (e.client ?? l).post({
  url: "/manage/info",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), HL = (e) => ((e == null ? void 0 : e.client) ?? l).post({
  ...u,
  url: "/Account/PerformExternalLogin",
  ...e,
  headers: {
    "Content-Type": null,
    ...e == null ? void 0 : e.headers
  }
}), qL = (e) => ((e == null ? void 0 : e.client) ?? l).post({
  ...u,
  url: "/Account/Logout",
  ...e,
  headers: {
    "Content-Type": null,
    ...e == null ? void 0 : e.headers
  }
}), VL = (e) => ((e == null ? void 0 : e.client) ?? l).post({
  ...u,
  url: "/Account/Manage/LinkExternalLogin",
  ...e,
  headers: {
    "Content-Type": null,
    ...e == null ? void 0 : e.headers
  }
}), _L = (e) => ((e == null ? void 0 : e.client) ?? l).post({
  url: "/Account/Manage/DownloadPersonalData",
  ...e
}), JL = (e) => (e.client ?? l).get({
  url: "/api/v2/HrmsService/GigApplications",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), zL = (e) => (e.client ?? l).post({
  url: "/api/v2/HrmsService/GigApplications",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), QL = (e) => (e.client ?? l).get({
  url: "/api/v2/HrmsService/GigApplications/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), NL = (e) => (e.client ?? l).delete({
  url: "/api/v2/HrmsService/GigApplications/{gigApplicationId}",
  ...e
}), KL = (e) => (e.client ?? l).get({
  url: "/api/v2/HrmsService/GigApplications/{gigApplicationId}",
  ...e
}), YL = (e) => (e.client ?? l).patch({
  url: "/api/v2/HrmsService/GigApplications/{gigApplicationId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), ZL = (e) => (e.client ?? l).put({
  url: "/api/v2/HrmsService/GigApplications/{gigApplicationId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), XL = (e) => (e.client ?? l).post({
  url: "/api/v2/HrmsService/GigApplications/{gigApplicationId}/Accept",
  ...e
}), pL = (e) => (e.client ?? l).get({
  url: "/api/v2/HrmsService/Gigs",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), oL = (e) => (e.client ?? l).post({
  url: "/api/v2/HrmsService/Gigs",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), eR = (e) => (e.client ?? l).get({
  url: "/api/v2/HrmsService/Gigs/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), rR = (e) => (e.client ?? l).delete({
  url: "/api/v2/HrmsService/Gigs/{gigId}",
  ...e
}), aR = (e) => (e.client ?? l).get({
  url: "/api/v2/HrmsService/Gigs/{gigId}",
  ...e
}), tR = (e) => (e.client ?? l).patch({
  url: "/api/v2/HrmsService/Gigs/{gigId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), cR = (e) => (e.client ?? l).put({
  url: "/api/v2/HrmsService/Gigs/{gigId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), lR = (e) => (e.client ?? l).post({
  url: "/api/v2/HrmsService/Gigs/{gigId}/Publish",
  ...e
}), nR = (e) => (e.client ?? l).post({
  url: "/api/v2/HrmsService/Gigs/{gigId}/Award",
  ...e
}), uR = (e) => (e.client ?? l).post({
  url: "/api/v2/HrmsService/Gigs/{gigId}/Complete",
  ...e
}), iR = (e) => (e.client ?? l).post({
  url: "/api/v2/HrmsService/Gigs/{gigId}/Cancel",
  ...e
}), sR = (e) => (e.client ?? l).get({
  url: "/api/v2/HrmsService/JobApplicants",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), dR = (e) => (e.client ?? l).post({
  url: "/api/v2/HrmsService/JobApplicants",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), gR = (e) => (e.client ?? l).get({
  url: "/api/v2/HrmsService/JobApplicants/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), vR = (e) => (e.client ?? l).delete({
  url: "/api/v2/HrmsService/JobApplicants/{jobApplicantId}",
  ...e
}), hR = (e) => (e.client ?? l).get({
  url: "/api/v2/HrmsService/JobApplicants/{jobApplicantId}",
  ...e
}), mR = (e) => (e.client ?? l).patch({
  url: "/api/v2/HrmsService/JobApplicants/{jobApplicantId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), CR = (e) => (e.client ?? l).put({
  url: "/api/v2/HrmsService/JobApplicants/{jobApplicantId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), SR = (e) => (e.client ?? l).get({
  url: "/api/v2/HrmsService/JobApplications",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), yR = (e) => (e.client ?? l).post({
  url: "/api/v2/HrmsService/JobApplications",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), TR = (e) => (e.client ?? l).get({
  url: "/api/v2/HrmsService/JobApplications/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), PR = (e) => (e.client ?? l).delete({
  url: "/api/v2/HrmsService/JobApplications/{jobApplicationId}",
  ...e
}), fR = (e) => (e.client ?? l).get({
  url: "/api/v2/HrmsService/JobApplications/{jobApplicationId}",
  ...e
}), IR = (e) => (e.client ?? l).patch({
  url: "/api/v2/HrmsService/JobApplications/{jobApplicationId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), jR = (e) => (e.client ?? l).put({
  url: "/api/v2/HrmsService/JobApplications/{jobApplicationId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), AR = (e) => (e.client ?? l).post({
  url: "/api/v2/HrmsService/JobApplications/{jobApplicationId}/Status",
  ...e
}), GR = (e) => (e.client ?? l).get({
  url: "/api/v2/HrmsService/JobFields",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), LR = (e) => (e.client ?? l).post({
  url: "/api/v2/HrmsService/JobFields",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), RR = (e) => (e.client ?? l).get({
  url: "/api/v2/HrmsService/JobFields/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), bR = (e) => (e.client ?? l).delete({
  url: "/api/v2/HrmsService/JobFields/{jobFieldId}",
  ...e
}), kR = (e) => (e.client ?? l).get({
  url: "/api/v2/HrmsService/JobFields/{jobFieldId}",
  ...e
}), wR = (e) => (e.client ?? l).patch({
  url: "/api/v2/HrmsService/JobFields/{jobFieldId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), MR = (e) => (e.client ?? l).put({
  url: "/api/v2/HrmsService/JobFields/{jobFieldId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), ER = (e) => (e.client ?? l).get({
  url: "/api/v2/HrmsService/JobOfferFields",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), DR = (e) => (e.client ?? l).post({
  url: "/api/v2/HrmsService/JobOfferFields",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), BR = (e) => (e.client ?? l).get({
  url: "/api/v2/HrmsService/JobOfferFields/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), $R = (e) => (e.client ?? l).delete({
  url: "/api/v2/HrmsService/JobOfferFields/{jobOfferFieldId}",
  ...e
}), xR = (e) => (e.client ?? l).get({
  url: "/api/v2/HrmsService/JobOfferFields/{jobOfferFieldId}",
  ...e
}), FR = (e) => (e.client ?? l).patch({
  url: "/api/v2/HrmsService/JobOfferFields/{jobOfferFieldId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), UR = (e) => (e.client ?? l).put({
  url: "/api/v2/HrmsService/JobOfferFields/{jobOfferFieldId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), OR = (e) => (e.client ?? l).get({
  url: "/api/v2/HrmsService/JobOffers",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), WR = (e) => (e.client ?? l).post({
  url: "/api/v2/HrmsService/JobOffers",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), HR = (e) => (e.client ?? l).get({
  url: "/api/v2/HrmsService/JobOffers/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), qR = (e) => (e.client ?? l).delete({
  url: "/api/v2/HrmsService/JobOffers/{jobOfferId}",
  ...e
}), VR = (e) => (e.client ?? l).get({
  url: "/api/v2/HrmsService/JobOffers/{jobOfferId}",
  ...e
}), _R = (e) => (e.client ?? l).patch({
  url: "/api/v2/HrmsService/JobOffers/{jobOfferId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), JR = (e) => (e.client ?? l).put({
  url: "/api/v2/HrmsService/JobOffers/{jobOfferId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), zR = (e) => ((e == null ? void 0 : e.client) ?? l).get({
  url: "/api/v2/HrmsService/JobOffers/Public",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), QR = (e) => ((e == null ? void 0 : e.client) ?? l).get({
  url: "/api/v2/HrmsService/JobOffers/Public/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), NR = (e) => (e.client ?? l).get({
  url: "/api/v2/HrmsService/JobOffers/Public/{jobOfferId}",
  ...e
}), KR = (e) => (e.client ?? l).post({
  url: "/api/v2/HrmsService/JobOffers/{jobOfferId}/Publish",
  ...e
}), YR = (e) => (e.client ?? l).post({
  url: "/api/v2/HrmsService/JobOffers/{jobOfferId}/Close",
  ...e
}), ZR = (e) => (e.client ?? l).post({
  url: "/api/v2/HrmsService/JobOffers/{jobOfferId}/Fill",
  ...e
}), XR = (e) => (e.client ?? l).get({
  url: "/api/v2/HrmsService/JobTitles",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), pR = (e) => (e.client ?? l).post({
  url: "/api/v2/HrmsService/JobTitles",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), oR = (e) => (e.client ?? l).get({
  url: "/api/v2/HrmsService/JobTitles/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), eb = (e) => (e.client ?? l).delete({
  url: "/api/v2/HrmsService/JobTitles/{jobTitleId}",
  ...e
}), rb = (e) => (e.client ?? l).get({
  url: "/api/v2/HrmsService/JobTitles/{jobTitleId}",
  ...e
}), ab = (e) => (e.client ?? l).patch({
  url: "/api/v2/HrmsService/JobTitles/{jobTitleId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), tb = (e) => (e.client ?? l).put({
  url: "/api/v2/HrmsService/JobTitles/{jobTitleId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), cb = (e) => (e.client ?? l).get({
  url: "/api/v2/HrmsService/LeaveApplications",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), lb = (e) => (e.client ?? l).post({
  url: "/api/v2/HrmsService/LeaveApplications",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), nb = (e) => (e.client ?? l).get({
  url: "/api/v2/HrmsService/LeaveApplications/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), ub = (e) => (e.client ?? l).delete({
  url: "/api/v2/HrmsService/LeaveApplications/{leaveApplicationId}",
  ...e
}), ib = (e) => (e.client ?? l).get({
  url: "/api/v2/HrmsService/LeaveApplications/{leaveApplicationId}",
  ...e
}), sb = (e) => (e.client ?? l).patch({
  url: "/api/v2/HrmsService/LeaveApplications/{leaveApplicationId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), db = (e) => (e.client ?? l).put({
  url: "/api/v2/HrmsService/LeaveApplications/{leaveApplicationId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), gb = (e) => (e.client ?? l).get({
  url: "/api/v2/HrmsService/LeaveTypes",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), vb = (e) => (e.client ?? l).post({
  url: "/api/v2/HrmsService/LeaveTypes",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), hb = (e) => (e.client ?? l).get({
  url: "/api/v2/HrmsService/LeaveTypes/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), mb = (e) => (e.client ?? l).delete({
  url: "/api/v2/HrmsService/LeaveTypes/{leaveTypeId}",
  ...e
}), Cb = (e) => (e.client ?? l).get({
  url: "/api/v2/HrmsService/LeaveTypes/{leaveTypeId}",
  ...e
}), Sb = (e) => (e.client ?? l).put({
  url: "/api/v2/HrmsService/LeaveTypes/{leaveTypeId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), yb = (e) => (e.client ?? l).get({
  url: "/api/v2/HrmsService/PayrollPeriods",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Tb = (e) => (e.client ?? l).post({
  url: "/api/v2/HrmsService/PayrollPeriods",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Pb = (e) => (e.client ?? l).get({
  url: "/api/v2/HrmsService/PayrollPeriods/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), fb = (e) => (e.client ?? l).delete({
  url: "/api/v2/HrmsService/PayrollPeriods/{periodId}",
  ...e
}), Ib = (e) => (e.client ?? l).get({
  url: "/api/v2/HrmsService/PayrollPeriods/{periodId}",
  ...e
}), jb = (e) => (e.client ?? l).put({
  url: "/api/v2/HrmsService/PayrollPeriods/{periodId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Ab = (e) => (e.client ?? l).get({
  url: "/api/v2/HrmsService/Payrolls",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Gb = (e) => (e.client ?? l).post({
  url: "/api/v2/HrmsService/Payrolls",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Lb = (e) => (e.client ?? l).get({
  url: "/api/v2/HrmsService/Payrolls/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Rb = (e) => (e.client ?? l).delete({
  url: "/api/v2/HrmsService/Payrolls/{payrollId}",
  ...e
}), bb = (e) => (e.client ?? l).get({
  url: "/api/v2/HrmsService/Payrolls/{payrollId}",
  ...e
}), kb = (e) => (e.client ?? l).patch({
  url: "/api/v2/HrmsService/Payrolls/{payrollId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), wb = (e) => (e.client ?? l).put({
  url: "/api/v2/HrmsService/Payrolls/{payrollId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Mb = (e) => (e.client ?? l).get({
  url: "/api/v2/HrmsService/Positions/{positionId}/Assignments",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Eb = (e) => (e.client ?? l).post({
  url: "/api/v2/HrmsService/Positions/{positionId}/Assignments",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Db = (e) => (e.client ?? l).get({
  url: "/api/v2/HrmsService/Positions/{positionId}/Assignments/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Bb = (e) => (e.client ?? l).post({
  url: "/api/v2/HrmsService/Positions/{positionId}/Assignments/{assignmentId}/End",
  ...e
}), $b = (e) => (e.client ?? l).post({
  url: "/api/v2/HrmsService/Positions/{targetPositionId}/Assignments/Reassign",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), xb = (e) => (e.client ?? l).post({
  url: "/api/v2/HrmsService/Positions/Assignments/ReassignToNewPosition",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Fb = (e) => (e.client ?? l).post({
  url: "/api/v2/HrmsService/Positions/{targetPositionId}/Assignments/AssignWithCapacity",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Ub = (e) => (e.client ?? l).put({
  url: "/api/v2/HrmsService/Positions/{positionId}/Assignments/{assignmentId}/Primary",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Ob = (e) => (e.client ?? l).put({
  url: "/api/v2/HrmsService/Positions/{positionId}/Capacity",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Wb = (e) => (e.client ?? l).put({
  url: "/api/v2/HrmsService/Positions/{positionId}/Department",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Hb = (e) => (e.client ?? l).get({
  url: "/api/v2/HrmsService/RequiredSkills",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), qb = (e) => (e.client ?? l).post({
  url: "/api/v2/HrmsService/RequiredSkills",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Vb = (e) => (e.client ?? l).get({
  url: "/api/v2/HrmsService/RequiredSkills/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), _b = (e) => (e.client ?? l).delete({
  url: "/api/v2/HrmsService/RequiredSkills/{requiredSkillId}",
  ...e
}), Jb = (e) => (e.client ?? l).get({
  url: "/api/v2/HrmsService/RequiredSkills/{requiredSkillId}",
  ...e
}), zb = (e) => (e.client ?? l).patch({
  url: "/api/v2/HrmsService/RequiredSkills/{requiredSkillId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Qb = (e) => (e.client ?? l).put({
  url: "/api/v2/HrmsService/RequiredSkills/{requiredSkillId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Nb = (e) => (e.client ?? l).get({
  url: "/api/v2/HrmsService/Salaries",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Kb = (e) => (e.client ?? l).post({
  url: "/api/v2/HrmsService/Salaries",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Yb = (e) => (e.client ?? l).get({
  url: "/api/v2/HrmsService/Salaries/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Zb = (e) => (e.client ?? l).delete({
  url: "/api/v2/HrmsService/Salaries/{salaryId}",
  ...e
}), Xb = (e) => (e.client ?? l).get({
  url: "/api/v2/HrmsService/Salaries/{salaryId}",
  ...e
}), pb = (e) => (e.client ?? l).patch({
  url: "/api/v2/HrmsService/Salaries/{salaryId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), ob = (e) => (e.client ?? l).put({
  url: "/api/v2/HrmsService/Salaries/{salaryId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), ek = (e) => (e.client ?? l).get({
  url: "/api/v2/HrmsService/Schedules",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), rk = (e) => (e.client ?? l).post({
  url: "/api/v2/HrmsService/Schedules",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), ak = (e) => (e.client ?? l).get({
  url: "/api/v2/HrmsService/Schedules/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), tk = (e) => (e.client ?? l).delete({
  url: "/api/v2/HrmsService/Schedules/{scheduleId}",
  ...e
}), ck = (e) => (e.client ?? l).get({
  url: "/api/v2/HrmsService/Schedules/{scheduleId}",
  ...e
}), lk = (e) => (e.client ?? l).patch({
  url: "/api/v2/HrmsService/Schedules/{scheduleId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), nk = (e) => (e.client ?? l).put({
  url: "/api/v2/HrmsService/Schedules/{scheduleId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), uk = (e) => (e.client ?? l).get({
  url: "/api/v2/HrmsService/Shifts",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), ik = (e) => (e.client ?? l).post({
  url: "/api/v2/HrmsService/Shifts",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), sk = (e) => (e.client ?? l).get({
  url: "/api/v2/HrmsService/Shifts/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), dk = (e) => (e.client ?? l).delete({
  url: "/api/v2/HrmsService/Shifts/{shiftId}",
  ...e
}), gk = (e) => (e.client ?? l).get({
  url: "/api/v2/HrmsService/Shifts/{shiftId}",
  ...e
}), vk = (e) => (e.client ?? l).patch({
  url: "/api/v2/HrmsService/Shifts/{shiftId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), hk = (e) => (e.client ?? l).put({
  url: "/api/v2/HrmsService/Shifts/{shiftId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), mk = (e) => (e.client ?? l).get({
  url: "/api/v2/HrmsService/TimeIntervals",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Ck = (e) => (e.client ?? l).post({
  url: "/api/v2/HrmsService/TimeIntervals",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Sk = (e) => (e.client ?? l).get({
  url: "/api/v2/HrmsService/TimeIntervals/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), yk = (e) => (e.client ?? l).delete({
  url: "/api/v2/HrmsService/TimeIntervals/{timeIntervalId}",
  ...e
}), Tk = (e) => (e.client ?? l).get({
  url: "/api/v2/HrmsService/TimeIntervals/{timeIntervalId}",
  ...e
}), Pk = (e) => (e.client ?? l).patch({
  url: "/api/v2/HrmsService/TimeIntervals/{timeIntervalId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), fk = (e) => (e.client ?? l).put({
  url: "/api/v2/HrmsService/TimeIntervals/{timeIntervalId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Ik = (e) => (e.client ?? l).get({
  url: "/api/v2/HrmsService/TrainingProgramCourses",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), jk = (e) => (e.client ?? l).post({
  url: "/api/v2/HrmsService/TrainingProgramCourses",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Ak = (e) => (e.client ?? l).get({
  url: "/api/v2/HrmsService/TrainingProgramCourses/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Gk = (e) => (e.client ?? l).delete({
  url: "/api/v2/HrmsService/TrainingProgramCourses/{courseId}",
  ...e
}), Lk = (e) => (e.client ?? l).get({
  url: "/api/v2/HrmsService/TrainingProgramCourses/{courseId}",
  ...e
}), Rk = (e) => (e.client ?? l).patch({
  url: "/api/v2/HrmsService/TrainingProgramCourses/{courseId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), bk = (e) => (e.client ?? l).put({
  url: "/api/v2/HrmsService/TrainingProgramCourses/{courseId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), kk = (e) => (e.client ?? l).get({
  url: "/api/v2/HrmsService/TrainingProgramEvents",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), wk = (e) => (e.client ?? l).post({
  url: "/api/v2/HrmsService/TrainingProgramEvents",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Mk = (e) => (e.client ?? l).get({
  url: "/api/v2/HrmsService/TrainingProgramEvents/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Ek = (e) => (e.client ?? l).delete({
  url: "/api/v2/HrmsService/TrainingProgramEvents/{eventId}",
  ...e
}), Dk = (e) => (e.client ?? l).get({
  url: "/api/v2/HrmsService/TrainingProgramEvents/{eventId}",
  ...e
}), Bk = (e) => (e.client ?? l).patch({
  url: "/api/v2/HrmsService/TrainingProgramEvents/{eventId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), $k = (e) => (e.client ?? l).put({
  url: "/api/v2/HrmsService/TrainingProgramEvents/{eventId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), xk = (e) => (e.client ?? l).get({
  url: "/api/v2/HrmsService/TrainingPrograms",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Fk = (e) => (e.client ?? l).post({
  url: "/api/v2/HrmsService/TrainingPrograms",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Uk = (e) => (e.client ?? l).get({
  url: "/api/v2/HrmsService/TrainingPrograms/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Ok = (e) => (e.client ?? l).delete({
  url: "/api/v2/HrmsService/TrainingPrograms/{programId}",
  ...e
}), Wk = (e) => (e.client ?? l).get({
  url: "/api/v2/HrmsService/TrainingPrograms/{programId}",
  ...e
}), Hk = (e) => (e.client ?? l).put({
  url: "/api/v2/HrmsService/TrainingPrograms/{programId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), qCe = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  appraisalStagesCreateAppraisalStage: HG,
  appraisalStagesDeleteAppraisalStage: VG,
  appraisalStagesGetAppraisalStageById: _G,
  appraisalStagesGetAppraisalStages: WG,
  appraisalStagesGetAppraisalStagesCount: qG,
  appraisalStagesUpdateAppraisalStage: JG,
  appraisalWorkflowsCreateAppraisalWorkflow: QG,
  appraisalWorkflowsDeleteAppraisalWorkflow: KG,
  appraisalWorkflowsGetAppraisalWorkflowById: YG,
  appraisalWorkflowsGetAppraisalWorkflows: zG,
  appraisalWorkflowsGetAppraisalWorkflowsCount: NG,
  appraisalWorkflowsUpdateAppraisalWorkflow: ZG,
  employeeAppraisalSessionsCreateEmployeeAppraisalSession: pG,
  employeeAppraisalSessionsDeleteEmployeeAppraisalSession: eL,
  employeeAppraisalSessionsGetEmployeeAppraisalSessionById: rL,
  employeeAppraisalSessionsGetEmployeeAppraisalSessions: XG,
  employeeAppraisalSessionsGetEmployeeAppraisalSessionsCount: oG,
  employeeAppraisalSessionsPatchEmployeeAppraisalSession: aL,
  employeeAppraisalSessionsUpdateEmployeeAppraisalSession: tL,
  employeeTypesCreateEmployeeType: vL,
  employeeTypesDeleteEmployeeType: mL,
  employeeTypesGetEmployeeTypeById: CL,
  employeeTypesGetEmployeeTypes: gL,
  employeeTypesGetEmployeeTypesCount: hL,
  employeeTypesPatchEmployeeType: SL,
  employeeTypesUpdateEmployeeType: yL,
  employeesCreateEmployee: lL,
  employeesDeleteEmployee: uL,
  employeesGetEmployeeById: iL,
  employeesGetEmployees: cL,
  employeesGetEmployeesCount: nL,
  employeesPatchEmployee: sL,
  employeesUpdateEmployee: dL,
  employersCreateEmployer: PL,
  employersDeleteEmployer: IL,
  employersGetEmployerById: jL,
  employersGetEmployers: TL,
  employersGetEmployersCount: fL,
  employersPatchEmployer: AL,
  employersPublishEmployerProfile: LL,
  employersUnpublishEmployerProfile: RL,
  employersUpdateEmployer: GL,
  gigApplicationsAcceptGigApplication: XL,
  gigApplicationsCreateGigApplication: zL,
  gigApplicationsDeleteGigApplication: NL,
  gigApplicationsGetGigApplicationById: KL,
  gigApplicationsGetGigApplications: JL,
  gigApplicationsGetGigApplicationsCount: QL,
  gigApplicationsPatchGigApplication: YL,
  gigApplicationsUpdateGigApplication: ZL,
  gigsAwardGig: nR,
  gigsCancelGig: iR,
  gigsCompleteGig: uR,
  gigsCreateGig: oL,
  gigsDeleteGig: rR,
  gigsGetGigById: aR,
  gigsGetGigs: pL,
  gigsGetGigsCount: eR,
  gigsPatchGig: tR,
  gigsPublishGig: lR,
  gigsUpdateGig: cR,
  jobApplicantsCreateJobApplicant: dR,
  jobApplicantsDeleteJobApplicant: vR,
  jobApplicantsGetJobApplicantById: hR,
  jobApplicantsGetJobApplicants: sR,
  jobApplicantsGetJobApplicantsCount: gR,
  jobApplicantsPatchJobApplicant: mR,
  jobApplicantsUpdateJobApplicant: CR,
  jobApplicationsChangeJobApplicationStatus: AR,
  jobApplicationsCreateJobApplication: yR,
  jobApplicationsDeleteJobApplication: PR,
  jobApplicationsGetJobApplicationById: fR,
  jobApplicationsGetJobApplications: SR,
  jobApplicationsGetJobApplicationsCount: TR,
  jobApplicationsPatchJobApplication: IR,
  jobApplicationsUpdateJobApplication: jR,
  jobFieldsCreateJobField: LR,
  jobFieldsDeleteJobField: bR,
  jobFieldsGetJobFieldById: kR,
  jobFieldsGetJobFields: GR,
  jobFieldsGetJobFieldsCount: RR,
  jobFieldsPatchJobField: wR,
  jobFieldsUpdateJobField: MR,
  jobOfferFieldsCreateJobOfferField: DR,
  jobOfferFieldsDeleteJobOfferField: $R,
  jobOfferFieldsGetJobOfferFieldById: xR,
  jobOfferFieldsGetJobOfferFields: ER,
  jobOfferFieldsGetJobOfferFieldsCount: BR,
  jobOfferFieldsPatchJobOfferField: FR,
  jobOfferFieldsUpdateJobOfferField: UR,
  jobOffersCloseJobOffer: YR,
  jobOffersCreateJobOffer: WR,
  jobOffersDeleteJobOffer: qR,
  jobOffersFillJobOffer: ZR,
  jobOffersGetJobOfferById: VR,
  jobOffersGetJobOffers: OR,
  jobOffersGetJobOffersCount: HR,
  jobOffersGetPublicJobOfferById: NR,
  jobOffersGetPublicJobOffers: zR,
  jobOffersGetPublicJobOffersCount: QR,
  jobOffersPatchJobOffer: _R,
  jobOffersPublishJobOffer: KR,
  jobOffersUpdateJobOffer: JR,
  jobTitlesCreateJobTitle: pR,
  jobTitlesDeleteJobTitle: eb,
  jobTitlesGetJobTitleById: rb,
  jobTitlesGetJobTitles: XR,
  jobTitlesGetJobTitlesCount: oR,
  jobTitlesPatchJobTitle: ab,
  jobTitlesUpdateJobTitle: tb,
  leaveApplicationsCreateLeaveApplication: lb,
  leaveApplicationsDeleteLeaveApplication: ub,
  leaveApplicationsGetLeaveApplicationById: ib,
  leaveApplicationsGetLeaveApplications: cb,
  leaveApplicationsGetLeaveApplicationsCount: nb,
  leaveApplicationsPatchLeaveApplication: sb,
  leaveApplicationsUpdateLeaveApplication: db,
  leaveTypesCreateLeaveType: vb,
  leaveTypesDeleteLeaveType: mb,
  leaveTypesGetLeaveTypeById: Cb,
  leaveTypesGetLeaveTypes: gb,
  leaveTypesGetLeaveTypesCount: hb,
  leaveTypesUpdateLeaveType: Sb,
  payrollPeriodsCreatePayrollPeriod: Tb,
  payrollPeriodsDeletePayrollPeriod: fb,
  payrollPeriodsGetPayrollPeriodById: Ib,
  payrollPeriodsGetPayrollPeriods: yb,
  payrollPeriodsGetPayrollPeriodsCount: Pb,
  payrollPeriodsUpdatePayrollPeriod: jb,
  payrollsCreatePayroll: Gb,
  payrollsDeletePayroll: Rb,
  payrollsGetPayrollById: bb,
  payrollsGetPayrolls: Ab,
  payrollsGetPayrollsCount: Lb,
  payrollsPatchPayroll: kb,
  payrollsUpdatePayroll: wb,
  platformGetHealth: kL,
  platformGetHello: wL,
  platformGetManageInfo: OL,
  platformGetVersion: bL,
  platformMapIdentityApiConfirmEmail: BL,
  platformPostAccountLogout: qL,
  platformPostAccountManageDownloadPersonalData: _L,
  platformPostAccountManageLinkExternalLogin: VL,
  platformPostAccountPerformExternalLogin: HL,
  platformPostForgotPassword: xL,
  platformPostLogin: EL,
  platformPostManage2Fa: UL,
  platformPostManageInfo: WL,
  platformPostRefresh: DL,
  platformPostRegister: ML,
  platformPostResendConfirmationEmail: $L,
  platformPostResetPassword: FL,
  positionSeatsAssignPosition: Eb,
  positionSeatsAssignWithCapacity: Fb,
  positionSeatsChangePositionCapacity: Ob,
  positionSeatsChangePositionDepartment: Wb,
  positionSeatsEndPositionAssignment: Bb,
  positionSeatsGetPositionAssignments: Mb,
  positionSeatsGetPositionAssignmentsCount: Db,
  positionSeatsReassignPosition: $b,
  positionSeatsReassignToNewPosition: xb,
  positionSeatsSetPrimarySeat: Ub,
  requiredSkillsCreateRequiredSkill: qb,
  requiredSkillsDeleteRequiredSkill: _b,
  requiredSkillsGetRequiredSkillById: Jb,
  requiredSkillsGetRequiredSkills: Hb,
  requiredSkillsGetRequiredSkillsCount: Vb,
  requiredSkillsPatchRequiredSkill: zb,
  requiredSkillsUpdateRequiredSkill: Qb,
  salariesCreateSalary: Kb,
  salariesDeleteSalary: Zb,
  salariesGetSalaries: Nb,
  salariesGetSalariesCount: Yb,
  salariesGetSalaryById: Xb,
  salariesPatchSalary: pb,
  salariesUpdateSalary: ob,
  schedulesCreateSchedule: rk,
  schedulesDeleteSchedule: tk,
  schedulesGetScheduleById: ck,
  schedulesGetSchedules: ek,
  schedulesGetSchedulesCount: ak,
  schedulesPatchSchedule: lk,
  schedulesUpdateSchedule: nk,
  shiftsCreateShift: ik,
  shiftsDeleteShift: dk,
  shiftsGetShiftById: gk,
  shiftsGetShifts: uk,
  shiftsGetShiftsCount: sk,
  shiftsPatchShift: vk,
  shiftsUpdateShift: hk,
  timeIntervalsCreateTimeInterval: Ck,
  timeIntervalsDeleteTimeInterval: yk,
  timeIntervalsGetTimeIntervalById: Tk,
  timeIntervalsGetTimeIntervals: mk,
  timeIntervalsGetTimeIntervalsCount: Sk,
  timeIntervalsPatchTimeInterval: Pk,
  timeIntervalsUpdateTimeInterval: fk,
  trainingProgramCoursesCreateTrainingProgramCourse: jk,
  trainingProgramCoursesDeleteTrainingProgramCourse: Gk,
  trainingProgramCoursesGetTrainingProgramCourseById: Lk,
  trainingProgramCoursesGetTrainingProgramCourses: Ik,
  trainingProgramCoursesGetTrainingProgramCoursesCount: Ak,
  trainingProgramCoursesPatchTrainingProgramCourse: Rk,
  trainingProgramCoursesUpdateTrainingProgramCourse: bk,
  trainingProgramEventsCreateTrainingProgramEvent: wk,
  trainingProgramEventsDeleteTrainingProgramEvent: Ek,
  trainingProgramEventsGetTrainingProgramEventById: Dk,
  trainingProgramEventsGetTrainingProgramEvents: kk,
  trainingProgramEventsGetTrainingProgramEventsCount: Mk,
  trainingProgramEventsPatchTrainingProgramEvent: Bk,
  trainingProgramEventsUpdateTrainingProgramEvent: $k,
  trainingProgramsCreateTrainingProgram: Fk,
  trainingProgramsDeleteTrainingProgram: Ok,
  trainingProgramsGetTrainingProgramById: Wk,
  trainingProgramsGetTrainingPrograms: xk,
  trainingProgramsGetTrainingProgramsCount: Uk,
  trainingProgramsUpdateTrainingProgram: Hk
}, Symbol.toStringTag, { value: "Module" })), z = x(F()), qk = (e) => (e.client ?? z).get({
  url: "/api/v2/Applications/{appId}",
  ...e
}), Vk = (e) => (e.client ?? z).get({
  url: "/api/v2/Applications/{appId}/RequiredPermissions",
  ...e
}), _k = (e) => (e.client ?? z).get({
  url: "/api/v2/Applications/{appId}/GrantedPermissions",
  ...e
}), Jk = (e) => (e.client ?? z).get({
  url: "/api/v2/Applications/{appId}/GrantedRoles",
  ...e
}), zk = (e) => (e.client ?? z).get({
  url: "/api/v2/Applications/{appId}/GrantedRoles/{securityRoleId}/GrantedPermissions",
  ...e
}), Qk = (e) => ((e == null ? void 0 : e.client) ?? z).get({
  url: "/api/v2/Auth/Checker/IsAuthenticated",
  ...e
}), Nk = (e) => ((e == null ? void 0 : e.client) ?? z).get({
  url: "/version",
  ...e
}), Kk = (e) => ((e == null ? void 0 : e.client) ?? z).get({
  url: "/health",
  ...e
}), Yk = (e) => ((e == null ? void 0 : e.client) ?? z).get({
  url: "/hello",
  ...e
}), Zk = (e) => (e.client ?? z).post({
  url: "/register",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Xk = (e) => (e.client ?? z).post({
  url: "/login",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), pk = (e) => (e.client ?? z).post({
  url: "/refresh",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), ok = (e) => (e.client ?? z).get({
  url: "/confirmEmail",
  ...e
}), ew = (e) => (e.client ?? z).post({
  url: "/resendConfirmationEmail",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), rw = (e) => (e.client ?? z).post({
  url: "/forgotPassword",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), aw = (e) => (e.client ?? z).post({
  url: "/resetPassword",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), tw = (e) => (e.client ?? z).post({
  url: "/manage/2fa",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), cw = (e) => ((e == null ? void 0 : e.client) ?? z).get({
  url: "/manage/info",
  ...e
}), lw = (e) => (e.client ?? z).post({
  url: "/manage/info",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), nw = (e) => ((e == null ? void 0 : e.client) ?? z).post({
  ...u,
  url: "/Account/PerformExternalLogin",
  ...e,
  headers: {
    "Content-Type": null,
    ...e == null ? void 0 : e.headers
  }
}), uw = (e) => ((e == null ? void 0 : e.client) ?? z).post({
  ...u,
  url: "/Account/Logout",
  ...e,
  headers: {
    "Content-Type": null,
    ...e == null ? void 0 : e.headers
  }
}), iw = (e) => ((e == null ? void 0 : e.client) ?? z).post({
  ...u,
  url: "/Account/Manage/LinkExternalLogin",
  ...e,
  headers: {
    "Content-Type": null,
    ...e == null ? void 0 : e.headers
  }
}), sw = (e) => ((e == null ? void 0 : e.client) ?? z).post({
  url: "/Account/Manage/DownloadPersonalData",
  ...e
}), dw = (e) => ((e == null ? void 0 : e.client) ?? z).get({
  url: "/api/v2/OAuth/WhoAmI",
  ...e
}), gw = (e) => ((e == null ? void 0 : e.client) ?? z).post({
  url: "/api/v2/OAuth/Token",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), vw = (e) => (e.client ?? z).get({
  url: "/api/v2/OAuth/Permissions",
  ...e
}), hw = (e) => ((e == null ? void 0 : e.client) ?? z).get({
  url: "/api/v2/OAuth/SignIn",
  ...e
}), mw = (e) => ((e == null ? void 0 : e.client) ?? z).post({
  url: "/api/v2/OAuth/SignIn",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Cw = (e) => (e.client ?? z).get({
  url: "/api/v2/OAuth/{applicationId}/Keys",
  ...e
}), Sw = (e) => (e.client ?? z).get({
  url: "/api/v2/OAuth/{tenantId}/{applicationId}/.Well-Known/OpenId-Configuration",
  ...e
}), yw = (e) => ((e == null ? void 0 : e.client) ?? z).get({
  url: "/api/v2/IdentityService/Resource/message",
  ...e
}), Tw = (e) => ((e == null ? void 0 : e.client) ?? z).get({
  url: "/connect/userinfo",
  ...e
}), Pw = (e) => ((e == null ? void 0 : e.client) ?? z).post({
  url: "/connect/userinfo",
  ...e
}), VCe = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  applicationsGetApplication: qk,
  applicationsGetGrantedEnrollmentPermissions: zk,
  applicationsGetGrantedTenantPermissions: _k,
  applicationsGetGrantedTenantRoles: Jk,
  applicationsGetRequiredPermissions: Vk,
  checkerIsAuthenticated: Qk,
  oAuthCheckPasswordSignIn: hw,
  oAuthGet: dw,
  oAuthGetJwKs: Cw,
  oAuthGetOpenIdConfiguration: Sw,
  oAuthGetPermissions: vw,
  oAuthPasswordSignIn: mw,
  oAuthToken: gw,
  platformGetHealth: Kk,
  platformGetHello: Yk,
  platformGetManageInfo: cw,
  platformGetVersion: Nk,
  platformMapIdentityApiConfirmEmail: ok,
  platformPostAccountLogout: uw,
  platformPostAccountManageDownloadPersonalData: sw,
  platformPostAccountManageLinkExternalLogin: iw,
  platformPostAccountPerformExternalLogin: nw,
  platformPostForgotPassword: rw,
  platformPostLogin: Xk,
  platformPostManage2Fa: tw,
  platformPostManageInfo: lw,
  platformPostRefresh: pk,
  platformPostRegister: Zk,
  platformPostResendConfirmationEmail: ew,
  platformPostResetPassword: aw,
  resourceGetMessage: yw,
  userInfoGetConnectUserinfo: Tw,
  userInfoPostConnectUserinfo: Pw
}, Symbol.toStringTag, { value: "Module" })), m = x(F()), fw = (e) => (e.client ?? m).get({
  url: "/api/v2/IntelligenceService/AgentExecutionDiagnostics",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Iw = (e) => (e.client ?? m).get({
  url: "/api/v2/IntelligenceService/AgentExecutionDiagnostics/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), jw = (e) => (e.client ?? m).get({
  url: "/api/v2/IntelligenceService/AgentExecutionDiagnostics/{id}",
  ...e
}), Aw = (e) => (e.client ?? m).post({
  url: "/api/v2/IntelligenceService/AgentRuntimeFabric/Pools",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Gw = (e) => (e.client ?? m).post({
  url: "/api/v2/IntelligenceService/AgentRuntimeFabric/Register",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Lw = (e) => (e.client ?? m).post({
  url: "/api/v2/IntelligenceService/AgentRuntimeFabric/Workers/{workerId}/Activate",
  ...e
}), Rw = (e) => (e.client ?? m).post({
  url: "/api/v2/IntelligenceService/AgentRuntimeFabric/Workers/{workerId}/Heartbeat",
  ...e
}), bw = (e) => (e.client ?? m).post({
  url: "/api/v2/IntelligenceService/AgentRuntimeFabric/Claim",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), kw = (e) => (e.client ?? m).get({
  url: "/api/v2/IntelligenceService/AgentRuntimeFabric/WorkOrders/{workOrderId}/Cancelled",
  ...e
}), ww = (e) => (e.client ?? m).post({
  url: "/api/v2/IntelligenceService/AgentRuntimeFabric/Execute",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Mw = (e) => (e.client ?? m).post({
  url: "/api/v2/IntelligenceService/AgentRuntimeFabric/Complete",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Ew = (e) => (e.client ?? m).post({
  url: "/api/v2/IntelligenceService/AgentRuntimeFabric/Fault",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Dw = (e) => (e.client ?? m).get({
  url: "/api/v2/IntelligenceService/AgentRuntimeStatus/WorkOrders",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Bw = (e) => (e.client ?? m).get({
  url: "/api/v2/IntelligenceService/AgentRuntimeStatus/WorkOrders/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), $w = (e) => (e.client ?? m).get({
  url: "/api/v2/IntelligenceService/AgentRuntimeStatus/WorkOrders/{id}",
  ...e
}), xw = (e) => (e.client ?? m).post({
  url: "/api/v2/IntelligenceService/Agents/State",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Fw = (e) => (e.client ?? m).get({
  url: "/api/v2/IntelligenceService/Agents/{agentId}/Card",
  ...e
}), Uw = (e) => (e.client ?? m).get({
  url: "/api/v2/IntelligenceService/AiModelPrices",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Ow = (e) => (e.client ?? m).post({
  url: "/api/v2/IntelligenceService/AiModelPrices",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Ww = (e) => (e.client ?? m).get({
  url: "/api/v2/IntelligenceService/AiModelPrices/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Hw = (e) => (e.client ?? m).get({
  url: "/api/v2/IntelligenceService/AiModelPrices/Effective",
  ...e
}), qw = (e) => (e.client ?? m).get({
  url: "/api/v2/IntelligenceService/AiModelPrices/{id}",
  ...e
}), Vw = (e) => (e.client ?? m).put({
  url: "/api/v2/IntelligenceService/AiModelPrices/{id}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), _w = (e) => ((e == null ? void 0 : e.client) ?? m).get({
  url: "/api/v2/IntelligenceService/AiProviders",
  ...e
}), Jw = (e) => (e.client ?? m).get({
  url: "/api/v2/IntelligenceService/AiProviders/Availability",
  ...e
}), zw = (e) => (e.client ?? m).get({
  url: "/api/v2/IntelligenceService/AiRuns",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Qw = (e) => (e.client ?? m).get({
  url: "/api/v2/IntelligenceService/AiRuns/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Nw = (e) => (e.client ?? m).get({
  url: "/api/v2/IntelligenceService/AiRuns/{id}",
  ...e
}), Kw = (e) => (e.client ?? m).get({
  url: "/api/v2/IntelligenceService/AiUsage/Summary",
  ...e
}), Yw = (e) => (e.client ?? m).get({
  url: "/api/v2/IntelligenceService/AiUsageObservations",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Zw = (e) => (e.client ?? m).get({
  url: "/api/v2/IntelligenceService/AiUsageObservations/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Xw = (e) => (e.client ?? m).get({
  url: "/api/v2/IntelligenceService/AiUsageObservations/{id}",
  ...e
}), pw = (e) => (e.client ?? m).get({
  url: "/api/v2/IntelligenceService/ApprovalAdvice/Disclosure",
  ...e
}), ow = (e) => (e.client ?? m).get({
  url: "/api/v2/IntelligenceService/ApprovalAdvice/Consent",
  ...e
}), eM = (e) => (e.client ?? m).post({
  url: "/api/v2/IntelligenceService/ApprovalAdvice/OptIn",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), rM = (e) => (e.client ?? m).post({
  url: "/api/v2/IntelligenceService/ApprovalAdvice/OptOut",
  ...e
}), aM = (e) => (e.client ?? m).get({
  url: "/api/v2/IntelligenceService/Capabilities",
  ...e
}), tM = (e) => (e.client ?? m).get({
  url: "/api/v2/IntelligenceService/Capabilities/Count",
  ...e
}), cM = (e) => (e.client ?? m).get({
  url: "/api/v2/IntelligenceService/Capabilities/{key}",
  ...e
}), lM = (e) => (e.client ?? m).post({
  ...u,
  url: "/api/v2/IntelligenceService/CognitiveAgents/{agentId}/Conversations/{conversationId}/Attachments",
  ...e,
  headers: {
    "Content-Type": null,
    ...e == null ? void 0 : e.headers
  }
}), nM = (e) => (e.client ?? m).get({
  url: "/api/v2/IntelligenceService/CognitiveAgents/{agentId}/Conversations",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), uM = (e) => (e.client ?? m).post({
  url: "/api/v2/IntelligenceService/CognitiveAgents/{agentId}/Conversations",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), iM = (e) => (e.client ?? m).get({
  url: "/api/v2/IntelligenceService/CognitiveAgents/{agentId}/Conversations/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), sM = (e) => (e.client ?? m).delete({
  url: "/api/v2/IntelligenceService/CognitiveAgents/{agentId}/Conversations/{id}",
  ...e
}), dM = (e) => (e.client ?? m).get({
  url: "/api/v2/IntelligenceService/CognitiveAgents/{agentId}/Conversations/{id}",
  ...e
}), gM = (e) => (e.client ?? m).put({
  url: "/api/v2/IntelligenceService/CognitiveAgents/{agentId}/Conversations/{id}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), vM = (e) => (e.client ?? m).get({
  url: "/api/v2/IntelligenceService/CognitiveAgents/{agentId}/Conversations/{conversationId}/Messages",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), hM = (e) => (e.client ?? m).get({
  url: "/api/v2/IntelligenceService/CognitiveAgents/{agentId}/Conversations/{conversationId}/Messages/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), mM = (e) => (e.client ?? m).get({
  url: "/api/v2/IntelligenceService/CognitiveAgents/{agentId}/Conversations/{conversationId}/Messages/{id}",
  ...e
}), CM = (e) => (e.client ?? m).get({
  url: "/api/v2/IntelligenceService/CognitiveAgents/{agentId}/Conversations/{conversationId}/PendingApprovals",
  ...e
}), SM = (e) => (e.client ?? m).get({
  url: "/api/v2/IntelligenceService/CognitiveAgents/{agentId}/Conversations/{conversationId}/ContextUsage",
  ...e
}), yM = (e) => (e.client ?? m).get({
  url: "/api/v2/IntelligenceService/CognitiveAgents",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), TM = (e) => (e.client ?? m).post({
  url: "/api/v2/IntelligenceService/CognitiveAgents",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), PM = (e) => (e.client ?? m).get({
  url: "/api/v2/IntelligenceService/CognitiveAgents/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), fM = (e) => (e.client ?? m).delete({
  url: "/api/v2/IntelligenceService/CognitiveAgents/{id}",
  ...e
}), IM = (e) => (e.client ?? m).get({
  url: "/api/v2/IntelligenceService/CognitiveAgents/{id}",
  ...e
}), jM = (e) => (e.client ?? m).put({
  url: "/api/v2/IntelligenceService/CognitiveAgents/{id}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), AM = (e) => (e.client ?? m).get({
  url: "/api/v2/IntelligenceService/CognitiveAgents/{agentId}/PermissionReadiness",
  ...e
}), GM = (e) => (e.client ?? m).get({
  url: "/api/v2/IntelligenceService/CognitiveAgents/BuiltInCapabilities",
  ...e
}), LM = (e) => (e.client ?? m).post({
  url: "/api/v2/IntelligenceService/CognitiveAgents/{agentId}/Permissions/Grant",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), RM = (e) => (e.client ?? m).post({
  url: "/api/v2/IntelligenceService/CognitiveAgents/{agentId}/Permissions/Revoke",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), bM = (e) => (e.client ?? m).get({
  url: "/api/v2/IntelligenceService/CognitiveAgents/{agentId}/Skills",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), kM = (e) => (e.client ?? m).post({
  url: "/api/v2/IntelligenceService/CognitiveAgents/{agentId}/Skills",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), wM = (e) => (e.client ?? m).get({
  url: "/api/v2/IntelligenceService/CognitiveAgents/{agentId}/Skills/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), MM = (e) => (e.client ?? m).delete({
  url: "/api/v2/IntelligenceService/CognitiveAgents/{agentId}/Skills/{id}",
  ...e
}), EM = (e) => (e.client ?? m).get({
  url: "/api/v2/IntelligenceService/CognitiveAgents/{agentId}/Skills/{id}",
  ...e
}), DM = (e) => (e.client ?? m).put({
  url: "/api/v2/IntelligenceService/CognitiveAgents/{agentId}/Skills/{id}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), BM = (e) => (e.client ?? m).get({
  url: "/api/v2/IntelligenceService/CognitiveAgents/{agentId}/Variables",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), $M = (e) => (e.client ?? m).post({
  url: "/api/v2/IntelligenceService/CognitiveAgents/{agentId}/Variables",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), xM = (e) => (e.client ?? m).get({
  url: "/api/v2/IntelligenceService/CognitiveAgents/{agentId}/Variables/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), FM = (e) => (e.client ?? m).delete({
  url: "/api/v2/IntelligenceService/CognitiveAgents/{agentId}/Variables/{id}",
  ...e
}), UM = (e) => (e.client ?? m).get({
  url: "/api/v2/IntelligenceService/CognitiveAgents/{agentId}/Variables/{id}",
  ...e
}), OM = (e) => (e.client ?? m).put({
  url: "/api/v2/IntelligenceService/CognitiveAgents/{agentId}/Variables/{id}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), WM = (e) => (e.client ?? m).get({
  url: "/api/v2/IntelligenceService/CognitiveSkills",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), HM = (e) => (e.client ?? m).post({
  url: "/api/v2/IntelligenceService/CognitiveSkills",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), qM = (e) => (e.client ?? m).get({
  url: "/api/v2/IntelligenceService/CognitiveSkills/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), VM = (e) => (e.client ?? m).delete({
  url: "/api/v2/IntelligenceService/CognitiveSkills/{id}",
  ...e
}), _M = (e) => (e.client ?? m).get({
  url: "/api/v2/IntelligenceService/CognitiveSkills/{id}",
  ...e
}), JM = (e) => (e.client ?? m).put({
  url: "/api/v2/IntelligenceService/CognitiveSkills/{id}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), zM = (e) => (e.client ?? m).post({
  url: "/api/v2/IntelligenceService/DefinitionDistribution/Validate",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), QM = (e) => (e.client ?? m).post({
  url: "/api/v2/IntelligenceService/DefinitionDistribution/Install",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), NM = (e) => (e.client ?? m).post({
  url: "/api/v2/IntelligenceService/DefinitionDistribution/Update",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), KM = (e) => (e.client ?? m).post({
  url: "/api/v2/IntelligenceService/DefinitionDistribution/Uninstall",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), YM = (e) => (e.client ?? m).get({
  url: "/api/v2/IntelligenceService/DefinitionDistribution/InstalledState",
  ...e
}), ZM = (e) => ((e == null ? void 0 : e.client) ?? m).get({
  url: "/version",
  ...e
}), XM = (e) => ((e == null ? void 0 : e.client) ?? m).get({
  url: "/health",
  ...e
}), pM = (e) => ((e == null ? void 0 : e.client) ?? m).get({
  url: "/hello",
  ...e
}), oM = (e) => (e.client ?? m).post({
  url: "/register",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), eE = (e) => (e.client ?? m).post({
  url: "/login",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), rE = (e) => (e.client ?? m).post({
  url: "/refresh",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), aE = (e) => (e.client ?? m).get({
  url: "/confirmEmail",
  ...e
}), tE = (e) => (e.client ?? m).post({
  url: "/resendConfirmationEmail",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), cE = (e) => (e.client ?? m).post({
  url: "/forgotPassword",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), lE = (e) => (e.client ?? m).post({
  url: "/resetPassword",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), nE = (e) => (e.client ?? m).post({
  url: "/manage/2fa",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), uE = (e) => ((e == null ? void 0 : e.client) ?? m).get({
  url: "/manage/info",
  ...e
}), iE = (e) => (e.client ?? m).post({
  url: "/manage/info",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), sE = (e) => ((e == null ? void 0 : e.client) ?? m).post({
  ...u,
  url: "/Account/PerformExternalLogin",
  ...e,
  headers: {
    "Content-Type": null,
    ...e == null ? void 0 : e.headers
  }
}), dE = (e) => ((e == null ? void 0 : e.client) ?? m).post({
  ...u,
  url: "/Account/Logout",
  ...e,
  headers: {
    "Content-Type": null,
    ...e == null ? void 0 : e.headers
  }
}), gE = (e) => ((e == null ? void 0 : e.client) ?? m).post({
  ...u,
  url: "/Account/Manage/LinkExternalLogin",
  ...e,
  headers: {
    "Content-Type": null,
    ...e == null ? void 0 : e.headers
  }
}), vE = (e) => ((e == null ? void 0 : e.client) ?? m).post({
  url: "/Account/Manage/DownloadPersonalData",
  ...e
}), hE = (e) => (e.client ?? m).post({
  url: "/api/v2/IntelligenceService/Agents/{agentId}/agui",
  ...e
}), _Ce = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  agentExecutionDiagnosticsGetDiagnosticById: jw,
  agentExecutionDiagnosticsGetDiagnostics: fw,
  agentExecutionDiagnosticsGetDiagnosticsCount: Iw,
  agentRuntimeFabricActivate: Lw,
  agentRuntimeFabricClaim: bw,
  agentRuntimeFabricComplete: Mw,
  agentRuntimeFabricCreatePool: Aw,
  agentRuntimeFabricExecute: ww,
  agentRuntimeFabricFault: Ew,
  agentRuntimeFabricGetCancellation: kw,
  agentRuntimeFabricHeartbeat: Rw,
  agentRuntimeFabricRegister: Gw,
  agentRuntimeStatusGetWorkOrderById: $w,
  agentRuntimeStatusGetWorkOrders: Dw,
  agentRuntimeStatusGetWorkOrdersCount: Bw,
  agentStatesGetAgentCard: Fw,
  agentStatesGetAgentStates: xw,
  aiModelPricesCreateAiModelPrice: Ow,
  aiModelPricesGetAiModelPriceById: qw,
  aiModelPricesGetAiModelPrices: Uw,
  aiModelPricesGetAiModelPricesCount: Ww,
  aiModelPricesGetEffectiveAiModelPrice: Hw,
  aiModelPricesUpdateAiModelPrice: Vw,
  aiProvidersGetAiProviderAvailability: Jw,
  aiProvidersGetAiProviders: _w,
  aiRunsGetAiRunById: Nw,
  aiRunsGetAiRuns: zw,
  aiRunsGetAiRunsCount: Qw,
  aiUsageGetAiUsageSummary: Kw,
  aiUsageObservationsGetAiUsageObservationById: Xw,
  aiUsageObservationsGetAiUsageObservations: Yw,
  aiUsageObservationsGetAiUsageObservationsCount: Zw,
  approvalAdviceGetApprovalAdviceConsent: ow,
  approvalAdviceGetApprovalAdviceDisclosure: pw,
  approvalAdviceOptInApprovalAdvice: eM,
  approvalAdviceOptOutApprovalAdvice: rM,
  capabilitiesGetCapabilities: aM,
  capabilitiesGetCapabilitiesCount: tM,
  capabilitiesGetCapabilityByKey: cM,
  cognitiveAgentConversationAttachmentsUploadCognitiveAgentConversationAttachment: lM,
  cognitiveAgentConversationsCreateCognitiveAgentConversation: uM,
  cognitiveAgentConversationsDeleteCognitiveAgentConversation: sM,
  cognitiveAgentConversationsGetCognitiveAgentConversationById: dM,
  cognitiveAgentConversationsGetCognitiveAgentConversations: nM,
  cognitiveAgentConversationsGetCognitiveAgentConversationsCount: iM,
  cognitiveAgentConversationsUpdateCognitiveAgentConversation: gM,
  cognitiveAgentMessagesGetCognitiveAgentMessageById: mM,
  cognitiveAgentMessagesGetCognitiveAgentMessages: vM,
  cognitiveAgentMessagesGetCognitiveAgentMessagesCount: hM,
  cognitiveAgentMessagesGetConversationContextUsage: SM,
  cognitiveAgentMessagesGetConversationPendingApprovals: CM,
  cognitiveAgentSkillsCreateCognitiveAgentSkill: kM,
  cognitiveAgentSkillsDeleteCognitiveAgentSkill: MM,
  cognitiveAgentSkillsGetCognitiveAgentSkillById: EM,
  cognitiveAgentSkillsGetCognitiveAgentSkills: bM,
  cognitiveAgentSkillsGetCognitiveAgentSkillsCount: wM,
  cognitiveAgentSkillsUpdateCognitiveAgentSkill: DM,
  cognitiveAgentVariablesCreateCognitiveAgentVariable: $M,
  cognitiveAgentVariablesDeleteCognitiveAgentVariable: FM,
  cognitiveAgentVariablesGetCognitiveAgentVariableById: UM,
  cognitiveAgentVariablesGetCognitiveAgentVariables: BM,
  cognitiveAgentVariablesGetCognitiveAgentVariablesCount: xM,
  cognitiveAgentVariablesUpdateCognitiveAgentVariable: OM,
  cognitiveAgentsCreateCognitiveAgent: TM,
  cognitiveAgentsDeleteCognitiveAgent: fM,
  cognitiveAgentsGetAgentPermissionReadiness: AM,
  cognitiveAgentsGetBuiltInAgentCapabilities: GM,
  cognitiveAgentsGetCognitiveAgentById: IM,
  cognitiveAgentsGetCognitiveAgents: yM,
  cognitiveAgentsGetCognitiveAgentsCount: PM,
  cognitiveAgentsGrantAgentToolPermissions: LM,
  cognitiveAgentsRevokeAgentToolPermissions: RM,
  cognitiveAgentsUpdateCognitiveAgent: jM,
  cognitiveSkillsCreateCognitiveSkill: HM,
  cognitiveSkillsDeleteCognitiveSkill: VM,
  cognitiveSkillsGetCognitiveSkillById: _M,
  cognitiveSkillsGetCognitiveSkills: WM,
  cognitiveSkillsGetCognitiveSkillsCount: qM,
  cognitiveSkillsUpdateCognitiveSkill: JM,
  definitionDistributionGetInstalledDefinitionState: YM,
  definitionDistributionInstallDefinition: QM,
  definitionDistributionUninstallDefinition: KM,
  definitionDistributionUpdateDefinition: NM,
  definitionDistributionValidateDefinition: zM,
  platformGetHealth: XM,
  platformGetHello: pM,
  platformGetManageInfo: uE,
  platformGetVersion: ZM,
  platformInvokeAgentSurface: hE,
  platformMapIdentityApiConfirmEmail: aE,
  platformPostAccountLogout: dE,
  platformPostAccountManageDownloadPersonalData: vE,
  platformPostAccountManageLinkExternalLogin: gE,
  platformPostAccountPerformExternalLogin: sE,
  platformPostForgotPassword: cE,
  platformPostLogin: eE,
  platformPostManage2Fa: nE,
  platformPostManageInfo: iE,
  platformPostRefresh: rE,
  platformPostRegister: oM,
  platformPostResendConfirmationEmail: tE,
  platformPostResetPassword: lE
}, Symbol.toStringTag, { value: "Module" })), ae = x(F()), mE = (e) => ((e == null ? void 0 : e.client) ?? ae).get({
  url: "/version",
  ...e
}), CE = (e) => ((e == null ? void 0 : e.client) ?? ae).get({
  url: "/health",
  ...e
}), SE = (e) => ((e == null ? void 0 : e.client) ?? ae).get({
  url: "/hello",
  ...e
}), yE = (e) => (e.client ?? ae).post({
  url: "/register",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), TE = (e) => (e.client ?? ae).post({
  url: "/login",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), PE = (e) => (e.client ?? ae).post({
  url: "/refresh",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), fE = (e) => (e.client ?? ae).get({
  url: "/confirmEmail",
  ...e
}), IE = (e) => (e.client ?? ae).post({
  url: "/resendConfirmationEmail",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), jE = (e) => (e.client ?? ae).post({
  url: "/forgotPassword",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), AE = (e) => (e.client ?? ae).post({
  url: "/resetPassword",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), GE = (e) => (e.client ?? ae).post({
  url: "/manage/2fa",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), LE = (e) => ((e == null ? void 0 : e.client) ?? ae).get({
  url: "/manage/info",
  ...e
}), RE = (e) => (e.client ?? ae).post({
  url: "/manage/info",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), bE = (e) => ((e == null ? void 0 : e.client) ?? ae).post({
  ...u,
  url: "/Account/PerformExternalLogin",
  ...e,
  headers: {
    "Content-Type": null,
    ...e == null ? void 0 : e.headers
  }
}), kE = (e) => ((e == null ? void 0 : e.client) ?? ae).post({
  ...u,
  url: "/Account/Logout",
  ...e,
  headers: {
    "Content-Type": null,
    ...e == null ? void 0 : e.headers
  }
}), wE = (e) => ((e == null ? void 0 : e.client) ?? ae).post({
  ...u,
  url: "/Account/Manage/LinkExternalLogin",
  ...e,
  headers: {
    "Content-Type": null,
    ...e == null ? void 0 : e.headers
  }
}), ME = (e) => ((e == null ? void 0 : e.client) ?? ae).post({
  url: "/Account/Manage/DownloadPersonalData",
  ...e
}), EE = (e) => (e.client ?? ae).get({
  url: "/api/v2/InventoryService/Inventory/{stockItemId}/Details",
  ...e
}), JCe = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  inventoryGetInventoryDetails: EE,
  platformGetHealth: CE,
  platformGetHello: SE,
  platformGetManageInfo: LE,
  platformGetVersion: mE,
  platformMapIdentityApiConfirmEmail: fE,
  platformPostAccountLogout: kE,
  platformPostAccountManageDownloadPersonalData: ME,
  platformPostAccountManageLinkExternalLogin: wE,
  platformPostAccountPerformExternalLogin: bE,
  platformPostForgotPassword: jE,
  platformPostLogin: TE,
  platformPostManage2Fa: GE,
  platformPostManageInfo: RE,
  platformPostRefresh: PE,
  platformPostRegister: yE,
  platformPostResendConfirmationEmail: IE,
  platformPostResetPassword: AE
}, Symbol.toStringTag, { value: "Module" })), f = x(F()), DE = (e) => (e.client ?? f).get({
  url: "/api/v2/InvoicingService/Coupons/Recognition",
  ...e
}), BE = (e) => ((e == null ? void 0 : e.client) ?? f).get({
  url: "/version",
  ...e
}), $E = (e) => ((e == null ? void 0 : e.client) ?? f).get({
  url: "/health",
  ...e
}), xE = (e) => ((e == null ? void 0 : e.client) ?? f).get({
  url: "/hello",
  ...e
}), FE = (e) => (e.client ?? f).post({
  url: "/register",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), UE = (e) => (e.client ?? f).post({
  url: "/login",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), OE = (e) => (e.client ?? f).post({
  url: "/refresh",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), WE = (e) => (e.client ?? f).get({
  url: "/confirmEmail",
  ...e
}), HE = (e) => (e.client ?? f).post({
  url: "/resendConfirmationEmail",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), qE = (e) => (e.client ?? f).post({
  url: "/forgotPassword",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), VE = (e) => (e.client ?? f).post({
  url: "/resetPassword",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), _E = (e) => (e.client ?? f).post({
  url: "/manage/2fa",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), JE = (e) => ((e == null ? void 0 : e.client) ?? f).get({
  url: "/manage/info",
  ...e
}), zE = (e) => (e.client ?? f).post({
  url: "/manage/info",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), QE = (e) => ((e == null ? void 0 : e.client) ?? f).post({
  ...u,
  url: "/Account/PerformExternalLogin",
  ...e,
  headers: {
    "Content-Type": null,
    ...e == null ? void 0 : e.headers
  }
}), NE = (e) => ((e == null ? void 0 : e.client) ?? f).post({
  ...u,
  url: "/Account/Logout",
  ...e,
  headers: {
    "Content-Type": null,
    ...e == null ? void 0 : e.headers
  }
}), KE = (e) => ((e == null ? void 0 : e.client) ?? f).post({
  ...u,
  url: "/Account/Manage/LinkExternalLogin",
  ...e,
  headers: {
    "Content-Type": null,
    ...e == null ? void 0 : e.headers
  }
}), YE = (e) => ((e == null ? void 0 : e.client) ?? f).post({
  url: "/Account/Manage/DownloadPersonalData",
  ...e
}), ZE = (e) => (e.client ?? f).post({
  url: "/api/v2/InvoicingService/Invoices/{invoiceId}/EstablishmentRepost",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), XE = (e) => (e.client ?? f).get({
  url: "/api/v2/InvoicingService/Invoices",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), pE = (e) => (e.client ?? f).post({
  url: "/api/v2/InvoicingService/Invoices",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), oE = (e) => (e.client ?? f).get({
  url: "/api/v2/InvoicingService/Invoices/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), eD = (e) => (e.client ?? f).get({
  url: "/api/v2/InvoicingService/Invoices/Extended",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), rD = (e) => (e.client ?? f).get({
  url: "/api/v2/InvoicingService/Invoices/Extended/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), aD = (e) => (e.client ?? f).get({
  url: "/api/v2/InvoicingService/Invoices/{invoiceId}/Extended",
  ...e
}), tD = (e) => (e.client ?? f).delete({
  url: "/api/v2/InvoicingService/Invoices/{invoiceId}",
  ...e
}), cD = (e) => (e.client ?? f).get({
  url: "/api/v2/InvoicingService/Invoices/{invoiceId}",
  ...e
}), lD = (e) => (e.client ?? f).patch({
  url: "/api/v2/InvoicingService/Invoices/{invoiceId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), nD = (e) => (e.client ?? f).put({
  url: "/api/v2/InvoicingService/Invoices/{invoiceId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), uD = (e) => (e.client ?? f).put({
  url: "/api/v2/InvoicingService/Invoices/{invoiceId}/Calculate",
  ...e
}), iD = (e) => (e.client ?? f).post({
  url: "/api/v2/InvoicingService/Invoices/{invoiceId}/Issue",
  ...e
}), sD = (e) => (e.client ?? f).post({
  url: "/api/v2/InvoicingService/Invoices/{invoiceId}/CreditNotes",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), dD = (e) => (e.client ?? f).post({
  url: "/api/v2/InvoicingService/Invoices/{invoiceId}/DebitNotes",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), gD = (e) => (e.client ?? f).get({
  url: "/api/v2/InvoicingService/Invoices/{invoiceId}/CreditableAmount",
  ...e
}), vD = (e) => (e.client ?? f).get({
  url: "/api/v2/InvoicingService/Invoices/IssuedUnnumbered",
  ...e
}), hD = (e) => (e.client ?? f).post({
  url: "/api/v2/InvoicingService/Invoices/IssuedAtBackfill",
  ...e
}), mD = (e) => (e.client ?? f).get({
  url: "/api/v2/InvoicingService/Invoices/{invoiceId}/Lines",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), CD = (e) => (e.client ?? f).post({
  url: "/api/v2/InvoicingService/Invoices/{invoiceId}/Lines",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), SD = (e) => (e.client ?? f).get({
  url: "/api/v2/InvoicingService/Invoices/{invoiceId}/Lines/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), yD = (e) => (e.client ?? f).delete({
  url: "/api/v2/InvoicingService/Invoices/{invoiceId}/Lines/{invoiceLineId}",
  ...e
}), TD = (e) => (e.client ?? f).get({
  url: "/api/v2/InvoicingService/Invoices/{invoiceId}/Lines/{invoiceLineId}",
  ...e
}), PD = (e) => (e.client ?? f).patch({
  url: "/api/v2/InvoicingService/Invoices/{invoiceId}/Lines/{invoiceLineId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), fD = (e) => (e.client ?? f).put({
  url: "/api/v2/InvoicingService/Invoices/{invoiceId}/Lines/{invoiceLineId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), ID = (e) => (e.client ?? f).put({
  url: "/api/v2/InvoicingService/Invoices/{invoiceId}/Lines/{invoiceLineId}/Calculate",
  ...e
}), jD = (e) => (e.client ?? f).get({
  url: "/api/v2/InvoicingService/Invoices/{invoiceId}/Lines/{invoiceLineId}/Taxes",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), AD = (e) => (e.client ?? f).post({
  url: "/api/v2/InvoicingService/Invoices/{invoiceId}/Lines/{invoiceLineId}/Taxes",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), GD = (e) => (e.client ?? f).get({
  url: "/api/v2/InvoicingService/Invoices/{invoiceId}/Lines/{invoiceLineId}/Taxes/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), LD = (e) => (e.client ?? f).delete({
  url: "/api/v2/InvoicingService/Invoices/{invoiceId}/Lines/{invoiceLineId}/Taxes/{invoiceLineTaxId}",
  ...e
}), RD = (e) => (e.client ?? f).patch({
  url: "/api/v2/InvoicingService/Invoices/{invoiceId}/Lines/{invoiceLineId}/Taxes/{invoiceLineTaxId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), bD = (e) => (e.client ?? f).put({
  url: "/api/v2/InvoicingService/Invoices/{invoiceId}/Lines/{invoiceLineId}/Taxes/{invoiceLineTaxId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), kD = (e) => (e.client ?? f).get({
  url: "/api/v2/InvoicingService/Invoices/{invoiceId}/Adjustments",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), wD = (e) => (e.client ?? f).post({
  url: "/api/v2/InvoicingService/Invoices/{invoiceId}/Adjustments",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), MD = (e) => (e.client ?? f).get({
  url: "/api/v2/InvoicingService/Invoices/{invoiceId}/Adjustments/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), ED = (e) => (e.client ?? f).delete({
  url: "/api/v2/InvoicingService/Invoices/{invoiceId}/Adjustments/{invoiceAdjustmentId}",
  ...e
}), DD = (e) => (e.client ?? f).get({
  url: "/api/v2/InvoicingService/Invoices/{invoiceId}/Adjustments/{invoiceAdjustmentId}",
  ...e
}), BD = (e) => (e.client ?? f).patch({
  url: "/api/v2/InvoicingService/Invoices/{invoiceId}/Adjustments/{invoiceAdjustmentId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), $D = (e) => (e.client ?? f).put({
  url: "/api/v2/InvoicingService/Invoices/{invoiceId}/Adjustments/{invoiceAdjustmentId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), xD = (e) => (e.client ?? f).get({
  url: "/api/v2/InvoicingService/Invoices/{invoiceId}/References",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), FD = (e) => (e.client ?? f).post({
  url: "/api/v2/InvoicingService/Invoices/{invoiceId}/References",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), UD = (e) => (e.client ?? f).get({
  url: "/api/v2/InvoicingService/Invoices/{invoiceId}/References/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), OD = (e) => (e.client ?? f).delete({
  url: "/api/v2/InvoicingService/Invoices/{invoiceId}/References/{invoiceReferenceId}",
  ...e
}), WD = (e) => (e.client ?? f).get({
  url: "/api/v2/InvoicingService/Invoices/{invoiceId}/References/{invoiceReferenceId}",
  ...e
}), HD = (e) => (e.client ?? f).patch({
  url: "/api/v2/InvoicingService/Invoices/{invoiceId}/References/{invoiceReferenceId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), qD = (e) => (e.client ?? f).put({
  url: "/api/v2/InvoicingService/Invoices/{invoiceId}/References/{invoiceReferenceId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), VD = (e) => (e.client ?? f).get({
  url: "/api/v2/InvoicingService/Invoices/{invoiceId}/Payments",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), _D = (e) => (e.client ?? f).get({
  url: "/api/v2/InvoicingService/Invoices/{invoiceId}/Payments/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), JD = (e) => (e.client ?? f).post({
  url: "/api/v2/InvoicingService/Invoices/TotalsAggregate",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), zD = (e) => (e.client ?? f).post({
  url: "/api/v2/InvoicingService/Invoices/TaxesAggregate",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), QD = (e) => (e.client ?? f).post({
  url: "/api/v2/InvoicingService/Invoices/DiscountsAggregate",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), ND = (e) => (e.client ?? f).post({
  url: "/api/v2/InvoicingService/Invoices/TaxBasesAggregate",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), KD = (e) => (e.client ?? f).post({
  url: "/api/v2/InvoicingService/Invoices/GlobalSurchargesAggregate",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), YD = (e) => (e.client ?? f).get({
  url: "/api/v2/InvoicingService/Invoices/SalesInvoices/Sum",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), ZD = (e) => (e.client ?? f).get({
  url: "/api/v2/InvoicingService/Invoices/PurchaseInvoices/Sum",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), XD = (e) => (e.client ?? f).post({
  url: "/api/v2/InvoicingService/Invoices/{invoiceId}/Emails/Send",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), pD = (e) => (e.client ?? f).post({
  url: "/api/v2/InvoicingService/Invoices/{invoiceId}/Emails/Preview",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), zCe = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  couponsGetBillingCouponRecognition: DE,
  invoiceEstablishmentRepostRepostInvoiceEstablishment: ZE,
  invoicesAggregateInvoiceDiscounts: QD,
  invoicesAggregateInvoiceGlobalSurcharges: KD,
  invoicesAggregateInvoiceTaxBases: ND,
  invoicesAggregateInvoiceTaxes: zD,
  invoicesAggregateInvoiceTotals: JD,
  invoicesBackfillInvoiceIssuedAt: hD,
  invoicesCalculateInvoice: uD,
  invoicesCalculateInvoiceLine: ID,
  invoicesCreateCreditNote: sD,
  invoicesCreateDebitNote: dD,
  invoicesCreateInvoice: pE,
  invoicesCreateInvoiceAdjustment: wD,
  invoicesCreateInvoiceLine: CD,
  invoicesCreateInvoiceLineTax: AD,
  invoicesCreateInvoiceReference: FD,
  invoicesDeleteInvoice: tD,
  invoicesDeleteInvoiceAdjustment: ED,
  invoicesDeleteInvoiceLine: yD,
  invoicesDeleteInvoiceLineTax: LD,
  invoicesDeleteInvoiceReference: OD,
  invoicesGetExtendedInvoice: aD,
  invoicesGetExtendedInvoices: eD,
  invoicesGetExtendedInvoicesCount: rD,
  invoicesGetInvoice: cD,
  invoicesGetInvoiceAdjustment: DD,
  invoicesGetInvoiceAdjustments: kD,
  invoicesGetInvoiceAdjustmentsCount: MD,
  invoicesGetInvoiceCreditableAmount: gD,
  invoicesGetInvoiceLine: TD,
  invoicesGetInvoiceLineTaxes: jD,
  invoicesGetInvoiceLineTaxesCount: GD,
  invoicesGetInvoiceLines: mD,
  invoicesGetInvoiceLinesCount: SD,
  invoicesGetInvoicePayments: VD,
  invoicesGetInvoicePaymentsCount: _D,
  invoicesGetInvoiceReference: WD,
  invoicesGetInvoiceReferences: xD,
  invoicesGetInvoiceReferencesCount: UD,
  invoicesGetInvoices: XE,
  invoicesGetInvoicesCount: oE,
  invoicesGetPurchaseInvoicesSum: ZD,
  invoicesGetSalesInvoicesSum: YD,
  invoicesGetUnnumberedIssuingTenants: vD,
  invoicesIssueInvoice: iD,
  invoicesPatchInvoice: lD,
  invoicesPatchInvoiceAdjustment: BD,
  invoicesPatchInvoiceLine: PD,
  invoicesPatchInvoiceLineTax: RD,
  invoicesPatchInvoiceReference: HD,
  invoicesPreviewInvoiceEmail: pD,
  invoicesSendInvoiceEmail: XD,
  invoicesUpdateInvoice: nD,
  invoicesUpdateInvoiceAdjustment: $D,
  invoicesUpdateInvoiceLine: fD,
  invoicesUpdateInvoiceLineTax: bD,
  invoicesUpdateInvoiceReference: qD,
  platformGetHealth: $E,
  platformGetHello: xE,
  platformGetManageInfo: JE,
  platformGetVersion: BE,
  platformMapIdentityApiConfirmEmail: WE,
  platformPostAccountLogout: NE,
  platformPostAccountManageDownloadPersonalData: YE,
  platformPostAccountManageLinkExternalLogin: KE,
  platformPostAccountPerformExternalLogin: QE,
  platformPostForgotPassword: qE,
  platformPostLogin: UE,
  platformPostManage2Fa: _E,
  platformPostManageInfo: zE,
  platformPostRefresh: OE,
  platformPostRegister: FE,
  platformPostResendConfirmationEmail: HE,
  platformPostResetPassword: VE
}, Symbol.toStringTag, { value: "Module" })), a = x(F()), oD = (e) => (e.client ?? a).get({
  url: "/api/v2/LearningService/CourseArticles",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), eB = (e) => (e.client ?? a).post({
  url: "/api/v2/LearningService/CourseArticles",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), rB = (e) => (e.client ?? a).get({
  url: "/api/v2/LearningService/CourseArticles/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), aB = (e) => (e.client ?? a).delete({
  url: "/api/v2/LearningService/CourseArticles/{articleId}",
  ...e
}), tB = (e) => (e.client ?? a).get({
  url: "/api/v2/LearningService/CourseArticles/{articleId}",
  ...e
}), cB = (e) => (e.client ?? a).patch({
  url: "/api/v2/LearningService/CourseArticles/{articleId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), lB = (e) => (e.client ?? a).put({
  url: "/api/v2/LearningService/CourseArticles/{articleId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), nB = (e) => (e.client ?? a).get({
  url: "/api/v2/LearningService/CourseAssignmentComponents",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), uB = (e) => (e.client ?? a).post({
  url: "/api/v2/LearningService/CourseAssignmentComponents",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), iB = (e) => (e.client ?? a).get({
  url: "/api/v2/LearningService/CourseAssignmentComponents/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), sB = (e) => (e.client ?? a).delete({
  url: "/api/v2/LearningService/CourseAssignmentComponents/{componentId}",
  ...e
}), dB = (e) => (e.client ?? a).get({
  url: "/api/v2/LearningService/CourseAssignmentComponents/{componentId}",
  ...e
}), gB = (e) => (e.client ?? a).patch({
  url: "/api/v2/LearningService/CourseAssignmentComponents/{componentId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), vB = (e) => (e.client ?? a).put({
  url: "/api/v2/LearningService/CourseAssignmentComponents/{componentId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), hB = (e) => (e.client ?? a).get({
  url: "/api/v2/LearningService/CourseAssignments",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), mB = (e) => (e.client ?? a).post({
  url: "/api/v2/LearningService/CourseAssignments",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), CB = (e) => (e.client ?? a).get({
  url: "/api/v2/LearningService/CourseAssignments/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), SB = (e) => (e.client ?? a).delete({
  url: "/api/v2/LearningService/CourseAssignments/{assignmentId}",
  ...e
}), yB = (e) => (e.client ?? a).get({
  url: "/api/v2/LearningService/CourseAssignments/{assignmentId}",
  ...e
}), TB = (e) => (e.client ?? a).patch({
  url: "/api/v2/LearningService/CourseAssignments/{assignmentId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), PB = (e) => (e.client ?? a).put({
  url: "/api/v2/LearningService/CourseAssignments/{assignmentId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), fB = (e) => (e.client ?? a).get({
  url: "/api/v2/LearningService/CourseAssignmentTypes",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), IB = (e) => (e.client ?? a).post({
  url: "/api/v2/LearningService/CourseAssignmentTypes",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), jB = (e) => (e.client ?? a).get({
  url: "/api/v2/LearningService/CourseAssignmentTypes/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), AB = (e) => (e.client ?? a).delete({
  url: "/api/v2/LearningService/CourseAssignmentTypes/{assignmentTypeId}",
  ...e
}), GB = (e) => (e.client ?? a).get({
  url: "/api/v2/LearningService/CourseAssignmentTypes/{assignmentTypeId}",
  ...e
}), LB = (e) => (e.client ?? a).patch({
  url: "/api/v2/LearningService/CourseAssignmentTypes/{assignmentTypeId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), RB = (e) => (e.client ?? a).put({
  url: "/api/v2/LearningService/CourseAssignmentTypes/{assignmentTypeId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), bB = (e) => (e.client ?? a).get({
  url: "/api/v2/LearningService/CourseCategories",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), kB = (e) => (e.client ?? a).post({
  url: "/api/v2/LearningService/CourseCategories",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), wB = (e) => (e.client ?? a).get({
  url: "/api/v2/LearningService/CourseCategories/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), MB = (e) => (e.client ?? a).delete({
  url: "/api/v2/LearningService/CourseCategories/{categoryId}",
  ...e
}), EB = (e) => (e.client ?? a).get({
  url: "/api/v2/LearningService/CourseCategories/{categoryId}",
  ...e
}), DB = (e) => (e.client ?? a).patch({
  url: "/api/v2/LearningService/CourseCategories/{categoryId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), BB = (e) => (e.client ?? a).put({
  url: "/api/v2/LearningService/CourseCategories/{categoryId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), $B = (e) => (e.client ?? a).get({
  url: "/api/v2/LearningService/CourseCertificates",
  ...e
}), xB = (e) => (e.client ?? a).post({
  url: "/api/v2/LearningService/CourseCertificates",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), FB = (e) => (e.client ?? a).get({
  url: "/api/v2/LearningService/CourseCertificates/Count",
  ...e
}), UB = (e) => (e.client ?? a).delete({
  url: "/api/v2/LearningService/CourseCertificates/{courseCertificateId}",
  ...e
}), OB = (e) => (e.client ?? a).get({
  url: "/api/v2/LearningService/CourseCertificates/{courseCertificateId}",
  ...e
}), WB = (e) => (e.client ?? a).patch({
  url: "/api/v2/LearningService/CourseCertificates/{courseCertificateId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), HB = (e) => (e.client ?? a).put({
  url: "/api/v2/LearningService/CourseCertificates/{courseCertificateId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), qB = (e) => (e.client ?? a).get({
  url: "/api/v2/LearningService/CourseCertificates/Template",
  ...e
}), VB = (e) => (e.client ?? a).post({
  url: "/api/v2/LearningService/CourseCertificates/Template",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), _B = (e) => (e.client ?? a).delete({
  url: "/api/v2/LearningService/CourseCertificates/Template/{courseCertificateTemplateId}",
  ...e
}), JB = (e) => (e.client ?? a).get({
  url: "/api/v2/LearningService/CourseCertificates/Template/{courseCertificateTemplateId}",
  ...e
}), zB = (e) => (e.client ?? a).patch({
  url: "/api/v2/LearningService/CourseCertificates/Template/{courseCertificateTemplateId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), QB = (e) => (e.client ?? a).put({
  url: "/api/v2/LearningService/CourseCertificates/Template/{courseCertificateTemplateId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), NB = (e) => (e.client ?? a).get({
  url: "/api/v2/LearningService/CourseCertificates/Template/Count",
  ...e
}), KB = (e) => (e.client ?? a).get({
  url: "/api/v2/LearningService/CourseCohorts",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), YB = (e) => (e.client ?? a).post({
  url: "/api/v2/LearningService/CourseCohorts",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), ZB = (e) => (e.client ?? a).get({
  url: "/api/v2/LearningService/CourseCohorts/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), XB = (e) => (e.client ?? a).delete({
  url: "/api/v2/LearningService/CourseCohorts/{cohortId}",
  ...e
}), pB = (e) => (e.client ?? a).get({
  url: "/api/v2/LearningService/CourseCohorts/{cohortId}",
  ...e
}), oB = (e) => (e.client ?? a).patch({
  url: "/api/v2/LearningService/CourseCohorts/{cohortId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), e$ = (e) => (e.client ?? a).put({
  url: "/api/v2/LearningService/CourseCohorts/{cohortId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), r$ = (e) => (e.client ?? a).get({
  url: "/api/v2/LearningService/CourseCollections",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), a$ = (e) => (e.client ?? a).post({
  url: "/api/v2/LearningService/CourseCollections",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), t$ = (e) => (e.client ?? a).get({
  url: "/api/v2/LearningService/CourseCollections/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), c$ = (e) => (e.client ?? a).delete({
  url: "/api/v2/LearningService/CourseCollections/{collectionId}",
  ...e
}), l$ = (e) => (e.client ?? a).get({
  url: "/api/v2/LearningService/CourseCollections/{collectionId}",
  ...e
}), n$ = (e) => (e.client ?? a).put({
  url: "/api/v2/LearningService/CourseCollections/{collectionId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), u$ = (e) => (e.client ?? a).get({
  url: "/api/v2/LearningService/CourseContentGroups",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), i$ = (e) => (e.client ?? a).post({
  url: "/api/v2/LearningService/CourseContentGroups",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), s$ = (e) => (e.client ?? a).get({
  url: "/api/v2/LearningService/CourseContentGroups/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), d$ = (e) => (e.client ?? a).delete({
  url: "/api/v2/LearningService/CourseContentGroups/{groupId}",
  ...e
}), g$ = (e) => (e.client ?? a).get({
  url: "/api/v2/LearningService/CourseContentGroups/{groupId}",
  ...e
}), v$ = (e) => (e.client ?? a).patch({
  url: "/api/v2/LearningService/CourseContentGroups/{groupId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), h$ = (e) => (e.client ?? a).put({
  url: "/api/v2/LearningService/CourseContentGroups/{groupId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), m$ = (e) => (e.client ?? a).get({
  url: "/api/v2/LearningService/Courses/{courseId}/ContentGroups",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), C$ = (e) => (e.client ?? a).get({
  url: "/api/v2/LearningService/Courses/{courseId}/ContentGroups/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), S$ = (e) => (e.client ?? a).get({
  url: "/api/v2/LearningService/CourseEnrollments",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), y$ = (e) => (e.client ?? a).post({
  url: "/api/v2/LearningService/CourseEnrollments",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), T$ = (e) => (e.client ?? a).get({
  url: "/api/v2/LearningService/CourseEnrollments/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), P$ = (e) => (e.client ?? a).delete({
  url: "/api/v2/LearningService/CourseEnrollments/{courseEnrollmentId}",
  ...e
}), f$ = (e) => (e.client ?? a).get({
  url: "/api/v2/LearningService/CourseEnrollments/{courseEnrollmentId}",
  ...e
}), I$ = (e) => (e.client ?? a).patch({
  url: "/api/v2/LearningService/CourseEnrollments/{courseEnrollmentId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), j$ = (e) => (e.client ?? a).put({
  url: "/api/v2/LearningService/CourseEnrollments/{courseEnrollmentId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), A$ = (e) => (e.client ?? a).get({
  url: "/api/v2/LearningService/CourseEnrollments/Student/{studentProfileId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), G$ = (e) => (e.client ?? a).get({
  url: "/api/v2/LearningService/CourseFiles",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), L$ = (e) => (e.client ?? a).post({
  url: "/api/v2/LearningService/CourseFiles",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), R$ = (e) => (e.client ?? a).get({
  url: "/api/v2/LearningService/CourseFiles/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), b$ = (e) => (e.client ?? a).delete({
  url: "/api/v2/LearningService/CourseFiles/{fileId}",
  ...e
}), k$ = (e) => (e.client ?? a).get({
  url: "/api/v2/LearningService/CourseFiles/{fileId}",
  ...e
}), w$ = (e) => (e.client ?? a).patch({
  url: "/api/v2/LearningService/CourseFiles/{fileId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), M$ = (e) => (e.client ?? a).put({
  url: "/api/v2/LearningService/CourseFiles/{fileId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), E$ = (e) => (e.client ?? a).get({
  url: "/api/v2/LearningService/CourseForums",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), D$ = (e) => (e.client ?? a).post({
  url: "/api/v2/LearningService/CourseForums",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), B$ = (e) => (e.client ?? a).get({
  url: "/api/v2/LearningService/CourseForums/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), $$ = (e) => (e.client ?? a).delete({
  url: "/api/v2/LearningService/CourseForums/{forumId}",
  ...e
}), x$ = (e) => (e.client ?? a).get({
  url: "/api/v2/LearningService/CourseForums/{forumId}",
  ...e
}), F$ = (e) => (e.client ?? a).patch({
  url: "/api/v2/LearningService/CourseForums/{forumId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), U$ = (e) => (e.client ?? a).put({
  url: "/api/v2/LearningService/CourseForums/{forumId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), O$ = (e) => (e.client ?? a).get({
  url: "/api/v2/LearningService/CourseGradingRubrics",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), W$ = (e) => (e.client ?? a).post({
  url: "/api/v2/LearningService/CourseGradingRubrics",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), H$ = (e) => (e.client ?? a).get({
  url: "/api/v2/LearningService/CourseGradingRubrics/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), q$ = (e) => (e.client ?? a).delete({
  url: "/api/v2/LearningService/CourseGradingRubrics/{rubricId}",
  ...e
}), V$ = (e) => (e.client ?? a).get({
  url: "/api/v2/LearningService/CourseGradingRubrics/{rubricId}",
  ...e
}), _$ = (e) => (e.client ?? a).patch({
  url: "/api/v2/LearningService/CourseGradingRubrics/{rubricId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), J$ = (e) => (e.client ?? a).put({
  url: "/api/v2/LearningService/CourseGradingRubrics/{rubricId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), z$ = (e) => (e.client ?? a).get({
  url: "/api/v2/LearningService/CourseHandouts",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Q$ = (e) => (e.client ?? a).post({
  url: "/api/v2/LearningService/CourseHandouts",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), N$ = (e) => (e.client ?? a).get({
  url: "/api/v2/LearningService/CourseHandouts/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), K$ = (e) => (e.client ?? a).delete({
  url: "/api/v2/LearningService/CourseHandouts/{handoutId}",
  ...e
}), Y$ = (e) => (e.client ?? a).get({
  url: "/api/v2/LearningService/CourseHandouts/{handoutId}",
  ...e
}), Z$ = (e) => (e.client ?? a).patch({
  url: "/api/v2/LearningService/CourseHandouts/{handoutId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), X$ = (e) => (e.client ?? a).put({
  url: "/api/v2/LearningService/CourseHandouts/{handoutId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), p$ = (e) => (e.client ?? a).get({
  url: "/api/v2/LearningService/CourseLibraries",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), o$ = (e) => (e.client ?? a).post({
  url: "/api/v2/LearningService/CourseLibraries",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), ex = (e) => (e.client ?? a).get({
  url: "/api/v2/LearningService/CourseLibraries/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), rx = (e) => (e.client ?? a).delete({
  url: "/api/v2/LearningService/CourseLibraries/{libraryId}",
  ...e
}), ax = (e) => (e.client ?? a).get({
  url: "/api/v2/LearningService/CourseLibraries/{libraryId}",
  ...e
}), tx = (e) => (e.client ?? a).patch({
  url: "/api/v2/LearningService/CourseLibraries/{libraryId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), cx = (e) => (e.client ?? a).put({
  url: "/api/v2/LearningService/CourseLibraries/{libraryId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), lx = (e) => (e.client ?? a).get({
  url: "/api/v2/LearningService/CoursePages",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), nx = (e) => (e.client ?? a).post({
  url: "/api/v2/LearningService/CoursePages",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), ux = (e) => (e.client ?? a).get({
  url: "/api/v2/LearningService/CoursePages/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), ix = (e) => (e.client ?? a).delete({
  url: "/api/v2/LearningService/CoursePages/{pageId}",
  ...e
}), sx = (e) => (e.client ?? a).get({
  url: "/api/v2/LearningService/CoursePages/{pageId}",
  ...e
}), dx = (e) => (e.client ?? a).patch({
  url: "/api/v2/LearningService/CoursePages/{pageId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), gx = (e) => (e.client ?? a).put({
  url: "/api/v2/LearningService/CoursePages/{pageId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), vx = (e) => (e.client ?? a).get({
  url: "/api/v2/LearningService/CourseProblemSets",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), hx = (e) => (e.client ?? a).post({
  url: "/api/v2/LearningService/CourseProblemSets",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), mx = (e) => (e.client ?? a).get({
  url: "/api/v2/LearningService/CourseProblemSets/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Cx = (e) => (e.client ?? a).delete({
  url: "/api/v2/LearningService/CourseProblemSets/{problemSetId}",
  ...e
}), Sx = (e) => (e.client ?? a).get({
  url: "/api/v2/LearningService/CourseProblemSets/{problemSetId}",
  ...e
}), yx = (e) => (e.client ?? a).patch({
  url: "/api/v2/LearningService/CourseProblemSets/{problemSetId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Tx = (e) => (e.client ?? a).put({
  url: "/api/v2/LearningService/CourseProblemSets/{problemSetId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Px = (e) => (e.client ?? a).get({
  url: "/api/v2/LearningService/Courses",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), fx = (e) => (e.client ?? a).post({
  url: "/api/v2/LearningService/Courses",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Ix = (e) => (e.client ?? a).get({
  url: "/api/v2/LearningService/Courses/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), jx = (e) => (e.client ?? a).delete({
  url: "/api/v2/LearningService/Courses/{courseId}",
  ...e
}), Ax = (e) => (e.client ?? a).get({
  url: "/api/v2/LearningService/Courses/{courseId}",
  ...e
}), Gx = (e) => (e.client ?? a).patch({
  url: "/api/v2/LearningService/Courses/{courseId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Lx = (e) => (e.client ?? a).put({
  url: "/api/v2/LearningService/Courses/{courseId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Rx = (e) => ((e == null ? void 0 : e.client) ?? a).get({
  url: "/api/v2/LearningService/Courses/Public",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), bx = (e) => ((e == null ? void 0 : e.client) ?? a).get({
  url: "/api/v2/LearningService/Courses/Public/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), kx = (e) => (e.client ?? a).get({
  url: "/api/v2/LearningService/Courses/Public/{courseId}",
  ...e
}), wx = (e) => (e.client ?? a).get({
  url: "/api/v2/LearningService/Courses/{courseId}/Wikis",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Mx = (e) => (e.client ?? a).get({
  url: "/api/v2/LearningService/Courses/{courseId}/Wikis/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Ex = (e) => (e.client ?? a).get({
  url: "/api/v2/LearningService/Courses/{courseId}/Articles/{wikiId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Dx = (e) => (e.client ?? a).get({
  url: "/api/v2/LearningService/Courses/{courseId}/Articles/{wikiId}/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Bx = (e) => (e.client ?? a).get({
  url: "/api/v2/LearningService/Courses/{courseId}/Updates",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), $x = (e) => (e.client ?? a).get({
  url: "/api/v2/LearningService/Courses/{courseId}/Updates/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), xx = (e) => (e.client ?? a).get({
  url: "/api/v2/LearningService/Courses/{courseId}/Sections",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Fx = (e) => (e.client ?? a).get({
  url: "/api/v2/LearningService/Courses/{courseId}/Sections/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Ux = (e) => (e.client ?? a).get({
  url: "/api/v2/LearningService/Courses/{courseId}/Units/{sectionId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Ox = (e) => (e.client ?? a).get({
  url: "/api/v2/LearningService/Courses/{courseId}/Units/{sectionId}/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Wx = (e) => (e.client ?? a).get({
  url: "/api/v2/LearningService/Courses/{courseId}/Assignments",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Hx = (e) => (e.client ?? a).get({
  url: "/api/v2/LearningService/Courses/{courseId}/Assignments/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), qx = (e) => (e.client ?? a).get({
  url: "/api/v2/LearningService/Courses/{courseId}/Categories",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Vx = (e) => (e.client ?? a).get({
  url: "/api/v2/LearningService/Courses/{courseId}/Categories/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), _x = (e) => (e.client ?? a).get({
  url: "/api/v2/LearningService/Courses/{courseId}/Cohorts",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Jx = (e) => (e.client ?? a).get({
  url: "/api/v2/LearningService/Courses/{courseId}/Cohorts/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), zx = (e) => (e.client ?? a).get({
  url: "/api/v2/LearningService/Courses/{courseId}/Files",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Qx = (e) => (e.client ?? a).get({
  url: "/api/v2/LearningService/Courses/{courseId}/Files/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Nx = (e) => (e.client ?? a).get({
  url: "/api/v2/LearningService/Courses/{courseId}/Forums",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Kx = (e) => (e.client ?? a).get({
  url: "/api/v2/LearningService/Courses/{courseId}/Forums/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Yx = (e) => (e.client ?? a).get({
  url: "/api/v2/LearningService/Courses/{courseId}/Libraries",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Zx = (e) => (e.client ?? a).get({
  url: "/api/v2/LearningService/Courses/{courseId}/Libraries/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Xx = (e) => (e.client ?? a).get({
  url: "/api/v2/LearningService/Courses/{courseId}/Pages",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), px = (e) => (e.client ?? a).get({
  url: "/api/v2/LearningService/Courses/{courseId}/Pages/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), ox = (e) => (e.client ?? a).get({
  url: "/api/v2/LearningService/Courses/{courseId}/ProblemSets",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), eF = (e) => (e.client ?? a).get({
  url: "/api/v2/LearningService/Courses/{courseId}/ProblemSets/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), rF = (e) => (e.client ?? a).get({
  url: "/api/v2/LearningService/Courses/{courseId}/Handouts",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), aF = (e) => (e.client ?? a).get({
  url: "/api/v2/LearningService/Courses/{courseId}/Handouts/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), tF = (e) => (e.client ?? a).get({
  url: "/api/v2/LearningService/Courses/{courseId}/UnitComponents",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), cF = (e) => (e.client ?? a).get({
  url: "/api/v2/LearningService/Courses/{courseId}/UnitComponents/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), lF = (e) => (e.client ?? a).get({
  url: "/api/v2/LearningService/Courses/{courseId}/Students",
  ...e
}), nF = (e) => (e.client ?? a).get({
  url: "/api/v2/LearningService/Courses/{courseId}/Students/Count",
  ...e
}), uF = (e) => (e.client ?? a).get({
  url: "/api/v2/LearningService/Courses/{courseId}/Instructors",
  ...e
}), iF = (e) => (e.client ?? a).get({
  url: "/api/v2/LearningService/Courses/{courseId}/Instructors/Count",
  ...e
}), sF = (e) => (e.client ?? a).get({
  url: "/api/v2/LearningService/Courses/{courseId}/Enrollments",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), dF = (e) => (e.client ?? a).get({
  url: "/api/v2/LearningService/CourseSections",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), gF = (e) => (e.client ?? a).post({
  url: "/api/v2/LearningService/CourseSections",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), vF = (e) => (e.client ?? a).get({
  url: "/api/v2/LearningService/CourseSections/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), hF = (e) => (e.client ?? a).delete({
  url: "/api/v2/LearningService/CourseSections/{sectionId}",
  ...e
}), mF = (e) => (e.client ?? a).get({
  url: "/api/v2/LearningService/CourseSections/{sectionId}",
  ...e
}), CF = (e) => (e.client ?? a).patch({
  url: "/api/v2/LearningService/CourseSections/{sectionId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), SF = (e) => (e.client ?? a).put({
  url: "/api/v2/LearningService/CourseSections/{sectionId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), yF = (e) => (e.client ?? a).get({
  url: "/api/v2/LearningService/CourseTeamMemberships",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), TF = (e) => (e.client ?? a).post({
  url: "/api/v2/LearningService/CourseTeamMemberships",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), PF = (e) => (e.client ?? a).get({
  url: "/api/v2/LearningService/CourseTeamMemberships/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), fF = (e) => (e.client ?? a).delete({
  url: "/api/v2/LearningService/CourseTeamMemberships/{membershipId}",
  ...e
}), IF = (e) => (e.client ?? a).get({
  url: "/api/v2/LearningService/CourseTeamMemberships/{membershipId}",
  ...e
}), jF = (e) => (e.client ?? a).patch({
  url: "/api/v2/LearningService/CourseTeamMemberships/{membershipId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), AF = (e) => (e.client ?? a).put({
  url: "/api/v2/LearningService/CourseTeamMemberships/{membershipId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), GF = (e) => (e.client ?? a).get({
  url: "/api/v2/LearningService/CourseUnitComponents",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), LF = (e) => (e.client ?? a).post({
  url: "/api/v2/LearningService/CourseUnitComponents",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), RF = (e) => (e.client ?? a).get({
  url: "/api/v2/LearningService/CourseUnitComponents/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), bF = (e) => (e.client ?? a).delete({
  url: "/api/v2/LearningService/CourseUnitComponents/{componentId}",
  ...e
}), kF = (e) => (e.client ?? a).get({
  url: "/api/v2/LearningService/CourseUnitComponents/{componentId}",
  ...e
}), wF = (e) => (e.client ?? a).patch({
  url: "/api/v2/LearningService/CourseUnitComponents/{componentId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), MF = (e) => (e.client ?? a).put({
  url: "/api/v2/LearningService/CourseUnitComponents/{componentId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), EF = (e) => (e.client ?? a).get({
  url: "/api/v2/LearningService/CourseUnits",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), DF = (e) => (e.client ?? a).post({
  url: "/api/v2/LearningService/CourseUnits",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), BF = (e) => (e.client ?? a).get({
  url: "/api/v2/LearningService/CourseUnits/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), $F = (e) => (e.client ?? a).delete({
  url: "/api/v2/LearningService/CourseUnits/{unitId}",
  ...e
}), xF = (e) => (e.client ?? a).get({
  url: "/api/v2/LearningService/CourseUnits/{unitId}",
  ...e
}), FF = (e) => (e.client ?? a).patch({
  url: "/api/v2/LearningService/CourseUnits/{unitId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), UF = (e) => (e.client ?? a).put({
  url: "/api/v2/LearningService/CourseUnits/{unitId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), OF = (e) => (e.client ?? a).get({
  url: "/api/v2/LearningService/CourseUpdates",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), WF = (e) => (e.client ?? a).post({
  url: "/api/v2/LearningService/CourseUpdates",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), HF = (e) => (e.client ?? a).get({
  url: "/api/v2/LearningService/CourseUpdates/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), qF = (e) => (e.client ?? a).delete({
  url: "/api/v2/LearningService/CourseUpdates/{updateId}",
  ...e
}), VF = (e) => (e.client ?? a).get({
  url: "/api/v2/LearningService/CourseUpdates/{updateId}",
  ...e
}), _F = (e) => (e.client ?? a).patch({
  url: "/api/v2/LearningService/CourseUpdates/{updateId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), JF = (e) => (e.client ?? a).put({
  url: "/api/v2/LearningService/CourseUpdates/{updateId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), zF = (e) => (e.client ?? a).get({
  url: "/api/v2/LearningService/CourseWikis",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), QF = (e) => (e.client ?? a).post({
  url: "/api/v2/LearningService/CourseWikis",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), NF = (e) => (e.client ?? a).get({
  url: "/api/v2/LearningService/CourseWikis/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), KF = (e) => (e.client ?? a).delete({
  url: "/api/v2/LearningService/CourseWikis/{wikiId}",
  ...e
}), YF = (e) => (e.client ?? a).get({
  url: "/api/v2/LearningService/CourseWikis/{wikiId}",
  ...e
}), ZF = (e) => (e.client ?? a).patch({
  url: "/api/v2/LearningService/CourseWikis/{wikiId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), XF = (e) => (e.client ?? a).put({
  url: "/api/v2/LearningService/CourseWikis/{wikiId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), pF = (e) => ((e == null ? void 0 : e.client) ?? a).get({
  url: "/version",
  ...e
}), oF = (e) => ((e == null ? void 0 : e.client) ?? a).get({
  url: "/health",
  ...e
}), eU = (e) => ((e == null ? void 0 : e.client) ?? a).get({
  url: "/hello",
  ...e
}), rU = (e) => (e.client ?? a).post({
  url: "/register",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), aU = (e) => (e.client ?? a).post({
  url: "/login",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), tU = (e) => (e.client ?? a).post({
  url: "/refresh",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), cU = (e) => (e.client ?? a).get({
  url: "/confirmEmail",
  ...e
}), lU = (e) => (e.client ?? a).post({
  url: "/resendConfirmationEmail",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), nU = (e) => (e.client ?? a).post({
  url: "/forgotPassword",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), uU = (e) => (e.client ?? a).post({
  url: "/resetPassword",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), iU = (e) => (e.client ?? a).post({
  url: "/manage/2fa",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), sU = (e) => ((e == null ? void 0 : e.client) ?? a).get({
  url: "/manage/info",
  ...e
}), dU = (e) => (e.client ?? a).post({
  url: "/manage/info",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), gU = (e) => ((e == null ? void 0 : e.client) ?? a).post({
  ...u,
  url: "/Account/PerformExternalLogin",
  ...e,
  headers: {
    "Content-Type": null,
    ...e == null ? void 0 : e.headers
  }
}), vU = (e) => ((e == null ? void 0 : e.client) ?? a).post({
  ...u,
  url: "/Account/Logout",
  ...e,
  headers: {
    "Content-Type": null,
    ...e == null ? void 0 : e.headers
  }
}), hU = (e) => ((e == null ? void 0 : e.client) ?? a).post({
  ...u,
  url: "/Account/Manage/LinkExternalLogin",
  ...e,
  headers: {
    "Content-Type": null,
    ...e == null ? void 0 : e.headers
  }
}), mU = (e) => ((e == null ? void 0 : e.client) ?? a).post({
  url: "/Account/Manage/DownloadPersonalData",
  ...e
}), CU = (e) => (e.client ?? a).get({
  url: "/api/v2/LearningService/InstructorProfiles",
  ...e
}), SU = (e) => (e.client ?? a).post({
  url: "/api/v2/LearningService/InstructorProfiles",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), yU = (e) => (e.client ?? a).get({
  url: "/api/v2/LearningService/InstructorProfiles/Count",
  ...e
}), TU = (e) => (e.client ?? a).delete({
  url: "/api/v2/LearningService/InstructorProfiles/{instructorProfileId}",
  ...e
}), PU = (e) => (e.client ?? a).get({
  url: "/api/v2/LearningService/InstructorProfiles/{instructorProfileId}",
  ...e
}), fU = (e) => (e.client ?? a).patch({
  url: "/api/v2/LearningService/InstructorProfiles/{instructorProfileId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), IU = (e) => (e.client ?? a).put({
  url: "/api/v2/LearningService/InstructorProfiles/{instructorProfileId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), jU = (e) => ((e == null ? void 0 : e.client) ?? a).get({
  url: "/api/v2/LearningService/Me/StudentProfiles",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), AU = (e) => ((e == null ? void 0 : e.client) ?? a).get({
  url: "/api/v2/LearningService/Me/StudentProfiles/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), GU = (e) => ((e == null ? void 0 : e.client) ?? a).get({
  url: "/api/v2/LearningService/Me/InstructorProfiles",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), LU = (e) => ((e == null ? void 0 : e.client) ?? a).get({
  url: "/api/v2/LearningService/Me/InstructorProfiles/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), RU = (e) => ((e == null ? void 0 : e.client) ?? a).get({
  url: "/api/v2/LearningService/Me/Enrollments",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), bU = (e) => ((e == null ? void 0 : e.client) ?? a).get({
  url: "/api/v2/LearningService/Me/Enrollments/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), kU = (e) => ((e == null ? void 0 : e.client) ?? a).get({
  url: "/api/v2/LearningService/Me/Courses",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), wU = (e) => ((e == null ? void 0 : e.client) ?? a).get({
  url: "/api/v2/LearningService/Me/Courses/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), MU = (e) => (e.client ?? a).get({
  url: "/api/v2/LearningService/Me/Courses/{courseId}/Enrollment",
  ...e
}), EU = (e) => ((e == null ? void 0 : e.client) ?? a).get({
  url: "/api/v2/LearningService/Me/InstructorCourses",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), DU = (e) => ((e == null ? void 0 : e.client) ?? a).get({
  url: "/api/v2/LearningService/Me/InstructorCourses/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), BU = (e) => ((e == null ? void 0 : e.client) ?? a).get({
  url: "/api/v2/LearningService/Me/Certificates",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), $U = (e) => (e.client ?? a).get({
  url: "/api/v2/LearningService/Me/Certificates/{courseCertificateId}",
  ...e
}), xU = (e) => (e.client ?? a).get({
  url: "/api/v2/LearningService/Me/Assignments/{courseAssignmentId}",
  ...e
}), FU = (e) => (e.client ?? a).get({
  url: "/api/v2/LearningService/Me/ProblemSets/{courseProblemSetId}",
  ...e
}), UU = (e) => ((e == null ? void 0 : e.client) ?? a).get({
  url: "/api/v2/LearningService/Me/Certificates/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), OU = (e) => ((e == null ? void 0 : e.client) ?? a).get({
  url: "/api/v2/LearningService/Me/AverageScore",
  ...e
}), WU = (e) => ((e == null ? void 0 : e.client) ?? a).get({
  url: "/api/v2/LearningService/Me/HoursCompleted",
  ...e
}), HU = (e) => ((e == null ? void 0 : e.client) ?? a).get({
  url: "/api/v2/LearningService/Me/PendingTasks",
  ...e
}), qU = (e) => (e.client ?? a).get({
  url: "/api/v2/LearningService/StudentProfiles",
  ...e
}), VU = (e) => (e.client ?? a).post({
  url: "/api/v2/LearningService/StudentProfiles",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), _U = (e) => (e.client ?? a).get({
  url: "/api/v2/LearningService/StudentProfiles/Count",
  ...e
}), JU = (e) => (e.client ?? a).delete({
  url: "/api/v2/LearningService/StudentProfiles/{studentProfileId}",
  ...e
}), zU = (e) => (e.client ?? a).get({
  url: "/api/v2/LearningService/StudentProfiles/{studentProfileId}",
  ...e
}), QU = (e) => (e.client ?? a).patch({
  url: "/api/v2/LearningService/StudentProfiles/{studentProfileId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), NU = (e) => (e.client ?? a).put({
  url: "/api/v2/LearningService/StudentProfiles/{studentProfileId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), KU = (e) => (e.client ?? a).get({
  url: "/api/v2/LearningService/StudentProfiles/{studentProfileId}/Average",
  ...e
}), YU = (e) => (e.client ?? a).get({
  url: "/api/v2/LearningService/StudentProfiles/{studentProfileId}/HoursCompleted",
  ...e
}), QCe = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  courseArticlesCreateCourseArticle: eB,
  courseArticlesDeleteCourseArticle: aB,
  courseArticlesGetCourseArticleById: tB,
  courseArticlesGetCourseArticles: oD,
  courseArticlesGetCourseArticlesCount: rB,
  courseArticlesPatchCourseArticle: cB,
  courseArticlesUpdateCourseArticle: lB,
  courseAssignmentComponentsCreateCourseAssignmentComponent: uB,
  courseAssignmentComponentsDeleteCourseAssignmentComponent: sB,
  courseAssignmentComponentsGetCourseAssignmentComponentById: dB,
  courseAssignmentComponentsGetCourseAssignmentComponents: nB,
  courseAssignmentComponentsGetCourseAssignmentComponentsCount: iB,
  courseAssignmentComponentsPatchCourseAssignmentComponent: gB,
  courseAssignmentComponentsUpdateCourseAssignmentComponent: vB,
  courseAssignmentTypesCreateCourseAssignmentType: IB,
  courseAssignmentTypesDeleteCourseAssignmentType: AB,
  courseAssignmentTypesGetCourseAssignmentTypeById: GB,
  courseAssignmentTypesGetCourseAssignmentTypes: fB,
  courseAssignmentTypesGetCourseAssignmentTypesCount: jB,
  courseAssignmentTypesPatchCourseAssignmentType: LB,
  courseAssignmentTypesUpdateCourseAssignmentType: RB,
  courseAssignmentsCreateCourseAssignment: mB,
  courseAssignmentsDeleteCourseAssignment: SB,
  courseAssignmentsGetCourseAssignmentById: yB,
  courseAssignmentsGetCourseAssignments: hB,
  courseAssignmentsGetCourseAssignmentsCount: CB,
  courseAssignmentsPatchCourseAssignment: TB,
  courseAssignmentsUpdateCourseAssignment: PB,
  courseCategoriesCreateCourseCategory: kB,
  courseCategoriesDeleteCourseCategory: MB,
  courseCategoriesGetCourseCategories: bB,
  courseCategoriesGetCourseCategoriesCount: wB,
  courseCategoriesGetCourseCategoryById: EB,
  courseCategoriesPatchCourseCategory: DB,
  courseCategoriesUpdateCourseCategory: BB,
  courseCertificatesCreateCourseCertificate: xB,
  courseCertificatesCreateCourseCertificateTemplate: VB,
  courseCertificatesDeleteCourseCertificate: UB,
  courseCertificatesDeleteCourseCertificateTemplate: _B,
  courseCertificatesGetCourseCertificate: OB,
  courseCertificatesGetCourseCertificateTemplate: JB,
  courseCertificatesGetCourseCertificateTemplates: qB,
  courseCertificatesGetCourseCertificateTemplatesCount: NB,
  courseCertificatesGetCourseCertificates: $B,
  courseCertificatesGetCourseCertificatesCount: FB,
  courseCertificatesPatchCourseCertificate: WB,
  courseCertificatesPatchCourseCertificateTemplate: zB,
  courseCertificatesUpdateCourseCertificate: HB,
  courseCertificatesUpdateCourseCertificateTemplate: QB,
  courseCohortsCreateCourseCohort: YB,
  courseCohortsDeleteCourseCohort: XB,
  courseCohortsGetCourseCohortById: pB,
  courseCohortsGetCourseCohorts: KB,
  courseCohortsGetCourseCohortsCount: ZB,
  courseCohortsPatchCourseCohort: oB,
  courseCohortsUpdateCourseCohort: e$,
  courseCollectionsCreateCourseCollection: a$,
  courseCollectionsDeleteCourseCollection: c$,
  courseCollectionsGetCourseCollectionById: l$,
  courseCollectionsGetCourseCollections: r$,
  courseCollectionsGetCourseCollectionsCount: t$,
  courseCollectionsUpdateCourseCollection: n$,
  courseContentGroupsCreateCourseContentGroup: i$,
  courseContentGroupsDeleteCourseContentGroup: d$,
  courseContentGroupsGetCourseContentGroupById: g$,
  courseContentGroupsGetCourseContentGroups: u$,
  courseContentGroupsGetCourseContentGroupsByCourse: m$,
  courseContentGroupsGetCourseContentGroupsByCourseCount: C$,
  courseContentGroupsGetCourseContentGroupsCount: s$,
  courseContentGroupsPatchCourseContentGroup: v$,
  courseContentGroupsUpdateCourseContentGroup: h$,
  courseEnrollmentsCreateCourseEnrollment: y$,
  courseEnrollmentsDeleteCourseEnrollment: P$,
  courseEnrollmentsGetCourseEnrollment: f$,
  courseEnrollmentsGetEnrollments: S$,
  courseEnrollmentsGetEnrollmentsCount: T$,
  courseEnrollmentsGetStudentCourseEnrollments: A$,
  courseEnrollmentsPatchCourseEnrollment: I$,
  courseEnrollmentsUpdateCourseEnrollment: j$,
  courseFilesCreateCourseFile: L$,
  courseFilesDeleteCourseFile: b$,
  courseFilesGetCourseFileById: k$,
  courseFilesGetCourseFiles: G$,
  courseFilesGetCourseFilesCount: R$,
  courseFilesPatchCourseFile: w$,
  courseFilesUpdateCourseFile: M$,
  courseForumsCreateCourseForum: D$,
  courseForumsDeleteCourseForum: $$,
  courseForumsGetCourseForumById: x$,
  courseForumsGetCourseForums: E$,
  courseForumsGetCourseForumsCount: B$,
  courseForumsPatchCourseForum: F$,
  courseForumsUpdateCourseForum: U$,
  courseGradingRubricsCreateCourseGradingRubric: W$,
  courseGradingRubricsDeleteCourseGradingRubric: q$,
  courseGradingRubricsGetCourseGradingRubricById: V$,
  courseGradingRubricsGetCourseGradingRubrics: O$,
  courseGradingRubricsGetCourseGradingRubricsCount: H$,
  courseGradingRubricsPatchCourseGradingRubric: _$,
  courseGradingRubricsUpdateCourseGradingRubric: J$,
  courseHandoutsCreateCourseHandout: Q$,
  courseHandoutsDeleteCourseHandout: K$,
  courseHandoutsGetCourseHandoutById: Y$,
  courseHandoutsGetCourseHandouts: z$,
  courseHandoutsGetCourseHandoutsCount: N$,
  courseHandoutsPatchCourseHandout: Z$,
  courseHandoutsUpdateCourseHandout: X$,
  courseLibrariesCreateCourseLibrary: o$,
  courseLibrariesDeleteCourseLibrary: rx,
  courseLibrariesGetCourseLibraries: p$,
  courseLibrariesGetCourseLibrariesCount: ex,
  courseLibrariesGetCourseLibraryById: ax,
  courseLibrariesPatchCourseLibrary: tx,
  courseLibrariesUpdateCourseLibrary: cx,
  coursePagesCreateCoursePage: nx,
  coursePagesDeleteCoursePage: ix,
  coursePagesGetCoursePageById: sx,
  coursePagesGetCoursePages: lx,
  coursePagesGetCoursePagesCount: ux,
  coursePagesPatchCoursePage: dx,
  coursePagesUpdateCoursePage: gx,
  courseProblemSetsCreateCourseProblemSet: hx,
  courseProblemSetsDeleteCourseProblemSet: Cx,
  courseProblemSetsGetCourseProblemSetById: Sx,
  courseProblemSetsGetCourseProblemSets: vx,
  courseProblemSetsGetCourseProblemSetsCount: mx,
  courseProblemSetsPatchCourseProblemSet: yx,
  courseProblemSetsUpdateCourseProblemSet: Tx,
  courseSectionsCreateCourseSection: gF,
  courseSectionsDeleteCourseSection: hF,
  courseSectionsGetCourseSectionById: mF,
  courseSectionsGetCourseSections: dF,
  courseSectionsGetCourseSectionsCount: vF,
  courseSectionsPatchCourseSection: CF,
  courseSectionsUpdateCourseSection: SF,
  courseTeamMembershipsCreateCourseTeamMembership: TF,
  courseTeamMembershipsDeleteCourseTeamMembership: fF,
  courseTeamMembershipsGetCourseTeamMembershipById: IF,
  courseTeamMembershipsGetCourseTeamMemberships: yF,
  courseTeamMembershipsGetCourseTeamMembershipsCount: PF,
  courseTeamMembershipsPatchCourseTeamMembership: jF,
  courseTeamMembershipsUpdateCourseTeamMembership: AF,
  courseUnitComponentsCreateCourseUnitComponent: LF,
  courseUnitComponentsDeleteCourseUnitComponent: bF,
  courseUnitComponentsGetCourseUnitComponentById: kF,
  courseUnitComponentsGetCourseUnitComponents: GF,
  courseUnitComponentsGetCourseUnitComponentsCount: RF,
  courseUnitComponentsPatchCourseUnitComponent: wF,
  courseUnitComponentsUpdateCourseUnitComponent: MF,
  courseUnitsCreateCourseUnit: DF,
  courseUnitsDeleteCourseUnit: $F,
  courseUnitsGetCourseUnitById: xF,
  courseUnitsGetCourseUnits: EF,
  courseUnitsGetCourseUnitsCount: BF,
  courseUnitsPatchCourseUnit: FF,
  courseUnitsUpdateCourseUnit: UF,
  courseUpdatesCreateCourseUpdate: WF,
  courseUpdatesDeleteCourseUpdate: qF,
  courseUpdatesGetCourseUpdateById: VF,
  courseUpdatesGetCourseUpdates: OF,
  courseUpdatesGetCourseUpdatesCount: HF,
  courseUpdatesPatchCourseUpdate: _F,
  courseUpdatesUpdateCourseUpdate: JF,
  courseWikisCreateCourseWiki: QF,
  courseWikisDeleteCourseWiki: KF,
  courseWikisGetCourseWikiById: YF,
  courseWikisGetCourseWikis: zF,
  courseWikisGetCourseWikisCount: NF,
  courseWikisPatchCourseWiki: ZF,
  courseWikisUpdateCourseWiki: XF,
  coursesCreateCourse: fx,
  coursesDeleteCourse: jx,
  coursesGetCourseArticlesByCourseWiki: Ex,
  coursesGetCourseArticlesByCourseWikiCount: Dx,
  coursesGetCourseAssignmentsByCourse: Wx,
  coursesGetCourseAssignmentsByCourseCount: Hx,
  coursesGetCourseById: Ax,
  coursesGetCourseCategoriesByCourse: qx,
  coursesGetCourseCategoriesByCourseCount: Vx,
  coursesGetCourseCohortsByCourse: _x,
  coursesGetCourseCohortsByCourseCount: Jx,
  coursesGetCourseEnrollmentsByCourse: sF,
  coursesGetCourseFilesByCourse: zx,
  coursesGetCourseFilesByCourseCount: Qx,
  coursesGetCourseForumsByCourse: Nx,
  coursesGetCourseForumsByCourseCount: Kx,
  coursesGetCourseHandoutsByCourse: rF,
  coursesGetCourseHandoutsByCourseCount: aF,
  coursesGetCourseLibrariesByCourse: Yx,
  coursesGetCourseLibrariesByCourseCount: Zx,
  coursesGetCoursePagesByCourse: Xx,
  coursesGetCoursePagesByCourseCount: px,
  coursesGetCourseProblemSetsByCourse: ox,
  coursesGetCourseProblemSetsByCourseCount: eF,
  coursesGetCourseSectionsByCourse: xx,
  coursesGetCourseSectionsByCourseCount: Fx,
  coursesGetCourseUnitComponentsByCourse: tF,
  coursesGetCourseUnitComponentsByCourseCount: cF,
  coursesGetCourseUnitsBySection: Ux,
  coursesGetCourseUnitsBySectionCount: Ox,
  coursesGetCourseUpdatesByCourse: Bx,
  coursesGetCourseUpdatesByCourseCount: $x,
  coursesGetCourseWikisByCourse: wx,
  coursesGetCourseWikisByCourseCount: Mx,
  coursesGetCourses: Px,
  coursesGetCoursesCount: Ix,
  coursesGetInstructorProfilesByCourse: uF,
  coursesGetInstructorProfilesByCourseCount: iF,
  coursesGetPublicCourseById: kx,
  coursesGetPublicCourses: Rx,
  coursesGetPublicCoursesCount: bx,
  coursesGetStudentProfilesByCourse: lF,
  coursesGetStudentProfilesByCourseCount: nF,
  coursesPatchCourse: Gx,
  coursesUpdateCourse: Lx,
  instructorProfilesDeleteInstructorProfilesByInstructorProfileId: TU,
  instructorProfilesGetInstructorProfiles: CU,
  instructorProfilesGetInstructorProfilesByInstructorProfileId: PU,
  instructorProfilesGetInstructorProfilesCount: yU,
  instructorProfilesPatchInstructorProfilesByInstructorProfileId: fU,
  instructorProfilesPostInstructorProfiles: SU,
  instructorProfilesPutInstructorProfilesByInstructorProfileId: IU,
  meGetMyAverageScore: OU,
  meGetMyCertificate: $U,
  meGetMyCertificates: BU,
  meGetMyCertificatesCount: UU,
  meGetMyCourseAssignment: xU,
  meGetMyCourseEnrollmentStatus: MU,
  meGetMyCourseProblemSet: FU,
  meGetMyEnrollments: RU,
  meGetMyEnrollmentsCount: bU,
  meGetMyHoursCompleted: WU,
  meGetMyInstructorCourses: EU,
  meGetMyInstructorCoursesCount: DU,
  meGetMyInstructorProfiles: GU,
  meGetMyInstructorProfilesCount: LU,
  meGetMyPendingTaskCount: HU,
  meGetMyStudentCourses: kU,
  meGetMyStudentCoursesCount: wU,
  meGetMyStudentProfiles: jU,
  meGetMyStudentProfilesCount: AU,
  platformGetHealth: oF,
  platformGetHello: eU,
  platformGetManageInfo: sU,
  platformGetVersion: pF,
  platformMapIdentityApiConfirmEmail: cU,
  platformPostAccountLogout: vU,
  platformPostAccountManageDownloadPersonalData: mU,
  platformPostAccountManageLinkExternalLogin: hU,
  platformPostAccountPerformExternalLogin: gU,
  platformPostForgotPassword: nU,
  platformPostLogin: aU,
  platformPostManage2Fa: iU,
  platformPostManageInfo: dU,
  platformPostRefresh: tU,
  platformPostRegister: rU,
  platformPostResendConfirmationEmail: lU,
  platformPostResetPassword: uU,
  studentProfilesDeleteStudentProfilesByStudentProfileId: JU,
  studentProfilesGetStudentProfiles: qU,
  studentProfilesGetStudentProfilesByStudentProfileId: zU,
  studentProfilesGetStudentProfilesByStudentProfileIdAverage: KU,
  studentProfilesGetStudentProfilesByStudentProfileIdHoursCompleted: YU,
  studentProfilesGetStudentProfilesCount: _U,
  studentProfilesPatchStudentProfilesByStudentProfileId: QU,
  studentProfilesPostStudentProfiles: VU,
  studentProfilesPutStudentProfilesByStudentProfileId: NU
}, Symbol.toStringTag, { value: "Module" })), R = x(F()), ZU = (e) => ((e == null ? void 0 : e.client) ?? R).get({
  url: "/version",
  ...e
}), XU = (e) => ((e == null ? void 0 : e.client) ?? R).get({
  url: "/health",
  ...e
}), pU = (e) => ((e == null ? void 0 : e.client) ?? R).get({
  url: "/hello",
  ...e
}), oU = (e) => (e.client ?? R).post({
  url: "/register",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), eO = (e) => (e.client ?? R).post({
  url: "/login",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), rO = (e) => (e.client ?? R).post({
  url: "/refresh",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), aO = (e) => (e.client ?? R).get({
  url: "/confirmEmail",
  ...e
}), tO = (e) => (e.client ?? R).post({
  url: "/resendConfirmationEmail",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), cO = (e) => (e.client ?? R).post({
  url: "/forgotPassword",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), lO = (e) => (e.client ?? R).post({
  url: "/resetPassword",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), nO = (e) => (e.client ?? R).post({
  url: "/manage/2fa",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), uO = (e) => ((e == null ? void 0 : e.client) ?? R).get({
  url: "/manage/info",
  ...e
}), iO = (e) => (e.client ?? R).post({
  url: "/manage/info",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), sO = (e) => ((e == null ? void 0 : e.client) ?? R).post({
  ...u,
  url: "/Account/PerformExternalLogin",
  ...e,
  headers: {
    "Content-Type": null,
    ...e == null ? void 0 : e.headers
  }
}), dO = (e) => ((e == null ? void 0 : e.client) ?? R).post({
  ...u,
  url: "/Account/Logout",
  ...e,
  headers: {
    "Content-Type": null,
    ...e == null ? void 0 : e.headers
  }
}), gO = (e) => ((e == null ? void 0 : e.client) ?? R).post({
  ...u,
  url: "/Account/Manage/LinkExternalLogin",
  ...e,
  headers: {
    "Content-Type": null,
    ...e == null ? void 0 : e.headers
  }
}), vO = (e) => ((e == null ? void 0 : e.client) ?? R).post({
  url: "/Account/Manage/DownloadPersonalData",
  ...e
}), hO = (e) => (e.client ?? R).get({
  url: "/api/v2/LicensingService/LicenseAttributes",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), mO = (e) => (e.client ?? R).post({
  url: "/api/v2/LicensingService/LicenseAttributes",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), CO = (e) => (e.client ?? R).get({
  url: "/api/v2/LicensingService/LicenseAttributes/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), SO = (e) => (e.client ?? R).delete({
  url: "/api/v2/LicensingService/LicenseAttributes/{id}",
  ...e
}), yO = (e) => (e.client ?? R).get({
  url: "/api/v2/LicensingService/LicenseAttributes/{id}",
  ...e
}), TO = (e) => (e.client ?? R).patch({
  url: "/api/v2/LicensingService/LicenseAttributes/{id}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), PO = (e) => (e.client ?? R).put({
  url: "/api/v2/LicensingService/LicenseAttributes/{id}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), fO = (e) => (e.client ?? R).get({
  url: "/api/v2/LicensingService/LicenseFeatures",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), IO = (e) => (e.client ?? R).post({
  url: "/api/v2/LicensingService/LicenseFeatures",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), jO = (e) => (e.client ?? R).get({
  url: "/api/v2/LicensingService/LicenseFeatures/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), AO = (e) => (e.client ?? R).delete({
  url: "/api/v2/LicensingService/LicenseFeatures/{id}",
  ...e
}), GO = (e) => (e.client ?? R).get({
  url: "/api/v2/LicensingService/LicenseFeatures/{id}",
  ...e
}), LO = (e) => (e.client ?? R).patch({
  url: "/api/v2/LicensingService/LicenseFeatures/{id}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), RO = (e) => (e.client ?? R).put({
  url: "/api/v2/LicensingService/LicenseFeatures/{id}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), bO = (e) => (e.client ?? R).get({
  url: "/api/v2/LicensingService/Licenses",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), kO = (e) => (e.client ?? R).post({
  url: "/api/v2/LicensingService/Licenses",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), wO = (e) => (e.client ?? R).get({
  url: "/api/v2/LicensingService/Licenses/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), MO = (e) => (e.client ?? R).delete({
  url: "/api/v2/LicensingService/Licenses/{licenseId}",
  ...e
}), EO = (e) => (e.client ?? R).get({
  url: "/api/v2/LicensingService/Licenses/{licenseId}",
  ...e
}), DO = (e) => (e.client ?? R).put({
  url: "/api/v2/LicensingService/Licenses/{licenseId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), BO = (e) => (e.client ?? R).get({
  url: "/api/v2/LicensingService/LicenseTypes",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), $O = (e) => (e.client ?? R).post({
  url: "/api/v2/LicensingService/LicenseTypes",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), xO = (e) => (e.client ?? R).get({
  url: "/api/v2/LicensingService/LicenseTypes/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), FO = (e) => (e.client ?? R).delete({
  url: "/api/v2/LicensingService/LicenseTypes/{id}",
  ...e
}), UO = (e) => (e.client ?? R).get({
  url: "/api/v2/LicensingService/LicenseTypes/{id}",
  ...e
}), OO = (e) => (e.client ?? R).patch({
  url: "/api/v2/LicensingService/LicenseTypes/{id}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), WO = (e) => (e.client ?? R).put({
  url: "/api/v2/LicensingService/LicenseTypes/{id}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), HO = (e) => (e.client ?? R).get({
  url: "/api/v2/LicensingService/LicensingCertificates",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), qO = (e) => (e.client ?? R).post({
  url: "/api/v2/LicensingService/LicensingCertificates",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), VO = (e) => (e.client ?? R).get({
  url: "/api/v2/LicensingService/LicensingCertificates/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), _O = (e) => (e.client ?? R).delete({
  url: "/api/v2/LicensingService/LicensingCertificates/{id}",
  ...e
}), JO = (e) => (e.client ?? R).get({
  url: "/api/v2/LicensingService/LicensingCertificates/{id}",
  ...e
}), zO = (e) => (e.client ?? R).patch({
  url: "/api/v2/LicensingService/LicensingCertificates/{id}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), QO = (e) => (e.client ?? R).put({
  url: "/api/v2/LicensingService/LicensingCertificates/{id}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), NO = (e) => (e.client ?? R).get({
  url: "/api/v2/LicensingService/Usage",
  ...e
}), KO = (e) => (e.client ?? R).get({
  url: "/api/v2/LicensingService/Usage/Meters",
  ...e
}), YO = (e) => (e.client ?? R).get({
  url: "/api/v2/LicensingService/Admin/Usage",
  ...e
}), ZO = (e) => (e.client ?? R).get({
  url: "/api/v2/LicensingService/Admin/Usage/{targetTenantId}",
  ...e
}), XO = (e) => (e.client ?? R).get({
  url: "/api/v2/LicensingService/Admin/Usage/{targetTenantId}/LimitOverrides",
  ...e
}), pO = (e) => (e.client ?? R).post({
  url: "/api/v2/LicensingService/Admin/Usage/{targetTenantId}/LimitOverrides",
  ...e,
  headers: {
    "Content-Type": "application/json;odata.metadata=minimal;odata.streaming=true",
    ...e == null ? void 0 : e.headers
  }
}), NCe = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  licenseAttributesCreateLicenseAttribute: mO,
  licenseAttributesDeleteLicenseAttribute: SO,
  licenseAttributesGetLicenseAttributeById: yO,
  licenseAttributesGetLicenseAttributes: hO,
  licenseAttributesGetLicenseAttributesCount: CO,
  licenseAttributesPatchLicenseAttribute: TO,
  licenseAttributesUpdateLicenseAttribute: PO,
  licenseFeaturesCreateLicenseFeature: IO,
  licenseFeaturesDeleteLicenseFeature: AO,
  licenseFeaturesGetLicenseFeatureById: GO,
  licenseFeaturesGetLicenseFeatures: fO,
  licenseFeaturesGetLicenseFeaturesCount: jO,
  licenseFeaturesPatchLicenseFeature: LO,
  licenseFeaturesUpdateLicenseFeature: RO,
  licenseTypesCreateLicenseType: $O,
  licenseTypesDeleteLicenseType: FO,
  licenseTypesGetLicenseTypeById: UO,
  licenseTypesGetLicenseTypes: BO,
  licenseTypesGetLicenseTypesCount: xO,
  licenseTypesPatchLicenseType: OO,
  licenseTypesUpdateLicenseType: WO,
  licensesCreateLicense: kO,
  licensesDeleteLicense: MO,
  licensesGetLicenseById: EO,
  licensesGetLicenses: bO,
  licensesGetLicensesCount: wO,
  licensesUpdateLicense: DO,
  licensingCertificatesCreateLicensingCertificate: qO,
  licensingCertificatesDeleteLicensingCertificate: _O,
  licensingCertificatesGetLicensingCertificateById: JO,
  licensingCertificatesGetLicensingCertificates: HO,
  licensingCertificatesGetLicensingCertificatesCount: VO,
  licensingCertificatesPatchLicensingCertificate: zO,
  licensingCertificatesUpdateLicensingCertificate: QO,
  platformGetHealth: XU,
  platformGetHello: pU,
  platformGetManageInfo: uO,
  platformGetVersion: ZU,
  platformMapIdentityApiConfirmEmail: aO,
  platformPostAccountLogout: dO,
  platformPostAccountManageDownloadPersonalData: vO,
  platformPostAccountManageLinkExternalLogin: gO,
  platformPostAccountPerformExternalLogin: sO,
  platformPostForgotPassword: cO,
  platformPostLogin: eO,
  platformPostManage2Fa: nO,
  platformPostManageInfo: iO,
  platformPostRefresh: rO,
  platformPostRegister: oU,
  platformPostResendConfirmationEmail: tO,
  platformPostResetPassword: lO,
  usageCreateTenantUsageLimitOverride: pO,
  usageGetTenantUsage: NO,
  usageGetTenantUsageAsAdmin: ZO,
  usageGetTenantUsageLimitOverrides: XO,
  usageGetTenantsUsage: YO,
  usageGetUsageMeters: KO
}, Symbol.toStringTag, { value: "Module" })), N = x(F()), oO = (e) => ((e == null ? void 0 : e.client) ?? N).get({
  url: "/version",
  ...e
}), eW = (e) => ((e == null ? void 0 : e.client) ?? N).get({
  url: "/health",
  ...e
}), rW = (e) => ((e == null ? void 0 : e.client) ?? N).get({
  url: "/hello",
  ...e
}), aW = (e) => (e.client ?? N).post({
  url: "/register",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), tW = (e) => (e.client ?? N).post({
  url: "/login",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), cW = (e) => (e.client ?? N).post({
  url: "/refresh",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), lW = (e) => (e.client ?? N).get({
  url: "/confirmEmail",
  ...e
}), nW = (e) => (e.client ?? N).post({
  url: "/resendConfirmationEmail",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), uW = (e) => (e.client ?? N).post({
  url: "/forgotPassword",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), iW = (e) => (e.client ?? N).post({
  url: "/resetPassword",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), sW = (e) => (e.client ?? N).post({
  url: "/manage/2fa",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), dW = (e) => ((e == null ? void 0 : e.client) ?? N).get({
  url: "/manage/info",
  ...e
}), gW = (e) => (e.client ?? N).post({
  url: "/manage/info",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), vW = (e) => ((e == null ? void 0 : e.client) ?? N).post({
  ...u,
  url: "/Account/PerformExternalLogin",
  ...e,
  headers: {
    "Content-Type": null,
    ...e == null ? void 0 : e.headers
  }
}), hW = (e) => ((e == null ? void 0 : e.client) ?? N).post({
  ...u,
  url: "/Account/Logout",
  ...e,
  headers: {
    "Content-Type": null,
    ...e == null ? void 0 : e.headers
  }
}), mW = (e) => ((e == null ? void 0 : e.client) ?? N).post({
  ...u,
  url: "/Account/Manage/LinkExternalLogin",
  ...e,
  headers: {
    "Content-Type": null,
    ...e == null ? void 0 : e.headers
  }
}), CW = (e) => ((e == null ? void 0 : e.client) ?? N).post({
  url: "/Account/Manage/DownloadPersonalData",
  ...e
}), SW = (e) => (e.client ?? N).get({
  url: "/api/v2/LocationsService/Locations",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), yW = (e) => (e.client ?? N).post({
  url: "/api/v2/LocationsService/Locations",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), TW = (e) => (e.client ?? N).get({
  url: "/api/v2/LocationsService/Locations/count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), PW = (e) => (e.client ?? N).delete({
  url: "/api/v2/LocationsService/Locations/{locationId}",
  ...e
}), fW = (e) => (e.client ?? N).get({
  url: "/api/v2/LocationsService/Locations/{locationId}",
  ...e
}), IW = (e) => (e.client ?? N).patch({
  url: "/api/v2/LocationsService/Locations/{locationId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), jW = (e) => (e.client ?? N).put({
  url: "/api/v2/LocationsService/Locations/{locationId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), AW = (e) => (e.client ?? N).get({
  url: "/api/v2/LocationsService/Locations/wallet/{walletId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), GW = (e) => (e.client ?? N).post({
  url: "/api/v2/LocationsService/Locations/wallet/{walletId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), LW = (e) => (e.client ?? N).get({
  url: "/api/v2/LocationsService/Locations/wallet/{walletId}/count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), RW = (e) => (e.client ?? N).delete({
  url: "/api/v2/LocationsService/Locations/wallet/{walletId}/{locationId}",
  ...e
}), bW = (e) => (e.client ?? N).get({
  url: "/api/v2/LocationsService/Locations/wallet/{walletId}/{locationId}",
  ...e
}), kW = (e) => (e.client ?? N).patch({
  url: "/api/v2/LocationsService/Locations/wallet/{walletId}/{locationId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), wW = (e) => (e.client ?? N).put({
  url: "/api/v2/LocationsService/Locations/wallet/{walletId}/{locationId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), KCe = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  locationsCreateLocation: yW,
  locationsCreateWalletLocation: GW,
  locationsDeleteLocation: PW,
  locationsDeleteWalletLocation: RW,
  locationsGetLocation: fW,
  locationsGetLocations: SW,
  locationsGetLocationsCount: TW,
  locationsGetWalletLocation: bW,
  locationsGetWalletLocations: AW,
  locationsGetWalletLocationsCount: LW,
  locationsPatchLocation: IW,
  locationsPatchWalletLocation: kW,
  locationsUpdateLocation: jW,
  locationsUpdateWalletLocation: wW,
  platformGetHealth: eW,
  platformGetHello: rW,
  platformGetManageInfo: dW,
  platformGetVersion: oO,
  platformMapIdentityApiConfirmEmail: lW,
  platformPostAccountLogout: hW,
  platformPostAccountManageDownloadPersonalData: CW,
  platformPostAccountManageLinkExternalLogin: mW,
  platformPostAccountPerformExternalLogin: vW,
  platformPostForgotPassword: uW,
  platformPostLogin: tW,
  platformPostManage2Fa: sW,
  platformPostManageInfo: gW,
  platformPostRefresh: cW,
  platformPostRegister: aW,
  platformPostResendConfirmationEmail: nW,
  platformPostResetPassword: iW
}, Symbol.toStringTag, { value: "Module" })), t = x(F()), MW = (e) => (e.client ?? t).get({
  url: "/api/v2/LogisticsService/AirwayBills",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), EW = (e) => (e.client ?? t).post({
  url: "/api/v2/LogisticsService/AirwayBills",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), DW = (e) => (e.client ?? t).get({
  url: "/api/v2/LogisticsService/AirwayBills/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), BW = (e) => (e.client ?? t).delete({
  url: "/api/v2/LogisticsService/AirwayBills/{billId}",
  ...e
}), $W = (e) => (e.client ?? t).get({
  url: "/api/v2/LogisticsService/AirwayBills/{billId}",
  ...e
}), xW = (e) => (e.client ?? t).patch({
  url: "/api/v2/LogisticsService/AirwayBills/{billId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), FW = (e) => (e.client ?? t).put({
  url: "/api/v2/LogisticsService/AirwayBills/{billId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), UW = (e) => (e.client ?? t).post({
  url: "/api/v2/LogisticsService/AirwayBills/{billId}/Issue",
  ...e
}), OW = (e) => (e.client ?? t).post({
  url: "/api/v2/LogisticsService/AirwayBills/{billId}/MarkInTransit",
  ...e
}), WW = (e) => (e.client ?? t).post({
  url: "/api/v2/LogisticsService/AirwayBills/{billId}/MarkArrived",
  ...e
}), HW = (e) => (e.client ?? t).post({
  url: "/api/v2/LogisticsService/AirwayBills/{billId}/MarkDelivered",
  ...e
}), qW = (e) => (e.client ?? t).post({
  url: "/api/v2/LogisticsService/AirwayBills/{billId}/Cancel",
  ...e
}), VW = (e) => (e.client ?? t).get({
  url: "/api/v2/LogisticsService/AirwayBills/{billId}/Lines",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), _W = (e) => (e.client ?? t).post({
  url: "/api/v2/LogisticsService/AirwayBills/{billId}/Lines",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), JW = (e) => (e.client ?? t).get({
  url: "/api/v2/LogisticsService/AirwayBills/{billId}/Lines/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), zW = (e) => (e.client ?? t).delete({
  url: "/api/v2/LogisticsService/AirwayBills/{billId}/Lines/{lineId}",
  ...e
}), QW = (e) => (e.client ?? t).patch({
  url: "/api/v2/LogisticsService/AirwayBills/{billId}/Lines/{lineId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), NW = (e) => (e.client ?? t).put({
  url: "/api/v2/LogisticsService/AirwayBills/{billId}/Lines/{lineId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), KW = (e) => (e.client ?? t).get({
  url: "/api/v2/LogisticsService/DeliveryNotes",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), YW = (e) => (e.client ?? t).post({
  url: "/api/v2/LogisticsService/DeliveryNotes",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), ZW = (e) => (e.client ?? t).get({
  url: "/api/v2/LogisticsService/DeliveryNotes/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), XW = (e) => (e.client ?? t).delete({
  url: "/api/v2/LogisticsService/DeliveryNotes/{deliveryNoteId}",
  ...e
}), pW = (e) => (e.client ?? t).get({
  url: "/api/v2/LogisticsService/DeliveryNotes/{deliveryNoteId}",
  ...e
}), oW = (e) => (e.client ?? t).put({
  url: "/api/v2/LogisticsService/DeliveryNotes/{deliveryNoteId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), eH = (e) => ((e == null ? void 0 : e.client) ?? t).get({
  url: "/version",
  ...e
}), rH = (e) => ((e == null ? void 0 : e.client) ?? t).get({
  url: "/health",
  ...e
}), aH = (e) => ((e == null ? void 0 : e.client) ?? t).get({
  url: "/hello",
  ...e
}), tH = (e) => (e.client ?? t).post({
  url: "/register",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), cH = (e) => (e.client ?? t).post({
  url: "/login",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), lH = (e) => (e.client ?? t).post({
  url: "/refresh",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), nH = (e) => (e.client ?? t).get({
  url: "/confirmEmail",
  ...e
}), uH = (e) => (e.client ?? t).post({
  url: "/resendConfirmationEmail",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), iH = (e) => (e.client ?? t).post({
  url: "/forgotPassword",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), sH = (e) => (e.client ?? t).post({
  url: "/resetPassword",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), dH = (e) => (e.client ?? t).post({
  url: "/manage/2fa",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), gH = (e) => ((e == null ? void 0 : e.client) ?? t).get({
  url: "/manage/info",
  ...e
}), vH = (e) => (e.client ?? t).post({
  url: "/manage/info",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), hH = (e) => ((e == null ? void 0 : e.client) ?? t).post({
  ...u,
  url: "/Account/PerformExternalLogin",
  ...e,
  headers: {
    "Content-Type": null,
    ...e == null ? void 0 : e.headers
  }
}), mH = (e) => ((e == null ? void 0 : e.client) ?? t).post({
  ...u,
  url: "/Account/Logout",
  ...e,
  headers: {
    "Content-Type": null,
    ...e == null ? void 0 : e.headers
  }
}), CH = (e) => ((e == null ? void 0 : e.client) ?? t).post({
  ...u,
  url: "/Account/Manage/LinkExternalLogin",
  ...e,
  headers: {
    "Content-Type": null,
    ...e == null ? void 0 : e.headers
  }
}), SH = (e) => ((e == null ? void 0 : e.client) ?? t).post({
  url: "/Account/Manage/DownloadPersonalData",
  ...e
}), yH = (e) => (e.client ?? t).get({
  url: "/api/v2/LogisticsService/ItemPackingSlips",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), TH = (e) => (e.client ?? t).post({
  url: "/api/v2/LogisticsService/ItemPackingSlips",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), PH = (e) => (e.client ?? t).get({
  url: "/api/v2/LogisticsService/ItemPackingSlips/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), fH = (e) => (e.client ?? t).delete({
  url: "/api/v2/LogisticsService/ItemPackingSlips/{packingSlipId}",
  ...e
}), IH = (e) => (e.client ?? t).get({
  url: "/api/v2/LogisticsService/ItemPackingSlips/{packingSlipId}",
  ...e
}), jH = (e) => (e.client ?? t).patch({
  url: "/api/v2/LogisticsService/ItemPackingSlips/{packingSlipId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), AH = (e) => (e.client ?? t).put({
  url: "/api/v2/LogisticsService/ItemPackingSlips/{packingSlipId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), GH = (e) => (e.client ?? t).get({
  url: "/api/v2/LogisticsService/ItemPackingSlips/{packingSlipId}/Entries",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), LH = (e) => (e.client ?? t).post({
  url: "/api/v2/LogisticsService/ItemPackingSlips/{packingSlipId}/Entries",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), RH = (e) => (e.client ?? t).get({
  url: "/api/v2/LogisticsService/ItemPackingSlips/{packingSlipId}/Entries/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), bH = (e) => (e.client ?? t).delete({
  url: "/api/v2/LogisticsService/ItemPackingSlips/{packingSlipId}/Entries/{entryId}",
  ...e
}), kH = (e) => (e.client ?? t).get({
  url: "/api/v2/LogisticsService/ItemPackingSlips/{packingSlipId}/Entries/{entryId}",
  ...e
}), wH = (e) => (e.client ?? t).patch({
  url: "/api/v2/LogisticsService/ItemPackingSlips/{packingSlipId}/Entries/{entryId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), MH = (e) => (e.client ?? t).put({
  url: "/api/v2/LogisticsService/ItemPackingSlips/{packingSlipId}/Entries/{entryId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), EH = (e) => (e.client ?? t).get({
  url: "/api/v2/LogisticsService/ItemPickLists",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), DH = (e) => (e.client ?? t).post({
  url: "/api/v2/LogisticsService/ItemPickLists",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), BH = (e) => (e.client ?? t).get({
  url: "/api/v2/LogisticsService/ItemPickLists/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), $H = (e) => (e.client ?? t).delete({
  url: "/api/v2/LogisticsService/ItemPickLists/{pickListId}",
  ...e
}), xH = (e) => (e.client ?? t).get({
  url: "/api/v2/LogisticsService/ItemPickLists/{pickListId}",
  ...e
}), FH = (e) => (e.client ?? t).patch({
  url: "/api/v2/LogisticsService/ItemPickLists/{pickListId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), UH = (e) => (e.client ?? t).put({
  url: "/api/v2/LogisticsService/ItemPickLists/{pickListId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), OH = (e) => (e.client ?? t).get({
  url: "/api/v2/LogisticsService/ItemPickLists/{pickListId}/Entries",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), WH = (e) => (e.client ?? t).post({
  url: "/api/v2/LogisticsService/ItemPickLists/{pickListId}/Entries",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), HH = (e) => (e.client ?? t).get({
  url: "/api/v2/LogisticsService/ItemPickLists/{pickListId}/Entries/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), qH = (e) => (e.client ?? t).delete({
  url: "/api/v2/LogisticsService/ItemPickLists/{pickListId}/Entries/{entryId}",
  ...e
}), VH = (e) => (e.client ?? t).get({
  url: "/api/v2/LogisticsService/ItemPickLists/{pickListId}/Entries/{entryId}",
  ...e
}), _H = (e) => (e.client ?? t).patch({
  url: "/api/v2/LogisticsService/ItemPickLists/{pickListId}/Entries/{entryId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), JH = (e) => (e.client ?? t).put({
  url: "/api/v2/LogisticsService/ItemPickLists/{pickListId}/Entries/{entryId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), zH = (e) => (e.client ?? t).get({
  url: "/api/v2/LogisticsService/ItemRestocks",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), QH = (e) => (e.client ?? t).post({
  url: "/api/v2/LogisticsService/ItemRestocks",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), NH = (e) => (e.client ?? t).get({
  url: "/api/v2/LogisticsService/ItemRestocks/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), KH = (e) => (e.client ?? t).delete({
  url: "/api/v2/LogisticsService/ItemRestocks/{restockId}",
  ...e
}), YH = (e) => (e.client ?? t).get({
  url: "/api/v2/LogisticsService/ItemRestocks/{restockId}",
  ...e
}), ZH = (e) => (e.client ?? t).patch({
  url: "/api/v2/LogisticsService/ItemRestocks/{restockId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), XH = (e) => (e.client ?? t).put({
  url: "/api/v2/LogisticsService/ItemRestocks/{restockId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), pH = (e) => (e.client ?? t).get({
  url: "/api/v2/LogisticsService/ItemRestocks/{restockId}/Entries",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), oH = (e) => (e.client ?? t).post({
  url: "/api/v2/LogisticsService/ItemRestocks/{restockId}/Entries",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), eq = (e) => (e.client ?? t).get({
  url: "/api/v2/LogisticsService/ItemRestocks/{restockId}/Entries/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), rq = (e) => (e.client ?? t).delete({
  url: "/api/v2/LogisticsService/ItemRestocks/{restockId}/Entries/{entryId}",
  ...e
}), aq = (e) => (e.client ?? t).get({
  url: "/api/v2/LogisticsService/ItemRestocks/{restockId}/Entries/{entryId}",
  ...e
}), tq = (e) => (e.client ?? t).patch({
  url: "/api/v2/LogisticsService/ItemRestocks/{restockId}/Entries/{entryId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), cq = (e) => (e.client ?? t).put({
  url: "/api/v2/LogisticsService/ItemRestocks/{restockId}/Entries/{entryId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), lq = (e) => (e.client ?? t).get({
  url: "/api/v2/LogisticsService/ItemRetainSamples",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), nq = (e) => (e.client ?? t).post({
  url: "/api/v2/LogisticsService/ItemRetainSamples",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), uq = (e) => (e.client ?? t).get({
  url: "/api/v2/LogisticsService/ItemRetainSamples/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), iq = (e) => (e.client ?? t).delete({
  url: "/api/v2/LogisticsService/ItemRetainSamples/{retainSampleId}",
  ...e
}), sq = (e) => (e.client ?? t).get({
  url: "/api/v2/LogisticsService/ItemRetainSamples/{retainSampleId}",
  ...e
}), dq = (e) => (e.client ?? t).patch({
  url: "/api/v2/LogisticsService/ItemRetainSamples/{retainSampleId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), gq = (e) => (e.client ?? t).put({
  url: "/api/v2/LogisticsService/ItemRetainSamples/{retainSampleId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), vq = (e) => (e.client ?? t).get({
  url: "/api/v2/LogisticsService/Ports",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), hq = (e) => (e.client ?? t).post({
  url: "/api/v2/LogisticsService/Ports",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), mq = (e) => (e.client ?? t).get({
  url: "/api/v2/LogisticsService/Ports/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Cq = (e) => (e.client ?? t).delete({
  url: "/api/v2/LogisticsService/Ports/{portId}",
  ...e
}), Sq = (e) => (e.client ?? t).get({
  url: "/api/v2/LogisticsService/Ports/{portId}",
  ...e
}), yq = (e) => (e.client ?? t).patch({
  url: "/api/v2/LogisticsService/Ports/{portId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Tq = (e) => (e.client ?? t).put({
  url: "/api/v2/LogisticsService/Ports/{portId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Pq = (e) => (e.client ?? t).get({
  url: "/api/v2/LogisticsService/ProofsOfDelivery",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), fq = (e) => (e.client ?? t).post({
  url: "/api/v2/LogisticsService/ProofsOfDelivery",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Iq = (e) => (e.client ?? t).get({
  url: "/api/v2/LogisticsService/ProofsOfDelivery/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), jq = (e) => (e.client ?? t).delete({
  url: "/api/v2/LogisticsService/ProofsOfDelivery/{podId}",
  ...e
}), Aq = (e) => (e.client ?? t).get({
  url: "/api/v2/LogisticsService/ProofsOfDelivery/{podId}",
  ...e
}), Gq = (e) => (e.client ?? t).patch({
  url: "/api/v2/LogisticsService/ProofsOfDelivery/{podId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Lq = (e) => (e.client ?? t).put({
  url: "/api/v2/LogisticsService/ProofsOfDelivery/{podId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Rq = (e) => (e.client ?? t).post({
  url: "/api/v2/LogisticsService/ProofsOfDelivery/{podId}/Sign",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), bq = (e) => (e.client ?? t).post({
  url: "/api/v2/LogisticsService/ProofsOfDelivery/{podId}/Dispute",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), kq = (e) => (e.client ?? t).post({
  url: "/api/v2/LogisticsService/ProofsOfDelivery/{podId}/Reject",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), wq = (e) => (e.client ?? t).get({
  url: "/api/v2/LogisticsService/ProofsOfDelivery/{podId}/Lines",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Mq = (e) => (e.client ?? t).post({
  url: "/api/v2/LogisticsService/ProofsOfDelivery/{podId}/Lines",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Eq = (e) => (e.client ?? t).get({
  url: "/api/v2/LogisticsService/ProofsOfDelivery/{podId}/Lines/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Dq = (e) => (e.client ?? t).delete({
  url: "/api/v2/LogisticsService/ProofsOfDelivery/{podId}/Lines/{lineId}",
  ...e
}), Bq = (e) => (e.client ?? t).patch({
  url: "/api/v2/LogisticsService/ProofsOfDelivery/{podId}/Lines/{lineId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), $q = (e) => (e.client ?? t).put({
  url: "/api/v2/LogisticsService/ProofsOfDelivery/{podId}/Lines/{lineId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), xq = (e) => (e.client ?? t).get({
  url: "/api/v2/LogisticsService/ProofsOfDelivery/{podId}/DeliveryNotes",
  ...e
}), Fq = (e) => (e.client ?? t).get({
  url: "/api/v2/LogisticsService/ProofsOfDelivery/{podId}/DeliveryNotes/Count",
  ...e
}), Uq = (e) => (e.client ?? t).delete({
  url: "/api/v2/LogisticsService/ProofsOfDelivery/{podId}/DeliveryNotes/{noteId}",
  ...e
}), Oq = (e) => (e.client ?? t).post({
  url: "/api/v2/LogisticsService/ProofsOfDelivery/{podId}/DeliveryNotes/{noteId}",
  ...e
}), Wq = (e) => (e.client ?? t).get({
  url: "/api/v2/LogisticsService/RailWaybills",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Hq = (e) => (e.client ?? t).post({
  url: "/api/v2/LogisticsService/RailWaybills",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), qq = (e) => (e.client ?? t).get({
  url: "/api/v2/LogisticsService/RailWaybills/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Vq = (e) => (e.client ?? t).delete({
  url: "/api/v2/LogisticsService/RailWaybills/{waybillId}",
  ...e
}), _q = (e) => (e.client ?? t).get({
  url: "/api/v2/LogisticsService/RailWaybills/{waybillId}",
  ...e
}), Jq = (e) => (e.client ?? t).patch({
  url: "/api/v2/LogisticsService/RailWaybills/{waybillId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), zq = (e) => (e.client ?? t).put({
  url: "/api/v2/LogisticsService/RailWaybills/{waybillId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Qq = (e) => (e.client ?? t).post({
  url: "/api/v2/LogisticsService/RailWaybills/{waybillId}/Issue",
  ...e
}), Nq = (e) => (e.client ?? t).post({
  url: "/api/v2/LogisticsService/RailWaybills/{waybillId}/MarkInTransit",
  ...e
}), Kq = (e) => (e.client ?? t).post({
  url: "/api/v2/LogisticsService/RailWaybills/{waybillId}/MarkDelivered",
  ...e
}), Yq = (e) => (e.client ?? t).post({
  url: "/api/v2/LogisticsService/RailWaybills/{waybillId}/Cancel",
  ...e
}), Zq = (e) => (e.client ?? t).get({
  url: "/api/v2/LogisticsService/RailWaybills/{waybillId}/Lines",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Xq = (e) => (e.client ?? t).post({
  url: "/api/v2/LogisticsService/RailWaybills/{waybillId}/Lines",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), pq = (e) => (e.client ?? t).get({
  url: "/api/v2/LogisticsService/RailWaybills/{waybillId}/Lines/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), oq = (e) => (e.client ?? t).delete({
  url: "/api/v2/LogisticsService/RailWaybills/{waybillId}/Lines/{lineId}",
  ...e
}), eV = (e) => (e.client ?? t).patch({
  url: "/api/v2/LogisticsService/RailWaybills/{waybillId}/Lines/{lineId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), rV = (e) => (e.client ?? t).put({
  url: "/api/v2/LogisticsService/RailWaybills/{waybillId}/Lines/{lineId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), aV = (e) => (e.client ?? t).get({
  url: "/api/v2/LogisticsService/RoadWaybills",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), tV = (e) => (e.client ?? t).post({
  url: "/api/v2/LogisticsService/RoadWaybills",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), cV = (e) => (e.client ?? t).get({
  url: "/api/v2/LogisticsService/RoadWaybills/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), lV = (e) => (e.client ?? t).delete({
  url: "/api/v2/LogisticsService/RoadWaybills/{waybillId}",
  ...e
}), nV = (e) => (e.client ?? t).get({
  url: "/api/v2/LogisticsService/RoadWaybills/{waybillId}",
  ...e
}), uV = (e) => (e.client ?? t).patch({
  url: "/api/v2/LogisticsService/RoadWaybills/{waybillId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), iV = (e) => (e.client ?? t).put({
  url: "/api/v2/LogisticsService/RoadWaybills/{waybillId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), sV = (e) => (e.client ?? t).post({
  url: "/api/v2/LogisticsService/RoadWaybills/{waybillId}/Issue",
  ...e
}), dV = (e) => (e.client ?? t).post({
  url: "/api/v2/LogisticsService/RoadWaybills/{waybillId}/MarkInTransit",
  ...e
}), gV = (e) => (e.client ?? t).post({
  url: "/api/v2/LogisticsService/RoadWaybills/{waybillId}/MarkDelivered",
  ...e
}), vV = (e) => (e.client ?? t).post({
  url: "/api/v2/LogisticsService/RoadWaybills/{waybillId}/Dispute",
  ...e
}), hV = (e) => (e.client ?? t).post({
  url: "/api/v2/LogisticsService/RoadWaybills/{waybillId}/Cancel",
  ...e
}), mV = (e) => (e.client ?? t).get({
  url: "/api/v2/LogisticsService/RoadWaybills/{waybillId}/Lines",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), CV = (e) => (e.client ?? t).post({
  url: "/api/v2/LogisticsService/RoadWaybills/{waybillId}/Lines",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), SV = (e) => (e.client ?? t).get({
  url: "/api/v2/LogisticsService/RoadWaybills/{waybillId}/Lines/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), yV = (e) => (e.client ?? t).delete({
  url: "/api/v2/LogisticsService/RoadWaybills/{waybillId}/Lines/{lineId}",
  ...e
}), TV = (e) => (e.client ?? t).patch({
  url: "/api/v2/LogisticsService/RoadWaybills/{waybillId}/Lines/{lineId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), PV = (e) => (e.client ?? t).put({
  url: "/api/v2/LogisticsService/RoadWaybills/{waybillId}/Lines/{lineId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), fV = (e) => (e.client ?? t).get({
  url: "/api/v2/LogisticsService/SeawayBills",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), IV = (e) => (e.client ?? t).post({
  url: "/api/v2/LogisticsService/SeawayBills",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), jV = (e) => (e.client ?? t).get({
  url: "/api/v2/LogisticsService/SeawayBills/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), AV = (e) => (e.client ?? t).delete({
  url: "/api/v2/LogisticsService/SeawayBills/{billId}",
  ...e
}), GV = (e) => (e.client ?? t).get({
  url: "/api/v2/LogisticsService/SeawayBills/{billId}",
  ...e
}), LV = (e) => (e.client ?? t).patch({
  url: "/api/v2/LogisticsService/SeawayBills/{billId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), RV = (e) => (e.client ?? t).put({
  url: "/api/v2/LogisticsService/SeawayBills/{billId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), bV = (e) => (e.client ?? t).post({
  url: "/api/v2/LogisticsService/SeawayBills/{billId}/Issue",
  ...e
}), kV = (e) => (e.client ?? t).post({
  url: "/api/v2/LogisticsService/SeawayBills/{billId}/MarkInTransit",
  ...e
}), wV = (e) => (e.client ?? t).post({
  url: "/api/v2/LogisticsService/SeawayBills/{billId}/MarkArrived",
  ...e
}), MV = (e) => (e.client ?? t).post({
  url: "/api/v2/LogisticsService/SeawayBills/{billId}/Release",
  ...e
}), EV = (e) => (e.client ?? t).post({
  url: "/api/v2/LogisticsService/SeawayBills/{billId}/Cancel",
  ...e
}), DV = (e) => (e.client ?? t).get({
  url: "/api/v2/LogisticsService/SeawayBills/{billId}/Lines",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), BV = (e) => (e.client ?? t).post({
  url: "/api/v2/LogisticsService/SeawayBills/{billId}/Lines",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), $V = (e) => (e.client ?? t).get({
  url: "/api/v2/LogisticsService/SeawayBills/{billId}/Lines/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), xV = (e) => (e.client ?? t).delete({
  url: "/api/v2/LogisticsService/SeawayBills/{billId}/Lines/{lineId}",
  ...e
}), FV = (e) => (e.client ?? t).patch({
  url: "/api/v2/LogisticsService/SeawayBills/{billId}/Lines/{lineId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), UV = (e) => (e.client ?? t).put({
  url: "/api/v2/LogisticsService/SeawayBills/{billId}/Lines/{lineId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), OV = (e) => (e.client ?? t).get({
  url: "/api/v2/LogisticsService/SupplierProfiles",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), WV = (e) => (e.client ?? t).post({
  url: "/api/v2/LogisticsService/SupplierProfiles",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), HV = (e) => (e.client ?? t).get({
  url: "/api/v2/LogisticsService/SupplierProfiles/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), qV = (e) => (e.client ?? t).delete({
  url: "/api/v2/LogisticsService/SupplierProfiles/{supplierProfileId}",
  ...e
}), VV = (e) => (e.client ?? t).get({
  url: "/api/v2/LogisticsService/SupplierProfiles/{supplierProfileId}",
  ...e
}), _V = (e) => (e.client ?? t).patch({
  url: "/api/v2/LogisticsService/SupplierProfiles/{supplierProfileId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), JV = (e) => (e.client ?? t).put({
  url: "/api/v2/LogisticsService/SupplierProfiles/{supplierProfileId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), zV = (e) => (e.client ?? t).get({
  url: "/api/v2/LogisticsService/TruckDrivers",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), QV = (e) => (e.client ?? t).post({
  url: "/api/v2/LogisticsService/TruckDrivers",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), NV = (e) => (e.client ?? t).get({
  url: "/api/v2/LogisticsService/TruckDrivers/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), KV = (e) => (e.client ?? t).delete({
  url: "/api/v2/LogisticsService/TruckDrivers/{driverId}",
  ...e
}), YV = (e) => (e.client ?? t).get({
  url: "/api/v2/LogisticsService/TruckDrivers/{driverId}",
  ...e
}), ZV = (e) => (e.client ?? t).patch({
  url: "/api/v2/LogisticsService/TruckDrivers/{driverId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), XV = (e) => (e.client ?? t).put({
  url: "/api/v2/LogisticsService/TruckDrivers/{driverId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), pV = (e) => (e.client ?? t).post({
  url: "/api/v2/LogisticsService/TruckDrivers/{driverId}/Activate",
  ...e
}), oV = (e) => (e.client ?? t).post({
  url: "/api/v2/LogisticsService/TruckDrivers/{driverId}/Deactivate",
  ...e
}), e_ = (e) => (e.client ?? t).get({
  url: "/api/v2/LogisticsService/Trucks",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), r_ = (e) => (e.client ?? t).post({
  url: "/api/v2/LogisticsService/Trucks",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), a_ = (e) => (e.client ?? t).get({
  url: "/api/v2/LogisticsService/Trucks/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), t_ = (e) => (e.client ?? t).delete({
  url: "/api/v2/LogisticsService/Trucks/{truckId}",
  ...e
}), c_ = (e) => (e.client ?? t).get({
  url: "/api/v2/LogisticsService/Trucks/{truckId}",
  ...e
}), l_ = (e) => (e.client ?? t).patch({
  url: "/api/v2/LogisticsService/Trucks/{truckId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), n_ = (e) => (e.client ?? t).put({
  url: "/api/v2/LogisticsService/Trucks/{truckId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), u_ = (e) => (e.client ?? t).get({
  url: "/api/v2/LogisticsService/Trucks/{truckId}/Trips",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), i_ = (e) => (e.client ?? t).post({
  url: "/api/v2/LogisticsService/Trucks/{truckId}/Trips",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), s_ = (e) => (e.client ?? t).get({
  url: "/api/v2/LogisticsService/Trucks/{truckId}/Trips/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), d_ = (e) => (e.client ?? t).delete({
  url: "/api/v2/LogisticsService/Trucks/{truckId}/Trips/{tripId}",
  ...e
}), g_ = (e) => (e.client ?? t).patch({
  url: "/api/v2/LogisticsService/Trucks/{truckId}/Trips/{tripId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), v_ = (e) => (e.client ?? t).put({
  url: "/api/v2/LogisticsService/Trucks/{truckId}/Trips/{tripId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), h_ = (e) => (e.client ?? t).post({
  url: "/api/v2/LogisticsService/Trucks/{truckId}/Trips/{tripId}/Dispatch",
  ...e
}), m_ = (e) => (e.client ?? t).post({
  url: "/api/v2/LogisticsService/Trucks/{truckId}/Trips/{tripId}/Depart",
  ...e
}), C_ = (e) => (e.client ?? t).post({
  url: "/api/v2/LogisticsService/Trucks/{truckId}/Trips/{tripId}/Arrive",
  ...e
}), S_ = (e) => (e.client ?? t).post({
  url: "/api/v2/LogisticsService/Trucks/{truckId}/Trips/{tripId}/Deliver",
  ...e
}), y_ = (e) => (e.client ?? t).post({
  url: "/api/v2/LogisticsService/Trucks/{truckId}/Trips/{tripId}/Cancel",
  ...e
}), T_ = (e) => (e.client ?? t).get({
  url: "/api/v2/LogisticsService/Vessels",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), P_ = (e) => (e.client ?? t).post({
  url: "/api/v2/LogisticsService/Vessels",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), f_ = (e) => (e.client ?? t).get({
  url: "/api/v2/LogisticsService/Vessels/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), I_ = (e) => (e.client ?? t).delete({
  url: "/api/v2/LogisticsService/Vessels/{vesselId}",
  ...e
}), j_ = (e) => (e.client ?? t).get({
  url: "/api/v2/LogisticsService/Vessels/{vesselId}",
  ...e
}), A_ = (e) => (e.client ?? t).patch({
  url: "/api/v2/LogisticsService/Vessels/{vesselId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), G_ = (e) => (e.client ?? t).put({
  url: "/api/v2/LogisticsService/Vessels/{vesselId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), L_ = (e) => (e.client ?? t).get({
  url: "/api/v2/LogisticsService/Voyages",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), R_ = (e) => (e.client ?? t).post({
  url: "/api/v2/LogisticsService/Voyages",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), b_ = (e) => (e.client ?? t).get({
  url: "/api/v2/LogisticsService/Voyages/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), k_ = (e) => (e.client ?? t).delete({
  url: "/api/v2/LogisticsService/Voyages/{voyageId}",
  ...e
}), w_ = (e) => (e.client ?? t).get({
  url: "/api/v2/LogisticsService/Voyages/{voyageId}",
  ...e
}), M_ = (e) => (e.client ?? t).patch({
  url: "/api/v2/LogisticsService/Voyages/{voyageId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), E_ = (e) => (e.client ?? t).put({
  url: "/api/v2/LogisticsService/Voyages/{voyageId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), D_ = (e) => (e.client ?? t).post({
  url: "/api/v2/LogisticsService/Voyages/{voyageId}/Start",
  ...e
}), B_ = (e) => (e.client ?? t).post({
  url: "/api/v2/LogisticsService/Voyages/{voyageId}/Complete",
  ...e
}), $_ = (e) => (e.client ?? t).post({
  url: "/api/v2/LogisticsService/Voyages/{voyageId}/Cancel",
  ...e
}), x_ = (e) => (e.client ?? t).get({
  url: "/api/v2/LogisticsService/Voyages/{voyageId}/PortCalls",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), F_ = (e) => (e.client ?? t).post({
  url: "/api/v2/LogisticsService/Voyages/{voyageId}/PortCalls",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), U_ = (e) => (e.client ?? t).get({
  url: "/api/v2/LogisticsService/Voyages/{voyageId}/PortCalls/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), O_ = (e) => (e.client ?? t).delete({
  url: "/api/v2/LogisticsService/Voyages/{voyageId}/PortCalls/{portCallId}",
  ...e
}), W_ = (e) => (e.client ?? t).patch({
  url: "/api/v2/LogisticsService/Voyages/{voyageId}/PortCalls/{portCallId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), H_ = (e) => (e.client ?? t).put({
  url: "/api/v2/LogisticsService/Voyages/{voyageId}/PortCalls/{portCallId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), q_ = (e) => (e.client ?? t).get({
  url: "/api/v2/LogisticsService/Warehouses",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), V_ = (e) => (e.client ?? t).post({
  url: "/api/v2/LogisticsService/Warehouses",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), __ = (e) => (e.client ?? t).get({
  url: "/api/v2/LogisticsService/Warehouses/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), J_ = (e) => (e.client ?? t).delete({
  url: "/api/v2/LogisticsService/Warehouses/{warehouseId}",
  ...e
}), z_ = (e) => (e.client ?? t).get({
  url: "/api/v2/LogisticsService/Warehouses/{warehouseId}",
  ...e
}), Q_ = (e) => (e.client ?? t).patch({
  url: "/api/v2/LogisticsService/Warehouses/{warehouseId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), N_ = (e) => (e.client ?? t).put({
  url: "/api/v2/LogisticsService/Warehouses/{warehouseId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), YCe = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  airwayBillsAddAirwayBillLine: _W,
  airwayBillsCancelAirwayBill: qW,
  airwayBillsCreateAirwayBill: EW,
  airwayBillsDeleteAirwayBill: BW,
  airwayBillsGetAirwayBillById: $W,
  airwayBillsGetAirwayBillLines: VW,
  airwayBillsGetAirwayBillLinesCount: JW,
  airwayBillsGetAirwayBills: MW,
  airwayBillsGetAirwayBillsCount: DW,
  airwayBillsIssueAirwayBill: UW,
  airwayBillsMarkAirwayBillArrived: WW,
  airwayBillsMarkAirwayBillDelivered: HW,
  airwayBillsMarkAirwayBillInTransit: OW,
  airwayBillsPatchAirwayBill: xW,
  airwayBillsPatchAirwayBillLine: QW,
  airwayBillsRemoveAirwayBillLine: zW,
  airwayBillsUpdateAirwayBill: FW,
  airwayBillsUpdateAirwayBillLine: NW,
  deliveryNotesCreateDeliveryNote: YW,
  deliveryNotesDeleteDeliveryNote: XW,
  deliveryNotesGetDeliveryNoteById: pW,
  deliveryNotesGetDeliveryNotes: KW,
  deliveryNotesGetDeliveryNotesCount: ZW,
  deliveryNotesUpdateDeliveryNote: oW,
  itemPackingSlipsCreateItemPackingSlip: TH,
  itemPackingSlipsCreateItemPackingSlipEntry: LH,
  itemPackingSlipsDeleteItemPackingSlip: fH,
  itemPackingSlipsDeleteItemPackingSlipEntry: bH,
  itemPackingSlipsGetItemPackingSlipById: IH,
  itemPackingSlipsGetItemPackingSlipEntries: GH,
  itemPackingSlipsGetItemPackingSlipEntriesCount: RH,
  itemPackingSlipsGetItemPackingSlipEntryById: kH,
  itemPackingSlipsGetItemPackingSlips: yH,
  itemPackingSlipsGetItemPackingSlipsCount: PH,
  itemPackingSlipsPatchItemPackingSlip: jH,
  itemPackingSlipsPatchItemPackingSlipEntry: wH,
  itemPackingSlipsUpdateItemPackingSlip: AH,
  itemPackingSlipsUpdateItemPackingSlipEntry: MH,
  itemPickListsCreateItemPickList: DH,
  itemPickListsCreateItemPickListEntry: WH,
  itemPickListsDeleteItemPickList: $H,
  itemPickListsDeleteItemPickListEntry: qH,
  itemPickListsGetItemPickListById: xH,
  itemPickListsGetItemPickListEntries: OH,
  itemPickListsGetItemPickListEntriesCount: HH,
  itemPickListsGetItemPickListEntryById: VH,
  itemPickListsGetItemPickLists: EH,
  itemPickListsGetItemPickListsCount: BH,
  itemPickListsPatchItemPickList: FH,
  itemPickListsPatchItemPickListEntry: _H,
  itemPickListsUpdateItemPickList: UH,
  itemPickListsUpdateItemPickListEntry: JH,
  itemRestocksCreateItemRestock: QH,
  itemRestocksCreateItemRestockEntry: oH,
  itemRestocksDeleteItemRestock: KH,
  itemRestocksDeleteItemRestockEntry: rq,
  itemRestocksGetItemRestockById: YH,
  itemRestocksGetItemRestockEntries: pH,
  itemRestocksGetItemRestockEntriesCount: eq,
  itemRestocksGetItemRestockEntryById: aq,
  itemRestocksGetItemRestocks: zH,
  itemRestocksGetItemRestocksCount: NH,
  itemRestocksPatchItemRestock: ZH,
  itemRestocksPatchItemRestockEntry: tq,
  itemRestocksUpdateItemRestock: XH,
  itemRestocksUpdateItemRestockEntry: cq,
  itemRetainSamplesCreateItemRetainSample: nq,
  itemRetainSamplesDeleteItemRetainSample: iq,
  itemRetainSamplesGetItemRetainSampleById: sq,
  itemRetainSamplesGetItemRetainSamples: lq,
  itemRetainSamplesGetItemRetainSamplesCount: uq,
  itemRetainSamplesPatchItemRetainSample: dq,
  itemRetainSamplesUpdateItemRetainSample: gq,
  platformGetHealth: rH,
  platformGetHello: aH,
  platformGetManageInfo: gH,
  platformGetVersion: eH,
  platformMapIdentityApiConfirmEmail: nH,
  platformPostAccountLogout: mH,
  platformPostAccountManageDownloadPersonalData: SH,
  platformPostAccountManageLinkExternalLogin: CH,
  platformPostAccountPerformExternalLogin: hH,
  platformPostForgotPassword: iH,
  platformPostLogin: cH,
  platformPostManage2Fa: dH,
  platformPostManageInfo: vH,
  platformPostRefresh: lH,
  platformPostRegister: tH,
  platformPostResendConfirmationEmail: uH,
  platformPostResetPassword: sH,
  portsCreatePort: hq,
  portsDeletePort: Cq,
  portsGetPortById: Sq,
  portsGetPorts: vq,
  portsGetPortsCount: mq,
  portsPatchPort: yq,
  portsUpdatePort: Tq,
  proofsOfDeliveryAddProofOfDeliveryLine: Mq,
  proofsOfDeliveryAttachDeliveryNote: Oq,
  proofsOfDeliveryCreateProofOfDelivery: fq,
  proofsOfDeliveryDeleteProofOfDelivery: jq,
  proofsOfDeliveryDetachDeliveryNote: Uq,
  proofsOfDeliveryDisputeProofOfDelivery: bq,
  proofsOfDeliveryGetProofOfDeliveryById: Aq,
  proofsOfDeliveryGetProofOfDeliveryDeliveryNotes: xq,
  proofsOfDeliveryGetProofOfDeliveryDeliveryNotesCount: Fq,
  proofsOfDeliveryGetProofOfDeliveryLines: wq,
  proofsOfDeliveryGetProofOfDeliveryLinesCount: Eq,
  proofsOfDeliveryGetProofsOfDelivery: Pq,
  proofsOfDeliveryGetProofsOfDeliveryCount: Iq,
  proofsOfDeliveryPatchProofOfDelivery: Gq,
  proofsOfDeliveryPatchProofOfDeliveryLine: Bq,
  proofsOfDeliveryRejectProofOfDelivery: kq,
  proofsOfDeliveryRemoveProofOfDeliveryLine: Dq,
  proofsOfDeliverySignProofOfDelivery: Rq,
  proofsOfDeliveryUpdateProofOfDelivery: Lq,
  proofsOfDeliveryUpdateProofOfDeliveryLine: $q,
  railWaybillsAddRailWaybillLine: Xq,
  railWaybillsCancelRailWaybill: Yq,
  railWaybillsCreateRailWaybill: Hq,
  railWaybillsDeleteRailWaybill: Vq,
  railWaybillsGetRailWaybillById: _q,
  railWaybillsGetRailWaybillLines: Zq,
  railWaybillsGetRailWaybillLinesCount: pq,
  railWaybillsGetRailWaybills: Wq,
  railWaybillsGetRailWaybillsCount: qq,
  railWaybillsIssueRailWaybill: Qq,
  railWaybillsMarkRailWaybillDelivered: Kq,
  railWaybillsMarkRailWaybillInTransit: Nq,
  railWaybillsPatchRailWaybill: Jq,
  railWaybillsPatchRailWaybillLine: eV,
  railWaybillsRemoveRailWaybillLine: oq,
  railWaybillsUpdateRailWaybill: zq,
  railWaybillsUpdateRailWaybillLine: rV,
  roadWaybillsAddRoadWaybillLine: CV,
  roadWaybillsCancelRoadWaybill: hV,
  roadWaybillsCreateRoadWaybill: tV,
  roadWaybillsDeleteRoadWaybill: lV,
  roadWaybillsDisputeRoadWaybill: vV,
  roadWaybillsGetRoadWaybillById: nV,
  roadWaybillsGetRoadWaybillLines: mV,
  roadWaybillsGetRoadWaybillLinesCount: SV,
  roadWaybillsGetRoadWaybills: aV,
  roadWaybillsGetRoadWaybillsCount: cV,
  roadWaybillsIssueRoadWaybill: sV,
  roadWaybillsMarkRoadWaybillDelivered: gV,
  roadWaybillsMarkRoadWaybillInTransit: dV,
  roadWaybillsPatchRoadWaybill: uV,
  roadWaybillsPatchRoadWaybillLine: TV,
  roadWaybillsRemoveRoadWaybillLine: yV,
  roadWaybillsUpdateRoadWaybill: iV,
  roadWaybillsUpdateRoadWaybillLine: PV,
  seawayBillsAddSeawayBillLine: BV,
  seawayBillsCancelSeawayBill: EV,
  seawayBillsCreateSeawayBill: IV,
  seawayBillsDeleteSeawayBill: AV,
  seawayBillsGetSeawayBillById: GV,
  seawayBillsGetSeawayBillLines: DV,
  seawayBillsGetSeawayBillLinesCount: $V,
  seawayBillsGetSeawayBills: fV,
  seawayBillsGetSeawayBillsCount: jV,
  seawayBillsIssueSeawayBill: bV,
  seawayBillsMarkSeawayBillArrived: wV,
  seawayBillsMarkSeawayBillInTransit: kV,
  seawayBillsPatchSeawayBill: LV,
  seawayBillsPatchSeawayBillLine: FV,
  seawayBillsReleaseSeawayBill: MV,
  seawayBillsRemoveSeawayBillLine: xV,
  seawayBillsUpdateSeawayBill: RV,
  seawayBillsUpdateSeawayBillLine: UV,
  supplierProfilesCreateSupplierProfile: WV,
  supplierProfilesDeleteSupplierProfile: qV,
  supplierProfilesGetSupplierProfileById: VV,
  supplierProfilesGetSupplierProfiles: OV,
  supplierProfilesGetSupplierProfilesCount: HV,
  supplierProfilesPatchSupplierProfile: _V,
  supplierProfilesUpdateSupplierProfile: JV,
  truckDriversActivateTruckDriver: pV,
  truckDriversCreateTruckDriver: QV,
  truckDriversDeactivateTruckDriver: oV,
  truckDriversDeleteTruckDriver: KV,
  truckDriversGetTruckDriverById: YV,
  truckDriversGetTruckDrivers: zV,
  truckDriversGetTruckDriversCount: NV,
  truckDriversPatchTruckDriver: ZV,
  truckDriversUpdateTruckDriver: XV,
  trucksArriveTrip: C_,
  trucksCancelTrip: y_,
  trucksCreateTruck: r_,
  trucksCreateTruckTrip: i_,
  trucksDeleteTruck: t_,
  trucksDeleteTruckTrip: d_,
  trucksDeliverTrip: S_,
  trucksDepartTrip: m_,
  trucksDispatchTrip: h_,
  trucksGetTruckById: c_,
  trucksGetTruckTrips: u_,
  trucksGetTruckTripsCount: s_,
  trucksGetTrucks: e_,
  trucksGetTrucksCount: a_,
  trucksPatchTruck: l_,
  trucksPatchTruckTrip: g_,
  trucksUpdateTruck: n_,
  trucksUpdateTruckTrip: v_,
  vesselsCreateVessel: P_,
  vesselsDeleteVessel: I_,
  vesselsGetVesselById: j_,
  vesselsGetVessels: T_,
  vesselsGetVesselsCount: f_,
  vesselsPatchVessel: A_,
  vesselsUpdateVessel: G_,
  voyagesCancelVoyage: $_,
  voyagesCompleteVoyage: B_,
  voyagesCreateVoyage: R_,
  voyagesCreateVoyagePortCall: F_,
  voyagesDeleteVoyage: k_,
  voyagesDeleteVoyagePortCall: O_,
  voyagesGetVoyageById: w_,
  voyagesGetVoyagePortCalls: x_,
  voyagesGetVoyagePortCallsCount: U_,
  voyagesGetVoyages: L_,
  voyagesGetVoyagesCount: b_,
  voyagesPatchVoyage: M_,
  voyagesPatchVoyagePortCall: W_,
  voyagesStartVoyage: D_,
  voyagesUpdateVoyage: E_,
  voyagesUpdateVoyagePortCall: H_,
  warehousesCreateWarehouse: V_,
  warehousesDeleteWarehouse: J_,
  warehousesGetWarehouseById: z_,
  warehousesGetWarehouses: q_,
  warehousesGetWarehousesCount: __,
  warehousesPatchWarehouse: Q_,
  warehousesUpdateWarehouse: N_
}, Symbol.toStringTag, { value: "Module" })), O = x(F()), K_ = (e) => ((e == null ? void 0 : e.client) ?? O).get({
  url: "/version",
  ...e
}), Y_ = (e) => ((e == null ? void 0 : e.client) ?? O).get({
  url: "/health",
  ...e
}), Z_ = (e) => ((e == null ? void 0 : e.client) ?? O).get({
  url: "/hello",
  ...e
}), X_ = (e) => (e.client ?? O).post({
  url: "/register",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), p_ = (e) => (e.client ?? O).post({
  url: "/login",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), o_ = (e) => (e.client ?? O).post({
  url: "/refresh",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), eJ = (e) => (e.client ?? O).get({
  url: "/confirmEmail",
  ...e
}), rJ = (e) => (e.client ?? O).post({
  url: "/resendConfirmationEmail",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), aJ = (e) => (e.client ?? O).post({
  url: "/forgotPassword",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), tJ = (e) => (e.client ?? O).post({
  url: "/resetPassword",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), cJ = (e) => (e.client ?? O).post({
  url: "/manage/2fa",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), lJ = (e) => ((e == null ? void 0 : e.client) ?? O).get({
  url: "/manage/info",
  ...e
}), nJ = (e) => (e.client ?? O).post({
  url: "/manage/info",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), uJ = (e) => ((e == null ? void 0 : e.client) ?? O).post({
  ...u,
  url: "/Account/PerformExternalLogin",
  ...e,
  headers: {
    "Content-Type": null,
    ...e == null ? void 0 : e.headers
  }
}), iJ = (e) => ((e == null ? void 0 : e.client) ?? O).post({
  ...u,
  url: "/Account/Logout",
  ...e,
  headers: {
    "Content-Type": null,
    ...e == null ? void 0 : e.headers
  }
}), sJ = (e) => ((e == null ? void 0 : e.client) ?? O).post({
  ...u,
  url: "/Account/Manage/LinkExternalLogin",
  ...e,
  headers: {
    "Content-Type": null,
    ...e == null ? void 0 : e.headers
  }
}), dJ = (e) => ((e == null ? void 0 : e.client) ?? O).post({
  url: "/Account/Manage/DownloadPersonalData",
  ...e
}), gJ = (e) => (e.client ?? O).get({
  url: "/api/v2/ManufacturingService/ProductionPlans",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), vJ = (e) => (e.client ?? O).post({
  url: "/api/v2/ManufacturingService/ProductionPlans",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), hJ = (e) => (e.client ?? O).get({
  url: "/api/v2/ManufacturingService/ProductionPlans/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), mJ = (e) => (e.client ?? O).delete({
  url: "/api/v2/ManufacturingService/ProductionPlans/{id}",
  ...e
}), CJ = (e) => (e.client ?? O).get({
  url: "/api/v2/ManufacturingService/ProductionPlans/{id}",
  ...e
}), SJ = (e) => (e.client ?? O).patch({
  url: "/api/v2/ManufacturingService/ProductionPlans/{id}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), yJ = (e) => (e.client ?? O).put({
  url: "/api/v2/ManufacturingService/ProductionPlans/{id}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), TJ = (e) => (e.client ?? O).get({
  url: "/api/v2/ManufacturingService/WorkOrders",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), PJ = (e) => (e.client ?? O).post({
  url: "/api/v2/ManufacturingService/WorkOrders",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), fJ = (e) => (e.client ?? O).get({
  url: "/api/v2/ManufacturingService/WorkOrders/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), IJ = (e) => (e.client ?? O).delete({
  url: "/api/v2/ManufacturingService/WorkOrders/{id}",
  ...e
}), jJ = (e) => (e.client ?? O).get({
  url: "/api/v2/ManufacturingService/WorkOrders/{id}",
  ...e
}), AJ = (e) => (e.client ?? O).patch({
  url: "/api/v2/ManufacturingService/WorkOrders/{id}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), GJ = (e) => (e.client ?? O).put({
  url: "/api/v2/ManufacturingService/WorkOrders/{id}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), LJ = (e) => (e.client ?? O).get({
  url: "/api/v2/ManufacturingService/WorkOrderTypes",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), RJ = (e) => (e.client ?? O).post({
  url: "/api/v2/ManufacturingService/WorkOrderTypes",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), bJ = (e) => (e.client ?? O).get({
  url: "/api/v2/ManufacturingService/WorkOrderTypes/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), kJ = (e) => (e.client ?? O).delete({
  url: "/api/v2/ManufacturingService/WorkOrderTypes/{id}",
  ...e
}), wJ = (e) => (e.client ?? O).get({
  url: "/api/v2/ManufacturingService/WorkOrderTypes/{id}",
  ...e
}), MJ = (e) => (e.client ?? O).patch({
  url: "/api/v2/ManufacturingService/WorkOrderTypes/{id}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), EJ = (e) => (e.client ?? O).put({
  url: "/api/v2/ManufacturingService/WorkOrderTypes/{id}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), DJ = (e) => (e.client ?? O).get({
  url: "/api/v2/ManufacturingService/Workstations",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), BJ = (e) => (e.client ?? O).post({
  url: "/api/v2/ManufacturingService/Workstations",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), $J = (e) => (e.client ?? O).get({
  url: "/api/v2/ManufacturingService/Workstations/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), xJ = (e) => (e.client ?? O).delete({
  url: "/api/v2/ManufacturingService/Workstations/{id}",
  ...e
}), FJ = (e) => (e.client ?? O).get({
  url: "/api/v2/ManufacturingService/Workstations/{id}",
  ...e
}), UJ = (e) => (e.client ?? O).patch({
  url: "/api/v2/ManufacturingService/Workstations/{id}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), OJ = (e) => (e.client ?? O).put({
  url: "/api/v2/ManufacturingService/Workstations/{id}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), ZCe = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  platformGetHealth: Y_,
  platformGetHello: Z_,
  platformGetManageInfo: lJ,
  platformGetVersion: K_,
  platformMapIdentityApiConfirmEmail: eJ,
  platformPostAccountLogout: iJ,
  platformPostAccountManageDownloadPersonalData: dJ,
  platformPostAccountManageLinkExternalLogin: sJ,
  platformPostAccountPerformExternalLogin: uJ,
  platformPostForgotPassword: aJ,
  platformPostLogin: p_,
  platformPostManage2Fa: cJ,
  platformPostManageInfo: nJ,
  platformPostRefresh: o_,
  platformPostRegister: X_,
  platformPostResendConfirmationEmail: rJ,
  platformPostResetPassword: tJ,
  productionPlansCreateProductionPlan: vJ,
  productionPlansDeleteProductionPlan: mJ,
  productionPlansGetProductionPlanById: CJ,
  productionPlansGetProductionPlans: gJ,
  productionPlansGetProductionPlansCount: hJ,
  productionPlansPatchProductionPlan: SJ,
  productionPlansUpdateProductionPlan: yJ,
  workOrderTypesCreateWorkOrderType: RJ,
  workOrderTypesDeleteWorkOrderType: kJ,
  workOrderTypesGetWorkOrderTypeById: wJ,
  workOrderTypesGetWorkOrderTypes: LJ,
  workOrderTypesGetWorkOrderTypesCount: bJ,
  workOrderTypesPatchWorkOrderType: MJ,
  workOrderTypesUpdateWorkOrderType: EJ,
  workOrdersCreateWorkOrder: PJ,
  workOrdersDeleteWorkOrder: IJ,
  workOrdersGetWorkOrderById: jJ,
  workOrdersGetWorkOrders: TJ,
  workOrdersGetWorkOrdersCount: fJ,
  workOrdersPatchWorkOrder: AJ,
  workOrdersUpdateWorkOrder: GJ,
  workstationsCreateWorkstation: BJ,
  workstationsDeleteWorkstation: xJ,
  workstationsGetWorkstationById: FJ,
  workstationsGetWorkstations: DJ,
  workstationsGetWorkstationsCount: $J,
  workstationsPatchWorkstation: UJ,
  workstationsUpdateWorkstation: OJ
}, Symbol.toStringTag, { value: "Module" })), v = x(F()), WJ = (e) => (e.client ?? v).get({
  url: "/api/v2/MarketingService/BannerCreatives/Public/{bannerCreativeId}/Click",
  ...e
}), HJ = (e) => (e.client ?? v).get({
  url: "/api/v2/MarketingService/BannerPlacementAssignments",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), qJ = (e) => (e.client ?? v).post({
  url: "/api/v2/MarketingService/BannerPlacementAssignments",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), VJ = (e) => (e.client ?? v).get({
  url: "/api/v2/MarketingService/BannerPlacementAssignments/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), _J = (e) => (e.client ?? v).delete({
  url: "/api/v2/MarketingService/BannerPlacementAssignments/{bannerPlacementAssignmentId}",
  ...e
}), JJ = (e) => (e.client ?? v).get({
  url: "/api/v2/MarketingService/BannerPlacementAssignments/{bannerPlacementAssignmentId}",
  ...e
}), zJ = (e) => (e.client ?? v).put({
  url: "/api/v2/MarketingService/BannerPlacementAssignments/{bannerPlacementAssignmentId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), QJ = (e) => (e.client ?? v).get({
  url: "/api/v2/MarketingService/BannerPlacementKeys",
  ...e
}), NJ = (e) => (e.client ?? v).get({
  url: "/api/v2/MarketingService/BannerPlacements/Public/{placementKey}",
  ...e
}), KJ = (e) => (e.client ?? v).get({
  url: "/api/v2/MarketingService/BannerSets",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), YJ = (e) => (e.client ?? v).post({
  url: "/api/v2/MarketingService/BannerSets",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), ZJ = (e) => (e.client ?? v).get({
  url: "/api/v2/MarketingService/BannerSets/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), XJ = (e) => (e.client ?? v).delete({
  url: "/api/v2/MarketingService/BannerSets/{bannerSetId}",
  ...e
}), pJ = (e) => (e.client ?? v).get({
  url: "/api/v2/MarketingService/BannerSets/{bannerSetId}",
  ...e
}), oJ = (e) => (e.client ?? v).put({
  url: "/api/v2/MarketingService/BannerSets/{bannerSetId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), ez = (e) => (e.client ?? v).get({
  url: "/api/v2/MarketingService/BannerSets/{bannerSetId}/Performance",
  ...e
}), rz = (e) => (e.client ?? v).get({
  url: "/api/v2/MarketingService/BannerSets/{bannerSetId}/Creatives",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), az = (e) => (e.client ?? v).post({
  url: "/api/v2/MarketingService/BannerSets/{bannerSetId}/Creatives",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), tz = (e) => (e.client ?? v).get({
  url: "/api/v2/MarketingService/BannerSets/{bannerSetId}/Creatives/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), cz = (e) => (e.client ?? v).delete({
  url: "/api/v2/MarketingService/BannerSets/{bannerSetId}/Creatives/{bannerCreativeId}",
  ...e
}), lz = (e) => (e.client ?? v).get({
  url: "/api/v2/MarketingService/BannerSets/{bannerSetId}/Creatives/{bannerCreativeId}",
  ...e
}), nz = (e) => (e.client ?? v).put({
  url: "/api/v2/MarketingService/BannerSets/{bannerSetId}/Creatives/{bannerCreativeId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), uz = (e) => (e.client ?? v).get({
  url: "/api/v2/MarketingService/EmailGroups",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), iz = (e) => (e.client ?? v).post({
  url: "/api/v2/MarketingService/EmailGroups",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), sz = (e) => (e.client ?? v).get({
  url: "/api/v2/MarketingService/EmailGroups/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), dz = (e) => (e.client ?? v).delete({
  url: "/api/v2/MarketingService/EmailGroups/{emailgroupId}",
  ...e
}), gz = (e) => (e.client ?? v).get({
  url: "/api/v2/MarketingService/EmailGroups/{emailgroupId}",
  ...e
}), vz = (e) => (e.client ?? v).patch({
  url: "/api/v2/MarketingService/EmailGroups/{emailgroupId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), hz = (e) => (e.client ?? v).put({
  url: "/api/v2/MarketingService/EmailGroups/{emailgroupId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), mz = (e) => (e.client ?? v).get({
  url: "/api/v2/MarketingService/EmailSignatures",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Cz = (e) => (e.client ?? v).post({
  url: "/api/v2/MarketingService/EmailSignatures",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Sz = (e) => (e.client ?? v).get({
  url: "/api/v2/MarketingService/EmailSignatures/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), yz = (e) => (e.client ?? v).delete({
  url: "/api/v2/MarketingService/EmailSignatures/{emailsignatureId}",
  ...e
}), Tz = (e) => (e.client ?? v).get({
  url: "/api/v2/MarketingService/EmailSignatures/{emailsignatureId}",
  ...e
}), Pz = (e) => (e.client ?? v).patch({
  url: "/api/v2/MarketingService/EmailSignatures/{emailsignatureId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), fz = (e) => (e.client ?? v).put({
  url: "/api/v2/MarketingService/EmailSignatures/{emailsignatureId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Iz = (e) => (e.client ?? v).get({
  url: "/api/v2/MarketingService/EmailTemplates",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), jz = (e) => (e.client ?? v).post({
  url: "/api/v2/MarketingService/EmailTemplates",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Az = (e) => (e.client ?? v).get({
  url: "/api/v2/MarketingService/EmailTemplates/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Gz = (e) => (e.client ?? v).delete({
  url: "/api/v2/MarketingService/EmailTemplates/{emailTemplateId}",
  ...e
}), Lz = (e) => (e.client ?? v).get({
  url: "/api/v2/MarketingService/EmailTemplates/{emailTemplateId}",
  ...e
}), Rz = (e) => (e.client ?? v).patch({
  url: "/api/v2/MarketingService/EmailTemplates/{emailTemplateId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), bz = (e) => (e.client ?? v).put({
  url: "/api/v2/MarketingService/EmailTemplates/{emailTemplateId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), kz = (e) => ((e == null ? void 0 : e.client) ?? v).get({
  url: "/version",
  ...e
}), wz = (e) => ((e == null ? void 0 : e.client) ?? v).get({
  url: "/health",
  ...e
}), Mz = (e) => ((e == null ? void 0 : e.client) ?? v).get({
  url: "/hello",
  ...e
}), Ez = (e) => (e.client ?? v).post({
  url: "/register",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Dz = (e) => (e.client ?? v).post({
  url: "/login",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Bz = (e) => (e.client ?? v).post({
  url: "/refresh",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), $z = (e) => (e.client ?? v).get({
  url: "/confirmEmail",
  ...e
}), xz = (e) => (e.client ?? v).post({
  url: "/resendConfirmationEmail",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Fz = (e) => (e.client ?? v).post({
  url: "/forgotPassword",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Uz = (e) => (e.client ?? v).post({
  url: "/resetPassword",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Oz = (e) => (e.client ?? v).post({
  url: "/manage/2fa",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Wz = (e) => ((e == null ? void 0 : e.client) ?? v).get({
  url: "/manage/info",
  ...e
}), Hz = (e) => (e.client ?? v).post({
  url: "/manage/info",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), qz = (e) => ((e == null ? void 0 : e.client) ?? v).post({
  ...u,
  url: "/Account/PerformExternalLogin",
  ...e,
  headers: {
    "Content-Type": null,
    ...e == null ? void 0 : e.headers
  }
}), Vz = (e) => ((e == null ? void 0 : e.client) ?? v).post({
  ...u,
  url: "/Account/Logout",
  ...e,
  headers: {
    "Content-Type": null,
    ...e == null ? void 0 : e.headers
  }
}), _z = (e) => ((e == null ? void 0 : e.client) ?? v).post({
  ...u,
  url: "/Account/Manage/LinkExternalLogin",
  ...e,
  headers: {
    "Content-Type": null,
    ...e == null ? void 0 : e.headers
  }
}), Jz = (e) => ((e == null ? void 0 : e.client) ?? v).post({
  url: "/Account/Manage/DownloadPersonalData",
  ...e
}), zz = (e) => (e.client ?? v).get({
  url: "/api/v2/MarketingService/MarketingAreas",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Qz = (e) => (e.client ?? v).post({
  url: "/api/v2/MarketingService/MarketingAreas",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Nz = (e) => (e.client ?? v).get({
  url: "/api/v2/MarketingService/MarketingAreas/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Kz = (e) => (e.client ?? v).delete({
  url: "/api/v2/MarketingService/MarketingAreas/{marketingAreaId}",
  ...e
}), Yz = (e) => (e.client ?? v).get({
  url: "/api/v2/MarketingService/MarketingAreas/{marketingAreaId}",
  ...e
}), Zz = (e) => (e.client ?? v).patch({
  url: "/api/v2/MarketingService/MarketingAreas/{marketingAreaId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Xz = (e) => (e.client ?? v).put({
  url: "/api/v2/MarketingService/MarketingAreas/{marketingAreaId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), pz = (e) => (e.client ?? v).get({
  url: "/api/v2/MarketingService/MarketingCampaigns",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), oz = (e) => (e.client ?? v).post({
  url: "/api/v2/MarketingService/MarketingCampaigns",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), eQ = (e) => (e.client ?? v).get({
  url: "/api/v2/MarketingService/MarketingCampaigns/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), rQ = (e) => (e.client ?? v).delete({
  url: "/api/v2/MarketingService/MarketingCampaigns/{marketingcampaignId}",
  ...e
}), aQ = (e) => (e.client ?? v).get({
  url: "/api/v2/MarketingService/MarketingCampaigns/{marketingcampaignId}",
  ...e
}), tQ = (e) => (e.client ?? v).patch({
  url: "/api/v2/MarketingService/MarketingCampaigns/{marketingcampaignId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), cQ = (e) => (e.client ?? v).put({
  url: "/api/v2/MarketingService/MarketingCampaigns/{marketingcampaignId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), lQ = (e) => (e.client ?? v).get({
  url: "/api/v2/MarketingService/MarketingLeads",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), nQ = (e) => (e.client ?? v).post({
  url: "/api/v2/MarketingService/MarketingLeads",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), uQ = (e) => (e.client ?? v).get({
  url: "/api/v2/MarketingService/MarketingLeads/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), iQ = (e) => (e.client ?? v).delete({
  url: "/api/v2/MarketingService/MarketingLeads/{marketingLeadId}",
  ...e
}), sQ = (e) => (e.client ?? v).get({
  url: "/api/v2/MarketingService/MarketingLeads/{marketingLeadId}",
  ...e
}), dQ = (e) => (e.client ?? v).patch({
  url: "/api/v2/MarketingService/MarketingLeads/{marketingLeadId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), gQ = (e) => (e.client ?? v).put({
  url: "/api/v2/MarketingService/MarketingLeads/{marketingLeadId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), vQ = (e) => (e.client ?? v).get({
  url: "/api/v2/MarketingService/MarketingLists",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), hQ = (e) => (e.client ?? v).post({
  url: "/api/v2/MarketingService/MarketingLists",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), mQ = (e) => (e.client ?? v).get({
  url: "/api/v2/MarketingService/MarketingLists/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), CQ = (e) => (e.client ?? v).delete({
  url: "/api/v2/MarketingService/MarketingLists/{marketinglistId}",
  ...e
}), SQ = (e) => (e.client ?? v).get({
  url: "/api/v2/MarketingService/MarketingLists/{marketinglistId}",
  ...e
}), yQ = (e) => (e.client ?? v).patch({
  url: "/api/v2/MarketingService/MarketingLists/{marketinglistId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), TQ = (e) => (e.client ?? v).put({
  url: "/api/v2/MarketingService/MarketingLists/{marketinglistId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), PQ = (e) => (e.client ?? v).get({
  url: "/api/v2/MarketingService/Newsletters",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), fQ = (e) => (e.client ?? v).post({
  url: "/api/v2/MarketingService/Newsletters",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), IQ = (e) => (e.client ?? v).get({
  url: "/api/v2/MarketingService/Newsletters/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), jQ = (e) => (e.client ?? v).delete({
  url: "/api/v2/MarketingService/Newsletters/{newsletterId}",
  ...e
}), AQ = (e) => (e.client ?? v).get({
  url: "/api/v2/MarketingService/Newsletters/{newsletterId}",
  ...e
}), GQ = (e) => (e.client ?? v).patch({
  url: "/api/v2/MarketingService/Newsletters/{newsletterId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), LQ = (e) => (e.client ?? v).put({
  url: "/api/v2/MarketingService/Newsletters/{newsletterId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), RQ = (e) => (e.client ?? v).get({
  url: "/api/v2/MarketingService/NewsletterSubscriptions",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), bQ = (e) => (e.client ?? v).post({
  url: "/api/v2/MarketingService/NewsletterSubscriptions",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), kQ = (e) => (e.client ?? v).get({
  url: "/api/v2/MarketingService/NewsletterSubscriptions/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), wQ = (e) => (e.client ?? v).delete({
  url: "/api/v2/MarketingService/NewsletterSubscriptions/{newsletterSubscriptionId}",
  ...e
}), MQ = (e) => (e.client ?? v).get({
  url: "/api/v2/MarketingService/NewsletterSubscriptions/{newsletterSubscriptionId}",
  ...e
}), EQ = (e) => (e.client ?? v).put({
  url: "/api/v2/MarketingService/NewsletterSubscriptions/{newsletterSubscriptionId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), DQ = (e) => (e.client ?? v).get({
  url: "/api/v2/MarketingService/SocialMediaPosts",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), BQ = (e) => (e.client ?? v).post({
  url: "/api/v2/MarketingService/SocialMediaPosts",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), $Q = (e) => (e.client ?? v).get({
  url: "/api/v2/MarketingService/SocialMediaPosts/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), xQ = (e) => (e.client ?? v).delete({
  url: "/api/v2/MarketingService/SocialMediaPosts/{socialmediapostId}",
  ...e
}), FQ = (e) => (e.client ?? v).get({
  url: "/api/v2/MarketingService/SocialMediaPosts/{socialmediapostId}",
  ...e
}), UQ = (e) => (e.client ?? v).patch({
  url: "/api/v2/MarketingService/SocialMediaPosts/{socialmediapostId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), OQ = (e) => (e.client ?? v).put({
  url: "/api/v2/MarketingService/SocialMediaPosts/{socialmediapostId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), WQ = (e) => (e.client ?? v).get({
  url: "/api/v2/MarketingService/SocialPostBuckets",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), HQ = (e) => (e.client ?? v).post({
  url: "/api/v2/MarketingService/SocialPostBuckets",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), qQ = (e) => (e.client ?? v).get({
  url: "/api/v2/MarketingService/SocialPostBuckets/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), VQ = (e) => (e.client ?? v).delete({
  url: "/api/v2/MarketingService/SocialPostBuckets/{socialpostbucketId}",
  ...e
}), _Q = (e) => (e.client ?? v).get({
  url: "/api/v2/MarketingService/SocialPostBuckets/{socialpostbucketId}",
  ...e
}), JQ = (e) => (e.client ?? v).patch({
  url: "/api/v2/MarketingService/SocialPostBuckets/{socialpostbucketId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), zQ = (e) => (e.client ?? v).put({
  url: "/api/v2/MarketingService/SocialPostBuckets/{socialpostbucketId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), QQ = (e) => (e.client ?? v).get({
  url: "/api/v2/MarketingService/TrackingPixels/{pixelId}",
  ...e
}), XCe = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  bannerCreativesGetPublicBannerClick: WJ,
  bannerPlacementAssignmentsCreateBannerPlacementAssignment: qJ,
  bannerPlacementAssignmentsDeleteBannerPlacementAssignment: _J,
  bannerPlacementAssignmentsGetBannerPlacementAssignmentById: JJ,
  bannerPlacementAssignmentsGetBannerPlacementAssignments: HJ,
  bannerPlacementAssignmentsGetBannerPlacementAssignmentsCount: VJ,
  bannerPlacementAssignmentsUpdateBannerPlacementAssignment: zJ,
  bannerPlacementKeysGetBannerPlacementKeys: QJ,
  bannerPlacementsGetPublicBannerPlacement: NJ,
  bannerSetsCreateBannerCreative: az,
  bannerSetsCreateBannerSet: YJ,
  bannerSetsDeleteBannerCreative: cz,
  bannerSetsDeleteBannerSet: XJ,
  bannerSetsGetBannerCreativeById: lz,
  bannerSetsGetBannerCreatives: rz,
  bannerSetsGetBannerCreativesCount: tz,
  bannerSetsGetBannerSetById: pJ,
  bannerSetsGetBannerSetPerformance: ez,
  bannerSetsGetBannerSets: KJ,
  bannerSetsGetBannerSetsCount: ZJ,
  bannerSetsUpdateBannerCreative: nz,
  bannerSetsUpdateBannerSet: oJ,
  emailGroupsCreateEmailGroup: iz,
  emailGroupsDeleteEmailGroup: dz,
  emailGroupsGetEmailGroupDetails: gz,
  emailGroupsGetEmailGroupsCount: sz,
  emailGroupsGetEmailGroupsOData: uz,
  emailGroupsPatchEmailGroup: vz,
  emailGroupsUpdateEmailGroup: hz,
  emailSignaturesCreateEmailSignature: Cz,
  emailSignaturesDeleteEmailSignature: yz,
  emailSignaturesGetEmailSignatureDetails: Tz,
  emailSignaturesGetEmailSignaturesCount: Sz,
  emailSignaturesGetEmailSignaturesOData: mz,
  emailSignaturesPatchEmailSignature: Pz,
  emailSignaturesUpdateEmailSignature: fz,
  emailTemplatesCreateEmailTemplate: jz,
  emailTemplatesDeleteEmailTemplate: Gz,
  emailTemplatesGetEmailTemplateDetails: Lz,
  emailTemplatesGetEmailTemplatesCount: Az,
  emailTemplatesGetEmailTemplatesOData: Iz,
  emailTemplatesPatchEmailTemplate: Rz,
  emailTemplatesUpdateEmailTemplate: bz,
  marketingAreasCreateMarketingArea: Qz,
  marketingAreasDeleteMarketingArea: Kz,
  marketingAreasGetMarketingAreaById: Yz,
  marketingAreasGetMarketingAreas: zz,
  marketingAreasGetMarketingAreasCount: Nz,
  marketingAreasPatchMarketingArea: Zz,
  marketingAreasUpdateMarketingArea: Xz,
  marketingCampaignsCreateMarketingCampaign: oz,
  marketingCampaignsDeleteMarketingCampaign: rQ,
  marketingCampaignsGetMarketingCampaignDetails: aQ,
  marketingCampaignsGetMarketingCampaignOData: pz,
  marketingCampaignsGetMarketingCampaignsCount: eQ,
  marketingCampaignsPatchMarketingCampaign: tQ,
  marketingCampaignsUpdateMarketingCampaign: cQ,
  marketingLeadsCreateMarketingLead: nQ,
  marketingLeadsDeleteMarketingLead: iQ,
  marketingLeadsGetMarketingLeadDetails: sQ,
  marketingLeadsGetMarketingLeadsCount: uQ,
  marketingLeadsGetMarketingLeadsOData: lQ,
  marketingLeadsPatchMarketingLead: dQ,
  marketingLeadsUpdateMarketingLead: gQ,
  marketingListsCreateMarketingList: hQ,
  marketingListsDeleteMarketingList: CQ,
  marketingListsGetMarketingListDetails: SQ,
  marketingListsGetMarketingListOData: vQ,
  marketingListsGetMarketingListsCount: mQ,
  marketingListsPatchMarketingList: yQ,
  marketingListsUpdateMarketingList: TQ,
  newsletterSubscriptionsCreateNewsletterSubscription: bQ,
  newsletterSubscriptionsDeleteNewsletterSubscription: wQ,
  newsletterSubscriptionsGetNewsletterSubscriptionById: MQ,
  newsletterSubscriptionsGetNewsletterSubscriptions: RQ,
  newsletterSubscriptionsGetNewsletterSubscriptionsCount: kQ,
  newsletterSubscriptionsUpdateNewsletterSubscription: EQ,
  newslettersCreateNewsletter: fQ,
  newslettersDeleteNewsletter: jQ,
  newslettersGetNewsletterDetails: AQ,
  newslettersGetNewsletterOData: PQ,
  newslettersGetNewslettersCount: IQ,
  newslettersPatchNewsletter: GQ,
  newslettersUpdateNewsletter: LQ,
  platformGetHealth: wz,
  platformGetHello: Mz,
  platformGetManageInfo: Wz,
  platformGetVersion: kz,
  platformMapIdentityApiConfirmEmail: $z,
  platformPostAccountLogout: Vz,
  platformPostAccountManageDownloadPersonalData: Jz,
  platformPostAccountManageLinkExternalLogin: _z,
  platformPostAccountPerformExternalLogin: qz,
  platformPostForgotPassword: Fz,
  platformPostLogin: Dz,
  platformPostManage2Fa: Oz,
  platformPostManageInfo: Hz,
  platformPostRefresh: Bz,
  platformPostRegister: Ez,
  platformPostResendConfirmationEmail: xz,
  platformPostResetPassword: Uz,
  socialMediaPostsCreateSocialMediaPost: BQ,
  socialMediaPostsDeleteSocialMediaPost: xQ,
  socialMediaPostsGetSocialMediaPostDetails: FQ,
  socialMediaPostsGetSocialMediaPostsCount: $Q,
  socialMediaPostsGetSocialMediaPostsOData: DQ,
  socialMediaPostsPatchSocialMediaPost: UQ,
  socialMediaPostsUpdateSocialMediaPost: OQ,
  socialPostBucketsCreateSocialPostBucket: HQ,
  socialPostBucketsDeleteSocialPostBucket: VQ,
  socialPostBucketsGetSocialPostBucketDetails: _Q,
  socialPostBucketsGetSocialPostBucketsCount: qQ,
  socialPostBucketsGetSocialPostBucketsOData: WQ,
  socialPostBucketsPatchSocialPostBucket: JQ,
  socialPostBucketsUpdateSocialPostBucket: zQ,
  trackingPixelsGetTrackingPixel: QQ
}, Symbol.toStringTag, { value: "Module" })), ce = x(F()), NQ = (e) => ((e == null ? void 0 : e.client) ?? ce).get({
  url: "/version",
  ...e
}), KQ = (e) => ((e == null ? void 0 : e.client) ?? ce).get({
  url: "/health",
  ...e
}), YQ = (e) => ((e == null ? void 0 : e.client) ?? ce).get({
  url: "/hello",
  ...e
}), ZQ = (e) => (e.client ?? ce).post({
  url: "/register",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), XQ = (e) => (e.client ?? ce).post({
  url: "/login",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), pQ = (e) => (e.client ?? ce).post({
  url: "/refresh",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), oQ = (e) => (e.client ?? ce).get({
  url: "/confirmEmail",
  ...e
}), eN = (e) => (e.client ?? ce).post({
  url: "/resendConfirmationEmail",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), rN = (e) => (e.client ?? ce).post({
  url: "/forgotPassword",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), aN = (e) => (e.client ?? ce).post({
  url: "/resetPassword",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), tN = (e) => (e.client ?? ce).post({
  url: "/manage/2fa",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), cN = (e) => ((e == null ? void 0 : e.client) ?? ce).get({
  url: "/manage/info",
  ...e
}), lN = (e) => (e.client ?? ce).post({
  url: "/manage/info",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), nN = (e) => ((e == null ? void 0 : e.client) ?? ce).post({
  ...u,
  url: "/Account/PerformExternalLogin",
  ...e,
  headers: {
    "Content-Type": null,
    ...e == null ? void 0 : e.headers
  }
}), uN = (e) => ((e == null ? void 0 : e.client) ?? ce).post({
  ...u,
  url: "/Account/Logout",
  ...e,
  headers: {
    "Content-Type": null,
    ...e == null ? void 0 : e.headers
  }
}), iN = (e) => ((e == null ? void 0 : e.client) ?? ce).post({
  ...u,
  url: "/Account/Manage/LinkExternalLogin",
  ...e,
  headers: {
    "Content-Type": null,
    ...e == null ? void 0 : e.headers
  }
}), sN = (e) => ((e == null ? void 0 : e.client) ?? ce).post({
  url: "/Account/Manage/DownloadPersonalData",
  ...e
}), pCe = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  platformGetHealth: KQ,
  platformGetHello: YQ,
  platformGetManageInfo: cN,
  platformGetVersion: NQ,
  platformMapIdentityApiConfirmEmail: oQ,
  platformPostAccountLogout: uN,
  platformPostAccountManageDownloadPersonalData: sN,
  platformPostAccountManageLinkExternalLogin: iN,
  platformPostAccountPerformExternalLogin: nN,
  platformPostForgotPassword: rN,
  platformPostLogin: XQ,
  platformPostManage2Fa: tN,
  platformPostManageInfo: lN,
  platformPostRefresh: pQ,
  platformPostRegister: ZQ,
  platformPostResendConfirmationEmail: eN,
  platformPostResetPassword: aN
}, Symbol.toStringTag, { value: "Module" })), W = x(F()), dN = (e) => ((e == null ? void 0 : e.client) ?? W).get({
  url: "/version",
  ...e
}), gN = (e) => ((e == null ? void 0 : e.client) ?? W).get({
  url: "/health",
  ...e
}), vN = (e) => ((e == null ? void 0 : e.client) ?? W).get({
  url: "/hello",
  ...e
}), hN = (e) => (e.client ?? W).post({
  url: "/register",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), mN = (e) => (e.client ?? W).post({
  url: "/login",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), CN = (e) => (e.client ?? W).post({
  url: "/refresh",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), SN = (e) => (e.client ?? W).get({
  url: "/confirmEmail",
  ...e
}), yN = (e) => (e.client ?? W).post({
  url: "/resendConfirmationEmail",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), TN = (e) => (e.client ?? W).post({
  url: "/forgotPassword",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), PN = (e) => (e.client ?? W).post({
  url: "/resetPassword",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), fN = (e) => (e.client ?? W).post({
  url: "/manage/2fa",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), IN = (e) => ((e == null ? void 0 : e.client) ?? W).get({
  url: "/manage/info",
  ...e
}), jN = (e) => (e.client ?? W).post({
  url: "/manage/info",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), AN = (e) => ((e == null ? void 0 : e.client) ?? W).post({
  ...u,
  url: "/Account/PerformExternalLogin",
  ...e,
  headers: {
    "Content-Type": null,
    ...e == null ? void 0 : e.headers
  }
}), GN = (e) => ((e == null ? void 0 : e.client) ?? W).post({
  ...u,
  url: "/Account/Logout",
  ...e,
  headers: {
    "Content-Type": null,
    ...e == null ? void 0 : e.headers
  }
}), LN = (e) => ((e == null ? void 0 : e.client) ?? W).post({
  ...u,
  url: "/Account/Manage/LinkExternalLogin",
  ...e,
  headers: {
    "Content-Type": null,
    ...e == null ? void 0 : e.headers
  }
}), RN = (e) => ((e == null ? void 0 : e.client) ?? W).post({
  url: "/Account/Manage/DownloadPersonalData",
  ...e
}), bN = (e) => (e.client ?? W).post({
  url: "/api/v2/OrdersService/Orders/SubmitCart",
  ...e
}), kN = (e) => (e.client ?? W).get({
  url: "/api/v2/OrdersService/Orders",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), wN = (e) => (e.client ?? W).post({
  url: "/api/v2/OrdersService/Orders",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), MN = (e) => (e.client ?? W).get({
  url: "/api/v2/OrdersService/Orders/Extended",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), EN = (e) => (e.client ?? W).get({
  url: "/api/v2/OrdersService/Orders/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), DN = (e) => (e.client ?? W).get({
  url: "/api/v2/OrdersService/Orders/Received",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), BN = (e) => (e.client ?? W).get({
  url: "/api/v2/OrdersService/Orders/Received/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), $N = (e) => (e.client ?? W).get({
  url: "/api/v2/OrdersService/Orders/Received/{orderId}",
  ...e
}), xN = (e) => ((e == null ? void 0 : e.client) ?? W).get({
  url: "/api/v2/OrdersService/Orders/Me/Received",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), FN = (e) => ((e == null ? void 0 : e.client) ?? W).get({
  url: "/api/v2/OrdersService/Orders/Me/Received/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), UN = (e) => (e.client ?? W).get({
  url: "/api/v2/OrdersService/Orders/Me/Received/{orderId}",
  ...e
}), ON = (e) => (e.client ?? W).get({
  url: "/api/v2/OrdersService/Orders/Received/{orderId}/Lines",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), WN = (e) => (e.client ?? W).get({
  url: "/api/v2/OrdersService/Orders/Me/Received/{orderId}/Lines",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), HN = (e) => (e.client ?? W).delete({
  url: "/api/v2/OrdersService/Orders/{orderId}",
  ...e
}), qN = (e) => (e.client ?? W).get({
  url: "/api/v2/OrdersService/Orders/{orderId}",
  ...e
}), VN = (e) => (e.client ?? W).patch({
  url: "/api/v2/OrdersService/Orders/{orderId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), _N = (e) => (e.client ?? W).put({
  url: "/api/v2/OrdersService/Orders/{orderId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), JN = (e) => (e.client ?? W).put({
  url: "/api/v2/OrdersService/Orders/{orderId}/Calculate",
  ...e
}), zN = (e) => (e.client ?? W).get({
  url: "/api/v2/OrdersService/Orders/{orderId}/Lines",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), QN = (e) => (e.client ?? W).post({
  url: "/api/v2/OrdersService/Orders/{orderId}/Lines",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), NN = (e) => (e.client ?? W).get({
  url: "/api/v2/OrdersService/Orders/{orderId}/Lines/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), KN = (e) => (e.client ?? W).delete({
  url: "/api/v2/OrdersService/Orders/{orderId}/Lines/{orderLineId}",
  ...e
}), YN = (e) => (e.client ?? W).get({
  url: "/api/v2/OrdersService/Orders/{orderId}/Lines/{orderLineId}",
  ...e
}), ZN = (e) => (e.client ?? W).patch({
  url: "/api/v2/OrdersService/Orders/{orderId}/Lines/{orderLineId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), XN = (e) => (e.client ?? W).put({
  url: "/api/v2/OrdersService/Orders/{orderId}/Lines/{orderLineId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), pN = (e) => (e.client ?? W).put({
  url: "/api/v2/OrdersService/Orders/{orderId}/Lines/{orderLineId}/Calculate",
  ...e
}), oN = (e) => (e.client ?? W).post({
  url: "/api/v2/OrdersService/Orders/{orderId}/Emails/Send",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), eK = (e) => (e.client ?? W).post({
  url: "/api/v2/OrdersService/Orders/{orderId}/Emails/Preview",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), oCe = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  ordersCalculateOrder: JN,
  ordersCalculateOrderLine: pN,
  ordersCreateOrder: wN,
  ordersCreateOrderLine: QN,
  ordersDeleteOrder: HN,
  ordersDeleteOrderLine: KN,
  ordersGetExtendedOrders: MN,
  ordersGetMyReceivedOrder: UN,
  ordersGetMyReceivedOrderLines: WN,
  ordersGetMyReceivedOrders: xN,
  ordersGetMyReceivedOrdersCount: FN,
  ordersGetOrder: qN,
  ordersGetOrderLine: YN,
  ordersGetOrderLines: zN,
  ordersGetOrderLinesCount: NN,
  ordersGetOrders: kN,
  ordersGetOrdersCount: EN,
  ordersGetReceivedOrder: $N,
  ordersGetReceivedOrderLines: ON,
  ordersGetReceivedOrders: DN,
  ordersGetReceivedOrdersCount: BN,
  ordersPatchOrder: VN,
  ordersPatchOrderLine: ZN,
  ordersPreviewOrderEmailTemplate: eK,
  ordersSendOrderEmail: oN,
  ordersSubmitCart: bN,
  ordersUpdateOrder: _N,
  ordersUpdateOrderLine: XN,
  platformGetHealth: gN,
  platformGetHello: vN,
  platformGetManageInfo: IN,
  platformGetVersion: dN,
  platformMapIdentityApiConfirmEmail: SN,
  platformPostAccountLogout: GN,
  platformPostAccountManageDownloadPersonalData: RN,
  platformPostAccountManageLinkExternalLogin: LN,
  platformPostAccountPerformExternalLogin: AN,
  platformPostForgotPassword: TN,
  platformPostLogin: mN,
  platformPostManage2Fa: fN,
  platformPostManageInfo: jN,
  platformPostRefresh: CN,
  platformPostRegister: hN,
  platformPostResendConfirmationEmail: yN,
  platformPostResetPassword: PN
}, Symbol.toStringTag, { value: "Module" })), L = x(F()), rK = (e) => ((e == null ? void 0 : e.client) ?? L).get({
  url: "/version",
  ...e
}), aK = (e) => ((e == null ? void 0 : e.client) ?? L).get({
  url: "/health",
  ...e
}), tK = (e) => ((e == null ? void 0 : e.client) ?? L).get({
  url: "/hello",
  ...e
}), cK = (e) => (e.client ?? L).post({
  url: "/register",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), lK = (e) => (e.client ?? L).post({
  url: "/login",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), nK = (e) => (e.client ?? L).post({
  url: "/refresh",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), uK = (e) => (e.client ?? L).get({
  url: "/confirmEmail",
  ...e
}), iK = (e) => (e.client ?? L).post({
  url: "/resendConfirmationEmail",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), sK = (e) => (e.client ?? L).post({
  url: "/forgotPassword",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), dK = (e) => (e.client ?? L).post({
  url: "/resetPassword",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), gK = (e) => (e.client ?? L).post({
  url: "/manage/2fa",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), vK = (e) => ((e == null ? void 0 : e.client) ?? L).get({
  url: "/manage/info",
  ...e
}), hK = (e) => (e.client ?? L).post({
  url: "/manage/info",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), mK = (e) => ((e == null ? void 0 : e.client) ?? L).post({
  ...u,
  url: "/Account/PerformExternalLogin",
  ...e,
  headers: {
    "Content-Type": null,
    ...e == null ? void 0 : e.headers
  }
}), CK = (e) => ((e == null ? void 0 : e.client) ?? L).post({
  ...u,
  url: "/Account/Logout",
  ...e,
  headers: {
    "Content-Type": null,
    ...e == null ? void 0 : e.headers
  }
}), SK = (e) => ((e == null ? void 0 : e.client) ?? L).post({
  ...u,
  url: "/Account/Manage/LinkExternalLogin",
  ...e,
  headers: {
    "Content-Type": null,
    ...e == null ? void 0 : e.headers
  }
}), yK = (e) => ((e == null ? void 0 : e.client) ?? L).post({
  url: "/Account/Manage/DownloadPersonalData",
  ...e
}), TK = (e) => (e.client ?? L).get({
  url: "/api/v2/PaymentsService/PaymentMethods",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), PK = (e) => (e.client ?? L).post({
  url: "/api/v2/PaymentsService/PaymentMethods",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), fK = (e) => (e.client ?? L).get({
  url: "/api/v2/PaymentsService/PaymentMethods/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), IK = (e) => (e.client ?? L).delete({
  url: "/api/v2/PaymentsService/PaymentMethods/{paymentMethodId}",
  ...e
}), jK = (e) => (e.client ?? L).get({
  url: "/api/v2/PaymentsService/PaymentMethods/{paymentMethodId}",
  ...e
}), AK = (e) => (e.client ?? L).patch({
  url: "/api/v2/PaymentsService/PaymentMethods/{paymentMethodId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), GK = (e) => (e.client ?? L).put({
  url: "/api/v2/PaymentsService/PaymentMethods/{paymentMethodId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), LK = (e) => (e.client ?? L).get({
  url: "/api/v2/PaymentsService/PaymentModes",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), RK = (e) => (e.client ?? L).post({
  url: "/api/v2/PaymentsService/PaymentModes",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), bK = (e) => (e.client ?? L).get({
  url: "/api/v2/PaymentsService/PaymentModes/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), kK = (e) => (e.client ?? L).delete({
  url: "/api/v2/PaymentsService/PaymentModes/{paymentModeId}",
  ...e
}), wK = (e) => (e.client ?? L).get({
  url: "/api/v2/PaymentsService/PaymentModes/{paymentModeId}",
  ...e
}), MK = (e) => (e.client ?? L).patch({
  url: "/api/v2/PaymentsService/PaymentModes/{paymentModeId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), EK = (e) => (e.client ?? L).put({
  url: "/api/v2/PaymentsService/PaymentModes/{paymentModeId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), DK = (e) => (e.client ?? L).get({
  url: "/api/v2/PaymentsService/PaymentProviderRegistrations",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), BK = (e) => (e.client ?? L).post({
  url: "/api/v2/PaymentsService/PaymentProviderRegistrations",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), $K = (e) => (e.client ?? L).get({
  url: "/api/v2/PaymentsService/PaymentProviderRegistrations/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), xK = (e) => (e.client ?? L).post({
  url: "/api/v2/PaymentsService/PaymentProviderRegistrations/{registrationId}/RotateKey",
  ...e
}), FK = (e) => (e.client ?? L).put({
  url: "/api/v2/PaymentsService/PaymentProviderRegistrations/{registrationId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), UK = (e) => (e.client ?? L).post({
  url: "/api/v2/PaymentsService/PaymentProviderRegistrations/{registrationId}/Environment",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), OK = (e) => (e.client ?? L).post({
  url: "/api/v2/PaymentsService/PaymentProviderRegistrations/{registrationId}/Credential",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), WK = (e) => (e.client ?? L).get({
  url: "/api/v2/PaymentsService/Payments/{paymentId}/Details",
  ...e
}), HK = (e) => (e.client ?? L).delete({
  url: "/api/v2/PaymentsService/Payments/{paymentId}",
  ...e
}), qK = (e) => (e.client ?? L).get({
  url: "/api/v2/PaymentsService/Payments/{paymentId}",
  ...e
}), VK = (e) => (e.client ?? L).patch({
  url: "/api/v2/PaymentsService/Payments/{paymentId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), _K = (e) => (e.client ?? L).put({
  url: "/api/v2/PaymentsService/Payments/{paymentId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), JK = (e) => (e.client ?? L).get({
  url: "/api/v2/PaymentsService/Payments",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), zK = (e) => (e.client ?? L).post({
  url: "/api/v2/PaymentsService/Payments",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), QK = (e) => (e.client ?? L).get({
  url: "/api/v2/PaymentsService/PaymentTerms",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), NK = (e) => (e.client ?? L).post({
  url: "/api/v2/PaymentsService/PaymentTerms",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), KK = (e) => (e.client ?? L).get({
  url: "/api/v2/PaymentsService/PaymentTerms/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), YK = (e) => (e.client ?? L).delete({
  url: "/api/v2/PaymentsService/PaymentTerms/{paymentTermId}",
  ...e
}), ZK = (e) => (e.client ?? L).get({
  url: "/api/v2/PaymentsService/PaymentTerms/{paymentTermId}",
  ...e
}), XK = (e) => (e.client ?? L).patch({
  url: "/api/v2/PaymentsService/PaymentTerms/{paymentTermId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), pK = (e) => (e.client ?? L).put({
  url: "/api/v2/PaymentsService/PaymentTerms/{paymentTermId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), oK = (e) => (e.client ?? L).get({
  url: "/api/v2/PaymentsService/ProviderOperations/AwaitingOutcome",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), eY = (e) => (e.client ?? L).get({
  url: "/api/v2/PaymentsService/ProviderOperations/AwaitingOutcome/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), rY = (e) => (e.client ?? L).post({
  url: "/api/v2/PaymentsService/ProviderOperations/{providerOperationId}/ReconcileOutcome",
  ...e
}), aY = (e) => (e.client ?? L).post({
  url: "/api/v2/PaymentsService/ProviderOperations/{providerOperationId}/Refund",
  ...e
}), tY = (e) => (e.client ?? L).post({
  url: "/api/v2/PaymentsService/PublicPaymentLinks",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), cY = (e) => (e.client ?? L).post({
  url: "/api/v2/PaymentsService/PublicPaymentReferences",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), eSe = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  paymentMethodsCreatePaymentMethod: PK,
  paymentMethodsDeletePaymentMethod: IK,
  paymentMethodsGetPaymentMethodDetails: jK,
  paymentMethodsGetPaymentMethods: TK,
  paymentMethodsGetPaymentMethodsCount: fK,
  paymentMethodsPatchPaymentMethod: AK,
  paymentMethodsUpdatePaymentMethod: GK,
  paymentModesCreatePaymentMode: RK,
  paymentModesDeletePaymentMode: kK,
  paymentModesGetPaymentModeDetails: wK,
  paymentModesGetPaymentModes: LK,
  paymentModesGetPaymentModesCount: bK,
  paymentModesPatchPaymentMode: MK,
  paymentModesUpdatePaymentMode: EK,
  paymentProviderRegistrationsCreate: BK,
  paymentProviderRegistrationsDeclareEnvironment: UK,
  paymentProviderRegistrationsGet: DK,
  paymentProviderRegistrationsGetCount: $K,
  paymentProviderRegistrationsRotateKey: xK,
  paymentProviderRegistrationsSetCredential: OK,
  paymentProviderRegistrationsUpdate: FK,
  paymentTermsCreatePaymentTerm: NK,
  paymentTermsDeletePaymentTerm: YK,
  paymentTermsGetPaymentTermDetails: ZK,
  paymentTermsGetPaymentTerms: QK,
  paymentTermsGetPaymentTermsCount: KK,
  paymentTermsPatchPaymentTerm: XK,
  paymentTermsUpdatePaymentTerm: pK,
  paymentsCreatePayment: zK,
  paymentsDeletePayment: HK,
  paymentsGetPayment: WK,
  paymentsGetPaymentAsyncV2: qK,
  paymentsGetPayments: JK,
  paymentsPatchPayment: VK,
  paymentsUpdatePayment: _K,
  platformGetHealth: aK,
  platformGetHello: tK,
  platformGetManageInfo: vK,
  platformGetVersion: rK,
  platformMapIdentityApiConfirmEmail: uK,
  platformPostAccountLogout: CK,
  platformPostAccountManageDownloadPersonalData: yK,
  platformPostAccountManageLinkExternalLogin: SK,
  platformPostAccountPerformExternalLogin: mK,
  platformPostForgotPassword: sK,
  platformPostLogin: lK,
  platformPostManage2Fa: gK,
  platformPostManageInfo: hK,
  platformPostRefresh: nK,
  platformPostRegister: cK,
  platformPostResendConfirmationEmail: iK,
  platformPostResetPassword: dK,
  providerOperationsGetAwaitingOutcome: oK,
  providerOperationsGetAwaitingOutcomeCount: eY,
  providerOperationsReconcileOutcome: rY,
  providerOperationsRefundCollection: aY,
  publicPaymentLinksIssue: tY,
  publicPaymentReferencesIssue: cY
}, Symbol.toStringTag, { value: "Module" })), A = x(F()), lY = (e) => (e.client ?? A).get({
  url: "/api/v2/PricingService/DiscountLists",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), nY = (e) => (e.client ?? A).post({
  url: "/api/v2/PricingService/DiscountLists",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), uY = (e) => (e.client ?? A).get({
  url: "/api/v2/PricingService/DiscountLists/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), iY = (e) => (e.client ?? A).delete({
  url: "/api/v2/PricingService/DiscountLists/{discountListId}",
  ...e
}), sY = (e) => (e.client ?? A).get({
  url: "/api/v2/PricingService/DiscountLists/{discountListId}",
  ...e
}), dY = (e) => (e.client ?? A).patch({
  url: "/api/v2/PricingService/DiscountLists/{discountListId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), gY = (e) => (e.client ?? A).put({
  url: "/api/v2/PricingService/DiscountLists/{discountListId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), vY = (e) => (e.client ?? A).get({
  url: "/api/v2/PricingService/DiscountLists/{discountListId}/Discounts",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), hY = (e) => (e.client ?? A).post({
  url: "/api/v2/PricingService/DiscountLists/{discountListId}/Discounts",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), mY = (e) => (e.client ?? A).get({
  url: "/api/v2/PricingService/DiscountLists/{discountListId}/Discounts/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), CY = (e) => (e.client ?? A).delete({
  url: "/api/v2/PricingService/DiscountLists/{discountListId}/Discounts/{discountListEntryId}",
  ...e
}), SY = (e) => (e.client ?? A).get({
  url: "/api/v2/PricingService/DiscountLists/{discountListId}/Discounts/{discountListEntryId}",
  ...e
}), yY = (e) => (e.client ?? A).patch({
  url: "/api/v2/PricingService/DiscountLists/{discountListId}/Discounts/{discountListEntryId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), TY = (e) => (e.client ?? A).put({
  url: "/api/v2/PricingService/DiscountLists/{discountListId}/Discounts/{discountListEntryId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), PY = (e) => ((e == null ? void 0 : e.client) ?? A).get({
  url: "/version",
  ...e
}), fY = (e) => ((e == null ? void 0 : e.client) ?? A).get({
  url: "/health",
  ...e
}), IY = (e) => ((e == null ? void 0 : e.client) ?? A).get({
  url: "/hello",
  ...e
}), jY = (e) => (e.client ?? A).post({
  url: "/register",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), AY = (e) => (e.client ?? A).post({
  url: "/login",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), GY = (e) => (e.client ?? A).post({
  url: "/refresh",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), LY = (e) => (e.client ?? A).get({
  url: "/confirmEmail",
  ...e
}), RY = (e) => (e.client ?? A).post({
  url: "/resendConfirmationEmail",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), bY = (e) => (e.client ?? A).post({
  url: "/forgotPassword",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), kY = (e) => (e.client ?? A).post({
  url: "/resetPassword",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), wY = (e) => (e.client ?? A).post({
  url: "/manage/2fa",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), MY = (e) => ((e == null ? void 0 : e.client) ?? A).get({
  url: "/manage/info",
  ...e
}), EY = (e) => (e.client ?? A).post({
  url: "/manage/info",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), DY = (e) => ((e == null ? void 0 : e.client) ?? A).post({
  ...u,
  url: "/Account/PerformExternalLogin",
  ...e,
  headers: {
    "Content-Type": null,
    ...e == null ? void 0 : e.headers
  }
}), BY = (e) => ((e == null ? void 0 : e.client) ?? A).post({
  ...u,
  url: "/Account/Logout",
  ...e,
  headers: {
    "Content-Type": null,
    ...e == null ? void 0 : e.headers
  }
}), $Y = (e) => ((e == null ? void 0 : e.client) ?? A).post({
  ...u,
  url: "/Account/Manage/LinkExternalLogin",
  ...e,
  headers: {
    "Content-Type": null,
    ...e == null ? void 0 : e.headers
  }
}), xY = (e) => ((e == null ? void 0 : e.client) ?? A).post({
  url: "/Account/Manage/DownloadPersonalData",
  ...e
}), FY = (e) => (e.client ?? A).get({
  url: "/api/v2/PricingService/PriceLists",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), UY = (e) => (e.client ?? A).post({
  url: "/api/v2/PricingService/PriceLists",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), OY = (e) => (e.client ?? A).get({
  url: "/api/v2/PricingService/PriceLists/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), WY = (e) => (e.client ?? A).delete({
  url: "/api/v2/PricingService/PriceLists/{priceListId}",
  ...e
}), HY = (e) => (e.client ?? A).get({
  url: "/api/v2/PricingService/PriceLists/{priceListId}",
  ...e
}), qY = (e) => (e.client ?? A).patch({
  url: "/api/v2/PricingService/PriceLists/{priceListId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), VY = (e) => (e.client ?? A).put({
  url: "/api/v2/PricingService/PriceLists/{priceListId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), _Y = (e) => (e.client ?? A).get({
  url: "/api/v2/PricingService/PriceLists/{priceListId}/Prices",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), JY = (e) => (e.client ?? A).post({
  url: "/api/v2/PricingService/PriceLists/{priceListId}/Prices",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), zY = (e) => (e.client ?? A).get({
  url: "/api/v2/PricingService/PriceLists/{priceListId}/Prices/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), QY = (e) => (e.client ?? A).delete({
  url: "/api/v2/PricingService/PriceLists/{priceListId}/Prices/{priceId}",
  ...e
}), NY = (e) => (e.client ?? A).get({
  url: "/api/v2/PricingService/PriceLists/{priceListId}/Prices/{priceId}",
  ...e
}), KY = (e) => (e.client ?? A).patch({
  url: "/api/v2/PricingService/PriceLists/{priceListId}/Prices/{priceId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), YY = (e) => (e.client ?? A).put({
  url: "/api/v2/PricingService/PriceLists/{priceListId}/Prices/{priceId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), ZY = (e) => (e.client ?? A).get({
  url: "/api/v2/PricingService/Prices/{itemId}/Price",
  ...e
}), XY = (e) => (e.client ?? A).get({
  url: "/api/v2/PricingService/Prices/{itemId}/FinalPrice",
  ...e
}), pY = (e) => (e.client ?? A).get({
  url: "/api/v2/PricingService/Prices/{itemId}/TotalTaxes",
  ...e
}), oY = (e) => (e.client ?? A).get({
  url: "/api/v2/PricingService/Prices/{itemId}/TotalSavings",
  ...e
}), e1 = (e) => (e.client ?? A).get({
  url: "/api/v2/PricingService/PricingRules",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), r1 = (e) => (e.client ?? A).post({
  url: "/api/v2/PricingService/PricingRules",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), a1 = (e) => (e.client ?? A).delete({
  url: "/api/v2/PricingService/PricingRules/{pricingRuleId}",
  ...e
}), t1 = (e) => (e.client ?? A).get({
  url: "/api/v2/PricingService/PricingRules/{pricingRuleId}",
  ...e
}), c1 = (e) => (e.client ?? A).patch({
  url: "/api/v2/PricingService/PricingRules/{pricingRuleId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), l1 = (e) => (e.client ?? A).get({
  url: "/api/v2/PricingService/PricingRules/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), n1 = (e) => (e.client ?? A).put({
  url: "/api/v2/PricingService/PricingRules/Update",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), u1 = (e) => (e.client ?? A).get({
  url: "/api/v2/PricingService/RoundingPolicies",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), i1 = (e) => (e.client ?? A).post({
  url: "/api/v2/PricingService/RoundingPolicies",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), s1 = (e) => (e.client ?? A).get({
  url: "/api/v2/PricingService/RoundingPolicies/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), d1 = (e) => (e.client ?? A).delete({
  url: "/api/v2/PricingService/RoundingPolicies/{roundingPolicyId}",
  ...e
}), g1 = (e) => (e.client ?? A).get({
  url: "/api/v2/PricingService/RoundingPolicies/{roundingPolicyId}",
  ...e
}), v1 = (e) => (e.client ?? A).patch({
  url: "/api/v2/PricingService/RoundingPolicies/{roundingPolicyId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), h1 = (e) => (e.client ?? A).put({
  url: "/api/v2/PricingService/RoundingPolicies/{roundingPolicyId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), rSe = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  discountListsCreateDiscountList: nY,
  discountListsCreateDiscountListEntry: hY,
  discountListsDeleteDiscountList: iY,
  discountListsDeleteDiscountListEntry: CY,
  discountListsGetDiscountList: sY,
  discountListsGetDiscountListEntries: vY,
  discountListsGetDiscountListEntriesCount: mY,
  discountListsGetDiscountListEntry: SY,
  discountListsGetDiscountLists: lY,
  discountListsGetDiscountListsCount: uY,
  discountListsPatchDiscountList: dY,
  discountListsPatchDiscountListEntry: yY,
  discountListsUpdateDiscountList: gY,
  discountListsUpdateDiscountListEntry: TY,
  platformGetHealth: fY,
  platformGetHello: IY,
  platformGetManageInfo: MY,
  platformGetVersion: PY,
  platformMapIdentityApiConfirmEmail: LY,
  platformPostAccountLogout: BY,
  platformPostAccountManageDownloadPersonalData: xY,
  platformPostAccountManageLinkExternalLogin: $Y,
  platformPostAccountPerformExternalLogin: DY,
  platformPostForgotPassword: bY,
  platformPostLogin: AY,
  platformPostManage2Fa: wY,
  platformPostManageInfo: EY,
  platformPostRefresh: GY,
  platformPostRegister: jY,
  platformPostResendConfirmationEmail: RY,
  platformPostResetPassword: kY,
  priceListsCreatePriceList: UY,
  priceListsCreatePriceListPrices: JY,
  priceListsDeletePriceList: WY,
  priceListsDeletePriceListPrice: QY,
  priceListsGetPriceList: HY,
  priceListsGetPriceListPrice: NY,
  priceListsGetPriceListPrices: _Y,
  priceListsGetPriceListPricesCount: zY,
  priceListsGetPriceLists: FY,
  priceListsGetPriceListsCount: OY,
  priceListsPatchPriceList: qY,
  priceListsPatchPriceListPrice: KY,
  priceListsUpdatePriceList: VY,
  priceListsUpdatePriceListPrice: YY,
  pricesGetFinalPrice: XY,
  pricesGetPrice: ZY,
  pricesGetTotalSavingsInUsd: oY,
  pricesGetTotalTaxesInUsd: pY,
  pricingRulesCreatePricingRule: r1,
  pricingRulesDeletePricingRule: a1,
  pricingRulesGetPricingRuleById: t1,
  pricingRulesGetPricingRules: e1,
  pricingRulesGetPricingRulesCount: l1,
  pricingRulesPatchPricingRule: c1,
  pricingRulesUpdatePricingRule: n1,
  roundingPoliciesCreateRoundingPolicy: i1,
  roundingPoliciesDeleteRoundingPolicy: d1,
  roundingPoliciesGetRoundingPolicies: u1,
  roundingPoliciesGetRoundingPoliciesCount: s1,
  roundingPoliciesGetRoundingPolicyById: g1,
  roundingPoliciesPatchRoundingPolicy: v1,
  roundingPoliciesUpdateRoundingPolicy: h1
}, Symbol.toStringTag, { value: "Module" })), I = x(F()), m1 = (e) => ((e == null ? void 0 : e.client) ?? I).get({
  url: "/version",
  ...e
}), C1 = (e) => ((e == null ? void 0 : e.client) ?? I).get({
  url: "/health",
  ...e
}), S1 = (e) => ((e == null ? void 0 : e.client) ?? I).get({
  url: "/hello",
  ...e
}), y1 = (e) => (e.client ?? I).post({
  url: "/register",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), T1 = (e) => (e.client ?? I).post({
  url: "/login",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), P1 = (e) => (e.client ?? I).post({
  url: "/refresh",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), f1 = (e) => (e.client ?? I).get({
  url: "/confirmEmail",
  ...e
}), I1 = (e) => (e.client ?? I).post({
  url: "/resendConfirmationEmail",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), j1 = (e) => (e.client ?? I).post({
  url: "/forgotPassword",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), A1 = (e) => (e.client ?? I).post({
  url: "/resetPassword",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), G1 = (e) => (e.client ?? I).post({
  url: "/manage/2fa",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), L1 = (e) => ((e == null ? void 0 : e.client) ?? I).get({
  url: "/manage/info",
  ...e
}), R1 = (e) => (e.client ?? I).post({
  url: "/manage/info",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), b1 = (e) => ((e == null ? void 0 : e.client) ?? I).post({
  ...u,
  url: "/Account/PerformExternalLogin",
  ...e,
  headers: {
    "Content-Type": null,
    ...e == null ? void 0 : e.headers
  }
}), k1 = (e) => ((e == null ? void 0 : e.client) ?? I).post({
  ...u,
  url: "/Account/Logout",
  ...e,
  headers: {
    "Content-Type": null,
    ...e == null ? void 0 : e.headers
  }
}), w1 = (e) => ((e == null ? void 0 : e.client) ?? I).post({
  ...u,
  url: "/Account/Manage/LinkExternalLogin",
  ...e,
  headers: {
    "Content-Type": null,
    ...e == null ? void 0 : e.headers
  }
}), M1 = (e) => ((e == null ? void 0 : e.client) ?? I).post({
  url: "/Account/Manage/DownloadPersonalData",
  ...e
}), E1 = (e) => (e.client ?? I).get({
  url: "/api/v2/ProjectsService/Projects",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), D1 = (e) => (e.client ?? I).post({
  url: "/api/v2/ProjectsService/Projects",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), B1 = (e) => (e.client ?? I).get({
  url: "/api/v2/ProjectsService/Projects/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), $1 = (e) => (e.client ?? I).delete({
  url: "/api/v2/ProjectsService/Projects/{projectId}",
  ...e
}), x1 = (e) => (e.client ?? I).get({
  url: "/api/v2/ProjectsService/Projects/{projectId}",
  ...e
}), F1 = (e) => (e.client ?? I).patch({
  url: "/api/v2/ProjectsService/Projects/{projectId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), U1 = (e) => (e.client ?? I).put({
  url: "/api/v2/ProjectsService/Projects/{projectId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), O1 = (e) => (e.client ?? I).get({
  url: "/api/v2/ProjectsService/Projects/{projectId}/Periods",
  ...e
}), W1 = (e) => (e.client ?? I).post({
  url: "/api/v2/ProjectsService/Projects/{projectId}/Periods",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), H1 = (e) => (e.client ?? I).delete({
  url: "/api/v2/ProjectsService/Projects/{projectId}/Periods/{projectPeriodId}",
  ...e
}), q1 = (e) => (e.client ?? I).patch({
  url: "/api/v2/ProjectsService/Projects/{projectId}/Periods/{projectPeriodId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), V1 = (e) => (e.client ?? I).put({
  url: "/api/v2/ProjectsService/Projects/{projectId}/Periods/{projectPeriodId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), _1 = (e) => (e.client ?? I).get({
  url: "/api/v2/ProjectsService/Projects/{projectId}/TimeLogs",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), J1 = (e) => (e.client ?? I).get({
  url: "/api/v2/ProjectsService/Projects/{projectId}/TimeLogs/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), z1 = (e) => (e.client ?? I).get({
  url: "/api/v2/ProjectsService/Projects/{projectId}/Tasks",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Q1 = (e) => (e.client ?? I).post({
  url: "/api/v2/ProjectsService/Projects/{projectId}/Tasks",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), N1 = (e) => (e.client ?? I).get({
  url: "/api/v2/ProjectsService/Projects/{projectId}/Tasks/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), K1 = (e) => (e.client ?? I).delete({
  url: "/api/v2/ProjectsService/Projects/{projectId}/Tasks/{projectTaskId}",
  ...e
}), Y1 = (e) => (e.client ?? I).patch({
  url: "/api/v2/ProjectsService/Projects/{projectId}/Tasks/{projectTaskId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Z1 = (e) => (e.client ?? I).put({
  url: "/api/v2/ProjectsService/Projects/{projectId}/Tasks/{projectTaskId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), X1 = (e) => (e.client ?? I).get({
  url: "/api/v2/ProjectsService/Projects/{projectId}/TaskCategories",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), p1 = (e) => (e.client ?? I).get({
  url: "/api/v2/ProjectsService/Projects/{projectId}/TaskCategories/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), o1 = (e) => (e.client ?? I).get({
  url: "/api/v2/ProjectsService/ProjectTasks",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), e3 = (e) => (e.client ?? I).post({
  url: "/api/v2/ProjectsService/ProjectTasks",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), r3 = (e) => (e.client ?? I).get({
  url: "/api/v2/ProjectsService/ProjectTasks/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), a3 = (e) => (e.client ?? I).delete({
  url: "/api/v2/ProjectsService/ProjectTasks/{projectTaskId}",
  ...e
}), t3 = (e) => (e.client ?? I).get({
  url: "/api/v2/ProjectsService/ProjectTasks/{projectTaskId}",
  ...e
}), c3 = (e) => (e.client ?? I).patch({
  url: "/api/v2/ProjectsService/ProjectTasks/{projectTaskId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), l3 = (e) => (e.client ?? I).put({
  url: "/api/v2/ProjectsService/ProjectTasks/{projectTaskId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), n3 = (e) => (e.client ?? I).get({
  url: "/api/v2/ProjectsService/TaskCategories",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), u3 = (e) => (e.client ?? I).post({
  url: "/api/v2/ProjectsService/TaskCategories",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), i3 = (e) => (e.client ?? I).get({
  url: "/api/v2/ProjectsService/TaskCategories/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), s3 = (e) => (e.client ?? I).delete({
  url: "/api/v2/ProjectsService/TaskCategories/{taskCategoryId}",
  ...e
}), d3 = (e) => (e.client ?? I).get({
  url: "/api/v2/ProjectsService/TaskCategories/{taskCategoryId}",
  ...e
}), g3 = (e) => (e.client ?? I).patch({
  url: "/api/v2/ProjectsService/TaskCategories/{taskCategoryId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), v3 = (e) => (e.client ?? I).put({
  url: "/api/v2/ProjectsService/TaskCategories/{taskCategoryId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), h3 = (e) => (e.client ?? I).get({
  url: "/api/v2/ProjectsService/TaskCategories/{taskCategoryId}/Types",
  ...e
}), m3 = (e) => (e.client ?? I).delete({
  url: "/api/v2/ProjectsService/TaskTypes/{taskTypeId}",
  ...e
}), C3 = (e) => (e.client ?? I).get({
  url: "/api/v2/ProjectsService/TaskTypes/{taskTypeId}",
  ...e
}), S3 = (e) => (e.client ?? I).patch({
  url: "/api/v2/ProjectsService/TaskTypes/{taskTypeId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), y3 = (e) => (e.client ?? I).put({
  url: "/api/v2/ProjectsService/TaskTypes/{taskTypeId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), T3 = (e) => (e.client ?? I).post({
  url: "/api/v2/ProjectsService/TaskTypes",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), P3 = (e) => (e.client ?? I).post({
  url: "/api/v2/ProjectsService/TimeLogApprovals",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), f3 = (e) => (e.client ?? I).put({
  url: "/api/v2/ProjectsService/TimeLogApprovals/{approvalId}/Status",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), I3 = (e) => (e.client ?? I).put({
  url: "/api/v2/ProjectsService/TimeLogApprovals/{approvalId}/Approver",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), j3 = (e) => (e.client ?? I).get({
  url: "/api/v2/ProjectsService/TimeLogs",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), A3 = (e) => (e.client ?? I).post({
  url: "/api/v2/ProjectsService/TimeLogs",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), G3 = (e) => (e.client ?? I).get({
  url: "/api/v2/ProjectsService/TimeLogs/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), L3 = (e) => (e.client ?? I).get({
  url: "/api/v2/ProjectsService/TimeLogs/ByResponsibleContact",
  ...e
}), R3 = (e) => (e.client ?? I).get({
  url: "/api/v2/ProjectsService/TimeLogs/CreatedByContact",
  ...e
}), b3 = (e) => (e.client ?? I).get({
  url: "/api/v2/ProjectsService/TimeLogs/ForProject/{projectId}",
  ...e
}), k3 = (e) => (e.client ?? I).delete({
  url: "/api/v2/ProjectsService/TimeLogs/{timeLogId}",
  ...e
}), w3 = (e) => (e.client ?? I).get({
  url: "/api/v2/ProjectsService/TimeLogs/{timeLogId}",
  ...e
}), M3 = (e) => (e.client ?? I).patch({
  url: "/api/v2/ProjectsService/TimeLogs/{timeLogId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), E3 = (e) => (e.client ?? I).put({
  url: "/api/v2/ProjectsService/TimeLogs/{timeLogId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), aSe = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  platformGetHealth: C1,
  platformGetHello: S1,
  platformGetManageInfo: L1,
  platformGetVersion: m1,
  platformMapIdentityApiConfirmEmail: f1,
  platformPostAccountLogout: k1,
  platformPostAccountManageDownloadPersonalData: M1,
  platformPostAccountManageLinkExternalLogin: w1,
  platformPostAccountPerformExternalLogin: b1,
  platformPostForgotPassword: j1,
  platformPostLogin: T1,
  platformPostManage2Fa: G1,
  platformPostManageInfo: R1,
  platformPostRefresh: P1,
  platformPostRegister: y1,
  platformPostResendConfirmationEmail: I1,
  platformPostResetPassword: A1,
  projectTasksCreateProjectTask: e3,
  projectTasksDeleteProjectTask: a3,
  projectTasksGetProjectTaskById: t3,
  projectTasksGetProjectTasks: o1,
  projectTasksGetProjectTasksCount: r3,
  projectTasksPatchProjectTask: c3,
  projectTasksUpdateProjectTask: l3,
  projectsCreateProject: D1,
  projectsCreateProjectPeriod: W1,
  projectsCreateTaskForProject: Q1,
  projectsDeleteProject: $1,
  projectsDeleteProjectPeriod: H1,
  projectsDeleteTaskForProject: K1,
  projectsGetProjectById: x1,
  projectsGetProjectPeriods: O1,
  projectsGetProjectTaskCategories: X1,
  projectsGetProjectTaskCategoriesCount: p1,
  projectsGetProjectTimeLogsCount: J1,
  projectsGetProjectsByTenantId: E1,
  projectsGetProjectsCountByTenantId: B1,
  projectsGetTasksForProject: z1,
  projectsGetTasksForProjectCount: N1,
  projectsGetTimeLogsForProject: _1,
  projectsPatchProject: F1,
  projectsPatchProjectPeriod: q1,
  projectsPatchTaskForProject: Y1,
  projectsUpdateProject: U1,
  projectsUpdateProjectPeriod: V1,
  projectsUpdateTaskForProject: Z1,
  taskCategoriesCountTenantTaskCategories: i3,
  taskCategoriesCreateTaskCategory: u3,
  taskCategoriesDeleteTaskCategory: s3,
  taskCategoriesGetTaskCategoryById: d3,
  taskCategoriesGetTaskCategoryTaskTypes: h3,
  taskCategoriesGetTenantTaskCategories: n3,
  taskCategoriesPatchTaskCategory: g3,
  taskCategoriesUpdateTaskCategory: v3,
  taskTypesCreateTaskType: T3,
  taskTypesDeleteTaskType: m3,
  taskTypesGetTaskTypeById: C3,
  taskTypesPatchTaskType: S3,
  taskTypesUpdateTaskType: y3,
  timeLogApprovalsRequestProjectHoursApproval: P3,
  timeLogApprovalsUpdateProjectHoursApprovalApprover: I3,
  timeLogApprovalsUpdateProjectHoursApprovalStatus: f3,
  timeLogsCountProjectPeriodTimeLogs: G3,
  timeLogsCreateProjectTimeLog: A3,
  timeLogsDeleteProjectTimeLog: k3,
  timeLogsGetProjectPeriodTimeLogs: j3,
  timeLogsGetProjectTimeLogById: w3,
  timeLogsGetProjectTimeLogs: b3,
  timeLogsGetProjectTimeLogsByResponsibleContact: L3,
  timeLogsGetProjectTimeLogsCreatedByContact: R3,
  timeLogsPatchProjectTimeLog: M3,
  timeLogsUpdateProjectTimeLog: E3
}, Symbol.toStringTag, { value: "Module" })), B = x(F()), D3 = (e) => ((e == null ? void 0 : e.client) ?? B).get({
  url: "/version",
  ...e
}), B3 = (e) => ((e == null ? void 0 : e.client) ?? B).get({
  url: "/health",
  ...e
}), $3 = (e) => ((e == null ? void 0 : e.client) ?? B).get({
  url: "/hello",
  ...e
}), x3 = (e) => (e.client ?? B).post({
  url: "/register",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), F3 = (e) => (e.client ?? B).post({
  url: "/login",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), U3 = (e) => (e.client ?? B).post({
  url: "/refresh",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), O3 = (e) => (e.client ?? B).get({
  url: "/confirmEmail",
  ...e
}), W3 = (e) => (e.client ?? B).post({
  url: "/resendConfirmationEmail",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), H3 = (e) => (e.client ?? B).post({
  url: "/forgotPassword",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), q3 = (e) => (e.client ?? B).post({
  url: "/resetPassword",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), V3 = (e) => (e.client ?? B).post({
  url: "/manage/2fa",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), _3 = (e) => ((e == null ? void 0 : e.client) ?? B).get({
  url: "/manage/info",
  ...e
}), J3 = (e) => (e.client ?? B).post({
  url: "/manage/info",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), z3 = (e) => ((e == null ? void 0 : e.client) ?? B).post({
  ...u,
  url: "/Account/PerformExternalLogin",
  ...e,
  headers: {
    "Content-Type": null,
    ...e == null ? void 0 : e.headers
  }
}), Q3 = (e) => ((e == null ? void 0 : e.client) ?? B).post({
  ...u,
  url: "/Account/Logout",
  ...e,
  headers: {
    "Content-Type": null,
    ...e == null ? void 0 : e.headers
  }
}), N3 = (e) => ((e == null ? void 0 : e.client) ?? B).post({
  ...u,
  url: "/Account/Manage/LinkExternalLogin",
  ...e,
  headers: {
    "Content-Type": null,
    ...e == null ? void 0 : e.headers
  }
}), K3 = (e) => ((e == null ? void 0 : e.client) ?? B).post({
  url: "/Account/Manage/DownloadPersonalData",
  ...e
}), Y3 = (e) => (e.client ?? B).get({
  url: "/api/v2/QuotesService/Quotes",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Z3 = (e) => (e.client ?? B).post({
  url: "/api/v2/QuotesService/Quotes",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), X3 = (e) => (e.client ?? B).get({
  url: "/api/v2/QuotesService/Quotes/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), p3 = (e) => (e.client ?? B).get({
  url: "/api/v2/QuotesService/Quotes/Extended",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), o3 = (e) => (e.client ?? B).get({
  url: "/api/v2/QuotesService/Quotes/Received",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), e0 = (e) => (e.client ?? B).get({
  url: "/api/v2/QuotesService/Quotes/Received/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), r0 = (e) => (e.client ?? B).get({
  url: "/api/v2/QuotesService/Quotes/Received/{quoteId}",
  ...e
}), a0 = (e) => ((e == null ? void 0 : e.client) ?? B).get({
  url: "/api/v2/QuotesService/Quotes/Me/Received",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), t0 = (e) => ((e == null ? void 0 : e.client) ?? B).get({
  url: "/api/v2/QuotesService/Quotes/Me/Received/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), c0 = (e) => (e.client ?? B).get({
  url: "/api/v2/QuotesService/Quotes/Me/Received/{quoteId}",
  ...e
}), l0 = (e) => (e.client ?? B).get({
  url: "/api/v2/QuotesService/Quotes/Received/{quoteId}/Lines",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), n0 = (e) => (e.client ?? B).get({
  url: "/api/v2/QuotesService/Quotes/Me/Received/{quoteId}/Lines",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), u0 = (e) => (e.client ?? B).delete({
  url: "/api/v2/QuotesService/Quotes/{quoteId}",
  ...e
}), i0 = (e) => (e.client ?? B).get({
  url: "/api/v2/QuotesService/Quotes/{quoteId}",
  ...e
}), s0 = (e) => (e.client ?? B).patch({
  url: "/api/v2/QuotesService/Quotes/{quoteId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), d0 = (e) => (e.client ?? B).put({
  url: "/api/v2/QuotesService/Quotes/{quoteId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), g0 = (e) => (e.client ?? B).put({
  url: "/api/v2/QuotesService/Quotes/{quoteId}/Calculate",
  ...e
}), v0 = (e) => (e.client ?? B).put({
  url: "/api/v2/QuotesService/Quotes/{quoteId}/Close",
  ...e
}), h0 = (e) => (e.client ?? B).put({
  url: "/api/v2/QuotesService/Quotes/{quoteId}/Reopen",
  ...e
}), m0 = (e) => (e.client ?? B).post({
  url: "/api/v2/QuotesService/Quotes/{quoteId}/Orders",
  ...e
}), C0 = (e) => (e.client ?? B).post({
  url: "/api/v2/QuotesService/Quotes/{quoteId}/PlaceOrder",
  ...e
}), S0 = (e) => (e.client ?? B).post({
  url: "/api/v2/QuotesService/Quotes/Me/{quoteId}/PlaceOrder",
  ...e
}), y0 = (e) => (e.client ?? B).get({
  url: "/api/v2/QuotesService/Quotes/{quoteId}/Lines",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), T0 = (e) => (e.client ?? B).post({
  url: "/api/v2/QuotesService/Quotes/{quoteId}/Lines",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), P0 = (e) => (e.client ?? B).get({
  url: "/api/v2/QuotesService/Quotes/{quoteId}/Lines/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), f0 = (e) => (e.client ?? B).delete({
  url: "/api/v2/QuotesService/Quotes/{quoteId}/Lines/{quoteLineId}",
  ...e
}), I0 = (e) => (e.client ?? B).get({
  url: "/api/v2/QuotesService/Quotes/{quoteId}/Lines/{quoteLineId}",
  ...e
}), j0 = (e) => (e.client ?? B).patch({
  url: "/api/v2/QuotesService/Quotes/{quoteId}/Lines/{quoteLineId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), A0 = (e) => (e.client ?? B).put({
  url: "/api/v2/QuotesService/Quotes/{quoteId}/Lines/{quoteLineId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), G0 = (e) => (e.client ?? B).put({
  url: "/api/v2/QuotesService/Quotes/{quoteId}/Lines/{quoteLineId}/Upsert",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), L0 = (e) => (e.client ?? B).put({
  url: "/api/v2/QuotesService/Quotes/{quoteId}/Lines/{quoteLineId}/Calculate",
  ...e
}), R0 = (e) => (e.client ?? B).get({
  url: "/api/v2/QuotesService/Quotes/{quoteId}/Lines/Exists",
  ...e
}), b0 = (e) => (e.client ?? B).post({
  url: "/api/v2/QuotesService/Quotes/{quoteId}/Emails/Send",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), k0 = (e) => (e.client ?? B).post({
  url: "/api/v2/QuotesService/Quotes/{quoteId}/Emails/Preview",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), tSe = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  platformGetHealth: B3,
  platformGetHello: $3,
  platformGetManageInfo: _3,
  platformGetVersion: D3,
  platformMapIdentityApiConfirmEmail: O3,
  platformPostAccountLogout: Q3,
  platformPostAccountManageDownloadPersonalData: K3,
  platformPostAccountManageLinkExternalLogin: N3,
  platformPostAccountPerformExternalLogin: z3,
  platformPostForgotPassword: H3,
  platformPostLogin: F3,
  platformPostManage2Fa: V3,
  platformPostManageInfo: J3,
  platformPostRefresh: U3,
  platformPostRegister: x3,
  platformPostResendConfirmationEmail: W3,
  platformPostResetPassword: q3,
  quotesCalculateQuote: g0,
  quotesCalculateQuoteLine: L0,
  quotesCloseQuote: v0,
  quotesCreateOrderFromQuote: m0,
  quotesCreateQuote: Z3,
  quotesCreateQuoteLine: T0,
  quotesDeleteQuote: u0,
  quotesDeleteQuoteLine: f0,
  quotesGetExtendedQuotes: p3,
  quotesGetMyReceivedQuote: c0,
  quotesGetMyReceivedQuoteLines: n0,
  quotesGetMyReceivedQuotes: a0,
  quotesGetMyReceivedQuotesCount: t0,
  quotesGetQuote: i0,
  quotesGetQuoteLine: I0,
  quotesGetQuoteLines: y0,
  quotesGetQuoteLinesCount: P0,
  quotesGetQuotes: Y3,
  quotesGetQuotesCount: X3,
  quotesGetReceivedQuote: r0,
  quotesGetReceivedQuoteLines: l0,
  quotesGetReceivedQuotes: o3,
  quotesGetReceivedQuotesCount: e0,
  quotesPatchQuote: s0,
  quotesPatchQuoteLine: j0,
  quotesPlaceMyOrderFromQuote: S0,
  quotesPlaceOrderFromQuote: C0,
  quotesPreviewQuoteEmailTemplate: k0,
  quotesQuoteLineExists: R0,
  quotesReopenQuote: h0,
  quotesSendQuoteEmail: b0,
  quotesUpdateQuote: d0,
  quotesUpdateQuoteLine: A0,
  quotesUpsertQuoteLine: G0
}, Symbol.toStringTag, { value: "Module" })), M = x(F()), w0 = (e) => ((e == null ? void 0 : e.client) ?? M).get({
  url: "/api/v2/ReachService/Categories",
  ...e
}), M0 = (e) => (e.client ?? M).get({
  url: "/api/v2/ReachService/Categories/Reconciliation",
  ...e
}), E0 = (e) => (e.client ?? M).get({
  url: "/api/v2/ReachService/Decisions",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), D0 = (e) => (e.client ?? M).get({
  url: "/api/v2/ReachService/Decisions/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), B0 = (e) => (e.client ?? M).get({
  url: "/api/v2/ReachService/Decisions/{reachDecisionId}",
  ...e
}), $0 = (e) => (e.client ?? M).get({
  url: "/api/v2/ReachService/Decisions/Explain",
  ...e
}), x0 = (e) => (e.client ?? M).get({
  url: "/api/v2/ReachService/Deliveries",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), F0 = (e) => (e.client ?? M).get({
  url: "/api/v2/ReachService/Deliveries/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), U0 = (e) => (e.client ?? M).get({
  url: "/api/v2/ReachService/Deliveries/{reachDeliveryId}",
  ...e
}), O0 = (e) => ((e == null ? void 0 : e.client) ?? M).get({
  url: "/version",
  ...e
}), W0 = (e) => ((e == null ? void 0 : e.client) ?? M).get({
  url: "/health",
  ...e
}), H0 = (e) => ((e == null ? void 0 : e.client) ?? M).get({
  url: "/hello",
  ...e
}), q0 = (e) => (e.client ?? M).post({
  url: "/register",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), V0 = (e) => (e.client ?? M).post({
  url: "/login",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), _0 = (e) => (e.client ?? M).post({
  url: "/refresh",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), J0 = (e) => (e.client ?? M).get({
  url: "/confirmEmail",
  ...e
}), z0 = (e) => (e.client ?? M).post({
  url: "/resendConfirmationEmail",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Q0 = (e) => (e.client ?? M).post({
  url: "/forgotPassword",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), N0 = (e) => (e.client ?? M).post({
  url: "/resetPassword",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), K0 = (e) => (e.client ?? M).post({
  url: "/manage/2fa",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Y0 = (e) => ((e == null ? void 0 : e.client) ?? M).get({
  url: "/manage/info",
  ...e
}), Z0 = (e) => (e.client ?? M).post({
  url: "/manage/info",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), X0 = (e) => ((e == null ? void 0 : e.client) ?? M).post({
  ...u,
  url: "/Account/PerformExternalLogin",
  ...e,
  headers: {
    "Content-Type": null,
    ...e == null ? void 0 : e.headers
  }
}), p0 = (e) => ((e == null ? void 0 : e.client) ?? M).post({
  ...u,
  url: "/Account/Logout",
  ...e,
  headers: {
    "Content-Type": null,
    ...e == null ? void 0 : e.headers
  }
}), o0 = (e) => ((e == null ? void 0 : e.client) ?? M).post({
  ...u,
  url: "/Account/Manage/LinkExternalLogin",
  ...e,
  headers: {
    "Content-Type": null,
    ...e == null ? void 0 : e.headers
  }
}), e6 = (e) => ((e == null ? void 0 : e.client) ?? M).post({
  url: "/Account/Manage/DownloadPersonalData",
  ...e
}), r6 = (e) => (e.client ?? M).get({
  url: "/api/v2/ReachService/Occurrences",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), a6 = (e) => (e.client ?? M).get({
  url: "/api/v2/ReachService/Occurrences/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), t6 = (e) => (e.client ?? M).get({
  url: "/api/v2/ReachService/Occurrences/{reachOccurrenceId}",
  ...e
}), c6 = (e) => (e.client ?? M).get({
  url: "/api/v2/ReachService/Occurrences/{reachOccurrenceId}/Explain",
  ...e
}), l6 = (e) => (e.client ?? M).delete({
  url: "/api/v2/ReachService/Policy",
  ...e
}), n6 = (e) => (e.client ?? M).get({
  url: "/api/v2/ReachService/Policy",
  ...e
}), u6 = (e) => (e.client ?? M).put({
  url: "/api/v2/ReachService/Policy",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), i6 = (e) => (e.client ?? M).delete({
  url: "/api/v2/ReachService/Policy/Defaults",
  ...e
}), s6 = (e) => (e.client ?? M).put({
  url: "/api/v2/ReachService/Policy/Defaults",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), d6 = (e) => (e.client ?? M).get({
  url: "/api/v2/ReachService/Preferences",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), g6 = (e) => (e.client ?? M).get({
  url: "/api/v2/ReachService/Preferences/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), v6 = (e) => (e.client ?? M).delete({
  url: "/api/v2/ReachService/Preferences/Personal",
  ...e
}), h6 = (e) => ((e == null ? void 0 : e.client) ?? M).get({
  url: "/api/v2/ReachService/Preferences/Personal",
  ...e
}), m6 = (e) => ((e == null ? void 0 : e.client) ?? M).put({
  url: "/api/v2/ReachService/Preferences/Personal",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), C6 = (e) => (e.client ?? M).delete({
  url: "/api/v2/ReachService/Preferences/Member",
  ...e
}), S6 = (e) => (e.client ?? M).get({
  url: "/api/v2/ReachService/Preferences/Member",
  ...e
}), y6 = (e) => (e.client ?? M).put({
  url: "/api/v2/ReachService/Preferences/Member",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), T6 = (e) => (e.client ?? M).get({
  url: "/api/v2/ReachService/Rules",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), P6 = (e) => (e.client ?? M).post({
  url: "/api/v2/ReachService/Rules",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), f6 = (e) => (e.client ?? M).get({
  url: "/api/v2/ReachService/Rules/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), I6 = (e) => (e.client ?? M).get({
  url: "/api/v2/ReachService/Rules/{reachRuleId}",
  ...e
}), j6 = (e) => (e.client ?? M).put({
  url: "/api/v2/ReachService/Rules/{reachRuleId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), A6 = (e) => (e.client ?? M).post({
  url: "/api/v2/ReachService/Rules/{reachRuleId}/Enable",
  ...e
}), G6 = (e) => (e.client ?? M).post({
  url: "/api/v2/ReachService/Rules/{reachRuleId}/Disable",
  ...e
}), L6 = (e) => (e.client ?? M).get({
  url: "/api/v2/ReachService/Suppressions",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), R6 = (e) => (e.client ?? M).post({
  url: "/api/v2/ReachService/Suppressions",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), b6 = (e) => (e.client ?? M).get({
  url: "/api/v2/ReachService/Suppressions/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), cSe = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  categoriesGetReachCategories: w0,
  categoriesGetReachCategoryReconciliation: M0,
  decisionsExplainReachRecipientOutcomes: $0,
  decisionsGetReachDecision: B0,
  decisionsGetReachDecisions: E0,
  decisionsGetReachDecisionsCount: D0,
  deliveriesGetReachDeliveries: x0,
  deliveriesGetReachDeliveriesCount: F0,
  deliveriesGetReachDelivery: U0,
  occurrencesExplainReachOccurrence: c6,
  occurrencesGetReachOccurrence: t6,
  occurrencesGetReachOccurrences: r6,
  occurrencesGetReachOccurrencesCount: a6,
  platformGetHealth: W0,
  platformGetHello: H0,
  platformGetManageInfo: Y0,
  platformGetVersion: O0,
  platformMapIdentityApiConfirmEmail: J0,
  platformPostAccountLogout: p0,
  platformPostAccountManageDownloadPersonalData: e6,
  platformPostAccountManageLinkExternalLogin: o0,
  platformPostAccountPerformExternalLogin: X0,
  platformPostForgotPassword: Q0,
  platformPostLogin: V0,
  platformPostManage2Fa: K0,
  platformPostManageInfo: Z0,
  platformPostRefresh: _0,
  platformPostRegister: q0,
  platformPostResendConfirmationEmail: z0,
  platformPostResetPassword: N0,
  policyClearReachPolicy: l6,
  policyClearReachPolicyDefault: i6,
  policyGetReachPolicy: n6,
  policySetReachPolicy: u6,
  policySetReachPolicyDefault: s6,
  preferencesClearMemberReachPreference: C6,
  preferencesClearPersonalReachPreference: v6,
  preferencesGetMemberReachPreferences: S6,
  preferencesGetPersonalReachPreferences: h6,
  preferencesGetReachPreferences: d6,
  preferencesGetReachPreferencesCount: g6,
  preferencesSetMemberReachPreference: y6,
  preferencesSetPersonalReachPreference: m6,
  rulesCreateReachRule: P6,
  rulesDisableReachRule: G6,
  rulesEnableReachRule: A6,
  rulesGetReachRule: I6,
  rulesGetReachRules: T6,
  rulesGetReachRulesCount: f6,
  rulesUpdateReachRuleAudience: j6,
  suppressionsCreateReachSuppression: R6,
  suppressionsGetReachSuppressions: L6,
  suppressionsGetReachSuppressionsCount: b6
}, Symbol.toStringTag, { value: "Module" })), U = x(F()), k6 = (e) => ((e == null ? void 0 : e.client) ?? U).get({
  url: "/version",
  ...e
}), w6 = (e) => ((e == null ? void 0 : e.client) ?? U).get({
  url: "/health",
  ...e
}), M6 = (e) => ((e == null ? void 0 : e.client) ?? U).get({
  url: "/hello",
  ...e
}), E6 = (e) => (e.client ?? U).post({
  url: "/register",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), D6 = (e) => (e.client ?? U).post({
  url: "/login",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), B6 = (e) => (e.client ?? U).post({
  url: "/refresh",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), $6 = (e) => (e.client ?? U).get({
  url: "/confirmEmail",
  ...e
}), x6 = (e) => (e.client ?? U).post({
  url: "/resendConfirmationEmail",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), F6 = (e) => (e.client ?? U).post({
  url: "/forgotPassword",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), U6 = (e) => (e.client ?? U).post({
  url: "/resetPassword",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), O6 = (e) => (e.client ?? U).post({
  url: "/manage/2fa",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), W6 = (e) => ((e == null ? void 0 : e.client) ?? U).get({
  url: "/manage/info",
  ...e
}), H6 = (e) => (e.client ?? U).post({
  url: "/manage/info",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), q6 = (e) => ((e == null ? void 0 : e.client) ?? U).post({
  ...u,
  url: "/Account/PerformExternalLogin",
  ...e,
  headers: {
    "Content-Type": null,
    ...e == null ? void 0 : e.headers
  }
}), V6 = (e) => ((e == null ? void 0 : e.client) ?? U).post({
  ...u,
  url: "/Account/Logout",
  ...e,
  headers: {
    "Content-Type": null,
    ...e == null ? void 0 : e.headers
  }
}), _6 = (e) => ((e == null ? void 0 : e.client) ?? U).post({
  ...u,
  url: "/Account/Manage/LinkExternalLogin",
  ...e,
  headers: {
    "Content-Type": null,
    ...e == null ? void 0 : e.headers
  }
}), J6 = (e) => ((e == null ? void 0 : e.client) ?? U).post({
  url: "/Account/Manage/DownloadPersonalData",
  ...e
}), z6 = (e) => (e.client ?? U).get({
  url: "/api/v2/SalesService/LoyaltyPrograms/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Q6 = (e) => (e.client ?? U).get({
  url: "/api/v2/SalesService/LoyaltyPrograms",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), N6 = (e) => (e.client ?? U).post({
  url: "/api/v2/SalesService/LoyaltyPrograms",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), K6 = (e) => (e.client ?? U).delete({
  url: "/api/v2/SalesService/LoyaltyPrograms/{loyaltyProgramId}",
  ...e
}), Y6 = (e) => (e.client ?? U).get({
  url: "/api/v2/SalesService/LoyaltyPrograms/{loyaltyProgramId}",
  ...e
}), Z6 = (e) => (e.client ?? U).patch({
  url: "/api/v2/SalesService/LoyaltyPrograms/{loyaltyProgramId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), X6 = (e) => (e.client ?? U).put({
  url: "/api/v2/SalesService/LoyaltyPrograms/{loyaltyProgramId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), p6 = (e) => (e.client ?? U).get({
  url: "/api/v2/SalesService/Margins/{marginId}/Details",
  ...e
}), o6 = (e) => (e.client ?? U).get({
  url: "/api/v2/SalesService/PointOfSales/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), e4 = (e) => (e.client ?? U).get({
  url: "/api/v2/SalesService/PointOfSales",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), r4 = (e) => (e.client ?? U).post({
  url: "/api/v2/SalesService/PointOfSales",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), a4 = (e) => (e.client ?? U).delete({
  url: "/api/v2/SalesService/PointOfSales/{pointOfSaleId}",
  ...e
}), t4 = (e) => (e.client ?? U).get({
  url: "/api/v2/SalesService/PointOfSales/{pointOfSaleId}",
  ...e
}), c4 = (e) => (e.client ?? U).patch({
  url: "/api/v2/SalesService/PointOfSales/{pointOfSaleId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), l4 = (e) => (e.client ?? U).put({
  url: "/api/v2/SalesService/PointOfSales/{pointOfSaleId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), n4 = (e) => (e.client ?? U).get({
  url: "/api/v2/SalesService/SalesLiteratures/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), u4 = (e) => (e.client ?? U).get({
  url: "/api/v2/SalesService/SalesLiteratures",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), i4 = (e) => (e.client ?? U).post({
  url: "/api/v2/SalesService/SalesLiteratures",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), s4 = (e) => (e.client ?? U).get({
  url: "/api/v2/SalesService/SalesLiteratures/Extended",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), d4 = (e) => (e.client ?? U).delete({
  url: "/api/v2/SalesService/SalesLiteratures/{salesLiteratureId}",
  ...e
}), g4 = (e) => (e.client ?? U).get({
  url: "/api/v2/SalesService/SalesLiteratures/{salesLiteratureId}",
  ...e
}), v4 = (e) => (e.client ?? U).patch({
  url: "/api/v2/SalesService/SalesLiteratures/{salesLiteratureId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), h4 = (e) => (e.client ?? U).put({
  url: "/api/v2/SalesService/SalesLiteratures/{salesLiteratureId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), m4 = (e) => (e.client ?? U).get({
  url: "/api/v2/SalesService/Stores/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), C4 = (e) => (e.client ?? U).get({
  url: "/api/v2/SalesService/Stores",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), S4 = (e) => (e.client ?? U).post({
  url: "/api/v2/SalesService/Stores",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), y4 = (e) => (e.client ?? U).delete({
  url: "/api/v2/SalesService/Stores/{storeId}",
  ...e
}), T4 = (e) => (e.client ?? U).get({
  url: "/api/v2/SalesService/Stores/{storeId}",
  ...e
}), P4 = (e) => (e.client ?? U).patch({
  url: "/api/v2/SalesService/Stores/{storeId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), f4 = (e) => (e.client ?? U).put({
  url: "/api/v2/SalesService/Stores/{storeId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), lSe = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  loyaltyProgramsCountLoyaltyPrograms: z6,
  loyaltyProgramsCreateLoyaltyProgram: N6,
  loyaltyProgramsDeleteLoyaltyProgram: K6,
  loyaltyProgramsGetLoyaltyProgram: Y6,
  loyaltyProgramsGetLoyaltyPrograms: Q6,
  loyaltyProgramsPatchLoyaltyProgram: Z6,
  loyaltyProgramsUpdateLoyaltyProgram: X6,
  marginsGetQuote: p6,
  platformGetHealth: w6,
  platformGetHello: M6,
  platformGetManageInfo: W6,
  platformGetVersion: k6,
  platformMapIdentityApiConfirmEmail: $6,
  platformPostAccountLogout: V6,
  platformPostAccountManageDownloadPersonalData: J6,
  platformPostAccountManageLinkExternalLogin: _6,
  platformPostAccountPerformExternalLogin: q6,
  platformPostForgotPassword: F6,
  platformPostLogin: D6,
  platformPostManage2Fa: O6,
  platformPostManageInfo: H6,
  platformPostRefresh: B6,
  platformPostRegister: E6,
  platformPostResendConfirmationEmail: x6,
  platformPostResetPassword: U6,
  pointOfSalesCountPointOfSales: o6,
  pointOfSalesCreatePointOfSale: r4,
  pointOfSalesDeletePointOfSale: a4,
  pointOfSalesGetPointOfSale: t4,
  pointOfSalesGetPointOfSales: e4,
  pointOfSalesPatchPointOfSale: c4,
  pointOfSalesUpdatePointOfSale: l4,
  salesLiteraturesCountSalesLiteratures: n4,
  salesLiteraturesCreateSalesLiterature: i4,
  salesLiteraturesDeleteSalesLiterature: d4,
  salesLiteraturesGetExtendedSalesLiteratures: s4,
  salesLiteraturesGetSalesLiterature: g4,
  salesLiteraturesGetSalesLiteratures: u4,
  salesLiteraturesPatchSalesLiterature: v4,
  salesLiteraturesUpdateSalesLiterature: h4,
  storesCountStores: m4,
  storesCreateStore: S4,
  storesDeleteStore: y4,
  storesGetStore: T4,
  storesGetStores: C4,
  storesPatchStore: P4,
  storesUpdateStore: f4
}, Symbol.toStringTag, { value: "Module" })), p = x(F()), I4 = (e) => ((e == null ? void 0 : e.client) ?? p).get({
  url: "/version",
  ...e
}), j4 = (e) => ((e == null ? void 0 : e.client) ?? p).get({
  url: "/health",
  ...e
}), A4 = (e) => ((e == null ? void 0 : e.client) ?? p).get({
  url: "/hello",
  ...e
}), G4 = (e) => (e.client ?? p).post({
  url: "/register",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), L4 = (e) => (e.client ?? p).post({
  url: "/login",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), R4 = (e) => (e.client ?? p).post({
  url: "/refresh",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), b4 = (e) => (e.client ?? p).get({
  url: "/confirmEmail",
  ...e
}), k4 = (e) => (e.client ?? p).post({
  url: "/resendConfirmationEmail",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), w4 = (e) => (e.client ?? p).post({
  url: "/forgotPassword",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), M4 = (e) => (e.client ?? p).post({
  url: "/resetPassword",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), E4 = (e) => (e.client ?? p).post({
  url: "/manage/2fa",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), D4 = (e) => ((e == null ? void 0 : e.client) ?? p).get({
  url: "/manage/info",
  ...e
}), B4 = (e) => (e.client ?? p).post({
  url: "/manage/info",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), $4 = (e) => ((e == null ? void 0 : e.client) ?? p).post({
  ...u,
  url: "/Account/PerformExternalLogin",
  ...e,
  headers: {
    "Content-Type": null,
    ...e == null ? void 0 : e.headers
  }
}), x4 = (e) => ((e == null ? void 0 : e.client) ?? p).post({
  ...u,
  url: "/Account/Logout",
  ...e,
  headers: {
    "Content-Type": null,
    ...e == null ? void 0 : e.headers
  }
}), F4 = (e) => ((e == null ? void 0 : e.client) ?? p).post({
  ...u,
  url: "/Account/Manage/LinkExternalLogin",
  ...e,
  headers: {
    "Content-Type": null,
    ...e == null ? void 0 : e.headers
  }
}), U4 = (e) => ((e == null ? void 0 : e.client) ?? p).post({
  url: "/Account/Manage/DownloadPersonalData",
  ...e
}), O4 = (e) => (e.client ?? p).get({
  url: "/api/v2/SearchService/Query",
  ...e
}), W4 = (e) => (e.client ?? p).post({
  url: "/api/v2/SearchService/Query",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), H4 = (e) => (e.client ?? p).get({
  url: "/api/v2/SearchService/Availability",
  ...e
}), q4 = (e) => (e.client ?? p).post({
  url: "/api/v2/SearchService/Index/Provision",
  ...e
}), nSe = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  platformGetHealth: j4,
  platformGetHello: A4,
  platformGetManageInfo: D4,
  platformGetVersion: I4,
  platformMapIdentityApiConfirmEmail: b4,
  platformPostAccountLogout: x4,
  platformPostAccountManageDownloadPersonalData: U4,
  platformPostAccountManageLinkExternalLogin: F4,
  platformPostAccountPerformExternalLogin: $4,
  platformPostForgotPassword: w4,
  platformPostLogin: L4,
  platformPostManage2Fa: E4,
  platformPostManageInfo: B4,
  platformPostRefresh: R4,
  platformPostRegister: G4,
  platformPostResendConfirmationEmail: k4,
  platformPostResetPassword: M4,
  searchGetAvailability: H4,
  searchProvisionIndex: q4,
  searchSearch: O4,
  searchSearchStructured: W4
}, Symbol.toStringTag, { value: "Module" })), S = x(F()), V4 = (e) => (e.client ?? S).get({
  url: "/api/v2/SecurityService/ApplicationPrincipals",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), _4 = (e) => (e.client ?? S).get({
  url: "/api/v2/SecurityService/ApplicationPrincipals/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), J4 = (e) => (e.client ?? S).get({
  url: "/api/v2/SecurityService/ApplicationPrincipals/{principalId}",
  ...e
}), z4 = (e) => (e.client ?? S).post({
  url: "/api/v2/SecurityService/ApplicationPrincipals/Provision",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Q4 = (e) => (e.client ?? S).post({
  url: "/api/v2/SecurityService/ApplicationPrincipals/{principalId}/Permissions",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), N4 = (e) => (e.client ?? S).delete({
  url: "/api/v2/SecurityService/ApplicationPrincipals/{principalId}/Permissions/{permission}",
  ...e
}), K4 = (e) => (e.client ?? S).post({
  url: "/api/v2/SecurityService/ApplicationPrincipals/{principalId}/Enable",
  ...e
}), Y4 = (e) => (e.client ?? S).post({
  url: "/api/v2/SecurityService/ApplicationPrincipals/{principalId}/Suspend",
  ...e
}), Z4 = (e) => (e.client ?? S).post({
  url: "/api/v2/SecurityService/ApplicationPrincipals/{principalId}/Disable",
  ...e
}), X4 = (e) => (e.client ?? S).get({
  url: "/api/v2/SecurityService/Applications",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), p4 = (e) => (e.client ?? S).post({
  url: "/api/v2/SecurityService/Applications",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), o4 = (e) => (e.client ?? S).get({
  url: "/api/v2/SecurityService/Applications/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), e8 = (e) => (e.client ?? S).delete({
  url: "/api/v2/SecurityService/Applications/{applicationId}",
  ...e
}), r8 = (e) => (e.client ?? S).get({
  url: "/api/v2/SecurityService/Applications/{applicationId}",
  ...e
}), a8 = (e) => (e.client ?? S).patch({
  url: "/api/v2/SecurityService/Applications/{applicationId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), t8 = (e) => (e.client ?? S).put({
  url: "/api/v2/SecurityService/Applications/{applicationId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), c8 = (e) => (e.client ?? S).get({
  url: "/api/v2/SecurityService/Applications/{applicationId}/Permissions",
  ...e
}), l8 = (e) => (e.client ?? S).get({
  url: "/api/v2/SecurityService/Applications/{applicationId}/Roles",
  ...e
}), n8 = (e) => ((e == null ? void 0 : e.client) ?? S).get({
  url: "/version",
  ...e
}), u8 = (e) => ((e == null ? void 0 : e.client) ?? S).get({
  url: "/health",
  ...e
}), i8 = (e) => ((e == null ? void 0 : e.client) ?? S).get({
  url: "/hello",
  ...e
}), s8 = (e) => (e.client ?? S).post({
  url: "/register",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), d8 = (e) => (e.client ?? S).post({
  url: "/login",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), g8 = (e) => (e.client ?? S).post({
  url: "/refresh",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), v8 = (e) => (e.client ?? S).get({
  url: "/confirmEmail",
  ...e
}), h8 = (e) => (e.client ?? S).post({
  url: "/resendConfirmationEmail",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), m8 = (e) => (e.client ?? S).post({
  url: "/forgotPassword",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), C8 = (e) => (e.client ?? S).post({
  url: "/resetPassword",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), S8 = (e) => (e.client ?? S).post({
  url: "/manage/2fa",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), y8 = (e) => ((e == null ? void 0 : e.client) ?? S).get({
  url: "/manage/info",
  ...e
}), T8 = (e) => (e.client ?? S).post({
  url: "/manage/info",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), P8 = (e) => ((e == null ? void 0 : e.client) ?? S).post({
  ...u,
  url: "/Account/PerformExternalLogin",
  ...e,
  headers: {
    "Content-Type": null,
    ...e == null ? void 0 : e.headers
  }
}), f8 = (e) => ((e == null ? void 0 : e.client) ?? S).post({
  ...u,
  url: "/Account/Logout",
  ...e,
  headers: {
    "Content-Type": null,
    ...e == null ? void 0 : e.headers
  }
}), I8 = (e) => ((e == null ? void 0 : e.client) ?? S).post({
  ...u,
  url: "/Account/Manage/LinkExternalLogin",
  ...e,
  headers: {
    "Content-Type": null,
    ...e == null ? void 0 : e.headers
  }
}), j8 = (e) => ((e == null ? void 0 : e.client) ?? S).post({
  url: "/Account/Manage/DownloadPersonalData",
  ...e
}), A8 = (e) => (e.client ?? S).get({
  url: "/api/v2/SecurityService/Logs",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), G8 = (e) => (e.client ?? S).get({
  url: "/api/v2/SecurityService/Logs/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), L8 = (e) => ((e == null ? void 0 : e.client) ?? S).get({
  url: "/api/v2/SecurityService/Logs/Me",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), R8 = (e) => ((e == null ? void 0 : e.client) ?? S).get({
  url: "/api/v2/SecurityService/Logs/Me/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), b8 = (e) => (e.client ?? S).get({
  url: "/api/v2/SecurityService/OAuthApplications",
  ...e
}), k8 = (e) => (e.client ?? S).post({
  url: "/api/v2/SecurityService/OAuthApplications",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), w8 = (e) => (e.client ?? S).get({
  url: "/api/v2/SecurityService/OAuthApplications/Count",
  ...e
}), M8 = (e) => (e.client ?? S).delete({
  url: "/api/v2/SecurityService/OAuthApplications/{applicationId}",
  ...e
}), E8 = (e) => (e.client ?? S).get({
  url: "/api/v2/SecurityService/OAuthApplications/{applicationId}",
  ...e
}), D8 = (e) => (e.client ?? S).patch({
  url: "/api/v2/SecurityService/OAuthApplications/{applicationId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), B8 = (e) => (e.client ?? S).put({
  url: "/api/v2/SecurityService/OAuthApplications/{applicationId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), $8 = (e) => (e.client ?? S).get({
  url: "/api/v2/SecurityService/OAuthApplications/Authorizations",
  ...e
}), x8 = (e) => (e.client ?? S).get({
  url: "/api/v2/SecurityService/OAuthApplications/Authorizations/Count",
  ...e
}), F8 = (e) => (e.client ?? S).get({
  url: "/api/v2/SecurityService/OAuthApplications/Authorizations/{authorizationId}",
  ...e
}), U8 = (e) => (e.client ?? S).get({
  url: "/api/v2/SecurityService/Permissions",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), O8 = (e) => (e.client ?? S).post({
  url: "/api/v2/SecurityService/Permissions",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), W8 = (e) => (e.client ?? S).get({
  url: "/api/v2/SecurityService/Permissions/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), H8 = (e) => (e.client ?? S).delete({
  url: "/api/v2/SecurityService/Permissions/{securityPermissionId}",
  ...e
}), q8 = (e) => (e.client ?? S).get({
  url: "/api/v2/SecurityService/Permissions/{securityPermissionId}",
  ...e
}), V8 = (e) => (e.client ?? S).patch({
  url: "/api/v2/SecurityService/Permissions/{securityPermissionId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), _8 = (e) => (e.client ?? S).put({
  url: "/api/v2/SecurityService/Permissions/{securityPermissionId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), J8 = (e) => (e.client ?? S).delete({
  url: "/api/v2/SecurityService/Permissions/{securityPermissionId}/Roles/{securityRoleId}",
  ...e
}), z8 = (e) => (e.client ?? S).post({
  url: "/api/v2/SecurityService/Permissions/{securityPermissionId}/Roles/{securityRoleId}",
  ...e
}), Q8 = (e) => (e.client ?? S).get({
  url: "/api/v2/SecurityService/Permissions/{securityPermissionId}/Roles",
  ...e
}), N8 = (e) => (e.client ?? S).get({
  url: "/api/v2/SecurityService/Permissions/{securityPermissionId}/Applications",
  ...e
}), K8 = (e) => (e.client ?? S).get({
  url: "/api/v2/SecurityService/Permissions/{securityPermissionId}/Enrollments",
  ...e
}), Y8 = (e) => (e.client ?? S).delete({
  url: "/api/v2/SecurityService/Permissions/{securityPermissionId}/Enrollments/{enrollmentId}",
  ...e
}), Z8 = (e) => (e.client ?? S).post({
  url: "/api/v2/SecurityService/Permissions/{securityPermissionId}/Enrollments/{enrollmentId}",
  ...e
}), X8 = (e) => (e.client ?? S).delete({
  url: "/api/v2/SecurityService/Permissions/{securityPermissionId}/Applications/{applicationId}",
  ...e
}), p8 = (e) => (e.client ?? S).post({
  url: "/api/v2/SecurityService/Permissions/{securityPermissionId}/Applications/{applicationId}",
  ...e
}), o8 = (e) => (e.client ?? S).get({
  url: "/api/v2/SecurityService/Permissions/ByEnrollment/{enrollmentId}",
  ...e
}), eZ = (e) => (e.client ?? S).get({
  url: "/api/v2/SecurityService/Permissions/Mine",
  ...e
}), rZ = (e) => (e.client ?? S).get({
  url: "/api/v2/SecurityService/Permissions/GrantableFor/{enrollmentId}",
  ...e
}), aZ = (e) => (e.client ?? S).get({
  url: "/api/v2/SecurityService/Roles",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), tZ = (e) => (e.client ?? S).post({
  url: "/api/v2/SecurityService/Roles",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), cZ = (e) => (e.client ?? S).get({
  url: "/api/v2/SecurityService/Roles/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), lZ = (e) => (e.client ?? S).delete({
  url: "/api/v2/SecurityService/Roles/{securityRoleId}",
  ...e
}), nZ = (e) => (e.client ?? S).get({
  url: "/api/v2/SecurityService/Roles/{securityRoleId}",
  ...e
}), uZ = (e) => (e.client ?? S).patch({
  url: "/api/v2/SecurityService/Roles/{securityRoleId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), iZ = (e) => (e.client ?? S).put({
  url: "/api/v2/SecurityService/Roles/{securityRoleId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), sZ = (e) => (e.client ?? S).get({
  url: "/api/v2/SecurityService/Roles/{securityRoleId}/Permissions",
  ...e
}), dZ = (e) => (e.client ?? S).delete({
  url: "/api/v2/SecurityService/Roles/{securityRoleId}/Permissions/{securityPermissionId}",
  ...e
}), gZ = (e) => (e.client ?? S).post({
  url: "/api/v2/SecurityService/Roles/{securityRoleId}/Permissions/{securityPermissionId}",
  ...e
}), vZ = (e) => (e.client ?? S).get({
  url: "/api/v2/SecurityService/Roles/{securityRoleId}/Enrollments",
  ...e
}), hZ = (e) => (e.client ?? S).get({
  url: "/api/v2/SecurityService/Roles/{securityRoleId}/Applications",
  ...e
}), mZ = (e) => (e.client ?? S).delete({
  url: "/api/v2/SecurityService/Roles/{securityRoleId}/Enrollments/{enrollmentId}",
  ...e
}), CZ = (e) => (e.client ?? S).post({
  url: "/api/v2/SecurityService/Roles/{securityRoleId}/Enrollments/{enrollmentId}",
  ...e
}), SZ = (e) => (e.client ?? S).delete({
  url: "/api/v2/SecurityService/Roles/{securityRoleId}/Applications/{applicationId}",
  ...e
}), yZ = (e) => (e.client ?? S).post({
  url: "/api/v2/SecurityService/Roles/{securityRoleId}/Applications/{applicationId}",
  ...e
}), TZ = (e) => (e.client ?? S).get({
  url: "/api/v2/SecurityService/Roles/ByEnrollment/{enrollmentId}",
  ...e
}), PZ = (e) => (e.client ?? S).get({
  url: "/api/v2/SecurityService/SecurityCertificates",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), fZ = (e) => (e.client ?? S).get({
  url: "/api/v2/SecurityService/SecurityCertificates/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), IZ = (e) => (e.client ?? S).get({
  url: "/api/v2/SecurityService/SecurityLogs",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), jZ = (e) => (e.client ?? S).get({
  url: "/api/v2/SecurityService/SecurityLogs/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), AZ = (e) => (e.client ?? S).get({
  url: "/api/v2/SecurityService/Webhooks",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), GZ = (e) => (e.client ?? S).get({
  url: "/api/v2/SecurityService/Webhooks/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), uSe = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  applicationPrincipalsDisableApplicationPrincipal: Z4,
  applicationPrincipalsEnableApplicationPrincipal: K4,
  applicationPrincipalsGetApplicationPrincipal: J4,
  applicationPrincipalsGetApplicationPrincipals: V4,
  applicationPrincipalsGetApplicationPrincipalsCount: _4,
  applicationPrincipalsGrantPermission: Q4,
  applicationPrincipalsProvisionApplicationPrincipal: z4,
  applicationPrincipalsRevokePermission: N4,
  applicationPrincipalsSuspendApplicationPrincipal: Y4,
  applicationsCreateBusinessApplication: p4,
  applicationsDeleteBusinessApplication: e8,
  applicationsGetBusinessApplicationById: r8,
  applicationsGetBusinessApplications: X4,
  applicationsGetBusinessApplicationsCount: o4,
  applicationsGetPermissionsByApplication: c8,
  applicationsGetRolesByApplication: l8,
  applicationsPatchBusinessApplication: a8,
  applicationsUpdateBusinessApplication: t8,
  logsGetLogs: A8,
  logsGetLogsCount: G8,
  logsGetMyLogs: L8,
  logsGetMyLogsCount: R8,
  oAuthApplicationsCreateOAuthApplication: k8,
  oAuthApplicationsDeleteOAuthApplication: M8,
  oAuthApplicationsGetOAuthApplicationById: E8,
  oAuthApplicationsGetOAuthApplications: b8,
  oAuthApplicationsGetOAuthApplicationsCount: w8,
  oAuthApplicationsGetOAuthAuthorizationById: F8,
  oAuthApplicationsGetOAuthAuthorizations: $8,
  oAuthApplicationsGetOAuthAuthorizationsCount: x8,
  oAuthApplicationsPatchOAuthApplication: D8,
  oAuthApplicationsUpdateOAuthApplication: B8,
  permissionsAssignPermissionToBusinessApplication: p8,
  permissionsAssignPermissionToEnrollment: Z8,
  permissionsAssignRoleToPermission: z8,
  permissionsCreatePermission: O8,
  permissionsDeletePermission: H8,
  permissionsGetApplicationsByPermission: N8,
  permissionsGetEnrollmentsByPermission: K8,
  permissionsGetGrantablePermissionsForEnrollment: rZ,
  permissionsGetMyPermissions: eZ,
  permissionsGetPermission: q8,
  permissionsGetPermissions: U8,
  permissionsGetPermissionsByEnrollment: o8,
  permissionsGetPermissionsCount: W8,
  permissionsGetRolesByPermission: Q8,
  permissionsPatchPermission: V8,
  permissionsRevokePermissionFromBusinessApplication: X8,
  permissionsRevokePermissionFromEnrollment: Y8,
  permissionsRevokeRoleFromPermission: J8,
  permissionsUpdatePermission: _8,
  platformGetHealth: u8,
  platformGetHello: i8,
  platformGetManageInfo: y8,
  platformGetVersion: n8,
  platformMapIdentityApiConfirmEmail: v8,
  platformPostAccountLogout: f8,
  platformPostAccountManageDownloadPersonalData: j8,
  platformPostAccountManageLinkExternalLogin: I8,
  platformPostAccountPerformExternalLogin: P8,
  platformPostForgotPassword: m8,
  platformPostLogin: d8,
  platformPostManage2Fa: S8,
  platformPostManageInfo: T8,
  platformPostRefresh: g8,
  platformPostRegister: s8,
  platformPostResendConfirmationEmail: h8,
  platformPostResetPassword: C8,
  rolesAssignPermissionToRole: gZ,
  rolesAssignRoleToBusinessApplication: yZ,
  rolesAssignRoleToEnrollment: CZ,
  rolesCreateRole: tZ,
  rolesDeleteRole: lZ,
  rolesGetApplicationsByRole: hZ,
  rolesGetEnrollmentsByRole: vZ,
  rolesGetRole: nZ,
  rolesGetRolePermissions: sZ,
  rolesGetRoles: aZ,
  rolesGetRolesByEnrollment: TZ,
  rolesGetRolesCount: cZ,
  rolesPatchRole: uZ,
  rolesRevokePermissionFromRole: dZ,
  rolesRevokeRoleFromBusinessApplication: SZ,
  rolesRevokeRoleFromEnrollment: mZ,
  rolesUpdateRole: iZ,
  securityCertificatesGetSecurityCertificates: PZ,
  securityCertificatesGetSecurityCertificatesCount: fZ,
  securityLogsGetSecurityLogs: IZ,
  securityLogsGetSecurityLogsCount: jZ,
  webhooksGetWebhookRequests: AZ,
  webhooksGetWebhookRequestsCount: GZ
}, Symbol.toStringTag, { value: "Module" })), G = x(F()), LZ = (e) => ((e == null ? void 0 : e.client) ?? G).get({
  url: "/version",
  ...e
}), RZ = (e) => ((e == null ? void 0 : e.client) ?? G).get({
  url: "/health",
  ...e
}), bZ = (e) => ((e == null ? void 0 : e.client) ?? G).get({
  url: "/hello",
  ...e
}), kZ = (e) => (e.client ?? G).post({
  url: "/register",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), wZ = (e) => (e.client ?? G).post({
  url: "/login",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), MZ = (e) => (e.client ?? G).post({
  url: "/refresh",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), EZ = (e) => (e.client ?? G).get({
  url: "/confirmEmail",
  ...e
}), DZ = (e) => (e.client ?? G).post({
  url: "/resendConfirmationEmail",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), BZ = (e) => (e.client ?? G).post({
  url: "/forgotPassword",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), $Z = (e) => (e.client ?? G).post({
  url: "/resetPassword",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), xZ = (e) => (e.client ?? G).post({
  url: "/manage/2fa",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), FZ = (e) => ((e == null ? void 0 : e.client) ?? G).get({
  url: "/manage/info",
  ...e
}), UZ = (e) => (e.client ?? G).post({
  url: "/manage/info",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), OZ = (e) => ((e == null ? void 0 : e.client) ?? G).post({
  ...u,
  url: "/Account/PerformExternalLogin",
  ...e,
  headers: {
    "Content-Type": null,
    ...e == null ? void 0 : e.headers
  }
}), WZ = (e) => ((e == null ? void 0 : e.client) ?? G).post({
  ...u,
  url: "/Account/Logout",
  ...e,
  headers: {
    "Content-Type": null,
    ...e == null ? void 0 : e.headers
  }
}), HZ = (e) => ((e == null ? void 0 : e.client) ?? G).post({
  ...u,
  url: "/Account/Manage/LinkExternalLogin",
  ...e,
  headers: {
    "Content-Type": null,
    ...e == null ? void 0 : e.headers
  }
}), qZ = (e) => ((e == null ? void 0 : e.client) ?? G).post({
  url: "/Account/Manage/DownloadPersonalData",
  ...e
}), VZ = (e) => (e.client ?? G).get({
  url: "/api/v2/ServicesService/ServiceCases",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), _Z = (e) => (e.client ?? G).post({
  url: "/api/v2/ServicesService/ServiceCases",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), JZ = (e) => (e.client ?? G).get({
  url: "/api/v2/ServicesService/ServiceCases/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), zZ = (e) => (e.client ?? G).delete({
  url: "/api/v2/ServicesService/ServiceCases/{serviceCaseId}",
  ...e
}), QZ = (e) => (e.client ?? G).get({
  url: "/api/v2/ServicesService/ServiceCases/{serviceCaseId}",
  ...e
}), NZ = (e) => (e.client ?? G).patch({
  url: "/api/v2/ServicesService/ServiceCases/{serviceCaseId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), KZ = (e) => (e.client ?? G).put({
  url: "/api/v2/ServicesService/ServiceCases/{serviceCaseId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), YZ = (e) => (e.client ?? G).get({
  url: "/api/v2/ServicesService/ServiceCaseTypes",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), ZZ = (e) => (e.client ?? G).post({
  url: "/api/v2/ServicesService/ServiceCaseTypes",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), XZ = (e) => (e.client ?? G).get({
  url: "/api/v2/ServicesService/ServiceCaseTypes/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), pZ = (e) => (e.client ?? G).delete({
  url: "/api/v2/ServicesService/ServiceCaseTypes/{serviceCaseTypeId}",
  ...e
}), oZ = (e) => (e.client ?? G).get({
  url: "/api/v2/ServicesService/ServiceCaseTypes/{serviceCaseTypeId}",
  ...e
}), e5 = (e) => (e.client ?? G).patch({
  url: "/api/v2/ServicesService/ServiceCaseTypes/{serviceCaseTypeId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), r5 = (e) => (e.client ?? G).put({
  url: "/api/v2/ServicesService/ServiceCaseTypes/{serviceCaseTypeId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), a5 = (e) => (e.client ?? G).get({
  url: "/api/v2/ServicesService/ServiceLevelAgreements",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), t5 = (e) => (e.client ?? G).post({
  url: "/api/v2/ServicesService/ServiceLevelAgreements",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), c5 = (e) => (e.client ?? G).get({
  url: "/api/v2/ServicesService/ServiceLevelAgreements/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), l5 = (e) => (e.client ?? G).delete({
  url: "/api/v2/ServicesService/ServiceLevelAgreements/{serviceLevelAgreementId}",
  ...e
}), n5 = (e) => (e.client ?? G).get({
  url: "/api/v2/ServicesService/ServiceLevelAgreements/{serviceLevelAgreementId}",
  ...e
}), u5 = (e) => (e.client ?? G).patch({
  url: "/api/v2/ServicesService/ServiceLevelAgreements/{serviceLevelAgreementId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), i5 = (e) => (e.client ?? G).put({
  url: "/api/v2/ServicesService/ServiceLevelAgreements/{serviceLevelAgreementId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), s5 = (e) => (e.client ?? G).get({
  url: "/api/v2/ServicesService/ServiceLevels",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), d5 = (e) => (e.client ?? G).get({
  url: "/api/v2/ServicesService/ServiceLevels/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), g5 = (e) => (e.client ?? G).get({
  url: "/api/v2/ServicesService/Services/{serviceId}/ServiceLevels",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), v5 = (e) => (e.client ?? G).post({
  url: "/api/v2/ServicesService/Services/{serviceId}/ServiceLevels",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), h5 = (e) => (e.client ?? G).get({
  url: "/api/v2/ServicesService/Services/{serviceId}/ServiceLevels/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), m5 = (e) => (e.client ?? G).delete({
  url: "/api/v2/ServicesService/Services/{serviceId}/ServiceLevels/{serviceLevelId}",
  ...e
}), C5 = (e) => (e.client ?? G).get({
  url: "/api/v2/ServicesService/Services/{serviceId}/ServiceLevels/{serviceLevelId}",
  ...e
}), S5 = (e) => (e.client ?? G).patch({
  url: "/api/v2/ServicesService/Services/{serviceId}/ServiceLevels/{serviceLevelId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), y5 = (e) => (e.client ?? G).put({
  url: "/api/v2/ServicesService/Services/{serviceId}/ServiceLevels/{serviceLevelId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), T5 = (e) => (e.client ?? G).get({
  url: "/api/v2/ServicesService/ServiceQueues",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), P5 = (e) => (e.client ?? G).post({
  url: "/api/v2/ServicesService/ServiceQueues",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), f5 = (e) => (e.client ?? G).get({
  url: "/api/v2/ServicesService/ServiceQueues/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), I5 = (e) => (e.client ?? G).delete({
  url: "/api/v2/ServicesService/ServiceQueues/{serviceQueueId}",
  ...e
}), j5 = (e) => (e.client ?? G).get({
  url: "/api/v2/ServicesService/ServiceQueues/{serviceQueueId}",
  ...e
}), A5 = (e) => (e.client ?? G).patch({
  url: "/api/v2/ServicesService/ServiceQueues/{serviceQueueId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), G5 = (e) => (e.client ?? G).put({
  url: "/api/v2/ServicesService/ServiceQueues/{serviceQueueId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), L5 = (e) => (e.client ?? G).get({
  url: "/api/v2/ServicesService/Services",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), R5 = (e) => (e.client ?? G).post({
  url: "/api/v2/ServicesService/Services",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), b5 = (e) => (e.client ?? G).get({
  url: "/api/v2/ServicesService/Services/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), k5 = (e) => (e.client ?? G).delete({
  url: "/api/v2/ServicesService/Services/{serviceId}",
  ...e
}), w5 = (e) => (e.client ?? G).get({
  url: "/api/v2/ServicesService/Services/{serviceId}",
  ...e
}), M5 = (e) => (e.client ?? G).patch({
  url: "/api/v2/ServicesService/Services/{serviceId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), E5 = (e) => (e.client ?? G).put({
  url: "/api/v2/ServicesService/Services/{serviceId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), iSe = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  platformGetHealth: RZ,
  platformGetHello: bZ,
  platformGetManageInfo: FZ,
  platformGetVersion: LZ,
  platformMapIdentityApiConfirmEmail: EZ,
  platformPostAccountLogout: WZ,
  platformPostAccountManageDownloadPersonalData: qZ,
  platformPostAccountManageLinkExternalLogin: HZ,
  platformPostAccountPerformExternalLogin: OZ,
  platformPostForgotPassword: BZ,
  platformPostLogin: wZ,
  platformPostManage2Fa: xZ,
  platformPostManageInfo: UZ,
  platformPostRefresh: MZ,
  platformPostRegister: kZ,
  platformPostResendConfirmationEmail: DZ,
  platformPostResetPassword: $Z,
  serviceCaseTypesCreateServiceCaseType: ZZ,
  serviceCaseTypesDeleteServiceCaseType: pZ,
  serviceCaseTypesGetServiceCaseTypeById: oZ,
  serviceCaseTypesGetServiceCaseTypes: YZ,
  serviceCaseTypesGetServiceCaseTypesCount: XZ,
  serviceCaseTypesPatchServiceCaseType: e5,
  serviceCaseTypesUpdateServiceCaseType: r5,
  serviceCasesCreateServiceCase: _Z,
  serviceCasesDeleteServiceCase: zZ,
  serviceCasesGetServiceCaseById: QZ,
  serviceCasesGetServiceCases: VZ,
  serviceCasesGetServiceCasesCount: JZ,
  serviceCasesPatchServiceCase: NZ,
  serviceCasesUpdateServiceCase: KZ,
  serviceLevelAgreementsCreateServiceLevelAgreement: t5,
  serviceLevelAgreementsDeleteServiceLevelAgreement: l5,
  serviceLevelAgreementsGetServiceLevelAgreementById: n5,
  serviceLevelAgreementsGetServiceLevelAgreements: a5,
  serviceLevelAgreementsGetServiceLevelAgreementsCount: c5,
  serviceLevelAgreementsPatchServiceLevelAgreement: u5,
  serviceLevelAgreementsUpdateServiceLevelAgreement: i5,
  serviceLevelsCountAllServiceLevels: d5,
  serviceLevelsCreateServiceLevel: v5,
  serviceLevelsDeleteServiceLevel: m5,
  serviceLevelsGetAllServiceLevels: s5,
  serviceLevelsGetServiceLevelById: C5,
  serviceLevelsGetServiceLevels: g5,
  serviceLevelsGetServiceLevelsCount: h5,
  serviceLevelsPatchServiceLevel: S5,
  serviceLevelsUpdateServiceLevel: y5,
  serviceQueuesCreateServiceQueue: P5,
  serviceQueuesDeleteServiceQueue: I5,
  serviceQueuesGetServiceQueueById: j5,
  serviceQueuesGetServiceQueues: T5,
  serviceQueuesGetServiceQueuesCount: f5,
  serviceQueuesPatchServiceQueue: A5,
  serviceQueuesUpdateServiceQueue: G5,
  servicesCreateService: R5,
  servicesDeleteService: k5,
  servicesGetServiceById: w5,
  servicesGetServices: L5,
  servicesGetServicesCount: b5,
  servicesPatchService: M5,
  servicesUpdateService: E5
}, Symbol.toStringTag, { value: "Module" })), T = x(F()), D5 = (e) => (e.client ?? T).get({
  url: "/api/v2/ShipmentsService/BillsOfLading",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), B5 = (e) => (e.client ?? T).post({
  url: "/api/v2/ShipmentsService/BillsOfLading",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), $5 = (e) => (e.client ?? T).get({
  url: "/api/v2/ShipmentsService/BillsOfLading/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), x5 = (e) => (e.client ?? T).delete({
  url: "/api/v2/ShipmentsService/BillsOfLading/{billOfLadingId}",
  ...e
}), F5 = (e) => (e.client ?? T).get({
  url: "/api/v2/ShipmentsService/BillsOfLading/{billOfLadingId}",
  ...e
}), U5 = (e) => (e.client ?? T).patch({
  url: "/api/v2/ShipmentsService/BillsOfLading/{billOfLadingId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), O5 = (e) => (e.client ?? T).put({
  url: "/api/v2/ShipmentsService/BillsOfLading/{billOfLadingId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), W5 = (e) => (e.client ?? T).get({
  url: "/api/v2/ShipmentsService/BillsOfLading/{billOfLadingId}/Lines",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), H5 = (e) => (e.client ?? T).post({
  url: "/api/v2/ShipmentsService/BillsOfLading/{billOfLadingId}/Lines",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), q5 = (e) => (e.client ?? T).get({
  url: "/api/v2/ShipmentsService/BillsOfLading/{billOfLadingId}/Lines/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), V5 = (e) => (e.client ?? T).delete({
  url: "/api/v2/ShipmentsService/BillsOfLading/{billOfLadingId}/Lines/{lineId}",
  ...e
}), _5 = (e) => (e.client ?? T).get({
  url: "/api/v2/ShipmentsService/BillsOfLading/{billOfLadingId}/Lines/{lineId}",
  ...e
}), J5 = (e) => (e.client ?? T).patch({
  url: "/api/v2/ShipmentsService/BillsOfLading/{billOfLadingId}/Lines/{lineId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), z5 = (e) => (e.client ?? T).put({
  url: "/api/v2/ShipmentsService/BillsOfLading/{billOfLadingId}/Lines/{lineId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Q5 = (e) => ((e == null ? void 0 : e.client) ?? T).get({
  url: "/version",
  ...e
}), N5 = (e) => ((e == null ? void 0 : e.client) ?? T).get({
  url: "/health",
  ...e
}), K5 = (e) => ((e == null ? void 0 : e.client) ?? T).get({
  url: "/hello",
  ...e
}), Y5 = (e) => (e.client ?? T).post({
  url: "/register",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Z5 = (e) => (e.client ?? T).post({
  url: "/login",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), X5 = (e) => (e.client ?? T).post({
  url: "/refresh",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), p5 = (e) => (e.client ?? T).get({
  url: "/confirmEmail",
  ...e
}), o5 = (e) => (e.client ?? T).post({
  url: "/resendConfirmationEmail",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), e7 = (e) => (e.client ?? T).post({
  url: "/forgotPassword",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), r7 = (e) => (e.client ?? T).post({
  url: "/resetPassword",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), a7 = (e) => (e.client ?? T).post({
  url: "/manage/2fa",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), t7 = (e) => ((e == null ? void 0 : e.client) ?? T).get({
  url: "/manage/info",
  ...e
}), c7 = (e) => (e.client ?? T).post({
  url: "/manage/info",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), l7 = (e) => ((e == null ? void 0 : e.client) ?? T).post({
  ...u,
  url: "/Account/PerformExternalLogin",
  ...e,
  headers: {
    "Content-Type": null,
    ...e == null ? void 0 : e.headers
  }
}), n7 = (e) => ((e == null ? void 0 : e.client) ?? T).post({
  ...u,
  url: "/Account/Logout",
  ...e,
  headers: {
    "Content-Type": null,
    ...e == null ? void 0 : e.headers
  }
}), u7 = (e) => ((e == null ? void 0 : e.client) ?? T).post({
  ...u,
  url: "/Account/Manage/LinkExternalLogin",
  ...e,
  headers: {
    "Content-Type": null,
    ...e == null ? void 0 : e.headers
  }
}), i7 = (e) => ((e == null ? void 0 : e.client) ?? T).post({
  url: "/Account/Manage/DownloadPersonalData",
  ...e
}), s7 = (e) => (e.client ?? T).get({
  url: "/api/v2/ShipmentsService/ItemShippingPolicies",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), d7 = (e) => (e.client ?? T).post({
  url: "/api/v2/ShipmentsService/ItemShippingPolicies",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), g7 = (e) => (e.client ?? T).get({
  url: "/api/v2/ShipmentsService/ItemShippingPolicies/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), v7 = (e) => (e.client ?? T).delete({
  url: "/api/v2/ShipmentsService/ItemShippingPolicies/{policyId}",
  ...e
}), h7 = (e) => (e.client ?? T).get({
  url: "/api/v2/ShipmentsService/ItemShippingPolicies/{policyId}",
  ...e
}), m7 = (e) => (e.client ?? T).patch({
  url: "/api/v2/ShipmentsService/ItemShippingPolicies/{policyId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), C7 = (e) => (e.client ?? T).put({
  url: "/api/v2/ShipmentsService/ItemShippingPolicies/{policyId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), S7 = (e) => (e.client ?? T).get({
  url: "/api/v2/ShipmentsService/Shipments",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), y7 = (e) => (e.client ?? T).post({
  url: "/api/v2/ShipmentsService/Shipments",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), T7 = (e) => (e.client ?? T).get({
  url: "/api/v2/ShipmentsService/Shipments/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), P7 = (e) => (e.client ?? T).delete({
  url: "/api/v2/ShipmentsService/Shipments/{shipmentId}",
  ...e
}), f7 = (e) => (e.client ?? T).get({
  url: "/api/v2/ShipmentsService/Shipments/{shipmentId}",
  ...e
}), I7 = (e) => (e.client ?? T).patch({
  url: "/api/v2/ShipmentsService/Shipments/{shipmentId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), j7 = (e) => (e.client ?? T).put({
  url: "/api/v2/ShipmentsService/Shipments/{shipmentId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), A7 = (e) => (e.client ?? T).get({
  url: "/api/v2/ShipmentsService/ShippingClasses",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), G7 = (e) => (e.client ?? T).post({
  url: "/api/v2/ShipmentsService/ShippingClasses",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), L7 = (e) => (e.client ?? T).get({
  url: "/api/v2/ShipmentsService/ShippingClasses/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), R7 = (e) => (e.client ?? T).delete({
  url: "/api/v2/ShipmentsService/ShippingClasses/{classId}",
  ...e
}), b7 = (e) => (e.client ?? T).get({
  url: "/api/v2/ShipmentsService/ShippingClasses/{classId}",
  ...e
}), k7 = (e) => (e.client ?? T).patch({
  url: "/api/v2/ShipmentsService/ShippingClasses/{classId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), w7 = (e) => (e.client ?? T).put({
  url: "/api/v2/ShipmentsService/ShippingClasses/{classId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), M7 = (e) => (e.client ?? T).get({
  url: "/api/v2/ShipmentsService/ShippingCouriers",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), E7 = (e) => (e.client ?? T).post({
  url: "/api/v2/ShipmentsService/ShippingCouriers",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), D7 = (e) => (e.client ?? T).get({
  url: "/api/v2/ShipmentsService/ShippingCouriers/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), B7 = (e) => (e.client ?? T).delete({
  url: "/api/v2/ShipmentsService/ShippingCouriers/{courierId}",
  ...e
}), $7 = (e) => (e.client ?? T).get({
  url: "/api/v2/ShipmentsService/ShippingCouriers/{courierId}",
  ...e
}), x7 = (e) => (e.client ?? T).patch({
  url: "/api/v2/ShipmentsService/ShippingCouriers/{courierId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), F7 = (e) => (e.client ?? T).put({
  url: "/api/v2/ShipmentsService/ShippingCouriers/{courierId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), U7 = (e) => (e.client ?? T).get({
  url: "/api/v2/ShipmentsService/ShippingLabels",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), O7 = (e) => (e.client ?? T).post({
  url: "/api/v2/ShipmentsService/ShippingLabels",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), W7 = (e) => (e.client ?? T).get({
  url: "/api/v2/ShipmentsService/ShippingLabels/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), H7 = (e) => (e.client ?? T).delete({
  url: "/api/v2/ShipmentsService/ShippingLabels/{labelId}",
  ...e
}), q7 = (e) => (e.client ?? T).get({
  url: "/api/v2/ShipmentsService/ShippingLabels/{labelId}",
  ...e
}), V7 = (e) => (e.client ?? T).patch({
  url: "/api/v2/ShipmentsService/ShippingLabels/{labelId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), _7 = (e) => (e.client ?? T).put({
  url: "/api/v2/ShipmentsService/ShippingLabels/{labelId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), J7 = (e) => (e.client ?? T).get({
  url: "/api/v2/ShipmentsService/ShippingMethods",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), z7 = (e) => (e.client ?? T).post({
  url: "/api/v2/ShipmentsService/ShippingMethods",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Q7 = (e) => (e.client ?? T).get({
  url: "/api/v2/ShipmentsService/ShippingMethods/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), N7 = (e) => (e.client ?? T).delete({
  url: "/api/v2/ShipmentsService/ShippingMethods/{methodId}",
  ...e
}), K7 = (e) => (e.client ?? T).get({
  url: "/api/v2/ShipmentsService/ShippingMethods/{methodId}",
  ...e
}), Y7 = (e) => (e.client ?? T).patch({
  url: "/api/v2/ShipmentsService/ShippingMethods/{methodId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Z7 = (e) => (e.client ?? T).put({
  url: "/api/v2/ShipmentsService/ShippingMethods/{methodId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), X7 = (e) => (e.client ?? T).get({
  url: "/api/v2/ShipmentsService/ShippingRegions",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), p7 = (e) => (e.client ?? T).post({
  url: "/api/v2/ShipmentsService/ShippingRegions",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), o7 = (e) => (e.client ?? T).get({
  url: "/api/v2/ShipmentsService/ShippingRegions/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), e9 = (e) => (e.client ?? T).delete({
  url: "/api/v2/ShipmentsService/ShippingRegions/{regionId}",
  ...e
}), r9 = (e) => (e.client ?? T).get({
  url: "/api/v2/ShipmentsService/ShippingRegions/{regionId}",
  ...e
}), a9 = (e) => (e.client ?? T).patch({
  url: "/api/v2/ShipmentsService/ShippingRegions/{regionId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), t9 = (e) => (e.client ?? T).put({
  url: "/api/v2/ShipmentsService/ShippingRegions/{regionId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), c9 = (e) => (e.client ?? T).get({
  url: "/api/v2/ShipmentsService/ShippingZones",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), l9 = (e) => (e.client ?? T).post({
  url: "/api/v2/ShipmentsService/ShippingZones",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), n9 = (e) => (e.client ?? T).get({
  url: "/api/v2/ShipmentsService/ShippingZones/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), u9 = (e) => (e.client ?? T).delete({
  url: "/api/v2/ShipmentsService/ShippingZones/{zoneId}",
  ...e
}), i9 = (e) => (e.client ?? T).get({
  url: "/api/v2/ShipmentsService/ShippingZones/{zoneId}",
  ...e
}), s9 = (e) => (e.client ?? T).patch({
  url: "/api/v2/ShipmentsService/ShippingZones/{zoneId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), d9 = (e) => (e.client ?? T).put({
  url: "/api/v2/ShipmentsService/ShippingZones/{zoneId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), sSe = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  billsOfLadingCreateBillOfLading: B5,
  billsOfLadingCreateBillOfLadingLine: H5,
  billsOfLadingDeleteBillOfLading: x5,
  billsOfLadingDeleteBillOfLadingLine: V5,
  billsOfLadingGetBillOfLadingById: F5,
  billsOfLadingGetBillOfLadingLineById: _5,
  billsOfLadingGetBillOfLadingLines: W5,
  billsOfLadingGetBillOfLadingLinesCount: q5,
  billsOfLadingGetBillsOfLading: D5,
  billsOfLadingGetBillsOfLadingCount: $5,
  billsOfLadingPatchBillOfLading: U5,
  billsOfLadingPatchBillOfLadingLine: J5,
  billsOfLadingUpdateBillOfLading: O5,
  billsOfLadingUpdateBillOfLadingLine: z5,
  itemShippingPoliciesCreateItemShippingPolicy: d7,
  itemShippingPoliciesDeleteItemShippingPolicy: v7,
  itemShippingPoliciesGetItemShippingPolicies: s7,
  itemShippingPoliciesGetItemShippingPoliciesCount: g7,
  itemShippingPoliciesGetItemShippingPolicyById: h7,
  itemShippingPoliciesPatchItemShippingPolicy: m7,
  itemShippingPoliciesUpdateItemShippingPolicy: C7,
  platformGetHealth: N5,
  platformGetHello: K5,
  platformGetManageInfo: t7,
  platformGetVersion: Q5,
  platformMapIdentityApiConfirmEmail: p5,
  platformPostAccountLogout: n7,
  platformPostAccountManageDownloadPersonalData: i7,
  platformPostAccountManageLinkExternalLogin: u7,
  platformPostAccountPerformExternalLogin: l7,
  platformPostForgotPassword: e7,
  platformPostLogin: Z5,
  platformPostManage2Fa: a7,
  platformPostManageInfo: c7,
  platformPostRefresh: X5,
  platformPostRegister: Y5,
  platformPostResendConfirmationEmail: o5,
  platformPostResetPassword: r7,
  shipmentsCreateShipment: y7,
  shipmentsDeleteShipment: P7,
  shipmentsGetShipmentById: f7,
  shipmentsGetShipments: S7,
  shipmentsGetShipmentsCount: T7,
  shipmentsPatchShipment: I7,
  shipmentsUpdateShipment: j7,
  shippingClassesCreateShippingClass: G7,
  shippingClassesDeleteShippingClass: R7,
  shippingClassesGetShippingClassById: b7,
  shippingClassesGetShippingClasses: A7,
  shippingClassesGetShippingClassesCount: L7,
  shippingClassesPatchShippingClass: k7,
  shippingClassesUpdateShippingClass: w7,
  shippingCouriersCreateShippingCourier: E7,
  shippingCouriersDeleteShippingCourier: B7,
  shippingCouriersGetShippingCourierById: $7,
  shippingCouriersGetShippingCouriers: M7,
  shippingCouriersGetShippingCouriersCount: D7,
  shippingCouriersPatchShippingCourier: x7,
  shippingCouriersUpdateShippingCourier: F7,
  shippingLabelsCreateShippingLabel: O7,
  shippingLabelsDeleteShippingLabel: H7,
  shippingLabelsGetShippingLabelById: q7,
  shippingLabelsGetShippingLabels: U7,
  shippingLabelsGetShippingLabelsCount: W7,
  shippingLabelsPatchShippingLabel: V7,
  shippingLabelsUpdateShippingLabel: _7,
  shippingMethodsCreateShippingMethod: z7,
  shippingMethodsDeleteShippingMethod: N7,
  shippingMethodsGetShippingMethodById: K7,
  shippingMethodsGetShippingMethods: J7,
  shippingMethodsGetShippingMethodsCount: Q7,
  shippingMethodsPatchShippingMethod: Y7,
  shippingMethodsUpdateShippingMethod: Z7,
  shippingRegionsCreateShippingRegion: p7,
  shippingRegionsDeleteShippingRegion: e9,
  shippingRegionsGetShippingRegionById: r9,
  shippingRegionsGetShippingRegions: X7,
  shippingRegionsGetShippingRegionsCount: o7,
  shippingRegionsPatchShippingRegion: a9,
  shippingRegionsUpdateShippingRegion: t9,
  shippingZonesCreateShippingZone: l9,
  shippingZonesDeleteShippingZone: u9,
  shippingZonesGetShippingZoneById: i9,
  shippingZonesGetShippingZones: c9,
  shippingZonesGetShippingZonesCount: n9,
  shippingZonesPatchShippingZone: s9,
  shippingZonesUpdateShippingZone: d9
}, Symbol.toStringTag, { value: "Module" })), g = x(F()), g9 = (e) => (e.client ?? g).get({
  url: "/api/v2/SocialService/Curriculums/{curriculumId}/Experiences",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), v9 = (e) => (e.client ?? g).post({
  url: "/api/v2/SocialService/Curriculums/{curriculumId}/Experiences",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), h9 = (e) => (e.client ?? g).get({
  url: "/api/v2/SocialService/Curriculums/{curriculumId}/Experiences/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), m9 = (e) => (e.client ?? g).delete({
  url: "/api/v2/SocialService/Curriculums/{curriculumId}/Experiences/{experienceId}",
  ...e
}), C9 = (e) => (e.client ?? g).get({
  url: "/api/v2/SocialService/Curriculums/{curriculumId}/Experiences/{experienceId}",
  ...e
}), S9 = (e) => (e.client ?? g).patch({
  url: "/api/v2/SocialService/Curriculums/{curriculumId}/Experiences/{experienceId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), y9 = (e) => (e.client ?? g).put({
  url: "/api/v2/SocialService/Curriculums/{curriculumId}/Experiences/{experienceId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), T9 = (e) => (e.client ?? g).get({
  url: "/api/v2/SocialService/Curriculums",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), P9 = (e) => (e.client ?? g).post({
  url: "/api/v2/SocialService/Curriculums",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), f9 = (e) => (e.client ?? g).get({
  url: "/api/v2/SocialService/Curriculums/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), I9 = (e) => (e.client ?? g).delete({
  url: "/api/v2/SocialService/Curriculums/{curriculumId}",
  ...e
}), j9 = (e) => (e.client ?? g).get({
  url: "/api/v2/SocialService/Curriculums/{curriculumId}",
  ...e
}), A9 = (e) => (e.client ?? g).patch({
  url: "/api/v2/SocialService/Curriculums/{curriculumId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), G9 = (e) => (e.client ?? g).put({
  url: "/api/v2/SocialService/Curriculums/{curriculumId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), L9 = (e) => ((e == null ? void 0 : e.client) ?? g).get({
  url: "/version",
  ...e
}), R9 = (e) => ((e == null ? void 0 : e.client) ?? g).get({
  url: "/health",
  ...e
}), b9 = (e) => ((e == null ? void 0 : e.client) ?? g).get({
  url: "/hello",
  ...e
}), k9 = (e) => (e.client ?? g).post({
  url: "/register",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), w9 = (e) => (e.client ?? g).post({
  url: "/login",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), M9 = (e) => (e.client ?? g).post({
  url: "/refresh",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), E9 = (e) => (e.client ?? g).get({
  url: "/confirmEmail",
  ...e
}), D9 = (e) => (e.client ?? g).post({
  url: "/resendConfirmationEmail",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), B9 = (e) => (e.client ?? g).post({
  url: "/forgotPassword",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), $9 = (e) => (e.client ?? g).post({
  url: "/resetPassword",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), x9 = (e) => (e.client ?? g).post({
  url: "/manage/2fa",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), F9 = (e) => ((e == null ? void 0 : e.client) ?? g).get({
  url: "/manage/info",
  ...e
}), U9 = (e) => (e.client ?? g).post({
  url: "/manage/info",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), O9 = (e) => ((e == null ? void 0 : e.client) ?? g).post({
  ...u,
  url: "/Account/PerformExternalLogin",
  ...e,
  headers: {
    "Content-Type": null,
    ...e == null ? void 0 : e.headers
  }
}), W9 = (e) => ((e == null ? void 0 : e.client) ?? g).post({
  ...u,
  url: "/Account/Logout",
  ...e,
  headers: {
    "Content-Type": null,
    ...e == null ? void 0 : e.headers
  }
}), H9 = (e) => ((e == null ? void 0 : e.client) ?? g).post({
  ...u,
  url: "/Account/Manage/LinkExternalLogin",
  ...e,
  headers: {
    "Content-Type": null,
    ...e == null ? void 0 : e.headers
  }
}), q9 = (e) => ((e == null ? void 0 : e.client) ?? g).post({
  url: "/Account/Manage/DownloadPersonalData",
  ...e
}), V9 = (e) => (e.client ?? g).get({
  url: "/api/v2/SocialService/Skills",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), _9 = (e) => (e.client ?? g).post({
  url: "/api/v2/SocialService/Skills",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), J9 = (e) => (e.client ?? g).get({
  url: "/api/v2/SocialService/Skills/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), z9 = (e) => (e.client ?? g).delete({
  url: "/api/v2/SocialService/Skills/{skillId}",
  ...e
}), Q9 = (e) => (e.client ?? g).get({
  url: "/api/v2/SocialService/Skills/{skillId}",
  ...e
}), N9 = (e) => (e.client ?? g).patch({
  url: "/api/v2/SocialService/Skills/{skillId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), K9 = (e) => (e.client ?? g).put({
  url: "/api/v2/SocialService/Skills/{skillId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Y9 = (e) => (e.client ?? g).get({
  url: "/api/v2/SocialService/SocialFeeds",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Z9 = (e) => (e.client ?? g).get({
  url: "/api/v2/SocialService/SocialFeeds/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), X9 = (e) => (e.client ?? g).get({
  url: "/api/v2/SocialService/SocialFeeds/{socialFeedId}",
  ...e
}), p9 = (e) => (e.client ?? g).get({
  url: "/api/v2/SocialService/SocialFeeds/{socialFeedId}/Posts",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), o9 = (e) => (e.client ?? g).post({
  url: "/api/v2/SocialService/SocialFeeds/{socialFeedId}/Posts",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), eX = (e) => (e.client ?? g).get({
  url: "/api/v2/SocialService/SocialFeeds/{socialFeedId}/Posts/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), rX = (e) => (e.client ?? g).delete({
  url: "/api/v2/SocialService/SocialFeeds/{socialFeedId}/Posts/{feedPostId}",
  ...e
}), aX = (e) => (e.client ?? g).get({
  url: "/api/v2/SocialService/SocialFeeds/{socialFeedId}/Posts/{feedPostId}",
  ...e
}), tX = (e) => (e.client ?? g).patch({
  url: "/api/v2/SocialService/SocialFeeds/{socialFeedId}/Posts/{feedPostId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), cX = (e) => (e.client ?? g).put({
  url: "/api/v2/SocialService/SocialFeeds/{socialFeedId}/Posts/{feedPostId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), lX = (e) => (e.client ?? g).get({
  url: "/api/v2/SocialService/SocialGroups",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), nX = (e) => (e.client ?? g).post({
  url: "/api/v2/SocialService/SocialGroups",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), uX = (e) => (e.client ?? g).get({
  url: "/api/v2/SocialService/SocialGroups/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), iX = (e) => (e.client ?? g).delete({
  url: "/api/v2/SocialService/SocialGroups/{socialGroupId}",
  ...e
}), sX = (e) => (e.client ?? g).get({
  url: "/api/v2/SocialService/SocialGroups/{socialGroupId}",
  ...e
}), dX = (e) => (e.client ?? g).patch({
  url: "/api/v2/SocialService/SocialGroups/{socialGroupId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), gX = (e) => (e.client ?? g).put({
  url: "/api/v2/SocialService/SocialGroups/{socialGroupId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), vX = (e) => (e.client ?? g).get({
  url: "/api/v2/SocialService/SocialPosts",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), hX = (e) => (e.client ?? g).post({
  url: "/api/v2/SocialService/SocialPosts",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), mX = (e) => (e.client ?? g).get({
  url: "/api/v2/SocialService/SocialPosts/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), CX = (e) => (e.client ?? g).delete({
  url: "/api/v2/SocialService/SocialPosts/{socialPostId}",
  ...e
}), SX = (e) => (e.client ?? g).get({
  url: "/api/v2/SocialService/SocialPosts/{socialPostId}",
  ...e
}), yX = (e) => (e.client ?? g).patch({
  url: "/api/v2/SocialService/SocialPosts/{socialPostId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), TX = (e) => (e.client ?? g).put({
  url: "/api/v2/SocialService/SocialPosts/{socialPostId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), PX = (e) => (e.client ?? g).get({
  url: "/api/v2/SocialService/SocialPosts/{socialPostId}/Attachments",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), fX = (e) => (e.client ?? g).post({
  url: "/api/v2/SocialService/SocialPosts/{socialPostId}/Attachments",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), IX = (e) => (e.client ?? g).get({
  url: "/api/v2/SocialService/SocialPosts/{socialPostId}/Attachments/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), jX = (e) => (e.client ?? g).delete({
  url: "/api/v2/SocialService/SocialPosts/{socialPostId}/Attachments/{attachmentId}",
  ...e
}), AX = (e) => (e.client ?? g).get({
  url: "/api/v2/SocialService/SocialPosts/{socialPostId}/Attachments/{attachmentId}",
  ...e
}), GX = (e) => (e.client ?? g).put({
  url: "/api/v2/SocialService/SocialPosts/{socialPostId}/Attachments/{attachmentId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), LX = (e) => (e.client ?? g).post({
  ...u,
  url: "/api/v2/SocialService/SocialPosts/{socialPostId}/Attachments/Image",
  ...e,
  headers: {
    "Content-Type": null,
    ...e == null ? void 0 : e.headers
  }
}), RX = (e) => (e.client ?? g).get({
  url: "/api/v2/SocialService/SocialPosts/{socialPostId}/Reactions",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), bX = (e) => (e.client ?? g).post({
  url: "/api/v2/SocialService/SocialPosts/{socialPostId}/Reactions",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), kX = (e) => (e.client ?? g).get({
  url: "/api/v2/SocialService/SocialPosts/{socialPostId}/Reactions/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), wX = (e) => (e.client ?? g).delete({
  url: "/api/v2/SocialService/SocialPosts/{socialPostId}/Reactions/{reactionId}",
  ...e
}), MX = (e) => (e.client ?? g).get({
  url: "/api/v2/SocialService/SocialPosts/{socialPostId}/Reactions/{reactionId}",
  ...e
}), EX = (e) => (e.client ?? g).put({
  url: "/api/v2/SocialService/SocialPosts/{socialPostId}/Reactions/{reactionId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), DX = (e) => (e.client ?? g).get({
  url: "/api/v2/SocialService/SocialPosts/{socialPostId}/Comments",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), BX = (e) => (e.client ?? g).post({
  url: "/api/v2/SocialService/SocialPosts/{socialPostId}/Comments",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), $X = (e) => (e.client ?? g).get({
  url: "/api/v2/SocialService/SocialPosts/{socialPostId}/Comments/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), xX = (e) => (e.client ?? g).delete({
  url: "/api/v2/SocialService/SocialPosts/{socialPostId}/Comments/{commentId}",
  ...e
}), FX = (e) => (e.client ?? g).get({
  url: "/api/v2/SocialService/SocialPosts/{socialPostId}/Comments/{commentId}",
  ...e
}), UX = (e) => (e.client ?? g).put({
  url: "/api/v2/SocialService/SocialPosts/{socialPostId}/Comments/{commentId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), OX = (e) => (e.client ?? g).get({
  url: "/api/v2/SocialService/SocialPosts/{socialPostId}/Comments/{commentId}/Reactions",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), WX = (e) => (e.client ?? g).post({
  url: "/api/v2/SocialService/SocialPosts/{socialPostId}/Comments/{commentId}/Reactions",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), HX = (e) => (e.client ?? g).get({
  url: "/api/v2/SocialService/SocialPosts/{socialPostId}/Comments/{commentId}/Reactions/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), qX = (e) => (e.client ?? g).delete({
  url: "/api/v2/SocialService/SocialPosts/{socialPostId}/Comments/{commentId}/Reactions/{reactionId}",
  ...e
}), VX = (e) => (e.client ?? g).get({
  url: "/api/v2/SocialService/SocialPosts/{socialPostId}/Comments/{commentId}/Reactions/{reactionId}",
  ...e
}), _X = (e) => (e.client ?? g).put({
  url: "/api/v2/SocialService/SocialPosts/{socialPostId}/Comments/{commentId}/Reactions/{reactionId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), JX = (e) => ((e == null ? void 0 : e.client) ?? g).get({
  url: "/api/v2/SocialService/SocialProfiles",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), zX = (e) => ((e == null ? void 0 : e.client) ?? g).get({
  url: "/api/v2/SocialService/SocialProfiles/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), QX = (e) => (e.client ?? g).get({
  url: "/api/v2/SocialService/SocialProfiles/{socialProfileId}",
  ...e
}), NX = (e) => (e.client ?? g).get({
  url: "/api/v2/SocialService/SocialProfiles/{socialProfileId}/Followers",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), KX = (e) => (e.client ?? g).get({
  url: "/api/v2/SocialService/SocialProfiles/{socialProfileId}/Followers/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), YX = (e) => (e.client ?? g).get({
  url: "/api/v2/SocialService/SocialProfiles/{socialProfileId}/GroupEnrollments/Count",
  ...e
}), ZX = (e) => (e.client ?? g).get({
  url: "/api/v2/SocialService/SocialProfiles/{socialProfileId}/Followers/Profiles",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), XX = (e) => (e.client ?? g).get({
  url: "/api/v2/SocialService/SocialProfiles/{socialProfileId}/Followers/Profiles/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), pX = (e) => (e.client ?? g).get({
  url: "/api/v2/SocialService/SocialProfiles/{socialProfileId}/Follows",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), oX = (e) => (e.client ?? g).get({
  url: "/api/v2/SocialService/SocialProfiles/{socialProfileId}/Follows/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), ep = (e) => (e.client ?? g).get({
  url: "/api/v2/SocialService/SocialProfiles/{socialProfileId}/Follows/Profiles",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), rp = (e) => (e.client ?? g).get({
  url: "/api/v2/SocialService/SocialProfiles/{socialProfileId}/Follows/Profiles/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), ap = (e) => (e.client ?? g).delete({
  url: "/api/v2/SocialService/SocialProfiles/{socialProfileId}/Follows/{followedSocialProfileId}",
  ...e
}), tp = (e) => (e.client ?? g).get({
  url: "/api/v2/SocialService/SocialProfiles/{socialProfileId}/Follows/{followedSocialProfileId}",
  ...e
}), cp = (e) => (e.client ?? g).post({
  url: "/api/v2/SocialService/SocialProfiles/{socialProfileId}/Follows/{followedSocialProfileId}",
  ...e
}), lp = (e) => (e.client ?? g).get({
  url: "/api/v2/SocialService/SocialProfiles/{socialProfileId}/Notifications",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), np = (e) => (e.client ?? g).post({
  url: "/api/v2/SocialService/SocialProfiles/{socialProfileId}/Notifications",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), up = (e) => (e.client ?? g).get({
  url: "/api/v2/SocialService/SocialProfiles/{socialProfileId}/Notifications/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), ip = (e) => (e.client ?? g).get({
  url: "/api/v2/SocialService/SocialProfiles/{socialProfileId}/Notifications/{notificationId}",
  ...e
}), sp = (e) => (e.client ?? g).put({
  url: "/api/v2/SocialService/SocialProfiles/{socialProfileId}/Notifications/{notificationId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), dp = (e) => (e.client ?? g).post({
  url: "/api/v2/SocialService/SocialProfiles/{socialProfileId}/Notifications/{notificationId}/Archive",
  ...e
}), gp = (e) => (e.client ?? g).post({
  url: "/api/v2/SocialService/SocialProfiles/{socialProfileId}/Notifications/{notificationId}/Unarchive",
  ...e
}), vp = (e) => (e.client ?? g).get({
  url: "/api/v2/SocialService/SocialProfiles/{socialProfileId}/Conversations",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), hp = (e) => (e.client ?? g).post({
  url: "/api/v2/SocialService/SocialProfiles/{socialProfileId}/Conversations",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), mp = (e) => (e.client ?? g).get({
  url: "/api/v2/SocialService/SocialProfiles/{socialProfileId}/Conversations/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Cp = (e) => (e.client ?? g).post({
  url: "/api/v2/SocialService/SocialProfiles/{socialProfileId}/Conversations/Direct",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Sp = (e) => (e.client ?? g).get({
  url: "/api/v2/SocialService/SocialProfiles/{conversationId}/Messages",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), yp = (e) => (e.client ?? g).post({
  url: "/api/v2/SocialService/SocialProfiles/{conversationId}/Messages",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Tp = (e) => (e.client ?? g).get({
  url: "/api/v2/SocialService/SocialProfiles/{conversationId}/Messages/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Pp = (e) => (e.client ?? g).delete({
  url: "/api/v2/SocialService/SocialProfiles/{conversationId}/Messages/{messageId}",
  ...e
}), fp = (e) => (e.client ?? g).put({
  url: "/api/v2/SocialService/SocialProfiles/{conversationId}/Messages/{messageId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Ip = (e) => (e.client ?? g).post({
  url: "/api/v2/SocialService/SocialProfiles/{conversationId}/Messages/Read",
  ...e
}), jp = (e) => (e.client ?? g).get({
  url: "/api/v2/SocialService/TeamConversations/{conversationId}/Messages",
  ...e
}), Ap = (e) => (e.client ?? g).post({
  url: "/api/v2/SocialService/TeamConversations/{conversationId}/Messages",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Gp = (e) => (e.client ?? g).get({
  url: "/api/v2/SocialService/TeamConversations/Inbox",
  ...e
}), Lp = (e) => (e.client ?? g).post({
  url: "/api/v2/SocialService/TeamConversations/Messages/{messageId}/Read",
  ...e
}), Rp = (e) => (e.client ?? g).post({
  url: "/api/v2/SocialService/TeamConversations/Messages/{messageId}/Ack",
  ...e
}), bp = (e) => (e.client ?? g).post({
  url: "/api/v2/SocialService/TeamConversations/Messages/{messageId}/Notified",
  ...e
}), dSe = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  curriculumExperiencesCreateCurriculumExperience: v9,
  curriculumExperiencesDeleteCurriculumExperience: m9,
  curriculumExperiencesGetCurriculumExperience: C9,
  curriculumExperiencesGetCurriculumExperiences: g9,
  curriculumExperiencesGetCurriculumExperiencesCount: h9,
  curriculumExperiencesPatchCurriculumExperience: S9,
  curriculumExperiencesUpdateCurriculumExperience: y9,
  curriculumsCreateCurriculum: P9,
  curriculumsDeleteCurriculum: I9,
  curriculumsGetCurriculum: j9,
  curriculumsGetCurriculums: T9,
  curriculumsGetCurriculumsCount: f9,
  curriculumsPatchCurriculum: A9,
  curriculumsUpdateCurriculum: G9,
  platformGetHealth: R9,
  platformGetHello: b9,
  platformGetManageInfo: F9,
  platformGetVersion: L9,
  platformMapIdentityApiConfirmEmail: E9,
  platformPostAccountLogout: W9,
  platformPostAccountManageDownloadPersonalData: q9,
  platformPostAccountManageLinkExternalLogin: H9,
  platformPostAccountPerformExternalLogin: O9,
  platformPostForgotPassword: B9,
  platformPostLogin: w9,
  platformPostManage2Fa: x9,
  platformPostManageInfo: U9,
  platformPostRefresh: M9,
  platformPostRegister: k9,
  platformPostResendConfirmationEmail: D9,
  platformPostResetPassword: $9,
  skillsCreateSkill: _9,
  skillsDeleteSkill: z9,
  skillsGetSkillById: Q9,
  skillsGetSkills: V9,
  skillsGetSkillsCount: J9,
  skillsPatchSkill: N9,
  skillsUpdateSkill: K9,
  socialFeedsCreateFeedPost: o9,
  socialFeedsDeleteFeedPost: rX,
  socialFeedsGetFeedNotifications: Y9,
  socialFeedsGetFeedPost: aX,
  socialFeedsGetFeedPosts: p9,
  socialFeedsGetFeedPostsCount: eX,
  socialFeedsGetNotification: X9,
  socialFeedsGetNotificationsCount: Z9,
  socialFeedsPatchFeedPost: tX,
  socialFeedsUpdateFeedPost: cX,
  socialGroupsCountSocialGroups: uX,
  socialGroupsCreateSocialGroup: nX,
  socialGroupsDeleteSocialGroup: iX,
  socialGroupsGetSocialGroupById: sX,
  socialGroupsGetSocialGroups: lX,
  socialGroupsPatchSocialGroup: dX,
  socialGroupsUpdateSocialGroup: gX,
  socialPostsCreateSocialCommentReaction: WX,
  socialPostsCreateSocialPost: hX,
  socialPostsCreateSocialPostAttachment: fX,
  socialPostsCreateSocialPostComment: BX,
  socialPostsCreateSocialPostReaction: bX,
  socialPostsDeleteSocialCommentReaction: qX,
  socialPostsDeleteSocialPost: CX,
  socialPostsDeleteSocialPostAttachment: jX,
  socialPostsDeleteSocialPostComment: xX,
  socialPostsDeleteSocialPostReaction: wX,
  socialPostsGetSocialCommentReaction: VX,
  socialPostsGetSocialCommentReactions: OX,
  socialPostsGetSocialCommentReactionsCount: HX,
  socialPostsGetSocialPost: SX,
  socialPostsGetSocialPostAttachment: AX,
  socialPostsGetSocialPostAttachments: PX,
  socialPostsGetSocialPostAttachmentsCount: IX,
  socialPostsGetSocialPostComment: FX,
  socialPostsGetSocialPostComments: DX,
  socialPostsGetSocialPostCommentsCount: $X,
  socialPostsGetSocialPostReaction: MX,
  socialPostsGetSocialPostReactions: RX,
  socialPostsGetSocialPostReactionsCount: kX,
  socialPostsGetSocialPosts: vX,
  socialPostsGetSocialPostsCount: mX,
  socialPostsPatchSocialPost: yX,
  socialPostsUpdateSocialCommentReaction: _X,
  socialPostsUpdateSocialPost: TX,
  socialPostsUpdateSocialPostAttachment: GX,
  socialPostsUpdateSocialPostComment: UX,
  socialPostsUpdateSocialPostReaction: EX,
  socialPostsUploadSocialPostImageAttachment: LX,
  socialProfilesArchiveNotification: dp,
  socialProfilesCountConversations: mp,
  socialProfilesCountFollowedProfiles: rp,
  socialProfilesCountFollowerProfiles: XX,
  socialProfilesCountFollowers: KX,
  socialProfilesCountFollows: oX,
  socialProfilesCountGroupEnrollments: YX,
  socialProfilesCountMessages: Tp,
  socialProfilesCountNotifications: up,
  socialProfilesCountSocialProfiles: zX,
  socialProfilesCreateConversation: hp,
  socialProfilesCreateMessage: yp,
  socialProfilesCreateNotification: np,
  socialProfilesDeleteMessage: Pp,
  socialProfilesFollow: cp,
  socialProfilesFollowExists: tp,
  socialProfilesGetConversations: vp,
  socialProfilesGetFollowedProfiles: ep,
  socialProfilesGetFollowerProfiles: ZX,
  socialProfilesGetFollowers: NX,
  socialProfilesGetFollows: pX,
  socialProfilesGetMessages: Sp,
  socialProfilesGetNotificationById: ip,
  socialProfilesGetNotifications: lp,
  socialProfilesGetOrCreateDirectConversation: Cp,
  socialProfilesGetSocialProfile: QX,
  socialProfilesGetSocialProfiles: JX,
  socialProfilesMarkConversationRead: Ip,
  socialProfilesMarkNotificationRead: sp,
  socialProfilesUnarchiveNotification: gp,
  socialProfilesUnfollow: ap,
  socialProfilesUpdateMessage: fp,
  teamConversationsAckTeamMessage: Rp,
  teamConversationsGetTeamConversationMessages: jp,
  teamConversationsGetTeamInbox: Gp,
  teamConversationsMarkTeamMessageNotified: bp,
  teamConversationsMarkTeamMessageRead: Lp,
  teamConversationsSendTeamMessage: Ap
}, Symbol.toStringTag, { value: "Module" })), b = x(F()), kp = (e) => (e.client ?? b).get({
  url: "/api/v2/ArtifactsService/Artifacts",
  ...e,
  headers: {
    "Content-Type": "application/json;odata.metadata=minimal;odata.streaming=true",
    ...e == null ? void 0 : e.headers
  }
}), wp = (e) => (e.client ?? b).post({
  ...u,
  url: "/api/v2/ArtifactsService/Artifacts",
  ...e,
  headers: {
    "Content-Type": null,
    ...e == null ? void 0 : e.headers
  }
}), Mp = (e) => (e.client ?? b).get({
  url: "/api/v2/ArtifactsService/Artifacts/{artifactId}",
  ...e
}), Ep = (e) => (e.client ?? b).post({
  ...u,
  url: "/api/v2/ArtifactsService/Artifacts/{artifactId}/Versions",
  ...e,
  headers: {
    "Content-Type": null,
    ...e == null ? void 0 : e.headers
  }
}), Dp = (e) => (e.client ?? b).post({
  url: "/api/v2/ArtifactsService/Artifacts/{artifactId}/Archive",
  ...e
}), Bp = (e) => (e.client ?? b).post({
  url: "/api/v2/ArtifactsService/Artifacts/{artifactId}/Move",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), $p = (e) => (e.client ?? b).post({
  url: "/api/v2/ArtifactsService/Artifacts/{artifactId}/Rename",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), xp = (e) => (e.client ?? b).post({
  url: "/api/v2/ArtifactsService/Artifacts/{artifactId}/ViewCapability",
  ...e
}), Fp = (e) => (e.client ?? b).get({
  url: "/api/v2/StorageService/Avatars/{socialProfileId}",
  ...e
}), Up = (e) => ((e == null ? void 0 : e.client) ?? b).get({
  url: "/api/v2/StorageService/Avatars/User",
  ...e
}), Op = (e) => ((e == null ? void 0 : e.client) ?? b).post({
  ...u,
  url: "/api/v2/StorageService/Avatars/User",
  ...e,
  headers: {
    "Content-Type": null,
    ...e == null ? void 0 : e.headers
  }
}), Wp = (e) => (e.client ?? b).get({
  url: "/api/v2/StorageService/Avatars/User/{userId}",
  ...e
}), Hp = (e) => (e.client ?? b).get({
  url: "/api/v2/StorageService/Avatars/Tenant/{tenantId}",
  ...e
}), qp = (e) => (e.client ?? b).post({
  ...u,
  url: "/api/v2/StorageService/Avatars/Tenant/{tenantId}",
  ...e,
  headers: {
    "Content-Type": null,
    ...e == null ? void 0 : e.headers
  }
}), Vp = (e) => (e.client ?? b).get({
  url: "/api/v2/StorageService/Avatars/Contact/{contactId}",
  ...e
}), _p = (e) => (e.client ?? b).post({
  ...u,
  url: "/api/v2/StorageService/Avatars/Contacts/{contactId}",
  ...e,
  headers: {
    "Content-Type": null,
    ...e == null ? void 0 : e.headers
  }
}), Jp = (e) => ((e == null ? void 0 : e.client) ?? b).get({
  url: "/api/v2/StorageService/Blobs",
  ...e
}), zp = (e) => ((e == null ? void 0 : e.client) ?? b).get({
  url: "/api/v2/StorageService/Blobs/Single",
  ...e
}), Qp = (e) => (e.client ?? b).get({
  url: "/api/v2/StorageService/EditorAssets/{fileId}",
  ...e
}), Np = (e) => ((e == null ? void 0 : e.client) ?? b).post({
  url: "/api/v2/StorageService/EditorAssets/resolve",
  ...e,
  headers: {
    "Content-Type": "application/json;odata.metadata=minimal;odata.streaming=true",
    ...e == null ? void 0 : e.headers
  }
}), Kp = (e) => ((e == null ? void 0 : e.client) ?? b).get({
  url: "/version",
  ...e
}), Yp = (e) => ((e == null ? void 0 : e.client) ?? b).get({
  url: "/health",
  ...e
}), Zp = (e) => ((e == null ? void 0 : e.client) ?? b).get({
  url: "/hello",
  ...e
}), Xp = (e) => (e.client ?? b).post({
  url: "/register",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), pp = (e) => (e.client ?? b).post({
  url: "/login",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), op = (e) => (e.client ?? b).post({
  url: "/refresh",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), eo = (e) => (e.client ?? b).get({
  url: "/confirmEmail",
  ...e
}), ro = (e) => (e.client ?? b).post({
  url: "/resendConfirmationEmail",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), ao = (e) => (e.client ?? b).post({
  url: "/forgotPassword",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), to = (e) => (e.client ?? b).post({
  url: "/resetPassword",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), co = (e) => (e.client ?? b).post({
  url: "/manage/2fa",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), lo = (e) => ((e == null ? void 0 : e.client) ?? b).get({
  url: "/manage/info",
  ...e
}), no = (e) => (e.client ?? b).post({
  url: "/manage/info",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), uo = (e) => ((e == null ? void 0 : e.client) ?? b).post({
  ...u,
  url: "/Account/PerformExternalLogin",
  ...e,
  headers: {
    "Content-Type": null,
    ...e == null ? void 0 : e.headers
  }
}), io = (e) => ((e == null ? void 0 : e.client) ?? b).post({
  ...u,
  url: "/Account/Logout",
  ...e,
  headers: {
    "Content-Type": null,
    ...e == null ? void 0 : e.headers
  }
}), so = (e) => ((e == null ? void 0 : e.client) ?? b).post({
  ...u,
  url: "/Account/Manage/LinkExternalLogin",
  ...e,
  headers: {
    "Content-Type": null,
    ...e == null ? void 0 : e.headers
  }
}), go = (e) => ((e == null ? void 0 : e.client) ?? b).post({
  url: "/Account/Manage/DownloadPersonalData",
  ...e
}), vo = (e) => ((e == null ? void 0 : e.client) ?? b).get({
  ...u,
  url: "/api/v2/StorageService/Files",
  ...e,
  headers: {
    "Content-Type": null,
    ...e == null ? void 0 : e.headers
  }
}), ho = (e) => ((e == null ? void 0 : e.client) ?? b).post({
  ...u,
  url: "/api/v2/StorageService/Files",
  ...e,
  headers: {
    "Content-Type": null,
    ...e == null ? void 0 : e.headers
  }
}), mo = (e) => ((e == null ? void 0 : e.client) ?? b).get({
  ...u,
  url: "/api/v2/StorageService/Files/Count",
  ...e,
  headers: {
    "Content-Type": null,
    ...e == null ? void 0 : e.headers
  }
}), Co = (e) => (e.client ?? b).delete({
  url: "/api/v2/StorageService/Files/{fileId}",
  ...e
}), So = (e) => (e.client ?? b).get({
  url: "/api/v2/StorageService/Files/{fileId}",
  ...e
}), yo = (e) => (e.client ?? b).put({
  ...u,
  url: "/api/v2/StorageService/Files/{fileId}",
  ...e,
  headers: {
    "Content-Type": null,
    ...e == null ? void 0 : e.headers
  }
}), To = (e) => (e.client ?? b).get({
  url: "/api/v2/StorageService/Files/{fileId}/Raw",
  ...e
}), Po = (e) => (e.client ?? b).get({
  url: "/api/v2/StorageService/Files/{fileId}/Thumbnail",
  ...e
}), fo = (e) => (e.client ?? b).post({
  ...u,
  url: "/api/v2/fs/radzen/tenants/{tenantId}/upload/single",
  ...e,
  headers: {
    "Content-Type": null,
    ...e == null ? void 0 : e.headers
  }
}), Io = (e) => (e.client ?? b).post({
  ...u,
  url: "/api/v2/fs/radzen/tenants/{tenantId}/{recordType}/{recordId}/upload/single",
  ...e,
  headers: {
    "Content-Type": null,
    ...e == null ? void 0 : e.headers
  }
}), jo = (e) => (e.client ?? b).post({
  ...u,
  url: "/api/v2/fs/radzen/tenants/{tenantId}/upload/image",
  ...e,
  headers: {
    "Content-Type": null,
    ...e == null ? void 0 : e.headers
  }
}), Ao = (e) => (e.client ?? b).post({
  ...u,
  url: "/api/v2/fs/radzen/tenants/{tenantId}/{recordType}/{recordId}/upload/image",
  ...e,
  headers: {
    "Content-Type": null,
    ...e == null ? void 0 : e.headers
  }
}), Go = (e) => ((e == null ? void 0 : e.client) ?? b).post({
  ...u,
  url: "/api/v2/fs/radzen/users/upload/image",
  ...e,
  headers: {
    "Content-Type": null,
    ...e == null ? void 0 : e.headers
  }
}), Lo = (e) => (e.client ?? b).post({
  ...u,
  url: "/api/v2/fs/radzen/users/{recordType}/{recordId}/upload/image",
  ...e,
  headers: {
    "Content-Type": null,
    ...e == null ? void 0 : e.headers
  }
}), Ro = (e) => (e.client ?? b).put({
  url: "/api/v2/fs/radzen/tenants/{tenantId}/upload/stream",
  ...e
}), bo = (e) => (e.client ?? b).put({
  url: "/api/v2/fs/radzen/tenants/{tenantId}/{recordType}/{recordId}/upload/stream",
  ...e
}), ko = (e) => ((e == null ? void 0 : e.client) ?? b).post({
  ...u,
  url: "/api/v2/StorageService/Uploads",
  ...e,
  headers: {
    "Content-Type": null,
    ...e == null ? void 0 : e.headers
  }
}), gSe = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  artifactsArchiveArtifact: Dp,
  artifactsGetArtifact: Mp,
  artifactsGetArtifacts: kp,
  artifactsMintArtifactViewCapability: xp,
  artifactsMoveArtifact: Bp,
  artifactsPublishArtifact: wp,
  artifactsPublishArtifactVersion: Ep,
  artifactsRenameArtifact: $p,
  avatarsGetAvatar: Fp,
  avatarsGetContactAvatar: Vp,
  avatarsGetCurrentUserAvatar: Up,
  avatarsGetTenantAvatar: Hp,
  avatarsGetUserAvatar: Wp,
  avatarsUpdateContactAvatar: _p,
  avatarsUpdateTenantAvatar: qp,
  avatarsUpdateUserAvatar: Op,
  blobsGetBlob: zp,
  blobsGetBlobs: Jp,
  editorAssetsGetEditorAsset: Qp,
  editorAssetsPostEditorAssetsResolve: Np,
  filesCreateFile: ho,
  filesDeleteFile: Co,
  filesDownloadFile: To,
  filesGetFile: So,
  filesGetFileThumbnail: Po,
  filesGetFiles: vo,
  filesGetFilesCount: mo,
  filesUpdateFile: yo,
  platformGetHealth: Yp,
  platformGetHello: Zp,
  platformGetManageInfo: lo,
  platformGetVersion: Kp,
  platformMapIdentityApiConfirmEmail: eo,
  platformPostAccountLogout: io,
  platformPostAccountManageDownloadPersonalData: go,
  platformPostAccountManageLinkExternalLogin: so,
  platformPostAccountPerformExternalLogin: uo,
  platformPostForgotPassword: ao,
  platformPostLogin: pp,
  platformPostManage2Fa: co,
  platformPostManageInfo: no,
  platformPostRefresh: op,
  platformPostRegister: Xp,
  platformPostResendConfirmationEmail: ro,
  platformPostResetPassword: to,
  radzenEditorRadzenUploadImage: jo,
  radzenEditorRadzenUploadImageScoped: Ao,
  radzenEditorRadzenUploadSingle: fo,
  radzenEditorRadzenUploadSingleScoped: Io,
  radzenEditorRadzenUploadStream: Ro,
  radzenEditorRadzenUploadStreamScoped: bo,
  radzenEditorRadzenUploadUserImage: Go,
  radzenEditorRadzenUploadUserImageScoped: Lo,
  uploadsSaveFile: ko
}, Symbol.toStringTag, { value: "Module" })), V = x(F()), wo = (e) => (e.client ?? V).get({
  url: "/api/v2/SubscriptionsService/CommercialSubscriptions",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Mo = (e) => (e.client ?? V).post({
  url: "/api/v2/SubscriptionsService/CommercialSubscriptions",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Eo = (e) => (e.client ?? V).post({
  url: "/api/v2/SubscriptionsService/CommercialSubscriptions/Purchase",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Do = (e) => (e.client ?? V).get({
  url: "/api/v2/SubscriptionsService/CommercialSubscriptions/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Bo = (e) => (e.client ?? V).get({
  url: "/api/v2/SubscriptionsService/CommercialSubscriptions/{subscriptionId}/PayableObligation",
  ...e
}), $o = (e) => ((e == null ? void 0 : e.client) ?? V).get({
  url: "/version",
  ...e
}), xo = (e) => ((e == null ? void 0 : e.client) ?? V).get({
  url: "/health",
  ...e
}), Fo = (e) => ((e == null ? void 0 : e.client) ?? V).get({
  url: "/hello",
  ...e
}), Uo = (e) => (e.client ?? V).post({
  url: "/register",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Oo = (e) => (e.client ?? V).post({
  url: "/login",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Wo = (e) => (e.client ?? V).post({
  url: "/refresh",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Ho = (e) => (e.client ?? V).get({
  url: "/confirmEmail",
  ...e
}), qo = (e) => (e.client ?? V).post({
  url: "/resendConfirmationEmail",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Vo = (e) => (e.client ?? V).post({
  url: "/forgotPassword",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), _o = (e) => (e.client ?? V).post({
  url: "/resetPassword",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Jo = (e) => (e.client ?? V).post({
  url: "/manage/2fa",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), zo = (e) => ((e == null ? void 0 : e.client) ?? V).get({
  url: "/manage/info",
  ...e
}), Qo = (e) => (e.client ?? V).post({
  url: "/manage/info",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), No = (e) => ((e == null ? void 0 : e.client) ?? V).post({
  ...u,
  url: "/Account/PerformExternalLogin",
  ...e,
  headers: {
    "Content-Type": null,
    ...e == null ? void 0 : e.headers
  }
}), Ko = (e) => ((e == null ? void 0 : e.client) ?? V).post({
  ...u,
  url: "/Account/Logout",
  ...e,
  headers: {
    "Content-Type": null,
    ...e == null ? void 0 : e.headers
  }
}), Yo = (e) => ((e == null ? void 0 : e.client) ?? V).post({
  ...u,
  url: "/Account/Manage/LinkExternalLogin",
  ...e,
  headers: {
    "Content-Type": null,
    ...e == null ? void 0 : e.headers
  }
}), Zo = (e) => ((e == null ? void 0 : e.client) ?? V).post({
  url: "/Account/Manage/DownloadPersonalData",
  ...e
}), Xo = (e) => ((e == null ? void 0 : e.client) ?? V).get({
  url: "/api/v2/SubscriptionsService/PlatformPricing",
  ...e
}), po = (e) => (e.client ?? V).get({
  url: "/api/v2/SubscriptionsService/SubscriptionPlans",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), oo = (e) => (e.client ?? V).post({
  url: "/api/v2/SubscriptionsService/SubscriptionPlans",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), eee = (e) => (e.client ?? V).get({
  url: "/api/v2/SubscriptionsService/SubscriptionPlans/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), ree = (e) => (e.client ?? V).delete({
  url: "/api/v2/SubscriptionsService/SubscriptionPlans/{planId}",
  ...e
}), aee = (e) => (e.client ?? V).get({
  url: "/api/v2/SubscriptionsService/SubscriptionPlans/{planId}",
  ...e
}), tee = (e) => (e.client ?? V).patch({
  url: "/api/v2/SubscriptionsService/SubscriptionPlans/{planId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), cee = (e) => (e.client ?? V).put({
  url: "/api/v2/SubscriptionsService/SubscriptionPlans/{planId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), lee = (e) => (e.client ?? V).get({
  url: "/api/v2/SubscriptionsService/Subscriptions",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), nee = (e) => (e.client ?? V).post({
  url: "/api/v2/SubscriptionsService/Subscriptions",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), uee = (e) => (e.client ?? V).get({
  url: "/api/v2/SubscriptionsService/Subscriptions/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), iee = (e) => (e.client ?? V).delete({
  url: "/api/v2/SubscriptionsService/Subscriptions/{subscriptionId}",
  ...e
}), see = (e) => (e.client ?? V).get({
  url: "/api/v2/SubscriptionsService/Subscriptions/{subscriptionId}",
  ...e
}), dee = (e) => (e.client ?? V).patch({
  url: "/api/v2/SubscriptionsService/Subscriptions/{subscriptionId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), gee = (e) => (e.client ?? V).put({
  url: "/api/v2/SubscriptionsService/Subscriptions/{subscriptionId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), vSe = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  commercialSubscriptionsEstablishCommercialSubscription: Mo,
  commercialSubscriptionsGetCommercialSubscriptions: wo,
  commercialSubscriptionsGetCommercialSubscriptionsCount: Do,
  commercialSubscriptionsGetSubscriptionPayableObligation: Bo,
  commercialSubscriptionsPurchaseOffering: Eo,
  platformGetHealth: xo,
  platformGetHello: Fo,
  platformGetManageInfo: zo,
  platformGetVersion: $o,
  platformMapIdentityApiConfirmEmail: Ho,
  platformPostAccountLogout: Ko,
  platformPostAccountManageDownloadPersonalData: Zo,
  platformPostAccountManageLinkExternalLogin: Yo,
  platformPostAccountPerformExternalLogin: No,
  platformPostForgotPassword: Vo,
  platformPostLogin: Oo,
  platformPostManage2Fa: Jo,
  platformPostManageInfo: Qo,
  platformPostRefresh: Wo,
  platformPostRegister: Uo,
  platformPostResendConfirmationEmail: qo,
  platformPostResetPassword: _o,
  platformPricingGetPlatformPricing: Xo,
  subscriptionPlansCreateSubscriptionPlan: oo,
  subscriptionPlansDeleteSubscriptionPlan: ree,
  subscriptionPlansGetSubscriptionPlanById: aee,
  subscriptionPlansGetSubscriptionPlans: po,
  subscriptionPlansGetSubscriptionPlansCount: eee,
  subscriptionPlansPatchSubscriptionPlan: tee,
  subscriptionPlansUpdateSubscriptionPlan: cee,
  subscriptionsCreateSubscription: nee,
  subscriptionsDeleteSubscription: iee,
  subscriptionsGetSubscriptionById: see,
  subscriptionsGetSubscriptions: lee,
  subscriptionsGetSubscriptionsCount: uee,
  subscriptionsPatchSubscription: dee,
  subscriptionsUpdateSubscription: gee
}, Symbol.toStringTag, { value: "Module" })), d = x(F()), vee = (e) => ((e == null ? void 0 : e.client) ?? d).get({
  url: "/version",
  ...e
}), hee = (e) => ((e == null ? void 0 : e.client) ?? d).get({
  url: "/health",
  ...e
}), mee = (e) => ((e == null ? void 0 : e.client) ?? d).get({
  url: "/hello",
  ...e
}), Cee = (e) => (e.client ?? d).post({
  url: "/register",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), See = (e) => (e.client ?? d).post({
  url: "/login",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), yee = (e) => (e.client ?? d).post({
  url: "/refresh",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Tee = (e) => (e.client ?? d).get({
  url: "/confirmEmail",
  ...e
}), Pee = (e) => (e.client ?? d).post({
  url: "/resendConfirmationEmail",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), fee = (e) => (e.client ?? d).post({
  url: "/forgotPassword",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Iee = (e) => (e.client ?? d).post({
  url: "/resetPassword",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), jee = (e) => (e.client ?? d).post({
  url: "/manage/2fa",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Aee = (e) => ((e == null ? void 0 : e.client) ?? d).get({
  url: "/manage/info",
  ...e
}), Gee = (e) => (e.client ?? d).post({
  url: "/manage/info",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Lee = (e) => ((e == null ? void 0 : e.client) ?? d).post({
  ...u,
  url: "/Account/PerformExternalLogin",
  ...e,
  headers: {
    "Content-Type": null,
    ...e == null ? void 0 : e.headers
  }
}), Ree = (e) => ((e == null ? void 0 : e.client) ?? d).post({
  ...u,
  url: "/Account/Logout",
  ...e,
  headers: {
    "Content-Type": null,
    ...e == null ? void 0 : e.headers
  }
}), bee = (e) => ((e == null ? void 0 : e.client) ?? d).post({
  ...u,
  url: "/Account/Manage/LinkExternalLogin",
  ...e,
  headers: {
    "Content-Type": null,
    ...e == null ? void 0 : e.headers
  }
}), kee = (e) => ((e == null ? void 0 : e.client) ?? d).post({
  url: "/Account/Manage/DownloadPersonalData",
  ...e
}), wee = (e) => (e.client ?? d).get({
  url: "/api/v2/SupportService/InquiryRequests",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Mee = (e) => (e.client ?? d).post({
  url: "/api/v2/SupportService/InquiryRequests",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Eee = (e) => (e.client ?? d).get({
  url: "/api/v2/SupportService/InquiryRequests/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Dee = (e) => (e.client ?? d).delete({
  url: "/api/v2/SupportService/InquiryRequests/{inquiryRequestId}",
  ...e
}), Bee = (e) => (e.client ?? d).get({
  url: "/api/v2/SupportService/InquiryRequests/{inquiryRequestId}",
  ...e
}), $ee = (e) => (e.client ?? d).patch({
  url: "/api/v2/SupportService/InquiryRequests/{inquiryRequestId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), xee = (e) => (e.client ?? d).put({
  url: "/api/v2/SupportService/InquiryRequests/{inquiryRequestId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Fee = (e) => (e.client ?? d).get({
  url: "/api/v2/SupportService/KnowledgeArticles",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Uee = (e) => (e.client ?? d).post({
  url: "/api/v2/SupportService/KnowledgeArticles",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Oee = (e) => (e.client ?? d).get({
  url: "/api/v2/SupportService/KnowledgeArticles/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Wee = (e) => (e.client ?? d).delete({
  url: "/api/v2/SupportService/KnowledgeArticles/{knowledgeArticleId}",
  ...e
}), Hee = (e) => (e.client ?? d).get({
  url: "/api/v2/SupportService/KnowledgeArticles/{knowledgeArticleId}",
  ...e
}), qee = (e) => (e.client ?? d).patch({
  url: "/api/v2/SupportService/KnowledgeArticles/{knowledgeArticleId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Vee = (e) => (e.client ?? d).put({
  url: "/api/v2/SupportService/KnowledgeArticles/{knowledgeArticleId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), _ee = (e) => (e.client ?? d).get({
  url: "/api/v2/SupportService/MaintenanceVisits",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Jee = (e) => (e.client ?? d).post({
  url: "/api/v2/SupportService/MaintenanceVisits",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), zee = (e) => (e.client ?? d).get({
  url: "/api/v2/SupportService/MaintenanceVisits/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Qee = (e) => (e.client ?? d).delete({
  url: "/api/v2/SupportService/MaintenanceVisits/{maintenanceVisitId}",
  ...e
}), Nee = (e) => (e.client ?? d).get({
  url: "/api/v2/SupportService/MaintenanceVisits/{maintenanceVisitId}",
  ...e
}), Kee = (e) => (e.client ?? d).patch({
  url: "/api/v2/SupportService/MaintenanceVisits/{maintenanceVisitId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Yee = (e) => (e.client ?? d).put({
  url: "/api/v2/SupportService/MaintenanceVisits/{maintenanceVisitId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Zee = (e) => (e.client ?? d).get({
  url: "/api/v2/SupportService/RefundPolicies",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Xee = (e) => (e.client ?? d).post({
  url: "/api/v2/SupportService/RefundPolicies",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), pee = (e) => (e.client ?? d).get({
  url: "/api/v2/SupportService/RefundPolicies/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), oee = (e) => (e.client ?? d).delete({
  url: "/api/v2/SupportService/RefundPolicies/{refundPolicyId}",
  ...e
}), ere = (e) => (e.client ?? d).get({
  url: "/api/v2/SupportService/RefundPolicies/{refundPolicyId}",
  ...e
}), rre = (e) => (e.client ?? d).patch({
  url: "/api/v2/SupportService/RefundPolicies/{refundPolicyId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), are = (e) => (e.client ?? d).put({
  url: "/api/v2/SupportService/RefundPolicies/{refundPolicyId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), tre = (e) => (e.client ?? d).get({
  url: "/api/v2/SupportService/RefundRequests",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), cre = (e) => (e.client ?? d).post({
  url: "/api/v2/SupportService/RefundRequests",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), lre = (e) => (e.client ?? d).get({
  url: "/api/v2/SupportService/RefundRequests/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), nre = (e) => (e.client ?? d).delete({
  url: "/api/v2/SupportService/RefundRequests/{refundRequestId}",
  ...e
}), ure = (e) => (e.client ?? d).get({
  url: "/api/v2/SupportService/RefundRequests/{refundRequestId}",
  ...e
}), ire = (e) => (e.client ?? d).patch({
  url: "/api/v2/SupportService/RefundRequests/{refundRequestId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), sre = (e) => (e.client ?? d).put({
  url: "/api/v2/SupportService/RefundRequests/{refundRequestId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), dre = (e) => (e.client ?? d).get({
  url: "/api/v2/SupportService/ReturnPolicies",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), gre = (e) => (e.client ?? d).post({
  url: "/api/v2/SupportService/ReturnPolicies",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), vre = (e) => (e.client ?? d).get({
  url: "/api/v2/SupportService/ReturnPolicies/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), hre = (e) => (e.client ?? d).delete({
  url: "/api/v2/SupportService/ReturnPolicies/{returnPolicyId}",
  ...e
}), mre = (e) => (e.client ?? d).get({
  url: "/api/v2/SupportService/ReturnPolicies/{returnPolicyId}",
  ...e
}), Cre = (e) => (e.client ?? d).patch({
  url: "/api/v2/SupportService/ReturnPolicies/{returnPolicyId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Sre = (e) => (e.client ?? d).put({
  url: "/api/v2/SupportService/ReturnPolicies/{returnPolicyId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), yre = (e) => (e.client ?? d).get({
  url: "/api/v2/SupportService/ReturnRequests",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Tre = (e) => (e.client ?? d).post({
  url: "/api/v2/SupportService/ReturnRequests",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Pre = (e) => (e.client ?? d).get({
  url: "/api/v2/SupportService/ReturnRequests/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), fre = (e) => (e.client ?? d).delete({
  url: "/api/v2/SupportService/ReturnRequests/{returnRequestId}",
  ...e
}), Ire = (e) => (e.client ?? d).get({
  url: "/api/v2/SupportService/ReturnRequests/{returnRequestId}",
  ...e
}), jre = (e) => (e.client ?? d).patch({
  url: "/api/v2/SupportService/ReturnRequests/{returnRequestId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Are = (e) => (e.client ?? d).put({
  url: "/api/v2/SupportService/ReturnRequests/{returnRequestId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Gre = (e) => (e.client ?? d).get({
  url: "/api/v2/SupportService/SupportEntitlements",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Lre = (e) => (e.client ?? d).post({
  url: "/api/v2/SupportService/SupportEntitlements",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Rre = (e) => (e.client ?? d).get({
  url: "/api/v2/SupportService/SupportEntitlements/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), bre = (e) => (e.client ?? d).delete({
  url: "/api/v2/SupportService/SupportEntitlements/{supportEntitlementId}",
  ...e
}), kre = (e) => (e.client ?? d).get({
  url: "/api/v2/SupportService/SupportEntitlements/{supportEntitlementId}",
  ...e
}), wre = (e) => (e.client ?? d).patch({
  url: "/api/v2/SupportService/SupportEntitlements/{supportEntitlementId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Mre = (e) => (e.client ?? d).put({
  url: "/api/v2/SupportService/SupportEntitlements/{supportEntitlementId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Ere = (e) => (e.client ?? d).get({
  url: "/api/v2/SupportService/SupportRequestAttachments",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Dre = (e) => (e.client ?? d).post({
  url: "/api/v2/SupportService/SupportRequestAttachments",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Bre = (e) => (e.client ?? d).get({
  url: "/api/v2/SupportService/SupportRequestAttachments/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), $re = (e) => (e.client ?? d).delete({
  url: "/api/v2/SupportService/SupportRequestAttachments/{supportRequestAttachmentId}",
  ...e
}), xre = (e) => (e.client ?? d).get({
  url: "/api/v2/SupportService/SupportRequestAttachments/{supportRequestAttachmentId}",
  ...e
}), Fre = (e) => (e.client ?? d).patch({
  url: "/api/v2/SupportService/SupportRequestAttachments/{supportRequestAttachmentId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Ure = (e) => (e.client ?? d).put({
  url: "/api/v2/SupportService/SupportRequestAttachments/{supportRequestAttachmentId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Ore = (e) => (e.client ?? d).get({
  url: "/api/v2/SupportService/SupportRequests",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Wre = (e) => (e.client ?? d).post({
  url: "/api/v2/SupportService/SupportRequests",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Hre = (e) => (e.client ?? d).get({
  url: "/api/v2/SupportService/SupportRequests/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), qre = (e) => (e.client ?? d).delete({
  url: "/api/v2/SupportService/SupportRequests/{supportRequestId}",
  ...e
}), Vre = (e) => (e.client ?? d).get({
  url: "/api/v2/SupportService/SupportRequests/{supportRequestId}",
  ...e
}), _re = (e) => (e.client ?? d).patch({
  url: "/api/v2/SupportService/SupportRequests/{supportRequestId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Jre = (e) => (e.client ?? d).put({
  url: "/api/v2/SupportService/SupportRequests/{supportRequestId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), zre = (e) => (e.client ?? d).get({
  url: "/api/v2/SupportService/SupportRequests/{supportRequestId}/Tickets",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Qre = (e) => (e.client ?? d).get({
  url: "/api/v2/SupportService/SupportRequests/{supportRequestId}/Attachments",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Nre = (e) => (e.client ?? d).post({
  url: "/api/v2/SupportService/SupportRequests/{supportRequestId}/Attachments",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Kre = (e) => (e.client ?? d).get({
  url: "/api/v2/SupportService/SupportRequests/{supportRequestId}/Attachments/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Yre = (e) => (e.client ?? d).get({
  url: "/api/v2/SupportService/SupportRequests/{supportRequestId}/Attachments/{attachmentId}",
  ...e
}), Zre = (e) => (e.client ?? d).get({
  url: "/api/v2/SupportService/SupportTicketPriorities",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Xre = (e) => (e.client ?? d).post({
  url: "/api/v2/SupportService/SupportTicketPriorities",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), pre = (e) => (e.client ?? d).get({
  url: "/api/v2/SupportService/SupportTicketPriorities/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), ore = (e) => (e.client ?? d).delete({
  url: "/api/v2/SupportService/SupportTicketPriorities/{supportTicketPriorityId}",
  ...e
}), eae = (e) => (e.client ?? d).get({
  url: "/api/v2/SupportService/SupportTicketPriorities/{supportTicketPriorityId}",
  ...e
}), rae = (e) => (e.client ?? d).patch({
  url: "/api/v2/SupportService/SupportTicketPriorities/{supportTicketPriorityId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), aae = (e) => (e.client ?? d).put({
  url: "/api/v2/SupportService/SupportTicketPriorities/{supportTicketPriorityId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), tae = (e) => (e.client ?? d).get({
  url: "/api/v2/SupportService/SupportTickets",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), cae = (e) => (e.client ?? d).post({
  url: "/api/v2/SupportService/SupportTickets",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), lae = (e) => (e.client ?? d).get({
  url: "/api/v2/SupportService/SupportTickets/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), nae = (e) => (e.client ?? d).delete({
  url: "/api/v2/SupportService/SupportTickets/{supportTicketId}",
  ...e
}), uae = (e) => (e.client ?? d).get({
  url: "/api/v2/SupportService/SupportTickets/{supportTicketId}",
  ...e
}), iae = (e) => (e.client ?? d).patch({
  url: "/api/v2/SupportService/SupportTickets/{supportTicketId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), sae = (e) => (e.client ?? d).put({
  url: "/api/v2/SupportService/SupportTickets/{supportTicketId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), dae = (e) => (e.client ?? d).get({
  url: "/api/v2/SupportService/SupportTickets/{supportTicketId}/Conversations",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), gae = (e) => (e.client ?? d).post({
  url: "/api/v2/SupportService/SupportTickets/{supportTicketId}/Conversations",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), vae = (e) => (e.client ?? d).delete({
  url: "/api/v2/SupportService/SupportTickets/{supportTicketId}/Conversations/{supportTicketConversationId}",
  ...e
}), hae = (e) => (e.client ?? d).get({
  url: "/api/v2/SupportService/SupportTickets/{supportTicketId}/Conversations/{supportTicketConversationId}",
  ...e
}), mae = (e) => (e.client ?? d).get({
  url: "/api/v2/SupportService/SupportTickets/{supportTicketId}/Conversations/{supportTicketConversationId}/Messages",
  ...e
}), Cae = (e) => (e.client ?? d).get({
  url: "/api/v2/SupportService/SupportTicketTypes",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Sae = (e) => (e.client ?? d).post({
  url: "/api/v2/SupportService/SupportTicketTypes",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), yae = (e) => (e.client ?? d).get({
  url: "/api/v2/SupportService/SupportTicketTypes/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Tae = (e) => (e.client ?? d).delete({
  url: "/api/v2/SupportService/SupportTicketTypes/{supportTicketTypeId}",
  ...e
}), Pae = (e) => (e.client ?? d).get({
  url: "/api/v2/SupportService/SupportTicketTypes/{supportTicketTypeId}",
  ...e
}), fae = (e) => (e.client ?? d).patch({
  url: "/api/v2/SupportService/SupportTicketTypes/{supportTicketTypeId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Iae = (e) => (e.client ?? d).put({
  url: "/api/v2/SupportService/SupportTicketTypes/{supportTicketTypeId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), jae = (e) => (e.client ?? d).get({
  url: "/api/v2/SupportService/WarrantyPolicies",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Aae = (e) => (e.client ?? d).post({
  url: "/api/v2/SupportService/WarrantyPolicies",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Gae = (e) => (e.client ?? d).get({
  url: "/api/v2/SupportService/WarrantyPolicies/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Lae = (e) => (e.client ?? d).delete({
  url: "/api/v2/SupportService/WarrantyPolicies/{warrantyPolicyId}",
  ...e
}), Rae = (e) => (e.client ?? d).get({
  url: "/api/v2/SupportService/WarrantyPolicies/{warrantyPolicyId}",
  ...e
}), bae = (e) => (e.client ?? d).patch({
  url: "/api/v2/SupportService/WarrantyPolicies/{warrantyPolicyId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), kae = (e) => (e.client ?? d).put({
  url: "/api/v2/SupportService/WarrantyPolicies/{warrantyPolicyId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), wae = (e) => (e.client ?? d).get({
  url: "/api/v2/SupportService/WarrantyRequests",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Mae = (e) => (e.client ?? d).post({
  url: "/api/v2/SupportService/WarrantyRequests",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Eae = (e) => (e.client ?? d).get({
  url: "/api/v2/SupportService/WarrantyRequests/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Dae = (e) => (e.client ?? d).delete({
  url: "/api/v2/SupportService/WarrantyRequests/{warrantyRequestId}",
  ...e
}), Bae = (e) => (e.client ?? d).get({
  url: "/api/v2/SupportService/WarrantyRequests/{warrantyRequestId}",
  ...e
}), $ae = (e) => (e.client ?? d).patch({
  url: "/api/v2/SupportService/WarrantyRequests/{warrantyRequestId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), xae = (e) => (e.client ?? d).put({
  url: "/api/v2/SupportService/WarrantyRequests/{warrantyRequestId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), hSe = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  inquiryRequestsCreateInquiryRequest: Mee,
  inquiryRequestsDeleteInquiryRequest: Dee,
  inquiryRequestsGetInquiryRequest: Bee,
  inquiryRequestsGetInquiryRequests: wee,
  inquiryRequestsGetInquiryRequestsCount: Eee,
  inquiryRequestsPatchInquiryRequest: $ee,
  inquiryRequestsUpdateInquiryRequest: xee,
  knowledgeArticlesCreateKnowledgeArticle: Uee,
  knowledgeArticlesDeleteKnowledgeArticle: Wee,
  knowledgeArticlesGetKnowledgeArticle: Hee,
  knowledgeArticlesGetKnowledgeArticles: Fee,
  knowledgeArticlesGetKnowledgeArticlesCount: Oee,
  knowledgeArticlesPatchKnowledgeArticle: qee,
  knowledgeArticlesUpdateKnowledgeArticle: Vee,
  maintenanceVisitsCreateMaintenanceVisit: Jee,
  maintenanceVisitsDeleteMaintenanceVisit: Qee,
  maintenanceVisitsGetMaintenanceVisit: Nee,
  maintenanceVisitsGetMaintenanceVisits: _ee,
  maintenanceVisitsGetMaintenanceVisitsCount: zee,
  maintenanceVisitsPatchMaintenanceVisit: Kee,
  maintenanceVisitsUpdateMaintenanceVisit: Yee,
  platformGetHealth: hee,
  platformGetHello: mee,
  platformGetManageInfo: Aee,
  platformGetVersion: vee,
  platformMapIdentityApiConfirmEmail: Tee,
  platformPostAccountLogout: Ree,
  platformPostAccountManageDownloadPersonalData: kee,
  platformPostAccountManageLinkExternalLogin: bee,
  platformPostAccountPerformExternalLogin: Lee,
  platformPostForgotPassword: fee,
  platformPostLogin: See,
  platformPostManage2Fa: jee,
  platformPostManageInfo: Gee,
  platformPostRefresh: yee,
  platformPostRegister: Cee,
  platformPostResendConfirmationEmail: Pee,
  platformPostResetPassword: Iee,
  refundPoliciesCreateRefundPolicy: Xee,
  refundPoliciesDeleteRefundPolicy: oee,
  refundPoliciesGetRefundPolicies: Zee,
  refundPoliciesGetRefundPoliciesCount: pee,
  refundPoliciesGetRefundPolicy: ere,
  refundPoliciesPatchRefundPolicy: rre,
  refundPoliciesUpdateRefundPolicy: are,
  refundRequestsCreateRefundRequest: cre,
  refundRequestsDeleteRefundRequest: nre,
  refundRequestsGetRefundRequest: ure,
  refundRequestsGetRefundRequests: tre,
  refundRequestsGetRefundRequestsCount: lre,
  refundRequestsPatchRefundRequest: ire,
  refundRequestsUpdateRefundRequest: sre,
  returnPoliciesCreateReturnPolicy: gre,
  returnPoliciesDeleteReturnPolicy: hre,
  returnPoliciesGetReturnPolicies: dre,
  returnPoliciesGetReturnPoliciesCount: vre,
  returnPoliciesGetReturnPolicy: mre,
  returnPoliciesPatchReturnPolicy: Cre,
  returnPoliciesUpdateReturnPolicy: Sre,
  returnRequestsCreateReturnRequest: Tre,
  returnRequestsDeleteReturnRequest: fre,
  returnRequestsGetReturnRequest: Ire,
  returnRequestsGetReturnRequests: yre,
  returnRequestsGetReturnRequestsCount: Pre,
  returnRequestsPatchReturnRequest: jre,
  returnRequestsUpdateReturnRequest: Are,
  supportEntitlementsCreateSupportEntitlement: Lre,
  supportEntitlementsDeleteSupportEntitlement: bre,
  supportEntitlementsGetSupportEntitlement: kre,
  supportEntitlementsGetSupportEntitlements: Gre,
  supportEntitlementsGetSupportEntitlementsCount: Rre,
  supportEntitlementsPatchSupportEntitlement: wre,
  supportEntitlementsUpdateSupportEntitlement: Mre,
  supportRequestAttachmentsCreateSupportRequestAttachment: Dre,
  supportRequestAttachmentsDeleteSupportRequestAttachment: $re,
  supportRequestAttachmentsGetSupportRequestAttachment: xre,
  supportRequestAttachmentsGetSupportRequestAttachments: Ere,
  supportRequestAttachmentsGetSupportRequestAttachmentsCount: Bre,
  supportRequestAttachmentsPatchSupportRequestAttachment: Fre,
  supportRequestAttachmentsUpdateSupportRequestAttachment: Ure,
  supportRequestsCreateSupportRequest: Wre,
  supportRequestsDeleteSupportRequest: qre,
  supportRequestsGetSupportRequest: Vre,
  supportRequestsGetSupportRequestAttachmentByRequest: Yre,
  supportRequestsGetSupportRequestAttachmentsByRequest: Qre,
  supportRequestsGetSupportRequestAttachmentsCountByRequest: Kre,
  supportRequestsGetSupportRequestTickets: zre,
  supportRequestsGetSupportRequests: Ore,
  supportRequestsGetSupportRequestsCount: Hre,
  supportRequestsPatchSupportRequest: _re,
  supportRequestsRelateSupportRequestToAttachment: Nre,
  supportRequestsUpdateSupportRequest: Jre,
  supportTicketPrioritiesCreateSupportTicketPriority: Xre,
  supportTicketPrioritiesDeleteSupportTicketPriority: ore,
  supportTicketPrioritiesGetSupportTicketPriorities: Zre,
  supportTicketPrioritiesGetSupportTicketPrioritiesCount: pre,
  supportTicketPrioritiesGetSupportTicketPriority: eae,
  supportTicketPrioritiesPatchSupportTicketPriority: rae,
  supportTicketPrioritiesUpdateSupportTicketPriority: aae,
  supportTicketTypesCreateSupportTicketType: Sae,
  supportTicketTypesDeleteSupportTicketType: Tae,
  supportTicketTypesGetSupportTicketType: Pae,
  supportTicketTypesGetSupportTicketTypes: Cae,
  supportTicketTypesGetSupportTicketTypesCount: yae,
  supportTicketTypesPatchSupportTicketType: fae,
  supportTicketTypesUpdateSupportTicketType: Iae,
  supportTicketsCreateSupportTicket: cae,
  supportTicketsDeleteSupportTicket: nae,
  supportTicketsDeleteSupportTicketConversation: vae,
  supportTicketsGetSupportTicket: uae,
  supportTicketsGetSupportTicketConversation: hae,
  supportTicketsGetSupportTicketConversationMessages: mae,
  supportTicketsGetSupportTicketConversations: dae,
  supportTicketsGetSupportTickets: tae,
  supportTicketsGetSupportTicketsCount: lae,
  supportTicketsPatchSupportTicket: iae,
  supportTicketsRelateSupportTicketToConversation: gae,
  supportTicketsUpdateSupportTicket: sae,
  warrantyPoliciesCreateWarrantyPolicy: Aae,
  warrantyPoliciesDeleteWarrantyPolicy: Lae,
  warrantyPoliciesGetWarrantyPolicies: jae,
  warrantyPoliciesGetWarrantyPoliciesCount: Gae,
  warrantyPoliciesGetWarrantyPolicy: Rae,
  warrantyPoliciesPatchWarrantyPolicy: bae,
  warrantyPoliciesUpdateWarrantyPolicy: kae,
  warrantyRequestsCreateWarrantyRequest: Mae,
  warrantyRequestsDeleteWarrantyRequest: Dae,
  warrantyRequestsGetWarrantyRequest: Bae,
  warrantyRequestsGetWarrantyRequests: wae,
  warrantyRequestsGetWarrantyRequestsCount: Eae,
  warrantyRequestsPatchWarrantyRequest: $ae,
  warrantyRequestsUpdateWarrantyRequest: xae
}, Symbol.toStringTag, { value: "Module" })), i = x(F()), Fae = (e) => ((e == null ? void 0 : e.client) ?? i).get({
  url: "/api/v2/SystemService/Antiforgery/GetAndStoreTokens",
  ...e
}), Uae = (e) => ((e == null ? void 0 : e.client) ?? i).get({
  url: "/api/v2/SystemService/Antiforgery/IsRequestValid",
  ...e
}), Oae = (e) => ((e == null ? void 0 : e.client) ?? i).get({
  url: "/api/v2/SystemService/ApplicationPrincipals",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Wae = (e) => ((e == null ? void 0 : e.client) ?? i).get({
  url: "/api/v2/SystemService/ApplicationPrincipals/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Hae = (e) => (e.client ?? i).get({
  url: "/api/v2/SystemService/ApplicationPrincipals/{principalId}",
  ...e
}), qae = (e) => (e.client ?? i).post({
  url: "/api/v2/SystemService/ApplicationPrincipals/Provision",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Vae = (e) => ((e == null ? void 0 : e.client) ?? i).post({
  url: "/api/v2/SystemService/ApplicationPrincipals/PaymentsConnector",
  ...e
}), _ae = (e) => (e.client ?? i).post({
  url: "/api/v2/SystemService/ApplicationPrincipals/{principalId}/Permissions",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Jae = (e) => (e.client ?? i).delete({
  url: "/api/v2/SystemService/ApplicationPrincipals/{principalId}/Permissions/{permission}",
  ...e
}), zae = (e) => (e.client ?? i).post({
  url: "/api/v2/SystemService/ApplicationPrincipals/{principalId}/Enable",
  ...e
}), Qae = (e) => (e.client ?? i).post({
  url: "/api/v2/SystemService/ApplicationPrincipals/{principalId}/Suspend",
  ...e
}), Nae = (e) => (e.client ?? i).post({
  url: "/api/v2/SystemService/ApplicationPrincipals/{principalId}/Disable",
  ...e
}), Kae = (e) => ((e == null ? void 0 : e.client) ?? i).get({
  url: "/api/v2/SystemService/BusinessDomains",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Yae = (e) => ((e == null ? void 0 : e.client) ?? i).get({
  url: "/api/v2/SystemService/BusinessDomains/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Zae = (e) => (e.client ?? i).delete({
  url: "/api/v2/SystemService/BusinessDomains/{businessDomainId}",
  ...e
}), Xae = (e) => (e.client ?? i).get({
  url: "/api/v2/SystemService/BusinessDomains/{businessDomainId}",
  ...e
}), pae = (e) => (e.client ?? i).post({
  url: "/api/v2/SystemService/BusinessDomains/{businessDomainId}/Verify",
  ...e
}), oae = (e) => ((e == null ? void 0 : e.client) ?? i).get({
  url: "/api/v2/SystemService/Carts",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), ete = (e) => ((e == null ? void 0 : e.client) ?? i).get({
  url: "/api/v2/SystemService/Carts/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), rte = (e) => (e.client ?? i).delete({
  url: "/api/v2/SystemService/Carts/{cartId}",
  ...e
}), ate = (e) => (e.client ?? i).get({
  url: "/api/v2/SystemService/Carts/{cartId}",
  ...e
}), tte = (e) => ((e == null ? void 0 : e.client) ?? i).delete({
  url: "/api/v2/SystemService/Carts/Guests",
  ...e
}), cte = (e) => (e.client ?? i).get({
  url: "/api/v2/SystemService/Contacts/{contactId}/Options",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), lte = (e) => (e.client ?? i).post({
  url: "/api/v2/SystemService/Contacts/{contactId}/Options",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), nte = (e) => (e.client ?? i).get({
  url: "/api/v2/SystemService/Contacts/{contactId}/Options/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), ute = (e) => (e.client ?? i).delete({
  url: "/api/v2/SystemService/Contacts/{contactId}/Options/{optionId}",
  ...e
}), ite = (e) => (e.client ?? i).get({
  url: "/api/v2/SystemService/Contacts/{contactId}/Options/{optionId}",
  ...e
}), ste = (e) => (e.client ?? i).patch({
  url: "/api/v2/SystemService/Contacts/{contactId}/Options/{optionId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), dte = (e) => (e.client ?? i).put({
  url: "/api/v2/SystemService/Contacts/{contactId}/Options/{optionId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), gte = (e) => ((e == null ? void 0 : e.client) ?? i).post({
  url: "/api/v2/SystemService/Emails/SendBasic",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), vte = (e) => ((e == null ? void 0 : e.client) ?? i).post({
  url: "/api/v2/SystemService/Emails/Preview",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), hte = (e) => ((e == null ? void 0 : e.client) ?? i).get({
  url: "/version",
  ...e
}), mte = (e) => ((e == null ? void 0 : e.client) ?? i).get({
  url: "/health",
  ...e
}), Cte = (e) => ((e == null ? void 0 : e.client) ?? i).get({
  url: "/hello",
  ...e
}), Ste = (e) => (e.client ?? i).post({
  url: "/register",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), yte = (e) => (e.client ?? i).post({
  url: "/login",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Tte = (e) => (e.client ?? i).post({
  url: "/refresh",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Pte = (e) => (e.client ?? i).get({
  url: "/confirmEmail",
  ...e
}), fte = (e) => (e.client ?? i).post({
  url: "/resendConfirmationEmail",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Ite = (e) => (e.client ?? i).post({
  url: "/forgotPassword",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), jte = (e) => (e.client ?? i).post({
  url: "/resetPassword",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Ate = (e) => (e.client ?? i).post({
  url: "/manage/2fa",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Gte = (e) => ((e == null ? void 0 : e.client) ?? i).get({
  url: "/manage/info",
  ...e
}), Lte = (e) => (e.client ?? i).post({
  url: "/manage/info",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Rte = (e) => ((e == null ? void 0 : e.client) ?? i).post({
  ...u,
  url: "/Account/PerformExternalLogin",
  ...e,
  headers: {
    "Content-Type": null,
    ...e == null ? void 0 : e.headers
  }
}), bte = (e) => ((e == null ? void 0 : e.client) ?? i).post({
  ...u,
  url: "/Account/Logout",
  ...e,
  headers: {
    "Content-Type": null,
    ...e == null ? void 0 : e.headers
  }
}), kte = (e) => ((e == null ? void 0 : e.client) ?? i).post({
  ...u,
  url: "/Account/Manage/LinkExternalLogin",
  ...e,
  headers: {
    "Content-Type": null,
    ...e == null ? void 0 : e.headers
  }
}), wte = (e) => ((e == null ? void 0 : e.client) ?? i).post({
  url: "/Account/Manage/DownloadPersonalData",
  ...e
}), Mte = (e) => ((e == null ? void 0 : e.client) ?? i).get({
  url: "/api/v2/SystemService/Inbox/Health",
  ...e
}), Ete = (e) => ((e == null ? void 0 : e.client) ?? i).get({
  url: "/api/v2/SystemService/Inbox/Messages",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Dte = (e) => ((e == null ? void 0 : e.client) ?? i).get({
  url: "/api/v2/SystemService/Inbox/Messages/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Bte = (e) => (e.client ?? i).get({
  url: "/api/v2/SystemService/Inbox/Messages/{id}",
  ...e
}), $te = (e) => (e.client ?? i).get({
  url: "/api/v2/SystemService/Inbox/Correlations/{correlationId}",
  ...e
}), xte = (e) => ((e == null ? void 0 : e.client) ?? i).get({
  url: "/api/v2/SystemService/Inbox/Duplicates",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Fte = (e) => ((e == null ? void 0 : e.client) ?? i).get({
  url: "/api/v2/SystemService/Inbox/Duplicates/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Ute = (e) => (e.client ?? i).post({
  url: "/api/v2/SystemService/Inbox/Messages/{id}/Expedite",
  ...e
}), Ote = (e) => (e.client ?? i).post({
  url: "/api/v2/SystemService/Inbox/Messages/{id}/CancelRetry",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Wte = (e) => (e.client ?? i).post({
  url: "/api/v2/SystemService/Inbox/Messages/{id}/ReleaseLease",
  ...e
}), Hte = (e) => (e.client ?? i).post({
  url: "/api/v2/SystemService/Inbox/Messages/{id}/DeadLetter",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), qte = (e) => (e.client ?? i).post({
  url: "/api/v2/SystemService/Inbox/Messages/{id}/Quarantine",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Vte = (e) => (e.client ?? i).post({
  url: "/api/v2/SystemService/Inbox/Messages/{id}/Replay",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), _te = (e) => ((e == null ? void 0 : e.client) ?? i).get({
  url: "/api/v2/SystemService/IPLookups",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Jte = (e) => ((e == null ? void 0 : e.client) ?? i).get({
  url: "/api/v2/SystemService/IPLookups/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), zte = (e) => (e.client ?? i).delete({
  url: "/api/v2/SystemService/IPLookups/{ipLookupId}",
  ...e
}), Qte = (e) => (e.client ?? i).get({
  url: "/api/v2/SystemService/IPLookups/{ipLookupId}",
  ...e
}), Nte = (e) => (e.client ?? i).get({
  url: "/api/v2/SystemService/LicenseAssignments/{licenseId}",
  ...e
}), Kte = (e) => (e.client ?? i).post({
  url: "/api/v2/SystemService/LicenseAssignments",
  ...e,
  headers: {
    "Content-Type": "application/json;odata.metadata=minimal;odata.streaming=true",
    ...e == null ? void 0 : e.headers
  }
}), Yte = (e) => (e.client ?? i).delete({
  url: "/api/v2/SystemService/LicenseAssignments/{licenseId}/{enrollmentId}",
  ...e
}), Zte = (e) => (e.client ?? i).get({
  url: "/api/v2/SystemService/Licensing/Licenses",
  ...e
}), Xte = (e) => (e.client ?? i).get({
  url: "/api/v2/SystemService/Licensing/Licenses/{licenseId}",
  ...e
}), pte = (e) => (e.client ?? i).get({
  url: "/api/v2/SystemService/Licensing/Licenses/{licenseId}/Assignments",
  ...e
}), ote = (e) => (e.client ?? i).get({
  url: "/api/v2/SystemService/Licensing/Licenses/{licenseId}/Attributes",
  ...e
}), ece = (e) => (e.client ?? i).get({
  url: "/api/v2/SystemService/Licensing/Licenses/{licenseId}/Features",
  ...e
}), rce = (e) => (e.client ?? i).get({
  url: "/api/v2/SystemService/Licensing/Licenses/{licenseId}/Quota",
  ...e
}), ace = (e) => (e.client ?? i).post({
  url: "/api/v2/SystemService/Licensing/Licenses/Redeem",
  ...e,
  headers: {
    "Content-Type": "application/json;odata.metadata=minimal;odata.streaming=true",
    ...e == null ? void 0 : e.headers
  }
}), tce = (e) => (e.client ?? i).post({
  url: "/api/v2/SystemService/Licensing/Licenses/Validate",
  ...e,
  headers: {
    "Content-Type": "application/json;odata.metadata=minimal;odata.streaming=true",
    ...e == null ? void 0 : e.headers
  }
}), cce = (e) => ((e == null ? void 0 : e.client) ?? i).get({
  url: "/api/v2/SystemService/Migrations",
  ...e
}), lce = (e) => ((e == null ? void 0 : e.client) ?? i).post({
  url: "/api/v2/SystemService/Migrations/Migrate",
  ...e
}), nce = (e) => (e.client ?? i).get({
  url: "/api/v2/StudioService/Modules",
  ...e
}), uce = (e) => ((e == null ? void 0 : e.client) ?? i).get({
  url: "/api/v2/StudioService/Modules/Data",
  ...e
}), ice = (e) => (e.client ?? i).get({
  url: "/api/v2/SystemService/Options",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), sce = (e) => (e.client ?? i).post({
  url: "/api/v2/SystemService/Options",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), dce = (e) => (e.client ?? i).get({
  url: "/api/v2/SystemService/Options/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), gce = (e) => (e.client ?? i).delete({
  url: "/api/v2/SystemService/Options/{optionId}",
  ...e
}), vce = (e) => (e.client ?? i).get({
  url: "/api/v2/SystemService/Options/{optionId}",
  ...e
}), hce = (e) => (e.client ?? i).patch({
  url: "/api/v2/SystemService/Options/{optionId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), mce = (e) => (e.client ?? i).put({
  url: "/api/v2/SystemService/Options/{optionId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Cce = (e) => (e.client ?? i).get({
  url: "/api/v2/SystemService/Options/Key/{key}",
  ...e
}), Sce = (e) => (e.client ?? i).put({
  url: "/api/v2/SystemService/Options/Upsert/{key}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), yce = (e) => ((e == null ? void 0 : e.client) ?? i).get({
  url: "/api/v2/SystemService/Outbox/Health",
  ...e
}), Tce = (e) => ((e == null ? void 0 : e.client) ?? i).get({
  url: "/api/v2/SystemService/Outbox/Messages",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Pce = (e) => ((e == null ? void 0 : e.client) ?? i).get({
  url: "/api/v2/SystemService/Outbox/Messages/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), fce = (e) => (e.client ?? i).get({
  url: "/api/v2/SystemService/Outbox/Messages/{id}",
  ...e
}), Ice = (e) => (e.client ?? i).get({
  url: "/api/v2/SystemService/Outbox/Correlations/{correlationId}",
  ...e
}), jce = (e) => (e.client ?? i).post({
  url: "/api/v2/SystemService/Outbox/Messages/{id}/Replay",
  ...e
}), Ace = (e) => (e.client ?? i).post({
  url: "/api/v2/SystemService/Outbox/Messages/{id}/Expedite",
  ...e
}), Gce = (e) => (e.client ?? i).post({
  url: "/api/v2/SystemService/Outbox/Messages/{id}/Cancel",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Lce = (e) => (e.client ?? i).post({
  url: "/api/v2/SystemService/Outbox/Messages/{id}/DeadLetter",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Rce = (e) => (e.client ?? i).post({
  url: "/api/v2/SystemService/Outbox/Messages/{id}/ReleaseLease",
  ...e
}), bce = (e) => (e.client ?? i).get({
  url: "/api/v2/SystemService/Outbox/Poison",
  ...e
}), kce = (e) => ((e == null ? void 0 : e.client) ?? i).post({
  url: "/api/v2/SystemService/Outbox/Poison/Resolve",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), wce = (e) => (e.client ?? i).get({
  url: "/api/v2/SystemService/Outbox/Tenants/{tenantId}/Poison",
  ...e
}), Mce = (e) => (e.client ?? i).post({
  url: "/api/v2/SystemService/Outbox/Tenants/{tenantId}/Poison/Resolve",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Ece = (e) => ((e == null ? void 0 : e.client) ?? i).get({
  url: "/api/v2/SystemService/Overview",
  ...e
}), Dce = (e) => ((e == null ? void 0 : e.client) ?? i).get({
  url: "/api/v2/SystemService/Portals",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Bce = (e) => ((e == null ? void 0 : e.client) ?? i).post({
  url: "/api/v2/SystemService/Portals",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), $ce = (e) => ((e == null ? void 0 : e.client) ?? i).get({
  url: "/api/v2/SystemService/Portals/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), xce = (e) => (e.client ?? i).delete({
  url: "/api/v2/SystemService/Portals/{portalId}",
  ...e
}), Fce = (e) => (e.client ?? i).get({
  url: "/api/v2/SystemService/Portals/{portalId}",
  ...e
}), Uce = (e) => (e.client ?? i).patch({
  url: "/api/v2/SystemService/Portals/{portalId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Oce = (e) => (e.client ?? i).put({
  url: "/api/v2/SystemService/Portals/{portalId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Wce = (e) => (e.client ?? i).get({
  url: "/api/v2/SystemService/Tenants/{tenantId}/Options",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Hce = (e) => (e.client ?? i).post({
  url: "/api/v2/SystemService/Tenants/{tenantId}/Options",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), qce = (e) => (e.client ?? i).get({
  url: "/api/v2/SystemService/Tenants/{tenantId}/Options/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Vce = (e) => (e.client ?? i).delete({
  url: "/api/v2/SystemService/Tenants/{tenantId}/Options/{optionId}",
  ...e
}), _ce = (e) => (e.client ?? i).get({
  url: "/api/v2/SystemService/Tenants/{tenantId}/Options/{optionId}",
  ...e
}), Jce = (e) => (e.client ?? i).patch({
  url: "/api/v2/SystemService/Tenants/{tenantId}/Options/{optionId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), zce = (e) => (e.client ?? i).put({
  url: "/api/v2/SystemService/Tenants/{tenantId}/Options/{optionId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Qce = (e) => ((e == null ? void 0 : e.client) ?? i).get({
  url: "/api/v2/SystemService/Tenants",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Nce = (e) => ((e == null ? void 0 : e.client) ?? i).post({
  url: "/api/v2/SystemService/Tenants",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Kce = (e) => ((e == null ? void 0 : e.client) ?? i).get({
  url: "/api/v2/SystemService/Tenants/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Yce = (e) => ((e == null ? void 0 : e.client) ?? i).get({
  url: "/api/v2/SystemService/Tenants/Extended",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Zce = (e) => ((e == null ? void 0 : e.client) ?? i).get({
  url: "/api/v2/SystemService/Tenants/Extended/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Xce = (e) => (e.client ?? i).delete({
  url: "/api/v2/SystemService/Tenants/{tenantId}",
  ...e
}), pce = (e) => (e.client ?? i).get({
  url: "/api/v2/SystemService/Tenants/{tenantId}",
  ...e
}), oce = (e) => (e.client ?? i).patch({
  url: "/api/v2/SystemService/Tenants/{tenantId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), ele = (e) => (e.client ?? i).put({
  url: "/api/v2/SystemService/Tenants/{tenantId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), rle = (e) => (e.client ?? i).get({
  url: "/api/v2/SystemService/Tenants/{tenantId}/ModuleGrants",
  ...e
}), ale = (e) => (e.client ?? i).put({
  url: "/api/v2/SystemService/Tenants/{tenantId}/ModuleGrants",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), tle = (e) => (e.client ?? i).post({
  url: "/api/v2/SystemService/Tenants/{tenantId}/Emails/Preview",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), cle = (e) => (e.client ?? i).post({
  url: "/api/v2/SystemService/Tenants/{tenantId}/Emails/Send",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), lle = (e) => (e.client ?? i).get({
  url: "/api/v2/SystemService/Users/{userId}/Options",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), nle = (e) => (e.client ?? i).post({
  url: "/api/v2/SystemService/Users/{userId}/Options",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), ule = (e) => (e.client ?? i).get({
  url: "/api/v2/SystemService/Users/{userId}/Options/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), ile = (e) => (e.client ?? i).delete({
  url: "/api/v2/SystemService/Users/{userId}/Options/{optionId}",
  ...e
}), sle = (e) => (e.client ?? i).get({
  url: "/api/v2/SystemService/Users/{userId}/Options/{optionId}",
  ...e
}), dle = (e) => (e.client ?? i).patch({
  url: "/api/v2/SystemService/Users/{userId}/Options/{optionId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), gle = (e) => (e.client ?? i).put({
  url: "/api/v2/SystemService/Users/{userId}/Options/{optionId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), vle = (e) => ((e == null ? void 0 : e.client) ?? i).get({
  url: "/api/v2/SystemService/Users",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), hle = (e) => ((e == null ? void 0 : e.client) ?? i).post({
  url: "/api/v2/SystemService/Users",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), mle = (e) => ((e == null ? void 0 : e.client) ?? i).get({
  url: "/api/v2/SystemService/Users/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Cle = (e) => ((e == null ? void 0 : e.client) ?? i).get({
  url: "/api/v2/SystemService/Users/Extended",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Sle = (e) => ((e == null ? void 0 : e.client) ?? i).get({
  url: "/api/v2/SystemService/Users/Extended/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), yle = (e) => (e.client ?? i).delete({
  url: "/api/v2/SystemService/Users/{userId}",
  ...e
}), Tle = (e) => (e.client ?? i).get({
  url: "/api/v2/SystemService/Users/{userId}",
  ...e
}), Ple = (e) => (e.client ?? i).patch({
  url: "/api/v2/SystemService/Users/{userId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), fle = (e) => (e.client ?? i).put({
  url: "/api/v2/SystemService/Users/{userId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Ile = (e) => (e.client ?? i).get({
  url: "/api/v2/SystemService/Users/{userId}/Extended",
  ...e
}), jle = (e) => (e.client ?? i).get({
  url: "/api/v2/SystemService/Users/{userId}/AdminDetail",
  ...e
}), Ale = (e) => (e.client ?? i).post({
  url: "/api/v2/SystemService/Users/{userId}/Password",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Gle = (e) => (e.client ?? i).post({
  url: "/api/v2/SystemService/Users/{userId}/Email/Confirm",
  ...e
}), Lle = (e) => (e.client ?? i).put({
  url: "/api/v2/SystemService/Users/{userId}/AdminProfile",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Rle = (e) => (e.client ?? i).post({
  url: "/api/v2/SystemService/Users/{userId}/Emails/Preview",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), ble = (e) => (e.client ?? i).post({
  url: "/api/v2/SystemService/Users/{userId}/Emails/Send",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), mSe = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  antiforgeryGetAndStoreTokens: Fae,
  antiforgeryIsRequestValid: Uae,
  applicationPrincipalsDisableGlobalApplicationPrincipal: Nae,
  applicationPrincipalsEnableGlobalApplicationPrincipal: zae,
  applicationPrincipalsGetGlobalApplicationPrincipal: Hae,
  applicationPrincipalsGetGlobalApplicationPrincipals: Oae,
  applicationPrincipalsGetGlobalApplicationPrincipalsCount: Wae,
  applicationPrincipalsGrantGlobalApplicationPrincipalPermission: _ae,
  applicationPrincipalsProvisionGlobalApplicationPrincipal: qae,
  applicationPrincipalsProvisionPaymentsConnector: Vae,
  applicationPrincipalsRevokeGlobalApplicationPrincipalPermission: Jae,
  applicationPrincipalsSuspendGlobalApplicationPrincipal: Qae,
  businessDomainsDeleteSystemBusinessDomain: Zae,
  businessDomainsGetSystemBusinessDomainById: Xae,
  businessDomainsGetSystemBusinessDomains: Kae,
  businessDomainsGetSystemBusinessDomainsCount: Yae,
  businessDomainsVerifySystemBusinessDomain: pae,
  cartsDeleteSystemCart: rte,
  cartsGetSystemCartById: ate,
  cartsGetSystemCarts: oae,
  cartsGetSystemCartsCount: ete,
  cartsPurgeSystemGuestCarts: tte,
  contactOptionsCreateSystemContactOption: lte,
  contactOptionsDeleteSystemContactOption: ute,
  contactOptionsGetSystemContactOptionById: ite,
  contactOptionsGetSystemContactOptions: cte,
  contactOptionsGetSystemContactOptionsCount: nte,
  contactOptionsPatchSystemContactOption: ste,
  contactOptionsUpdateSystemContactOption: dte,
  emailsAdminPreviewBasicEmailTemplate: vte,
  emailsAdminSendBasicEmail: gte,
  inboxCancelInboxMessageRetry: Ote,
  inboxDeadLetterInboxMessage: Hte,
  inboxExpediteInboxMessage: Ute,
  inboxGetDuplicateInboxMessages: xte,
  inboxGetDuplicateInboxMessagesCount: Fte,
  inboxGetInboxCorrelationChain: $te,
  inboxGetInboxHealth: Mte,
  inboxGetInboxMessage: Bte,
  inboxGetInboxMessages: Ete,
  inboxGetInboxMessagesCount: Dte,
  inboxQuarantineInboxMessage: qte,
  inboxReleaseInboxMessageLease: Wte,
  inboxReplayInboxMessage: Vte,
  ipLookupsDeleteSystemIpLookup: zte,
  ipLookupsGetSystemIpLookupById: Qte,
  ipLookupsGetSystemIpLookups: _te,
  ipLookupsGetSystemIpLookupsCount: Jte,
  licenseAssignmentsAssignLicense: Kte,
  licenseAssignmentsGetLicenseAssignments: Nte,
  licenseAssignmentsRevokeLicense: Yte,
  licensingGetAttributesForLicense: ote,
  licensingGetFeaturesForLicense: ece,
  licensingGetLicenseAssignments: pte,
  licensingGetLicenseById: Xte,
  licensingGetLicenseRecordsQuota: rce,
  licensingGetLicenses: Zte,
  licensingRedeemLicense: ace,
  licensingValidateLicense: tce,
  migrationsMigrate: lce,
  migrationsMigrations: cce,
  modulesGetAllModules: nce,
  modulesGetAvailableModules: uce,
  optionsCreateSystemOption: sce,
  optionsDeleteSystemOption: gce,
  optionsGetSystemOptionById: vce,
  optionsGetSystemOptionByKey: Cce,
  optionsGetSystemOptions: ice,
  optionsGetSystemOptionsCount: dce,
  optionsPatchSystemOption: hce,
  optionsUpdateSystemOption: mce,
  optionsUpsertSystemOption: Sce,
  outboxCancelOutboxMessage: Gce,
  outboxDeadLetterOutboxMessage: Lce,
  outboxExpediteOutboxMessage: Ace,
  outboxGetOutboxCorrelationChain: Ice,
  outboxGetOutboxHealth: yce,
  outboxGetOutboxMessage: fce,
  outboxGetOutboxMessages: Tce,
  outboxGetOutboxMessagesCount: Pce,
  outboxGetOutboxPoisonPositions: bce,
  outboxGetTenantOutboxPoisonPositions: wce,
  outboxReleaseOutboxMessageLease: Rce,
  outboxReplayOutboxMessage: jce,
  outboxResolveOutboxPoison: kce,
  outboxResolveTenantOutboxPoison: Mce,
  overviewGetSystemOverview: Ece,
  platformGetHealth: mte,
  platformGetHello: Cte,
  platformGetManageInfo: Gte,
  platformGetVersion: hte,
  platformMapIdentityApiConfirmEmail: Pte,
  platformPostAccountLogout: bte,
  platformPostAccountManageDownloadPersonalData: wte,
  platformPostAccountManageLinkExternalLogin: kte,
  platformPostAccountPerformExternalLogin: Rte,
  platformPostForgotPassword: Ite,
  platformPostLogin: yte,
  platformPostManage2Fa: Ate,
  platformPostManageInfo: Lte,
  platformPostRefresh: Tte,
  platformPostRegister: Ste,
  platformPostResendConfirmationEmail: fte,
  platformPostResetPassword: jte,
  portalsCreateSystemPortal: Bce,
  portalsDeleteSystemPortal: xce,
  portalsGetSystemPortalById: Fce,
  portalsGetSystemPortals: Dce,
  portalsGetSystemPortalsCount: $ce,
  portalsPatchSystemPortal: Uce,
  portalsUpdateSystemPortal: Oce,
  tenantOptionsCreateSystemTenantOption: Hce,
  tenantOptionsDeleteSystemTenantOption: Vce,
  tenantOptionsGetSystemTenantOptionById: _ce,
  tenantOptionsGetSystemTenantOptions: Wce,
  tenantOptionsGetSystemTenantOptionsCount: qce,
  tenantOptionsPatchSystemTenantOption: Jce,
  tenantOptionsUpdateSystemTenantOption: zce,
  tenantsAdminPreviewTenantEmail: tle,
  tenantsAdminSendTenantEmail: cle,
  tenantsCreateTenant: Nce,
  tenantsDeleteTenant: Xce,
  tenantsGetAllExtendedTenants: Yce,
  tenantsGetAllTenants: Qce,
  tenantsGetExtendedTenantsCount: Zce,
  tenantsGetTenant: pce,
  tenantsGetTenantModuleGrants: rle,
  tenantsGetTenantsCount: Kce,
  tenantsPatchTenant: oce,
  tenantsSetTenantModuleGrants: ale,
  tenantsUpdateTenant: ele,
  userOptionsCreateSystemUserOption: nle,
  userOptionsDeleteSystemUserOption: ile,
  userOptionsGetSystemUserOptionById: sle,
  userOptionsGetSystemUserOptions: lle,
  userOptionsGetSystemUserOptionsCount: ule,
  userOptionsPatchSystemUserOption: dle,
  userOptionsUpdateSystemUserOption: gle,
  usersAdminPreviewUserEmailTemplate: Rle,
  usersAdminSendUserEmail: ble,
  usersConfirmUserEmail: Gle,
  usersCreateAccountHolder: hle,
  usersDeleteAccountHolder: yle,
  usersGetExtendedAccountHolder: Ile,
  usersGetExtendedUsers: Cle,
  usersGetExtendedUsersCount: Sle,
  usersGetUser: Tle,
  usersGetUserAdminDetail: jle,
  usersGetUsers: vle,
  usersGetUsersCount: mle,
  usersPatchAccountHolder: Ple,
  usersSetUserPassword: Ale,
  usersUpdateAccountHolder: fle,
  usersUpdateAccountHolderAdminProfile: Lle
}, Symbol.toStringTag, { value: "Module" })), c = x(F()), kle = (e) => (e.client ?? c).get({
  url: "/api/v2/TenantsService/BusinessRelationships",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), wle = (e) => (e.client ?? c).post({
  url: "/api/v2/TenantsService/BusinessRelationships",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Mle = (e) => (e.client ?? c).get({
  url: "/api/v2/TenantsService/BusinessRelationships/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Ele = (e) => (e.client ?? c).delete({
  url: "/api/v2/TenantsService/BusinessRelationships/{businessRelationshipId}",
  ...e
}), Dle = (e) => (e.client ?? c).get({
  url: "/api/v2/TenantsService/BusinessRelationships/{businessRelationshipId}",
  ...e
}), Ble = (e) => (e.client ?? c).put({
  url: "/api/v2/TenantsService/BusinessRelationships/{businessRelationshipId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), $le = (e) => (e.client ?? c).get({
  url: "/api/v2/TenantsService/Departments",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), xle = (e) => (e.client ?? c).post({
  url: "/api/v2/TenantsService/Departments",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Fle = (e) => (e.client ?? c).get({
  url: "/api/v2/TenantsService/Departments/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Ule = (e) => (e.client ?? c).delete({
  url: "/api/v2/TenantsService/Departments/{tenantDepartmentId}",
  ...e
}), Ole = (e) => (e.client ?? c).get({
  url: "/api/v2/TenantsService/Departments/{tenantDepartmentId}",
  ...e
}), Wle = (e) => (e.client ?? c).patch({
  url: "/api/v2/TenantsService/Departments/{tenantDepartmentId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Hle = (e) => (e.client ?? c).put({
  url: "/api/v2/TenantsService/Departments/{tenantDepartmentId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), qle = (e) => (e.client ?? c).post({
  url: "/api/v2/TenantsService/Departments/{tenantDepartmentId}/Move",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Vle = (e) => (e.client ?? c).put({
  url: "/api/v2/TenantsService/Departments/{tenantDepartmentId}/Head",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), _le = (e) => (e.client ?? c).post({
  url: "/api/v2/TenantsService/Departments/{tenantDepartmentId}/Head/Member",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Jle = (e) => (e.client ?? c).post({
  url: "/api/v2/TenantsService/Departments/{tenantDepartmentId}/Archive",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), zle = (e) => (e.client ?? c).post({
  url: "/api/v2/TenantsService/Departments/{tenantDepartmentId}/Restore",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Qle = (e) => (e.client ?? c).get({
  url: "/api/v2/TenantsService/EmployeeEnrollments",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Nle = (e) => (e.client ?? c).post({
  url: "/api/v2/TenantsService/EmployeeEnrollments",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Kle = (e) => (e.client ?? c).get({
  url: "/api/v2/TenantsService/EmployeeEnrollments/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Yle = (e) => (e.client ?? c).delete({
  url: "/api/v2/TenantsService/EmployeeEnrollments/{tenantEmployeeEnrollmentId}",
  ...e
}), Zle = (e) => (e.client ?? c).get({
  url: "/api/v2/TenantsService/EmployeeEnrollments/{tenantEmployeeEnrollmentId}",
  ...e
}), Xle = (e) => (e.client ?? c).patch({
  url: "/api/v2/TenantsService/EmployeeEnrollments/{tenantEmployeeEnrollmentId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), ple = (e) => (e.client ?? c).put({
  url: "/api/v2/TenantsService/EmployeeEnrollments/{tenantEmployeeEnrollmentId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), ole = (e) => (e.client ?? c).get({
  url: "/api/v2/TenantsService/Enrollments",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), ene = (e) => (e.client ?? c).post({
  url: "/api/v2/TenantsService/Enrollments",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), rne = (e) => (e.client ?? c).get({
  url: "/api/v2/TenantsService/Enrollments/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), ane = (e) => (e.client ?? c).get({
  url: "/api/v2/TenantsService/Enrollments/Extended",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), tne = (e) => (e.client ?? c).get({
  url: "/api/v2/TenantsService/Enrollments/Extended/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), cne = (e) => (e.client ?? c).delete({
  url: "/api/v2/TenantsService/Enrollments/{enrollmentId}",
  ...e
}), lne = (e) => (e.client ?? c).get({
  url: "/api/v2/TenantsService/Enrollments/{enrollmentId}",
  ...e
}), nne = (e) => (e.client ?? c).patch({
  url: "/api/v2/TenantsService/Enrollments/{enrollmentId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), une = (e) => (e.client ?? c).put({
  url: "/api/v2/TenantsService/Enrollments/{enrollmentId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), ine = (e) => ((e == null ? void 0 : e.client) ?? c).get({
  url: "/version",
  ...e
}), sne = (e) => ((e == null ? void 0 : e.client) ?? c).get({
  url: "/health",
  ...e
}), dne = (e) => ((e == null ? void 0 : e.client) ?? c).get({
  url: "/hello",
  ...e
}), gne = (e) => (e.client ?? c).post({
  url: "/register",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), vne = (e) => (e.client ?? c).post({
  url: "/login",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), hne = (e) => (e.client ?? c).post({
  url: "/refresh",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), mne = (e) => (e.client ?? c).get({
  url: "/confirmEmail",
  ...e
}), Cne = (e) => (e.client ?? c).post({
  url: "/resendConfirmationEmail",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Sne = (e) => (e.client ?? c).post({
  url: "/forgotPassword",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), yne = (e) => (e.client ?? c).post({
  url: "/resetPassword",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Tne = (e) => (e.client ?? c).post({
  url: "/manage/2fa",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Pne = (e) => ((e == null ? void 0 : e.client) ?? c).get({
  url: "/manage/info",
  ...e
}), fne = (e) => (e.client ?? c).post({
  url: "/manage/info",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Ine = (e) => ((e == null ? void 0 : e.client) ?? c).post({
  ...u,
  url: "/Account/PerformExternalLogin",
  ...e,
  headers: {
    "Content-Type": null,
    ...e == null ? void 0 : e.headers
  }
}), jne = (e) => ((e == null ? void 0 : e.client) ?? c).post({
  ...u,
  url: "/Account/Logout",
  ...e,
  headers: {
    "Content-Type": null,
    ...e == null ? void 0 : e.headers
  }
}), Ane = (e) => ((e == null ? void 0 : e.client) ?? c).post({
  ...u,
  url: "/Account/Manage/LinkExternalLogin",
  ...e,
  headers: {
    "Content-Type": null,
    ...e == null ? void 0 : e.headers
  }
}), Gne = (e) => ((e == null ? void 0 : e.client) ?? c).post({
  url: "/Account/Manage/DownloadPersonalData",
  ...e
}), Lne = (e) => (e.client ?? c).get({
  url: "/api/v2/TenantsService/Industries",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Rne = (e) => (e.client ?? c).post({
  url: "/api/v2/TenantsService/Industries",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), bne = (e) => (e.client ?? c).get({
  url: "/api/v2/TenantsService/Industries/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), kne = (e) => (e.client ?? c).delete({
  url: "/api/v2/TenantsService/Industries/{tenantIndustryId}",
  ...e
}), wne = (e) => (e.client ?? c).get({
  url: "/api/v2/TenantsService/Industries/{tenantIndustryId}",
  ...e
}), Mne = (e) => (e.client ?? c).patch({
  url: "/api/v2/TenantsService/Industries/{tenantIndustryId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Ene = (e) => (e.client ?? c).put({
  url: "/api/v2/TenantsService/Industries/{tenantIndustryId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Dne = (e) => (e.client ?? c).get({
  url: "/api/v2/TenantsService/Invitations",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Bne = (e) => (e.client ?? c).post({
  url: "/api/v2/TenantsService/Invitations",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), $ne = (e) => (e.client ?? c).get({
  url: "/api/v2/TenantsService/Invitations/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), xne = (e) => (e.client ?? c).delete({
  url: "/api/v2/TenantsService/Invitations/{invitationId}",
  ...e
}), Fne = (e) => (e.client ?? c).get({
  url: "/api/v2/TenantsService/Invitations/{invitationId}",
  ...e
}), Une = (e) => (e.client ?? c).post({
  url: "/api/v2/TenantsService/Invitations/{invitationId}/Accept",
  ...e
}), One = (e) => (e.client ?? c).post({
  url: "/api/v2/TenantsService/Invitations/{invitationId}/Decline",
  ...e
}), Wne = (e) => (e.client ?? c).post({
  url: "/api/v2/TenantsService/Invitations/{invitationId}/Resend",
  ...e
}), Hne = (e) => (e.client ?? c).get({
  url: "/api/v2/TenantsService/JobRoles",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), qne = (e) => (e.client ?? c).post({
  url: "/api/v2/TenantsService/JobRoles",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Vne = (e) => (e.client ?? c).get({
  url: "/api/v2/TenantsService/JobRoles/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), _ne = (e) => (e.client ?? c).get({
  url: "/api/v2/TenantsService/JobRoles/CapabilityCatalog",
  ...e
}), Jne = (e) => (e.client ?? c).delete({
  url: "/api/v2/TenantsService/JobRoles/{jobRoleId}",
  ...e
}), zne = (e) => (e.client ?? c).get({
  url: "/api/v2/TenantsService/JobRoles/{jobRoleId}",
  ...e
}), Qne = (e) => (e.client ?? c).patch({
  url: "/api/v2/TenantsService/JobRoles/{jobRoleId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Nne = (e) => (e.client ?? c).put({
  url: "/api/v2/TenantsService/JobRoles/{jobRoleId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Kne = (e) => (e.client ?? c).put({
  url: "/api/v2/TenantsService/JobRoles/{jobRoleId}/ReadingPack",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Yne = (e) => (e.client ?? c).put({
  url: "/api/v2/TenantsService/JobRoles/{jobRoleId}/RequestedCapabilities",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Zne = (e) => (e.client ?? c).get({
  url: "/api/v2/TenantsService/Members/{enrollmentId}/Card",
  ...e
}), Xne = (e) => (e.client ?? c).get({
  url: "/api/v2/TenantsService/Members/ByAccountHolder/{accountHolderId}/Card",
  ...e
}), pne = (e) => (e.client ?? c).get({
  url: "/api/v2/TenantsService/Members/BySocialProfile/{socialProfileId}/Card",
  ...e
}), one = (e) => (e.client ?? c).get({
  url: "/api/v2/TenantsService/Options",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), eue = (e) => (e.client ?? c).post({
  url: "/api/v2/TenantsService/Options",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), rue = (e) => (e.client ?? c).get({
  url: "/api/v2/TenantsService/Options/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), aue = (e) => (e.client ?? c).delete({
  url: "/api/v2/TenantsService/Options/{optionId}",
  ...e
}), tue = (e) => (e.client ?? c).get({
  url: "/api/v2/TenantsService/Options/{optionId}",
  ...e
}), cue = (e) => (e.client ?? c).patch({
  url: "/api/v2/TenantsService/Options/{optionId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), lue = (e) => (e.client ?? c).put({
  url: "/api/v2/TenantsService/Options/{optionId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), nue = (e) => (e.client ?? c).get({
  url: "/api/v2/TenantsService/Options/Key/{key}",
  ...e
}), uue = (e) => (e.client ?? c).put({
  url: "/api/v2/TenantsService/Options/Upsert/{key}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), iue = (e) => (e.client ?? c).get({
  url: "/api/v2/TenantsService/Organization/Chart",
  ...e
}), sue = (e) => (e.client ?? c).get({
  url: "/api/v2/TenantsService/Positions",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), due = (e) => (e.client ?? c).post({
  url: "/api/v2/TenantsService/Positions",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), gue = (e) => (e.client ?? c).get({
  url: "/api/v2/TenantsService/Positions/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), vue = (e) => (e.client ?? c).get({
  url: "/api/v2/TenantsService/Positions/ByEnrollment/{enrollmentId}",
  ...e
}), hue = (e) => (e.client ?? c).delete({
  url: "/api/v2/TenantsService/Positions/{tenantPositionId}",
  ...e
}), mue = (e) => (e.client ?? c).get({
  url: "/api/v2/TenantsService/Positions/{tenantPositionId}",
  ...e
}), Cue = (e) => (e.client ?? c).patch({
  url: "/api/v2/TenantsService/Positions/{tenantPositionId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Sue = (e) => (e.client ?? c).put({
  url: "/api/v2/TenantsService/Positions/{tenantPositionId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), yue = (e) => (e.client ?? c).put({
  url: "/api/v2/TenantsService/Positions/{tenantPositionId}/ReportsTo",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Tue = (e) => (e.client ?? c).put({
  url: "/api/v2/TenantsService/Positions/{tenantPositionId}/JobRole",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Pue = (e) => (e.client ?? c).put({
  url: "/api/v2/TenantsService/Positions/{tenantPositionId}/ReadingPack",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), fue = (e) => (e.client ?? c).put({
  url: "/api/v2/TenantsService/Positions/{tenantPositionId}/RequestedCapabilities",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Iue = (e) => (e.client ?? c).post({
  url: "/api/v2/TenantsService/Positions/{tenantPositionId}/Archive",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), jue = (e) => (e.client ?? c).post({
  url: "/api/v2/TenantsService/Positions/{tenantPositionId}/Restore",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Aue = (e) => (e.client ?? c).post({
  url: "/api/v2/TenantsService/Positions/{tenantPositionId}/Save",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Gue = (e) => (e.client ?? c).post({
  url: "/api/v2/TenantsService/Positions/Save",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Lue = (e) => (e.client ?? c).get({
  url: "/api/v2/TenantsService/Segments",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Rue = (e) => (e.client ?? c).post({
  url: "/api/v2/TenantsService/Segments",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), bue = (e) => (e.client ?? c).get({
  url: "/api/v2/TenantsService/Segments/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), kue = (e) => (e.client ?? c).delete({
  url: "/api/v2/TenantsService/Segments/{tenantSegmentId}",
  ...e
}), wue = (e) => (e.client ?? c).get({
  url: "/api/v2/TenantsService/Segments/{tenantSegmentId}",
  ...e
}), Mue = (e) => (e.client ?? c).patch({
  url: "/api/v2/TenantsService/Segments/{tenantSegmentId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Eue = (e) => (e.client ?? c).put({
  url: "/api/v2/TenantsService/Segments/{tenantSegmentId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Due = (e) => (e.client ?? c).get({
  url: "/api/v2/TenantsService/Sizes",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Bue = (e) => (e.client ?? c).post({
  url: "/api/v2/TenantsService/Sizes",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), $ue = (e) => (e.client ?? c).get({
  url: "/api/v2/TenantsService/Sizes/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), xue = (e) => (e.client ?? c).delete({
  url: "/api/v2/TenantsService/Sizes/{tenantSizeId}",
  ...e
}), Fue = (e) => (e.client ?? c).get({
  url: "/api/v2/TenantsService/Sizes/{tenantSizeId}",
  ...e
}), Uue = (e) => (e.client ?? c).patch({
  url: "/api/v2/TenantsService/Sizes/{tenantSizeId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Oue = (e) => (e.client ?? c).put({
  url: "/api/v2/TenantsService/Sizes/{tenantSizeId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Wue = (e) => (e.client ?? c).get({
  url: "/api/v2/TenantsService/Team",
  ...e
}), Hue = (e) => (e.client ?? c).get({
  url: "/api/v2/TenantsService/Team/Count",
  ...e
}), que = (e) => (e.client ?? c).get({
  url: "/api/v2/TenantsService/Team/{enrollmentId}",
  ...e
}), Vue = (e) => (e.client ?? c).get({
  url: "/api/v2/TenantsService/TeamContactEnrollments",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), _ue = (e) => (e.client ?? c).post({
  url: "/api/v2/TenantsService/TeamContactEnrollments",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Jue = (e) => (e.client ?? c).get({
  url: "/api/v2/TenantsService/TeamContactEnrollments/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), zue = (e) => (e.client ?? c).delete({
  url: "/api/v2/TenantsService/TeamContactEnrollments/{tenantTeamContactEnrollmentId}",
  ...e
}), Que = (e) => (e.client ?? c).get({
  url: "/api/v2/TenantsService/TeamContactEnrollments/{tenantTeamContactEnrollmentId}",
  ...e
}), Nue = (e) => (e.client ?? c).patch({
  url: "/api/v2/TenantsService/TeamContactEnrollments/{tenantTeamContactEnrollmentId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Kue = (e) => (e.client ?? c).put({
  url: "/api/v2/TenantsService/TeamContactEnrollments/{tenantTeamContactEnrollmentId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Yue = (e) => (e.client ?? c).get({
  url: "/api/v2/TenantsService/TeamProjectEnrollments",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Zue = (e) => (e.client ?? c).post({
  url: "/api/v2/TenantsService/TeamProjectEnrollments",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Xue = (e) => (e.client ?? c).get({
  url: "/api/v2/TenantsService/TeamProjectEnrollments/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), pue = (e) => (e.client ?? c).delete({
  url: "/api/v2/TenantsService/TeamProjectEnrollments/{tenantTeamProjectEnrollmentId}",
  ...e
}), oue = (e) => (e.client ?? c).get({
  url: "/api/v2/TenantsService/TeamProjectEnrollments/{tenantTeamProjectEnrollmentId}",
  ...e
}), eie = (e) => (e.client ?? c).patch({
  url: "/api/v2/TenantsService/TeamProjectEnrollments/{tenantTeamProjectEnrollmentId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), rie = (e) => (e.client ?? c).put({
  url: "/api/v2/TenantsService/TeamProjectEnrollments/{tenantTeamProjectEnrollmentId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), aie = (e) => (e.client ?? c).get({
  url: "/api/v2/TenantsService/TeamRecords",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), tie = (e) => (e.client ?? c).post({
  url: "/api/v2/TenantsService/TeamRecords",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), cie = (e) => (e.client ?? c).get({
  url: "/api/v2/TenantsService/TeamRecords/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), lie = (e) => (e.client ?? c).delete({
  url: "/api/v2/TenantsService/TeamRecords/{tenantTeamRecordId}",
  ...e
}), nie = (e) => (e.client ?? c).get({
  url: "/api/v2/TenantsService/TeamRecords/{tenantTeamRecordId}",
  ...e
}), uie = (e) => (e.client ?? c).patch({
  url: "/api/v2/TenantsService/TeamRecords/{tenantTeamRecordId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), iie = (e) => (e.client ?? c).put({
  url: "/api/v2/TenantsService/TeamRecords/{tenantTeamRecordId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), sie = (e) => (e.client ?? c).get({
  url: "/api/v2/TenantsService/Teams",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), die = (e) => (e.client ?? c).post({
  url: "/api/v2/TenantsService/Teams",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), gie = (e) => (e.client ?? c).get({
  url: "/api/v2/TenantsService/Teams/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), vie = (e) => (e.client ?? c).get({
  url: "/api/v2/TenantsService/Teams/{tenantTeamId}/Members",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), hie = (e) => (e.client ?? c).post({
  url: "/api/v2/TenantsService/Teams/{tenantTeamId}/Members",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), mie = (e) => (e.client ?? c).get({
  url: "/api/v2/TenantsService/Teams/{tenantTeamId}/Members/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Cie = (e) => (e.client ?? c).get({
  url: "/api/v2/TenantsService/Teams/ByMember/{enrollmentId}",
  ...e
}), Sie = (e) => (e.client ?? c).get({
  url: "/api/v2/TenantsService/Teams/ByMembers",
  ...e
}), yie = (e) => (e.client ?? c).post({
  url: "/api/v2/TenantsService/Teams/{tenantTeamId}/Members/{membershipId}/Remove",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Tie = (e) => (e.client ?? c).put({
  url: "/api/v2/TenantsService/Teams/{tenantTeamId}/Members/{membershipId}/Role",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Pie = (e) => (e.client ?? c).post({
  url: "/api/v2/TenantsService/Teams/Members/Move",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), fie = (e) => (e.client ?? c).put({
  url: "/api/v2/TenantsService/Teams/{tenantTeamId}/HomeDepartment",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Iie = (e) => (e.client ?? c).post({
  url: "/api/v2/TenantsService/Teams/{tenantTeamId}/Archive",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), jie = (e) => (e.client ?? c).post({
  url: "/api/v2/TenantsService/Teams/{tenantTeamId}/Restore",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Aie = (e) => (e.client ?? c).delete({
  url: "/api/v2/TenantsService/Teams/{tenantTeamId}",
  ...e
}), Gie = (e) => (e.client ?? c).get({
  url: "/api/v2/TenantsService/Teams/{tenantTeamId}",
  ...e
}), Lie = (e) => (e.client ?? c).patch({
  url: "/api/v2/TenantsService/Teams/{tenantTeamId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Rie = (e) => (e.client ?? c).put({
  url: "/api/v2/TenantsService/Teams/{tenantTeamId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), bie = (e) => ((e == null ? void 0 : e.client) ?? c).get({
  url: "/api/v2/TenantsService/Tenants/Root",
  ...e
}), kie = (e) => (e.client ?? c).get({
  url: "/api/v2/TenantsService/Tenants/Current",
  ...e
}), wie = (e) => (e.client ?? c).get({
  url: "/api/v2/TenantsService/Tenants/{tenantId}",
  ...e
}), Mie = (e) => (e.client ?? c).patch({
  url: "/api/v2/TenantsService/Tenants/{tenantId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Eie = (e) => (e.client ?? c).put({
  url: "/api/v2/TenantsService/Tenants/{tenantId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Die = (e) => (e.client ?? c).get({
  url: "/api/v2/TenantsService/Tenants/{tenantId}/Extended",
  ...e
}), Bie = (e) => (e.client ?? c).get({
  url: "/api/v2/TenantsService/Tenants/{tenantId}/Avatar",
  ...e
}), $ie = (e) => (e.client ?? c).post({
  ...u,
  url: "/api/v2/TenantsService/Tenants/{tenantId}/Avatar",
  ...e,
  headers: {
    "Content-Type": null,
    ...e == null ? void 0 : e.headers
  }
}), xie = (e) => (e.client ?? c).get({
  url: "/api/v2/TenantsService/Tenants/{tenantId}/Wallet",
  ...e
}), Fie = (e) => (e.client ?? c).get({
  url: "/api/v2/TenantsService/Tenants/{tenantId}/SocialProfile",
  ...e
}), Uie = (e) => (e.client ?? c).get({
  url: "/api/v2/TenantsService/Tenants/{tenantId}/Cart",
  ...e
}), Oie = (e) => (e.client ?? c).get({
  url: "/api/v2/TenantsService/Tenants/{tenantId}/Users",
  ...e
}), Wie = (e) => (e.client ?? c).get({
  url: "/api/v2/TenantsService/Tenants/{tenantId}/Enrollments",
  ...e
}), Hie = (e) => (e.client ?? c).get({
  url: "/api/v2/TenantsService/Tenants/{tenantId}/Enrollments/{enrollmentId}",
  ...e
}), qie = (e) => (e.client ?? c).get({
  url: "/api/v2/TenantsService/Tenants/{tenantId}/Enrollments/{enrollmentId}/Extended",
  ...e
}), Vie = (e) => (e.client ?? c).get({
  url: "/api/v2/TenantsService/Tenants/{tenantId}/Enrollments/{enrollmentId}/Permissions",
  ...e
}), _ie = (e) => (e.client ?? c).get({
  url: "/api/v2/TenantsService/Tenants/{tenantId}/Enrollments/{enrollmentId}/Permissions/Validate",
  ...e
}), Jie = (e) => (e.client ?? c).get({
  url: "/api/v2/TenantsService/Tenants/{tenantId}/Invitations",
  ...e
}), zie = (e) => (e.client ?? c).get({
  url: "/api/v2/TenantsService/Tenants/{tenantId}/Invitations/Pending",
  ...e
}), Qie = (e) => (e.client ?? c).get({
  url: "/api/v2/TenantsService/Tenants/{tenantId}/Invitations/Redeemed",
  ...e
}), Nie = (e) => (e.client ?? c).get({
  url: "/api/v2/TenantsService/Tenants/{tenantId}/Invitations/Revoked",
  ...e
}), Kie = (e) => (e.client ?? c).get({
  url: "/api/v2/TenantsService/Tenants/{tenantId}/Licenses",
  ...e
}), Yie = (e) => (e.client ?? c).get({
  url: "/api/v2/TenantsService/Tenants/{tenantId}/Enrollments/{enrollmentId}/Licenses",
  ...e
}), Zie = (e) => (e.client ?? c).delete({
  url: "/api/v2/TenantsService/Tenants/{tenantId}/Enrollments/{enrollmentId}/Licenses/{licenseId}",
  ...e
}), Xie = (e) => (e.client ?? c).get({
  url: "/api/v2/TenantsService/Tenants/{tenantId}/Enrollments/{enrollmentId}/Licenses/{licenseId}",
  ...e
}), pie = (e) => (e.client ?? c).post({
  url: "/api/v2/TenantsService/Tenants/{tenantId}/Enrollments/{enrollmentId}/Licenses/{licenseId}",
  ...e
}), oie = (e) => (e.client ?? c).get({
  url: "/api/v2/TenantsService/Tenants/{tenantId}/Enrollments/{enrollmentId}/Features",
  ...e
}), ese = (e) => (e.client ?? c).get({
  url: "/api/v2/TenantsService/Tenants/{tenantId}/Enrollments/{enrollmentId}/HasAccess",
  ...e
}), rse = (e) => (e.client ?? c).delete({
  url: "/api/v2/TenantsService/Tenants",
  ...e
}), ase = (e) => ((e == null ? void 0 : e.client) ?? c).post({
  url: "/api/v2/TenantsService/Tenants",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), tse = (e) => (e.client ?? c).post({
  url: "/api/v2/TenantsService/Tenants/{tenantId}/Select",
  ...e
}), cse = (e) => ((e == null ? void 0 : e.client) ?? c).post({
  url: "/api/v2/TenantsService/Tenants/Deselect",
  ...e
}), lse = (e) => (e.client ?? c).get({
  url: "/api/v2/TenantsService/Tenants/{tenantId}/WebPortals",
  ...e
}), nse = (e) => (e.client ?? c).get({
  url: "/api/v2/TenantsService/Tenants/{tenantId}/Notifications",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), use = (e) => (e.client ?? c).get({
  url: "/api/v2/TenantsService/Tenants/{tenantId}/Notifications/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), ise = (e) => (e.client ?? c).get({
  url: "/api/v2/TenantsService/Territories",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), sse = (e) => (e.client ?? c).post({
  url: "/api/v2/TenantsService/Territories",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), dse = (e) => (e.client ?? c).get({
  url: "/api/v2/TenantsService/Territories/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), gse = (e) => (e.client ?? c).delete({
  url: "/api/v2/TenantsService/Territories/{tenantTerritoryId}",
  ...e
}), vse = (e) => (e.client ?? c).get({
  url: "/api/v2/TenantsService/Territories/{tenantTerritoryId}",
  ...e
}), hse = (e) => (e.client ?? c).patch({
  url: "/api/v2/TenantsService/Territories/{tenantTerritoryId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), mse = (e) => (e.client ?? c).put({
  url: "/api/v2/TenantsService/Territories/{tenantTerritoryId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Cse = (e) => (e.client ?? c).get({
  url: "/api/v2/TenantsService/Types",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Sse = (e) => (e.client ?? c).post({
  url: "/api/v2/TenantsService/Types",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), yse = (e) => (e.client ?? c).get({
  url: "/api/v2/TenantsService/Types/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Tse = (e) => (e.client ?? c).delete({
  url: "/api/v2/TenantsService/Types/{tenantTypeId}",
  ...e
}), Pse = (e) => (e.client ?? c).get({
  url: "/api/v2/TenantsService/Types/{tenantTypeId}",
  ...e
}), fse = (e) => (e.client ?? c).patch({
  url: "/api/v2/TenantsService/Types/{tenantTypeId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Ise = (e) => (e.client ?? c).put({
  url: "/api/v2/TenantsService/Types/{tenantTypeId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), jse = (e) => (e.client ?? c).get({
  url: "/api/v2/TenantsService/UnitGroups",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Ase = (e) => (e.client ?? c).post({
  url: "/api/v2/TenantsService/UnitGroups",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Gse = (e) => (e.client ?? c).get({
  url: "/api/v2/TenantsService/UnitGroups/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Lse = (e) => (e.client ?? c).delete({
  url: "/api/v2/TenantsService/UnitGroups/{unitGroupId}",
  ...e
}), Rse = (e) => (e.client ?? c).get({
  url: "/api/v2/TenantsService/UnitGroups/{unitGroupId}",
  ...e
}), bse = (e) => (e.client ?? c).patch({
  url: "/api/v2/TenantsService/UnitGroups/{unitGroupId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), kse = (e) => (e.client ?? c).put({
  url: "/api/v2/TenantsService/UnitGroups/{unitGroupId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), wse = (e) => (e.client ?? c).get({
  url: "/api/v2/TenantsService/UnitGroups/{unitGroupId}/Units",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Mse = (e) => (e.client ?? c).post({
  url: "/api/v2/TenantsService/UnitGroups/{unitGroupId}/Units",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Ese = (e) => (e.client ?? c).get({
  url: "/api/v2/TenantsService/UnitGroups/{unitGroupId}/Units/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Dse = (e) => (e.client ?? c).delete({
  url: "/api/v2/TenantsService/UnitGroups/{unitGroupId}/Units/{unitId}",
  ...e
}), Bse = (e) => (e.client ?? c).get({
  url: "/api/v2/TenantsService/UnitGroups/{unitGroupId}/Units/{unitId}",
  ...e
}), $se = (e) => (e.client ?? c).patch({
  url: "/api/v2/TenantsService/UnitGroups/{unitGroupId}/Units/{unitId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), xse = (e) => (e.client ?? c).put({
  url: "/api/v2/TenantsService/UnitGroups/{unitGroupId}/Units/{unitId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Fse = (e) => (e.client ?? c).get({
  url: "/api/v2/TenantsService/Units",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Use = (e) => (e.client ?? c).post({
  url: "/api/v2/TenantsService/Units",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Ose = (e) => (e.client ?? c).get({
  url: "/api/v2/TenantsService/Units/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Wse = (e) => (e.client ?? c).delete({
  url: "/api/v2/TenantsService/Units/{tenantUnitId}",
  ...e
}), Hse = (e) => (e.client ?? c).get({
  url: "/api/v2/TenantsService/Units/{tenantUnitId}",
  ...e
}), qse = (e) => (e.client ?? c).patch({
  url: "/api/v2/TenantsService/Units/{tenantUnitId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Vse = (e) => (e.client ?? c).put({
  url: "/api/v2/TenantsService/Units/{tenantUnitId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), CSe = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  businessRelationshipsCreateBusinessRelationship: wle,
  businessRelationshipsDeleteBusinessRelationship: Ele,
  businessRelationshipsGetBusinessRelationshipById: Dle,
  businessRelationshipsGetBusinessRelationships: kle,
  businessRelationshipsGetBusinessRelationshipsCount: Mle,
  businessRelationshipsUpdateBusinessRelationship: Ble,
  departmentsArchiveTenantDepartment: Jle,
  departmentsCreateTenantDepartment: xle,
  departmentsDeleteTenantDepartment: Ule,
  departmentsGetTenantDepartmentById: Ole,
  departmentsGetTenantDepartments: $le,
  departmentsGetTenantDepartmentsCount: Fle,
  departmentsMakeTenantDepartmentHead: _le,
  departmentsMoveTenantDepartment: qle,
  departmentsPatchTenantDepartment: Wle,
  departmentsRestoreTenantDepartment: zle,
  departmentsSetTenantDepartmentHead: Vle,
  departmentsUpdateTenantDepartment: Hle,
  employeeEnrollmentsCreateTenantEmployeeEnrollment: Nle,
  employeeEnrollmentsDeleteTenantEmployeeEnrollment: Yle,
  employeeEnrollmentsGetTenantEmployeeEnrollmentById: Zle,
  employeeEnrollmentsGetTenantEmployeeEnrollments: Qle,
  employeeEnrollmentsGetTenantEmployeeEnrollmentsCount: Kle,
  employeeEnrollmentsPatchTenantEmployeeEnrollment: Xle,
  employeeEnrollmentsUpdateTenantEmployeeEnrollment: ple,
  enrollmentsCreateTenantEnrollment: ene,
  enrollmentsDeleteTenantEnrollment: cne,
  enrollmentsGetExtendedTenantEnrollments: ane,
  enrollmentsGetExtendedTenantEnrollmentsCount: tne,
  enrollmentsGetTenantEnrollmentById: lne,
  enrollmentsGetTenantEnrollments: ole,
  enrollmentsGetTenantEnrollmentsCount: rne,
  enrollmentsPatchTenantEnrollment: nne,
  enrollmentsUpdateTenantEnrollment: une,
  industriesCreateTenantIndustry: Rne,
  industriesDeleteTenantIndustry: kne,
  industriesGetTenantIndustries: Lne,
  industriesGetTenantIndustriesCount: bne,
  industriesGetTenantIndustryById: wne,
  industriesPatchTenantIndustry: Mne,
  industriesUpdateTenantIndustry: Ene,
  invitationsAcceptTenantInvitation: Une,
  invitationsDeclineTenantInvitation: One,
  invitationsDeleteTenantInvitation: xne,
  invitationsGetTenantInvitationById: Fne,
  invitationsGetTenantInvitations: Dne,
  invitationsGetTenantInvitationsCount: $ne,
  invitationsResendTenantInvitation: Wne,
  invitationsSendTenantInvitation: Bne,
  jobRolesCreateTenantJobRole: qne,
  jobRolesDeleteTenantJobRole: Jne,
  jobRolesGetTenantJobRoleById: zne,
  jobRolesGetTenantJobRoleCapabilityCatalog: _ne,
  jobRolesGetTenantJobRoles: Hne,
  jobRolesGetTenantJobRolesCount: Vne,
  jobRolesPatchTenantJobRole: Qne,
  jobRolesSetTenantJobRoleReadingPack: Kne,
  jobRolesSetTenantJobRoleRequestedCapabilities: Yne,
  jobRolesUpdateTenantJobRole: Nne,
  membersGetTenantMemberCard: Zne,
  membersGetTenantMemberCardByAccountHolder: Xne,
  membersGetTenantMemberCardBySocialProfile: pne,
  optionsCreateTenantOption: eue,
  optionsDeleteTenantOption: aue,
  optionsGetTenantOptionById: tue,
  optionsGetTenantOptionByKey: nue,
  optionsGetTenantOptions: one,
  optionsGetTenantOptionsCount: rue,
  optionsPatchTenantOption: cue,
  optionsUpdateTenantOption: lue,
  optionsUpsertTenantOption: uue,
  organizationGetTenantOrgChart: iue,
  platformGetHealth: sne,
  platformGetHello: dne,
  platformGetManageInfo: Pne,
  platformGetVersion: ine,
  platformMapIdentityApiConfirmEmail: mne,
  platformPostAccountLogout: jne,
  platformPostAccountManageDownloadPersonalData: Gne,
  platformPostAccountManageLinkExternalLogin: Ane,
  platformPostAccountPerformExternalLogin: Ine,
  platformPostForgotPassword: Sne,
  platformPostLogin: vne,
  platformPostManage2Fa: Tne,
  platformPostManageInfo: fne,
  platformPostRefresh: hne,
  platformPostRegister: gne,
  platformPostResendConfirmationEmail: Cne,
  platformPostResetPassword: yne,
  positionsAddTenantPosition: Gue,
  positionsArchiveTenantPosition: Iue,
  positionsCreateTenantPosition: due,
  positionsDeleteTenantPosition: hue,
  positionsGetTenantMemberPositions: vue,
  positionsGetTenantPositionById: mue,
  positionsGetTenantPositions: sue,
  positionsGetTenantPositionsCount: gue,
  positionsPatchTenantPosition: Cue,
  positionsRestoreTenantPosition: jue,
  positionsSaveTenantPosition: Aue,
  positionsSetTenantPositionJobRole: Tue,
  positionsSetTenantPositionReadingPack: Pue,
  positionsSetTenantPositionReportsTo: yue,
  positionsSetTenantPositionRequestedCapabilities: fue,
  positionsUpdateTenantPosition: Sue,
  segmentsCreateTenantSegment: Rue,
  segmentsDeleteTenantSegment: kue,
  segmentsGetTenantSegmentById: wue,
  segmentsGetTenantSegments: Lue,
  segmentsGetTenantSegmentsCount: bue,
  segmentsPatchTenantSegment: Mue,
  segmentsUpdateTenantSegment: Eue,
  sizesCreateTenantSize: Bue,
  sizesDeleteTenantSize: xue,
  sizesGetTenantSizeById: Fue,
  sizesGetTenantSizes: Due,
  sizesGetTenantSizesCount: $ue,
  sizesPatchTenantSize: Uue,
  sizesUpdateTenantSize: Oue,
  teamContactEnrollmentsCreateTenantTeamContactEnrollment: _ue,
  teamContactEnrollmentsDeleteTenantTeamContactEnrollment: zue,
  teamContactEnrollmentsGetTenantTeamContactEnrollmentById: Que,
  teamContactEnrollmentsGetTenantTeamContactEnrollments: Vue,
  teamContactEnrollmentsGetTenantTeamContactEnrollmentsCount: Jue,
  teamContactEnrollmentsPatchTenantTeamContactEnrollment: Nue,
  teamContactEnrollmentsUpdateTenantTeamContactEnrollment: Kue,
  teamGetTeamMember: que,
  teamGetTeamMembers: Wue,
  teamGetTeamMembersCount: Hue,
  teamProjectEnrollmentsCreateTenantTeamProjectEnrollment: Zue,
  teamProjectEnrollmentsDeleteTenantTeamProjectEnrollment: pue,
  teamProjectEnrollmentsGetTenantTeamProjectEnrollmentById: oue,
  teamProjectEnrollmentsGetTenantTeamProjectEnrollments: Yue,
  teamProjectEnrollmentsGetTenantTeamProjectEnrollmentsCount: Xue,
  teamProjectEnrollmentsPatchTenantTeamProjectEnrollment: eie,
  teamProjectEnrollmentsUpdateTenantTeamProjectEnrollment: rie,
  teamRecordsCreateTenantTeamRecord: tie,
  teamRecordsDeleteTenantTeamRecord: lie,
  teamRecordsGetTenantTeamRecordById: nie,
  teamRecordsGetTenantTeamRecords: aie,
  teamRecordsGetTenantTeamRecordsCount: cie,
  teamRecordsPatchTenantTeamRecord: uie,
  teamRecordsUpdateTenantTeamRecord: iie,
  teamsAddTenantTeamMember: hie,
  teamsArchiveTenantTeam: Iie,
  teamsCreateTenantTeam: die,
  teamsDeleteTenantTeam: Aie,
  teamsGetTenantTeamById: Gie,
  teamsGetTenantTeamMembers: vie,
  teamsGetTenantTeamMembersCount: mie,
  teamsGetTenantTeams: sie,
  teamsGetTenantTeamsByMember: Cie,
  teamsGetTenantTeamsByMembers: Sie,
  teamsGetTenantTeamsCount: gie,
  teamsMoveTenantTeamMember: Pie,
  teamsPatchTenantTeam: Lie,
  teamsRemoveTenantTeamMember: yie,
  teamsRestoreTenantTeam: jie,
  teamsSetTenantTeamHomeDepartment: fie,
  teamsSetTenantTeamMemberRole: Tie,
  teamsUpdateTenantTeam: Rie,
  tenantsAssignLicense: pie,
  tenantsCreateTenant: ase,
  tenantsDeSelectTenant: cse,
  tenantsDeleteTenant: rse,
  tenantsGetAccessibleFeatures: oie,
  tenantsGetCartForTenant: Uie,
  tenantsGetCurrentTenant: kie,
  tenantsGetEnrollmentLicenseById: Xie,
  tenantsGetEnrollmentLicenses: Yie,
  tenantsGetEnrollmentPermissions: Vie,
  tenantsGetExtendedTenant: Die,
  tenantsGetExtendedTenantEnrollment: qie,
  tenantsGetRootTenant: bie,
  tenantsGetTenant: wie,
  tenantsGetTenantAvatar: Bie,
  tenantsGetTenantEnrollment: Hie,
  tenantsGetTenantEnrollments: Wie,
  tenantsGetTenantInvitations: Jie,
  tenantsGetTenantLicenses: Kie,
  tenantsGetTenantNotifications: nse,
  tenantsGetTenantNotificationsCount: use,
  tenantsGetTenantPendingInvitations: zie,
  tenantsGetTenantRedeemedInvitations: Qie,
  tenantsGetTenantRevokedInvitations: Nie,
  tenantsGetTenantSocialProfile: Fie,
  tenantsGetTenantUsers: Oie,
  tenantsGetTenantWallet: xie,
  tenantsGetTenantWebPortals: lse,
  tenantsPatchTenant: Mie,
  tenantsRevokeLicense: Zie,
  tenantsSelectTenant: tse,
  tenantsUpdateTenant: Eie,
  tenantsUpdateTenantAvatar: $ie,
  tenantsValidateEnrollmentFeatureAccess: ese,
  tenantsValidateEnrollmentPermissions: _ie,
  territoriesCreateTenantTerritory: sse,
  territoriesDeleteTenantTerritory: gse,
  territoriesGetTenantTerritories: ise,
  territoriesGetTenantTerritoriesCount: dse,
  territoriesGetTenantTerritoryById: vse,
  territoriesPatchTenantTerritory: hse,
  territoriesUpdateTenantTerritory: mse,
  typesCreateTenantType: Sse,
  typesDeleteTenantType: Tse,
  typesGetTenantTypeById: Pse,
  typesGetTenantTypes: Cse,
  typesGetTenantTypesCount: yse,
  typesPatchTenantType: fse,
  typesUpdateTenantType: Ise,
  unitGroupsCreateUnit: Mse,
  unitGroupsCreateUnitGroup: Ase,
  unitGroupsDeleteUnit: Dse,
  unitGroupsDeleteUnitGroup: Lse,
  unitGroupsGetUnit: Bse,
  unitGroupsGetUnitGroup: Rse,
  unitGroupsGetUnitGroups: jse,
  unitGroupsGetUnitGroupsCount: Gse,
  unitGroupsGetUnits: wse,
  unitGroupsGetUnitsCount: Ese,
  unitGroupsPatchUnit: $se,
  unitGroupsPatchUnitGroup: bse,
  unitGroupsUpdateUnit: xse,
  unitGroupsUpdateUnitGroup: kse,
  unitsCreateTenantUnit: Use,
  unitsDeleteTenantUnit: Wse,
  unitsGetTenantUnitById: Hse,
  unitsGetTenantUnits: Fse,
  unitsGetTenantUnitsCount: Ose,
  unitsPatchTenantUnit: qse,
  unitsUpdateTenantUnit: Vse
}, Symbol.toStringTag, { value: "Module" })), C = x(F()), _se = (e) => ((e == null ? void 0 : e.client) ?? C).get({
  url: "/version",
  ...e
}), Jse = (e) => ((e == null ? void 0 : e.client) ?? C).get({
  url: "/health",
  ...e
}), zse = (e) => ((e == null ? void 0 : e.client) ?? C).get({
  url: "/hello",
  ...e
}), Qse = (e) => (e.client ?? C).post({
  url: "/register",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Nse = (e) => (e.client ?? C).post({
  url: "/login",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Kse = (e) => (e.client ?? C).post({
  url: "/refresh",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Yse = (e) => (e.client ?? C).get({
  url: "/confirmEmail",
  ...e
}), Zse = (e) => (e.client ?? C).post({
  url: "/resendConfirmationEmail",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Xse = (e) => (e.client ?? C).post({
  url: "/forgotPassword",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), pse = (e) => (e.client ?? C).post({
  url: "/resetPassword",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), ose = (e) => (e.client ?? C).post({
  url: "/manage/2fa",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), ede = (e) => ((e == null ? void 0 : e.client) ?? C).get({
  url: "/manage/info",
  ...e
}), rde = (e) => (e.client ?? C).post({
  url: "/manage/info",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), ade = (e) => ((e == null ? void 0 : e.client) ?? C).post({
  ...u,
  url: "/Account/PerformExternalLogin",
  ...e,
  headers: {
    "Content-Type": null,
    ...e == null ? void 0 : e.headers
  }
}), tde = (e) => ((e == null ? void 0 : e.client) ?? C).post({
  ...u,
  url: "/Account/Logout",
  ...e,
  headers: {
    "Content-Type": null,
    ...e == null ? void 0 : e.headers
  }
}), cde = (e) => ((e == null ? void 0 : e.client) ?? C).post({
  ...u,
  url: "/Account/Manage/LinkExternalLogin",
  ...e,
  headers: {
    "Content-Type": null,
    ...e == null ? void 0 : e.headers
  }
}), lde = (e) => ((e == null ? void 0 : e.client) ?? C).post({
  url: "/Account/Manage/DownloadPersonalData",
  ...e
}), nde = (e) => (e.client ?? C).get({
  url: "/api/v2/TrustService/Signatures",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), ude = (e) => (e.client ?? C).get({
  url: "/api/v2/TrustService/Signatures/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), ide = (e) => (e.client ?? C).get({
  url: "/api/v2/TrustService/Signatures/{id}",
  ...e
}), sde = (e) => (e.client ?? C).put({
  url: "/api/v2/TrustService/SignedDocumentArtifacts/{signedDocumentId}/primary-file/{fileUploadId}",
  ...e
}), dde = (e) => (e.client ?? C).post({
  url: "/api/v2/TrustService/SignedDocumentArtifacts/{signedDocumentId}/freeze",
  ...e
}), gde = (e) => (e.client ?? C).get({
  url: "/api/v2/TrustService/SignedDocumentArtifacts/reference/{fileUploadId}",
  ...e
}), vde = (e) => (e.client ?? C).get({
  url: "/api/v2/TrustService/SignedDocumentArtifacts/reference/{fileUploadId}/verify",
  ...e
}), hde = (e) => (e.client ?? C).get({
  url: "/api/v2/TrustService/SignedDocumentAttachments",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), mde = (e) => (e.client ?? C).post({
  url: "/api/v2/TrustService/SignedDocumentAttachments",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Cde = (e) => (e.client ?? C).get({
  url: "/api/v2/TrustService/SignedDocumentAttachments/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Sde = (e) => (e.client ?? C).delete({
  url: "/api/v2/TrustService/SignedDocumentAttachments/{id}",
  ...e
}), yde = (e) => (e.client ?? C).get({
  url: "/api/v2/TrustService/SignedDocumentAttachments/{id}",
  ...e
}), Tde = (e) => (e.client ?? C).patch({
  url: "/api/v2/TrustService/SignedDocumentAttachments/{id}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Pde = (e) => (e.client ?? C).put({
  url: "/api/v2/TrustService/SignedDocumentAttachments/{id}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), fde = (e) => (e.client ?? C).get({
  url: "/api/v2/TrustService/SignedDocuments",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Ide = (e) => (e.client ?? C).post({
  url: "/api/v2/TrustService/SignedDocuments",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), jde = (e) => (e.client ?? C).get({
  url: "/api/v2/TrustService/SignedDocuments/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Ade = (e) => (e.client ?? C).delete({
  url: "/api/v2/TrustService/SignedDocuments/{id}",
  ...e
}), Gde = (e) => (e.client ?? C).get({
  url: "/api/v2/TrustService/SignedDocuments/{id}",
  ...e
}), Lde = (e) => (e.client ?? C).patch({
  url: "/api/v2/TrustService/SignedDocuments/{id}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Rde = (e) => (e.client ?? C).put({
  url: "/api/v2/TrustService/SignedDocuments/{id}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), bde = (e) => (e.client ?? C).post({
  url: "/api/v2/TrustService/SignedDocuments/{id}/quick-sign",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), kde = (e) => (e.client ?? C).post({
  ...u,
  url: "/api/v2/TrustService/SignedDocuments/prepare-and-quick-sign",
  ...e,
  headers: {
    "Content-Type": null,
    ...e == null ? void 0 : e.headers
  }
}), wde = (e) => (e.client ?? C).get({
  url: "/api/v2/TrustService/SignedDocuments/{id}/verify-signature",
  ...e
}), Mde = (e) => (e.client ?? C).get({
  url: "/api/v2/TrustService/SigningCertificates",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Ede = (e) => (e.client ?? C).post({
  url: "/api/v2/TrustService/SigningCertificates",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Dde = (e) => (e.client ?? C).get({
  url: "/api/v2/TrustService/SigningCertificates/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Bde = (e) => (e.client ?? C).delete({
  url: "/api/v2/TrustService/SigningCertificates/{id}",
  ...e
}), $de = (e) => (e.client ?? C).get({
  url: "/api/v2/TrustService/SigningCertificates/{id}",
  ...e
}), xde = (e) => (e.client ?? C).patch({
  url: "/api/v2/TrustService/SigningCertificates/{id}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Fde = (e) => (e.client ?? C).put({
  url: "/api/v2/TrustService/SigningCertificates/{id}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Ude = (e) => (e.client ?? C).post({
  ...u,
  url: "/api/v2/TrustService/SigningCertificates/Import",
  ...e,
  headers: {
    "Content-Type": null,
    ...e == null ? void 0 : e.headers
  }
}), Ode = (e) => (e.client ?? C).get({
  url: "/api/v2/TrustService/SigningEngine/Providers",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Wde = (e) => (e.client ?? C).get({
  url: "/api/v2/TrustService/SigningEngine/Providers/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Hde = (e) => (e.client ?? C).post({
  url: "/api/v2/TrustService/SigningEngine/Preview",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), qde = (e) => (e.client ?? C).post({
  url: "/api/v2/TrustService/SigningKeys/Platform",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Vde = (e) => (e.client ?? C).post({
  url: "/api/v2/TrustService/SigningKeys",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), _de = (e) => (e.client ?? C).get({
  url: "/api/v2/TrustService/SigningKeys/Platform/{authorityId}/{keyId}",
  ...e
}), Jde = (e) => (e.client ?? C).get({
  url: "/api/v2/TrustService/SigningLogs",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), zde = (e) => (e.client ?? C).get({
  url: "/api/v2/TrustService/SigningLogs/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Qde = (e) => (e.client ?? C).get({
  url: "/api/v2/TrustService/SigningLogs/{id}",
  ...e
}), Nde = (e) => (e.client ?? C).get({
  url: "/api/v2/TrustService/SigningParticipants",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Kde = (e) => (e.client ?? C).get({
  url: "/api/v2/TrustService/SigningParticipants/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Yde = (e) => (e.client ?? C).get({
  url: "/api/v2/TrustService/SigningParticipants/{id}",
  ...e
}), Zde = (e) => (e.client ?? C).post({
  url: "/api/v2/TrustService/SigningParticipants/{id}/viewed",
  ...e
}), Xde = (e) => (e.client ?? C).post({
  url: "/api/v2/TrustService/SigningParticipants/{id}/outcome",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), pde = (e) => (e.client ?? C).get({
  url: "/api/v2/TrustService/SigningProfileGraphicalRepresentations",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), ode = (e) => (e.client ?? C).post({
  url: "/api/v2/TrustService/SigningProfileGraphicalRepresentations",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), ege = (e) => (e.client ?? C).get({
  url: "/api/v2/TrustService/SigningProfileGraphicalRepresentations/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), rge = (e) => (e.client ?? C).delete({
  url: "/api/v2/TrustService/SigningProfileGraphicalRepresentations/{id}",
  ...e
}), age = (e) => (e.client ?? C).get({
  url: "/api/v2/TrustService/SigningProfileGraphicalRepresentations/{id}",
  ...e
}), tge = (e) => (e.client ?? C).patch({
  url: "/api/v2/TrustService/SigningProfileGraphicalRepresentations/{id}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), cge = (e) => (e.client ?? C).put({
  url: "/api/v2/TrustService/SigningProfileGraphicalRepresentations/{id}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), lge = (e) => (e.client ?? C).get({
  url: "/api/v2/TrustService/SigningProfiles",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), nge = (e) => (e.client ?? C).post({
  url: "/api/v2/TrustService/SigningProfiles",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), uge = (e) => (e.client ?? C).get({
  url: "/api/v2/TrustService/SigningProfiles/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), ige = (e) => (e.client ?? C).delete({
  url: "/api/v2/TrustService/SigningProfiles/{id}",
  ...e
}), sge = (e) => (e.client ?? C).get({
  url: "/api/v2/TrustService/SigningProfiles/{id}",
  ...e
}), dge = (e) => (e.client ?? C).patch({
  url: "/api/v2/TrustService/SigningProfiles/{id}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), gge = (e) => (e.client ?? C).put({
  url: "/api/v2/TrustService/SigningProfiles/{id}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), vge = (e) => (e.client ?? C).get({
  url: "/api/v2/TrustService/SigningProfiles/{id}/execution-binding",
  ...e
}), hge = (e) => (e.client ?? C).post({
  url: "/api/v2/TrustService/SigningProfiles/{id}/execution-binding",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), mge = (e) => (e.client ?? C).get({
  url: "/api/v2/TrustService/SigningRequests",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Cge = (e) => (e.client ?? C).get({
  url: "/api/v2/TrustService/SigningRequests/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Sge = (e) => (e.client ?? C).get({
  url: "/api/v2/TrustService/SigningRequests/{id}",
  ...e
}), yge = (e) => (e.client ?? C).get({
  url: "/api/v2/TrustService/SigningRequests/{id}/Participants",
  ...e
}), Tge = (e) => (e.client ?? C).post({
  url: "/api/v2/TrustService/SigningRequests/{id}/Participants",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Pge = (e) => (e.client ?? C).post({
  url: "/api/v2/TrustService/SigningRequests/from-document/{signedDocumentId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), fge = (e) => (e.client ?? C).post({
  ...u,
  url: "/api/v2/TrustService/SigningRequests/prepare-and-create",
  ...e,
  headers: {
    "Content-Type": null,
    ...e == null ? void 0 : e.headers
  }
}), Ige = (e) => (e.client ?? C).post({
  url: "/api/v2/TrustService/SigningRequests/{id}/send",
  ...e
}), jge = (e) => (e.client ?? C).post({
  url: "/api/v2/TrustService/SigningRequests/{id}/void",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Age = (e) => (e.client ?? C).post({
  url: "/api/v2/TrustService/SigningRequests/{id}/expire",
  ...e
}), Gge = (e) => (e.client ?? C).post({
  url: "/api/v2/TrustService/SigningRequests/{id}/finalize",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Lge = (e) => (e.client ?? C).post({
  url: "/api/v2/TrustService/SigningRequests/{id}/execute-provider",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Rge = (e) => (e.client ?? C).post({
  url: "/api/v2/TrustService/TrustManifests/Platform",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), SSe = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  platformGetHealth: Jse,
  platformGetHello: zse,
  platformGetManageInfo: ede,
  platformGetVersion: _se,
  platformMapIdentityApiConfirmEmail: Yse,
  platformPostAccountLogout: tde,
  platformPostAccountManageDownloadPersonalData: lde,
  platformPostAccountManageLinkExternalLogin: cde,
  platformPostAccountPerformExternalLogin: ade,
  platformPostForgotPassword: Xse,
  platformPostLogin: Nse,
  platformPostManage2Fa: ose,
  platformPostManageInfo: rde,
  platformPostRefresh: Kse,
  platformPostRegister: Qse,
  platformPostResendConfirmationEmail: Zse,
  platformPostResetPassword: pse,
  signaturesGetSignatureById: ide,
  signaturesGetSignatures: nde,
  signaturesGetSignaturesCount: ude,
  signedDocumentArtifactsFreeze: dde,
  signedDocumentArtifactsGetReference: gde,
  signedDocumentArtifactsSetPrimaryAuthoringFile: sde,
  signedDocumentArtifactsVerify: vde,
  signedDocumentAttachmentsCreateSignedDocumentAttachment: mde,
  signedDocumentAttachmentsDeleteSignedDocumentAttachment: Sde,
  signedDocumentAttachmentsGetSignedDocumentAttachmentById: yde,
  signedDocumentAttachmentsGetSignedDocumentAttachments: hde,
  signedDocumentAttachmentsGetSignedDocumentAttachmentsCount: Cde,
  signedDocumentAttachmentsPatchSignedDocumentAttachment: Tde,
  signedDocumentAttachmentsUpdateSignedDocumentAttachment: Pde,
  signedDocumentsCreateSignedDocument: Ide,
  signedDocumentsDeleteSignedDocument: Ade,
  signedDocumentsGetSignedDocumentById: Gde,
  signedDocumentsGetSignedDocuments: fde,
  signedDocumentsGetSignedDocumentsCount: jde,
  signedDocumentsPatchSignedDocument: Lde,
  signedDocumentsPrepareAndQuickSign: kde,
  signedDocumentsQuickSignSignedDocument: bde,
  signedDocumentsUpdateSignedDocument: Rde,
  signedDocumentsVerifySignedDocumentSignature: wde,
  signingCertificatesCreateSigningCertificate: Ede,
  signingCertificatesDeleteSigningCertificate: Bde,
  signingCertificatesGetSigningCertificateById: $de,
  signingCertificatesGetSigningCertificates: Mde,
  signingCertificatesGetSigningCertificatesCount: Dde,
  signingCertificatesImportSigningCertificate: Ude,
  signingCertificatesPatchSigningCertificate: xde,
  signingCertificatesUpdateSigningCertificate: Fde,
  signingEngineGetProviders: Ode,
  signingEngineGetProvidersCount: Wde,
  signingEnginePreview: Hde,
  signingKeysGeneratePlatformSigningKey: qde,
  signingKeysGenerateTenantSigningKey: Vde,
  signingKeysGetPlatformSigningKeyRecord: _de,
  signingLogsGetSigningLogById: Qde,
  signingLogsGetSigningLogs: Jde,
  signingLogsGetSigningLogsCount: zde,
  signingParticipantsGetSigningParticipantById: Yde,
  signingParticipantsGetSigningParticipants: Nde,
  signingParticipantsGetSigningParticipantsCount: Kde,
  signingParticipantsMarkViewed: Zde,
  signingParticipantsRecordOutcome: Xde,
  signingProfileGraphicalRepresentationsCreateSigningProfileGraphicalRepresentation: ode,
  signingProfileGraphicalRepresentationsDeleteSigningProfileGraphicalRepresentation: rge,
  signingProfileGraphicalRepresentationsGetSigningProfileGraphicalRepresentationById: age,
  signingProfileGraphicalRepresentationsGetSigningProfileGraphicalRepresentations: pde,
  signingProfileGraphicalRepresentationsGetSigningProfileGraphicalRepresentationsCount: ege,
  signingProfileGraphicalRepresentationsPatchSigningProfileGraphicalRepresentation: tge,
  signingProfileGraphicalRepresentationsUpdateSigningProfileGraphicalRepresentation: cge,
  signingProfilesCreateSigningProfile: nge,
  signingProfilesDeleteSigningProfile: ige,
  signingProfilesGetSigningProfileById: sge,
  signingProfilesGetSigningProfileExecutionBinding: vge,
  signingProfilesGetSigningProfiles: lge,
  signingProfilesGetSigningProfilesCount: uge,
  signingProfilesPatchSigningProfile: dge,
  signingProfilesSetSigningProfileExecutionBinding: hge,
  signingProfilesUpdateSigningProfile: gge,
  signingRequestsAddParticipant: Tge,
  signingRequestsCreateFromDocument: Pge,
  signingRequestsExecuteProvider: Lge,
  signingRequestsExpire: Age,
  signingRequestsFinalize: Gge,
  signingRequestsGetSigningRequestById: Sge,
  signingRequestsGetSigningRequestParticipants: yge,
  signingRequestsGetSigningRequests: mge,
  signingRequestsGetSigningRequestsCount: Cge,
  signingRequestsPrepareAndCreate: fge,
  signingRequestsSend: Ige,
  signingRequestsVoid: jge,
  trustManifestsComposePlatformTrustManifest: Rge
}, Symbol.toStringTag, { value: "Module" })), X = x(F()), bge = (e) => (e.client ?? X).get({
  url: "/api/v2/UblService/CreditNotes/{invoiceId}",
  ...e
}), kge = (e) => (e.client ?? X).get({
  url: "/api/v2/UblService/DebitNotes/{invoiceId}",
  ...e
}), wge = (e) => (e.client ?? X).get({
  url: "/api/v2/UblService/DespatchAdvices/{shipmentId}",
  ...e
}), Mge = (e) => ((e == null ? void 0 : e.client) ?? X).get({
  url: "/version",
  ...e
}), Ege = (e) => ((e == null ? void 0 : e.client) ?? X).get({
  url: "/health",
  ...e
}), Dge = (e) => ((e == null ? void 0 : e.client) ?? X).get({
  url: "/hello",
  ...e
}), Bge = (e) => (e.client ?? X).post({
  url: "/register",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), $ge = (e) => (e.client ?? X).post({
  url: "/login",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), xge = (e) => (e.client ?? X).post({
  url: "/refresh",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Fge = (e) => (e.client ?? X).get({
  url: "/confirmEmail",
  ...e
}), Uge = (e) => (e.client ?? X).post({
  url: "/resendConfirmationEmail",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Oge = (e) => (e.client ?? X).post({
  url: "/forgotPassword",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Wge = (e) => (e.client ?? X).post({
  url: "/resetPassword",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Hge = (e) => (e.client ?? X).post({
  url: "/manage/2fa",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), qge = (e) => ((e == null ? void 0 : e.client) ?? X).get({
  url: "/manage/info",
  ...e
}), Vge = (e) => (e.client ?? X).post({
  url: "/manage/info",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), _ge = (e) => ((e == null ? void 0 : e.client) ?? X).post({
  ...u,
  url: "/Account/PerformExternalLogin",
  ...e,
  headers: {
    "Content-Type": null,
    ...e == null ? void 0 : e.headers
  }
}), Jge = (e) => ((e == null ? void 0 : e.client) ?? X).post({
  ...u,
  url: "/Account/Logout",
  ...e,
  headers: {
    "Content-Type": null,
    ...e == null ? void 0 : e.headers
  }
}), zge = (e) => ((e == null ? void 0 : e.client) ?? X).post({
  ...u,
  url: "/Account/Manage/LinkExternalLogin",
  ...e,
  headers: {
    "Content-Type": null,
    ...e == null ? void 0 : e.headers
  }
}), Qge = (e) => ((e == null ? void 0 : e.client) ?? X).post({
  url: "/Account/Manage/DownloadPersonalData",
  ...e
}), Nge = (e) => (e.client ?? X).get({
  url: "/api/v2/UblService/Invoices/{invoiceId}",
  ...e
}), Kge = (e) => (e.client ?? X).get({
  url: "/api/v2/UblService/ReceiptAdvices/{itemRestockId}",
  ...e
}), Yge = (e) => (e.client ?? X).get({
  url: "/api/v2/UblService/ReceiptAdvices/{itemRestockId}/partitions",
  ...e
}), ySe = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  creditNotesGetUblCreditNote: bge,
  debitNotesGetUblDebitNote: kge,
  despatchAdvicesGetUblDespatchAdvice: wge,
  invoicesGetUblInvoice: Nge,
  platformGetHealth: Ege,
  platformGetHello: Dge,
  platformGetManageInfo: qge,
  platformGetVersion: Mge,
  platformMapIdentityApiConfirmEmail: Fge,
  platformPostAccountLogout: Jge,
  platformPostAccountManageDownloadPersonalData: Qge,
  platformPostAccountManageLinkExternalLogin: zge,
  platformPostAccountPerformExternalLogin: _ge,
  platformPostForgotPassword: Oge,
  platformPostLogin: $ge,
  platformPostManage2Fa: Hge,
  platformPostManageInfo: Vge,
  platformPostRefresh: xge,
  platformPostRegister: Bge,
  platformPostResendConfirmationEmail: Uge,
  platformPostResetPassword: Wge,
  receiptAdvicesGetUblReceiptAdvice: Kge,
  receiptAdvicesGetUblReceiptAdvicePartitions: Yge
}, Symbol.toStringTag, { value: "Module" })), k = x(F()), Zge = (e) => ((e == null ? void 0 : e.client) ?? k).get({
  url: "/version",
  ...e
}), Xge = (e) => ((e == null ? void 0 : e.client) ?? k).get({
  url: "/health",
  ...e
}), pge = (e) => ((e == null ? void 0 : e.client) ?? k).get({
  url: "/hello",
  ...e
}), oge = (e) => (e.client ?? k).post({
  url: "/register",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), eve = (e) => (e.client ?? k).post({
  url: "/login",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), rve = (e) => (e.client ?? k).post({
  url: "/refresh",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), ave = (e) => (e.client ?? k).get({
  url: "/confirmEmail",
  ...e
}), tve = (e) => (e.client ?? k).post({
  url: "/resendConfirmationEmail",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), cve = (e) => (e.client ?? k).post({
  url: "/forgotPassword",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), lve = (e) => (e.client ?? k).post({
  url: "/resetPassword",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), nve = (e) => (e.client ?? k).post({
  url: "/manage/2fa",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), uve = (e) => ((e == null ? void 0 : e.client) ?? k).get({
  url: "/manage/info",
  ...e
}), ive = (e) => (e.client ?? k).post({
  url: "/manage/info",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), sve = (e) => ((e == null ? void 0 : e.client) ?? k).post({
  ...u,
  url: "/Account/PerformExternalLogin",
  ...e,
  headers: {
    "Content-Type": null,
    ...e == null ? void 0 : e.headers
  }
}), dve = (e) => ((e == null ? void 0 : e.client) ?? k).post({
  ...u,
  url: "/Account/Logout",
  ...e,
  headers: {
    "Content-Type": null,
    ...e == null ? void 0 : e.headers
  }
}), gve = (e) => ((e == null ? void 0 : e.client) ?? k).post({
  ...u,
  url: "/Account/Manage/LinkExternalLogin",
  ...e,
  headers: {
    "Content-Type": null,
    ...e == null ? void 0 : e.headers
  }
}), vve = (e) => ((e == null ? void 0 : e.client) ?? k).post({
  url: "/Account/Manage/DownloadPersonalData",
  ...e
}), hve = (e) => ((e == null ? void 0 : e.client) ?? k).get({
  url: "/api/v2/Me/Options",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), mve = (e) => (e.client ?? k).post({
  url: "/api/v2/Me/Options",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Cve = (e) => ((e == null ? void 0 : e.client) ?? k).get({
  url: "/api/v2/Me/Options/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Sve = (e) => (e.client ?? k).delete({
  url: "/api/v2/Me/Options/{optionId}",
  ...e
}), yve = (e) => (e.client ?? k).get({
  url: "/api/v2/Me/Options/{optionId}",
  ...e
}), Tve = (e) => (e.client ?? k).patch({
  url: "/api/v2/Me/Options/{optionId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Pve = (e) => (e.client ?? k).put({
  url: "/api/v2/Me/Options/{optionId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), fve = (e) => (e.client ?? k).get({
  url: "/api/v2/Me/Options/Key/{key}",
  ...e
}), Ive = (e) => (e.client ?? k).put({
  url: "/api/v2/Me/Options/Upsert/{key}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), jve = (e) => ((e == null ? void 0 : e.client) ?? k).get({
  url: "/api/v2/Me/StudioAccess",
  ...e
}), Ave = (e) => (e.client ?? k).get({
  url: "/api/v2/UsersService/Users/{userId}/PublicProfile",
  ...e
}), Gve = (e) => ((e == null ? void 0 : e.client) ?? k).get({
  url: "/api/v2/Me",
  ...e
}), Lve = (e) => ((e == null ? void 0 : e.client) ?? k).patch({
  url: "/api/v2/Me",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Rve = (e) => ((e == null ? void 0 : e.client) ?? k).put({
  url: "/api/v2/Me",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), bve = (e) => ((e == null ? void 0 : e.client) ?? k).get({
  url: "/api/v2/Me/Extended",
  ...e
}), kve = (e) => ((e == null ? void 0 : e.client) ?? k).get({
  url: "/api/v2/Me/Avatar",
  ...e
}), wve = (e) => ((e == null ? void 0 : e.client) ?? k).post({
  ...u,
  url: "/api/v2/Me/Avatar",
  ...e,
  headers: {
    "Content-Type": null,
    ...e == null ? void 0 : e.headers
  }
}), Mve = (e) => ((e == null ? void 0 : e.client) ?? k).get({
  url: "/api/v2/Me/Follows",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Eve = (e) => ((e == null ? void 0 : e.client) ?? k).get({
  url: "/api/v2/Me/Follows/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Dve = (e) => ((e == null ? void 0 : e.client) ?? k).get({
  url: "/api/v2/Me/Followers",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Bve = (e) => ((e == null ? void 0 : e.client) ?? k).get({
  url: "/api/v2/Me/Followers/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), $ve = (e) => ((e == null ? void 0 : e.client) ?? k).get({
  url: "/api/v2/Me/Tenants",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), xve = (e) => ((e == null ? void 0 : e.client) ?? k).get({
  url: "/api/v2/Me/Tenants/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Fve = (e) => ((e == null ? void 0 : e.client) ?? k).get({
  url: "/api/v2/Me/Tenants/Extended",
  ...e
}), Uve = (e) => ((e == null ? void 0 : e.client) ?? k).get({
  url: "/api/v2/Me/Enrollments",
  ...e
}), Ove = (e) => ((e == null ? void 0 : e.client) ?? k).get({
  url: "/api/v2/Me/Enrollments/Extended",
  ...e
}), Wve = (e) => (e.client ?? k).get({
  url: "/api/v2/Me/Enrollments/{enrollmentId}",
  ...e
}), Hve = (e) => ((e == null ? void 0 : e.client) ?? k).get({
  url: "/api/v2/Me/SocialProfile",
  ...e
}), qve = (e) => ((e == null ? void 0 : e.client) ?? k).get({
  url: "/api/v2/Me/Cart",
  ...e
}), Vve = (e) => ((e == null ? void 0 : e.client) ?? k).get({
  url: "/api/v2/Me/Wallet",
  ...e
}), _ve = (e) => ((e == null ? void 0 : e.client) ?? k).get({
  url: "/api/v2/Me/Notifications",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Jve = (e) => ((e == null ? void 0 : e.client) ?? k).get({
  url: "/api/v2/Me/Notifications/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), zve = (e) => ((e == null ? void 0 : e.client) ?? k).get({
  url: "/api/v2/Me/Settings",
  ...e
}), Qve = (e) => ((e == null ? void 0 : e.client) ?? k).put({
  url: "/api/v2/Me/Settings",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Nve = (e) => ((e == null ? void 0 : e.client) ?? k).get({
  url: "/api/v2/Me/Addresses",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Kve = (e) => ((e == null ? void 0 : e.client) ?? k).get({
  url: "/api/v2/Me/Invitations",
  ...e
}), Yve = (e) => (e.client ?? k).get({
  url: "/api/v2/Me/Invitations/{invitationId}",
  ...e
}), TSe = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  optionsCreateUserOption: mve,
  optionsDeleteUserOption: Sve,
  optionsGetUserOptionById: yve,
  optionsGetUserOptionByKey: fve,
  optionsGetUserOptions: hve,
  optionsGetUserOptionsCount: Cve,
  optionsPatchUserOption: Tve,
  optionsUpdateUserOption: Pve,
  optionsUpsertUserOption: Ive,
  platformGetHealth: Xge,
  platformGetHello: pge,
  platformGetManageInfo: uve,
  platformGetVersion: Zge,
  platformMapIdentityApiConfirmEmail: ave,
  platformPostAccountLogout: dve,
  platformPostAccountManageDownloadPersonalData: vve,
  platformPostAccountManageLinkExternalLogin: gve,
  platformPostAccountPerformExternalLogin: sve,
  platformPostForgotPassword: cve,
  platformPostLogin: eve,
  platformPostManage2Fa: nve,
  platformPostManageInfo: ive,
  platformPostRefresh: rve,
  platformPostRegister: oge,
  platformPostResendConfirmationEmail: tve,
  platformPostResetPassword: lve,
  usersCountCurrentUserFollowers: Bve,
  usersCountCurrentUserFollows: Eve,
  usersCountCurrentUserNotifications: Jve,
  usersCountCurrentUserTenants: xve,
  usersGetCurrentUser: Gve,
  usersGetCurrentUserAddresses: Nve,
  usersGetCurrentUserAvatar: kve,
  usersGetCurrentUserCart: qve,
  usersGetCurrentUserEnrollments: Uve,
  usersGetCurrentUserEnrollmentsExtended: Ove,
  usersGetCurrentUserFollowers: Dve,
  usersGetCurrentUserFollows: Mve,
  usersGetCurrentUserInvitation: Kve,
  usersGetCurrentUserInvitationById: Yve,
  usersGetCurrentUserNotifications: _ve,
  usersGetCurrentUserSettings: zve,
  usersGetCurrentUserSocialProfile: Hve,
  usersGetCurrentUserTenants: $ve,
  usersGetCurrentUserTenantsExtended: Fve,
  usersGetCurrentUserWallet: Vve,
  usersGetEnrollment: Wve,
  usersGetExtendedCurrentUser: bve,
  usersGetMyStudioAccess: jve,
  usersGetUserPublicProfile: Ave,
  usersPatchCurrentUser: Lve,
  usersUpdateAvatar: wve,
  usersUpdateCurrentUser: Rve,
  usersUpdateCurrentUserSettings: Qve
}, Symbol.toStringTag, { value: "Module" })), j = x(F()), Zve = (e) => ((e == null ? void 0 : e.client) ?? j).get({
  url: "/version",
  ...e
}), Xve = (e) => ((e == null ? void 0 : e.client) ?? j).get({
  url: "/health",
  ...e
}), pve = (e) => ((e == null ? void 0 : e.client) ?? j).get({
  url: "/hello",
  ...e
}), ove = (e) => (e.client ?? j).post({
  url: "/register",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), ehe = (e) => (e.client ?? j).post({
  url: "/login",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), rhe = (e) => (e.client ?? j).post({
  url: "/refresh",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), ahe = (e) => (e.client ?? j).get({
  url: "/confirmEmail",
  ...e
}), the = (e) => (e.client ?? j).post({
  url: "/resendConfirmationEmail",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), che = (e) => (e.client ?? j).post({
  url: "/forgotPassword",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), lhe = (e) => (e.client ?? j).post({
  url: "/resetPassword",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), nhe = (e) => (e.client ?? j).post({
  url: "/manage/2fa",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), uhe = (e) => ((e == null ? void 0 : e.client) ?? j).get({
  url: "/manage/info",
  ...e
}), ihe = (e) => (e.client ?? j).post({
  url: "/manage/info",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), she = (e) => ((e == null ? void 0 : e.client) ?? j).post({
  ...u,
  url: "/Account/PerformExternalLogin",
  ...e,
  headers: {
    "Content-Type": null,
    ...e == null ? void 0 : e.headers
  }
}), dhe = (e) => ((e == null ? void 0 : e.client) ?? j).post({
  ...u,
  url: "/Account/Logout",
  ...e,
  headers: {
    "Content-Type": null,
    ...e == null ? void 0 : e.headers
  }
}), ghe = (e) => ((e == null ? void 0 : e.client) ?? j).post({
  ...u,
  url: "/Account/Manage/LinkExternalLogin",
  ...e,
  headers: {
    "Content-Type": null,
    ...e == null ? void 0 : e.headers
  }
}), vhe = (e) => ((e == null ? void 0 : e.client) ?? j).post({
  url: "/Account/Manage/DownloadPersonalData",
  ...e
}), hhe = (e) => ((e == null ? void 0 : e.client) ?? j).get({
  url: "/api/v2/WalletsService/Me/Ethereum/Balance",
  ...e
}), mhe = (e) => (e.client ?? j).get({
  url: "/api/v2/WalletsService/Wallets/{walletId}",
  ...e
}), Che = (e) => (e.client ?? j).get({
  url: "/api/v2/WalletsService/Wallets/{walletId}/Orders",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), She = (e) => (e.client ?? j).get({
  url: "/api/v2/WalletsService/Wallets/{walletId}/Orders/Extended",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), yhe = (e) => (e.client ?? j).get({
  url: "/api/v2/WalletsService/Wallets/{walletId}/Orders/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), The = (e) => (e.client ?? j).get({
  url: "/api/v2/WalletsService/Wallets/{walletId}/Invoices",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Phe = (e) => (e.client ?? j).get({
  url: "/api/v2/WalletsService/Wallets/{walletId}/Invoices/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), fhe = (e) => (e.client ?? j).get({
  url: "/api/v2/WalletsService/Wallets/{walletId}/Payments",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Ihe = (e) => (e.client ?? j).post({
  url: "/api/v2/WalletsService/Wallets/{walletId}/Payments",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), jhe = (e) => (e.client ?? j).get({
  url: "/api/v2/WalletsService/Wallets/{walletId}/Payments/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Ahe = (e) => (e.client ?? j).get({
  url: "/api/v2/WalletsService/Wallets/{walletId}/Locations",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Ghe = (e) => (e.client ?? j).post({
  url: "/api/v2/WalletsService/Wallets/{walletId}/Locations",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Lhe = (e) => (e.client ?? j).get({
  url: "/api/v2/WalletsService/Wallets/{walletId}/Locations/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Rhe = (e) => (e.client ?? j).delete({
  url: "/api/v2/WalletsService/Wallets/{walletId}/Locations/{locationId}",
  ...e
}), bhe = (e) => (e.client ?? j).get({
  url: "/api/v2/WalletsService/Wallets/{walletId}/Locations/{locationId}",
  ...e
}), khe = (e) => (e.client ?? j).put({
  url: "/api/v2/WalletsService/Wallets/{walletId}/Locations/{locationId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), whe = (e) => (e.client ?? j).get({
  url: "/api/v2/WalletsService/Wallets/{walletId}/Invoices/Incoming",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Mhe = (e) => (e.client ?? j).get({
  url: "/api/v2/WalletsService/Wallets/{walletId}/Invoices/Incoming/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Ehe = (e) => (e.client ?? j).get({
  url: "/api/v2/WalletsService/Wallets/{walletId}/Invoices/Outgoing",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Dhe = (e) => (e.client ?? j).get({
  url: "/api/v2/WalletsService/Wallets/{walletId}/Invoices/Outgoing/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Bhe = (e) => (e.client ?? j).get({
  url: "/api/v2/WalletsService/Wallets/{walletId}/Payments/Incoming",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), $he = (e) => (e.client ?? j).get({
  url: "/api/v2/WalletsService/Wallets/{walletId}/Payments/Incoming/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), xhe = (e) => (e.client ?? j).get({
  url: "/api/v2/WalletsService/Wallets/{walletId}/Payments/Outgoing",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Fhe = (e) => (e.client ?? j).get({
  url: "/api/v2/WalletsService/Wallets/{walletId}/Payments/Outgoing/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Uhe = (e) => (e.client ?? j).get({
  url: "/api/v2/WalletsService/Wallets/{walletId}/Quotes",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Ohe = (e) => (e.client ?? j).get({
  url: "/api/v2/WalletsService/Wallets/{walletId}/Quotes/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Whe = (e) => (e.client ?? j).get({
  url: "/api/v2/WalletsService/Wallets/{walletId}/BankAccounts",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Hhe = (e) => (e.client ?? j).post({
  url: "/api/v2/WalletsService/Wallets/{walletId}/BankAccounts",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), qhe = (e) => (e.client ?? j).get({
  url: "/api/v2/WalletsService/Wallets/{walletId}/BankAccounts/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Vhe = (e) => (e.client ?? j).delete({
  url: "/api/v2/WalletsService/Wallets/{walletId}/BankAccounts/{bankAccountId}",
  ...e
}), _he = (e) => (e.client ?? j).get({
  url: "/api/v2/WalletsService/Wallets/{walletId}/BankAccounts/{bankAccountId}",
  ...e
}), Jhe = (e) => (e.client ?? j).patch({
  url: "/api/v2/WalletsService/Wallets/{walletId}/BankAccounts/{bankAccountId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), zhe = (e) => (e.client ?? j).put({
  url: "/api/v2/WalletsService/Wallets/{walletId}/BankAccounts/{bankAccountId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Qhe = (e) => (e.client ?? j).get({
  url: "/api/v2/WalletsService/Wallets/{walletId}/Withdraws",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Nhe = (e) => (e.client ?? j).post({
  url: "/api/v2/WalletsService/Wallets/{walletId}/Withdraws",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Khe = (e) => (e.client ?? j).get({
  url: "/api/v2/WalletsService/Wallets/{walletId}/Withdraws/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Yhe = (e) => (e.client ?? j).get({
  url: "/api/v2/WalletsService/Wallets/{walletId}/WithdrawRequests",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Zhe = (e) => (e.client ?? j).get({
  url: "/api/v2/WalletsService/Wallets/{walletId}/WithdrawRequests/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Xhe = (e) => (e.client ?? j).get({
  url: "/api/v2/WalletsService/Wallets/{walletId}/Chargebacks",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), phe = (e) => (e.client ?? j).get({
  url: "/api/v2/WalletsService/Wallets/{walletId}/Chargebacks/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), ohe = (e) => (e.client ?? j).get({
  url: "/api/v2/WalletsService/Wallets/{walletId}/Refunds",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), eme = (e) => (e.client ?? j).get({
  url: "/api/v2/WalletsService/Wallets/{walletId}/Refunds/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), rme = (e) => (e.client ?? j).get({
  url: "/api/v2/WalletsService/Wallets/{walletId}/Tokens",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), ame = (e) => (e.client ?? j).post({
  url: "/api/v2/WalletsService/Wallets/{walletId}/Tokens",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), tme = (e) => (e.client ?? j).get({
  url: "/api/v2/WalletsService/Wallets/{walletId}/Tokens/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), cme = (e) => (e.client ?? j).delete({
  url: "/api/v2/WalletsService/Wallets/{walletId}/Tokens/{tokenId}",
  ...e
}), lme = (e) => (e.client ?? j).get({
  url: "/api/v2/WalletsService/Wallets/{walletId}/Tokens/{tokenId}",
  ...e
}), nme = (e) => (e.client ?? j).patch({
  url: "/api/v2/WalletsService/Wallets/{walletId}/Tokens/{tokenId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), ume = (e) => (e.client ?? j).put({
  url: "/api/v2/WalletsService/Wallets/{walletId}/Tokens/{tokenId}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), PSe = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  meGetMyEthereumBalance: hhe,
  platformGetHealth: Xve,
  platformGetHello: pve,
  platformGetManageInfo: uhe,
  platformGetVersion: Zve,
  platformMapIdentityApiConfirmEmail: ahe,
  platformPostAccountLogout: dhe,
  platformPostAccountManageDownloadPersonalData: vhe,
  platformPostAccountManageLinkExternalLogin: ghe,
  platformPostAccountPerformExternalLogin: she,
  platformPostForgotPassword: che,
  platformPostLogin: ehe,
  platformPostManage2Fa: nhe,
  platformPostManageInfo: ihe,
  platformPostRefresh: rhe,
  platformPostRegister: ove,
  platformPostResendConfirmationEmail: the,
  platformPostResetPassword: lhe,
  walletsCreateLocationForWallet: Ghe,
  walletsCreateWalletBankAccount: Hhe,
  walletsCreateWalletPayment: Ihe,
  walletsCreateWalletToken: ame,
  walletsCreateWalletWithdrawRequest: Nhe,
  walletsDeleteLocationForWallet: Rhe,
  walletsDeleteWalletBankAccount: Vhe,
  walletsDeleteWalletToken: cme,
  walletsGetIncomingPayments: Bhe,
  walletsGetIncomingPaymentsCount: $he,
  walletsGetIncomingWalletInvoices: whe,
  walletsGetIncomingWalletInvoicesCount: Mhe,
  walletsGetLocationForWallet: bhe,
  walletsGetLocationsForWallet: Ahe,
  walletsGetLocationsForWalletCount: Lhe,
  walletsGetOutgoingPayments: xhe,
  walletsGetOutgoingPaymentsCount: Fhe,
  walletsGetOutgoingWalletInvoices: Ehe,
  walletsGetOutgoingWalletInvoicesCount: Dhe,
  walletsGetWalletBankAccount: _he,
  walletsGetWalletBankAccounts: Whe,
  walletsGetWalletBankAccountsCount: qhe,
  walletsGetWalletChargebacks: Xhe,
  walletsGetWalletChargebacksCount: phe,
  walletsGetWalletDetails: mhe,
  walletsGetWalletExtendedOrders: She,
  walletsGetWalletInvoices: The,
  walletsGetWalletInvoicesCount: Phe,
  walletsGetWalletOrders: Che,
  walletsGetWalletOrdersCount: yhe,
  walletsGetWalletPayments: fhe,
  walletsGetWalletPaymentsCount: jhe,
  walletsGetWalletQuotes: Uhe,
  walletsGetWalletQuotesCount: Ohe,
  walletsGetWalletRefunds: ohe,
  walletsGetWalletRefundsCount: eme,
  walletsGetWalletToken: lme,
  walletsGetWalletTokens: rme,
  walletsGetWalletTokensCount: tme,
  walletsGetWalletWithdrawRequests: Yhe,
  walletsGetWalletWithdrawRequestsCount: Zhe,
  walletsGetWalletWithdraws: Qhe,
  walletsGetWalletWithdrawsCount: Khe,
  walletsPatchWalletBankAccount: Jhe,
  walletsPatchWalletToken: nme,
  walletsUpdateLocationForWallet: khe,
  walletsUpdateWalletBankAccount: zhe,
  walletsUpdateWalletToken: ume
}, Symbol.toStringTag, { value: "Module" })), E = x(F()), ime = (e) => ((e == null ? void 0 : e.client) ?? E).get({
  url: "/version",
  ...e
}), sme = (e) => ((e == null ? void 0 : e.client) ?? E).get({
  url: "/health",
  ...e
}), dme = (e) => ((e == null ? void 0 : e.client) ?? E).get({
  url: "/hello",
  ...e
}), gme = (e) => (e.client ?? E).post({
  url: "/register",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), vme = (e) => (e.client ?? E).post({
  url: "/login",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), hme = (e) => (e.client ?? E).post({
  url: "/refresh",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), mme = (e) => (e.client ?? E).get({
  url: "/confirmEmail",
  ...e
}), Cme = (e) => (e.client ?? E).post({
  url: "/resendConfirmationEmail",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Sme = (e) => (e.client ?? E).post({
  url: "/forgotPassword",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), yme = (e) => (e.client ?? E).post({
  url: "/resetPassword",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Tme = (e) => (e.client ?? E).post({
  url: "/manage/2fa",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Pme = (e) => ((e == null ? void 0 : e.client) ?? E).get({
  url: "/manage/info",
  ...e
}), fme = (e) => (e.client ?? E).post({
  url: "/manage/info",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Ime = (e) => ((e == null ? void 0 : e.client) ?? E).post({
  ...u,
  url: "/Account/PerformExternalLogin",
  ...e,
  headers: {
    "Content-Type": null,
    ...e == null ? void 0 : e.headers
  }
}), jme = (e) => ((e == null ? void 0 : e.client) ?? E).post({
  ...u,
  url: "/Account/Logout",
  ...e,
  headers: {
    "Content-Type": null,
    ...e == null ? void 0 : e.headers
  }
}), Ame = (e) => ((e == null ? void 0 : e.client) ?? E).post({
  ...u,
  url: "/Account/Manage/LinkExternalLogin",
  ...e,
  headers: {
    "Content-Type": null,
    ...e == null ? void 0 : e.headers
  }
}), Gme = (e) => ((e == null ? void 0 : e.client) ?? E).post({
  url: "/Account/Manage/DownloadPersonalData",
  ...e
}), Lme = (e) => (e.client ?? E).get({
  url: "/api/v2/WorkflowsService/WorkflowCapabilities",
  ...e
}), Rme = (e) => (e.client ?? E).get({
  url: "/api/v2/WorkflowsService/WorkflowCapabilities/Count",
  ...e
}), bme = (e) => (e.client ?? E).get({
  url: "/api/v2/WorkflowsService/WorkflowDefinitions",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), kme = (e) => (e.client ?? E).post({
  url: "/api/v2/WorkflowsService/WorkflowDefinitions",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), wme = (e) => (e.client ?? E).get({
  url: "/api/v2/WorkflowsService/WorkflowDefinitions/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Mme = (e) => (e.client ?? E).get({
  url: "/api/v2/WorkflowsService/WorkflowDefinitions/{id}",
  ...e
}), Eme = (e) => (e.client ?? E).put({
  url: "/api/v2/WorkflowsService/WorkflowDefinitions/{id}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Dme = (e) => (e.client ?? E).get({
  url: "/api/v2/WorkflowsService/WorkflowDefinitions/{id}/Validate",
  ...e
}), Bme = (e) => (e.client ?? E).post({
  url: "/api/v2/WorkflowsService/WorkflowDefinitions/{id}/Publish",
  ...e
}), $me = (e) => (e.client ?? E).get({
  url: "/api/v2/WorkflowsService/WorkflowDefinitions/{id}/TriggerReconciliation",
  ...e
}), xme = (e) => (e.client ?? E).post({
  url: "/api/v2/WorkflowsService/WorkflowDefinitions/{id}/Archive",
  ...e
}), Fme = (e) => (e.client ?? E).post({
  url: "/api/v2/WorkflowsService/WorkflowDefinitions/{id}/Clone",
  ...e
}), Ume = (e) => (e.client ?? E).post({
  url: "/api/v2/WorkflowsService/WorkflowDefinitions/{id}/Start",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Ome = (e) => (e.client ?? E).post({
  url: "/api/v2/WorkflowsService/WorkflowDefinitions/{id}/StartAsApplication",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Wme = (e) => (e.client ?? E).post({
  url: "/api/v2/WorkflowsService/WorkflowDefinitions/{id}/TestRun",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Hme = (e) => (e.client ?? E).get({
  url: "/api/v2/WorkflowsService/WorkflowInstances",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), qme = (e) => (e.client ?? E).get({
  url: "/api/v2/WorkflowsService/WorkflowInstances/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Vme = (e) => (e.client ?? E).get({
  url: "/api/v2/WorkflowsService/WorkflowInstances/{id}",
  ...e
}), _me = (e) => (e.client ?? E).get({
  url: "/api/v2/WorkflowsService/WorkflowInstances/{id}/Trace",
  ...e
}), Jme = (e) => (e.client ?? E).get({
  url: "/api/v2/WorkflowsService/WorkflowNodeDescriptors",
  ...e
}), zme = (e) => (e.client ?? E).get({
  url: "/api/v2/WorkflowsService/WorkflowNodeDescriptors/Count",
  ...e
}), Qme = (e) => (e.client ?? E).get({
  url: "/api/v2/WorkflowsService/WorkflowTriggerBindings",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Nme = (e) => (e.client ?? E).post({
  url: "/api/v2/WorkflowsService/WorkflowTriggerBindings",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Kme = (e) => (e.client ?? E).get({
  url: "/api/v2/WorkflowsService/WorkflowTriggerBindings/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), Yme = (e) => (e.client ?? E).delete({
  url: "/api/v2/WorkflowsService/WorkflowTriggerBindings/{id}",
  ...e
}), Zme = (e) => (e.client ?? E).get({
  url: "/api/v2/WorkflowsService/WorkflowTriggerBindings/{id}",
  ...e
}), Xme = (e) => (e.client ?? E).put({
  url: "/api/v2/WorkflowsService/WorkflowTriggerBindings/{id}",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), pme = (e) => (e.client ?? E).get({
  url: "/api/v2/WorkflowsService/WorkflowTriggerBindings/EventContracts",
  ...e
}), ome = (e) => (e.client ?? E).post({
  url: "/api/v2/WorkflowsService/WorkflowTriggerBindings/{id}/Enable",
  ...e
}), eCe = (e) => (e.client ?? E).post({
  url: "/api/v2/WorkflowsService/WorkflowTriggerBindings/{id}/Disable",
  ...e
}), rCe = (e) => (e.client ?? E).post({
  url: "/api/v2/WorkflowsService/WorkflowTriggerBindings/{id}/RepointVersion",
  ...e
}), aCe = (e) => (e.client ?? E).post({
  url: "/api/v2/WorkflowsService/WorkflowTriggerBindings/{id}/Webhook/RotateCredentials",
  ...e
}), tCe = (e) => (e.client ?? E).get({
  url: "/api/v2/WorkflowsService/WorkflowTriggerBindings/{id}/Readiness",
  ...e
}), cCe = (e) => (e.client ?? E).get({
  url: "/api/v2/WorkflowsService/WorkflowTriggerBindings/{id}/Occurrences",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), lCe = (e) => (e.client ?? E).get({
  url: "/api/v2/WorkflowsService/WorkflowTriggerBindings/{id}/Occurrences/Count",
  ...e,
  headers: {
    "Content-Type": "application/json",
    ...e == null ? void 0 : e.headers
  }
}), nCe = (e) => (e.client ?? E).post({
  url: "/api/v2/WorkflowsService/Triggers/Webhooks/{webhookKey}",
  ...e
}), fSe = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  platformGetHealth: sme,
  platformGetHello: dme,
  platformGetManageInfo: Pme,
  platformGetVersion: ime,
  platformMapIdentityApiConfirmEmail: mme,
  platformPostAccountLogout: jme,
  platformPostAccountManageDownloadPersonalData: Gme,
  platformPostAccountManageLinkExternalLogin: Ame,
  platformPostAccountPerformExternalLogin: Ime,
  platformPostForgotPassword: Sme,
  platformPostLogin: vme,
  platformPostManage2Fa: Tme,
  platformPostManageInfo: fme,
  platformPostRefresh: hme,
  platformPostRegister: gme,
  platformPostResendConfirmationEmail: Cme,
  platformPostResetPassword: yme,
  workflowCapabilitiesGetWorkflowCapabilities: Lme,
  workflowCapabilitiesGetWorkflowCapabilitiesCount: Rme,
  workflowDefinitionsArchiveWorkflowDefinition: xme,
  workflowDefinitionsCloneWorkflowDefinitionDraft: Fme,
  workflowDefinitionsCreateWorkflowDefinition: kme,
  workflowDefinitionsGetWorkflowDefinitionById: Mme,
  workflowDefinitionsGetWorkflowDefinitions: bme,
  workflowDefinitionsGetWorkflowDefinitionsCount: wme,
  workflowDefinitionsGetWorkflowTriggerReconciliation: $me,
  workflowDefinitionsPublishWorkflowDefinition: Bme,
  workflowDefinitionsStartWorkflow: Ume,
  workflowDefinitionsStartWorkflowAsApplication: Ome,
  workflowDefinitionsTestRunWorkflow: Wme,
  workflowDefinitionsUpdateWorkflowDefinitionDraft: Eme,
  workflowDefinitionsValidateWorkflowDefinition: Dme,
  workflowInstancesGetWorkflowInstanceById: Vme,
  workflowInstancesGetWorkflowInstanceTrace: _me,
  workflowInstancesGetWorkflowInstances: Hme,
  workflowInstancesGetWorkflowInstancesCount: qme,
  workflowNodeDescriptorsGetWorkflowNodeDescriptors: Jme,
  workflowNodeDescriptorsGetWorkflowNodeDescriptorsCount: zme,
  workflowTriggerBindingsCreateWorkflowTriggerBinding: Nme,
  workflowTriggerBindingsDeleteWorkflowTriggerBinding: Yme,
  workflowTriggerBindingsDisableWorkflowTriggerBinding: eCe,
  workflowTriggerBindingsEnableWorkflowTriggerBinding: ome,
  workflowTriggerBindingsGetBusinessEventContracts: pme,
  workflowTriggerBindingsGetWorkflowTriggerBindingById: Zme,
  workflowTriggerBindingsGetWorkflowTriggerBindingOccurrences: cCe,
  workflowTriggerBindingsGetWorkflowTriggerBindingOccurrencesCount: lCe,
  workflowTriggerBindingsGetWorkflowTriggerBindingReadiness: tCe,
  workflowTriggerBindingsGetWorkflowTriggerBindings: Qme,
  workflowTriggerBindingsGetWorkflowTriggerBindingsCount: Kme,
  workflowTriggerBindingsRepointWorkflowTriggerBindingVersion: rCe,
  workflowTriggerBindingsRotateWorkflowTriggerBindingWebhookCredentials: aCe,
  workflowTriggerBindingsUpdateWorkflowTriggerBinding: Xme,
  workflowWebhooksPostTriggersWebhooksByWebhookKey: nCe
}, Symbol.toStringTag, { value: "Module" })), uCe = {
  title: "dictation.notice.v1.title",
  body: "dictation.notice.v1.body",
  processor: "dictation.notice.v1.processor",
  confirm: "dictation.notice.v1.confirm",
  indicator: "dictation.notice.v1.indicator"
}, le = {
  audioInvalid: "dictation.audio_invalid",
  tooLong: "dictation.too_long",
  tooLarge: "dictation.too_large",
  formatUnsupported: "dictation.format_unsupported",
  empty: "dictation.empty",
  languageInvalid: "dictation.language_invalid",
  busy: "dictation.busy",
  forbidden: "dictation.forbidden",
  providerUnavailable: "dictation.provider_unavailable",
  forbiddenLocal: "dictation.forbidden_local",
  noticeRequired: "dictation.notice_required",
  settingsUnavailable: "dictation.settings_unavailable",
  /** The helper's own code for a failure it cannot name (a network error, an unreadable answer). */
  requestFailed: "dictation.request_failed",
  /** The helper's own code for a caller-side mistake (a missing option, a bad sample rate). */
  invalidOptions: "dictation.invalid_options"
};
class ne extends Error {
  constructor(D, J) {
    super(`Dictation stopped: ${D}${J === void 0 ? "" : ` (HTTP ${J})`}.`), this.name = "DictationError", this.code = D, this.status = J;
  }
}
const iCe = "/api/v2/IntelligenceService/SpeechToText/Settings", sCe = "/api/v2/IntelligenceService/SpeechToText/Transcriptions", dCe = /^[A-Za-z]{2,8}(-[A-Za-z0-9]{1,8})*$/, gCe = 500, vCe = 700, hCe = 2e3;
function mCe(e) {
  return { [Symbol.asyncIterator]: () => CCe(e)[Symbol.asyncIterator]() };
}
async function* CCe(e) {
  try {
    SCe(e);
    const D = await yCe(e);
    if (D.processing !== "cloud") throw new ne(le.forbiddenLocal);
    if (D.noticeVersion !== e.confirmedNoticeVersion) throw new ne(le.noticeRequired);
    yield { kind: "ready", settings: D };
    const J = Math.min(e.maxClipSeconds ?? 25, 60) * e.sampleRate;
    for await (const Y of ICe(e.source, e.sampleRate, J, e.signal))
      yield { kind: "final", ...await TCe(e, Y) };
  } catch (D) {
    he(D, e.signal) || (yield { kind: "error", error: GCe(D) });
  }
  yield { kind: "closed" };
}
function SCe(e) {
  if (!e || typeof e.baseUrl != "string" || !e.baseUrl || typeof e.tenantId != "string" || !e.tenantId || typeof e.getToken != "function" || typeof e.confirmedNoticeVersion != "string" || !e.confirmedNoticeVersion || !e.source || e.sampleRate !== 16e3 && e.sampleRate !== 24e3)
    throw new ne(le.invalidOptions);
  if (e.language !== void 0 && (e.language.length > 35 || !dCe.test(e.language)))
    throw new ne(le.languageInvalid);
}
async function Se(e) {
  return { Authorization: `Bearer ${await e.getToken()}`, "X-TenantId": e.tenantId };
}
async function ye(e, D, J) {
  const Y = e.fetch ?? globalThis.fetch;
  try {
    return await Y(D, { ...J, signal: e.signal });
  } catch (Q) {
    throw he(Q, e.signal) ? Q : new ne(le.requestFailed);
  }
}
async function yCe(e) {
  let D;
  try {
    D = await ye(e, Pe(e.baseUrl, iCe), {
      method: "GET",
      headers: await Se(e)
    });
  } catch (ue) {
    throw he(ue, e.signal) ? ue : new ne(le.forbiddenLocal);
  }
  if (!D.ok) throw new ne(le.forbiddenLocal, D.status);
  let J;
  try {
    J = await D.json();
  } catch {
    throw new ne(le.forbiddenLocal, D.status);
  }
  const Y = de(J, "processing"), Q = de(J, "noticeVersion");
  if (typeof Y != "string" || typeof Q != "string")
    throw new ne(le.forbiddenLocal);
  const ee = de(J, "source"), o = de(J, "processor");
  return {
    processing: Y,
    noticeVersion: Q,
    source: typeof ee == "string" ? ee : "",
    processor: typeof o == "string" ? o : null
  };
}
async function TCe(e, D) {
  const J = new URLSearchParams({ confirmedNoticeVersion: e.confirmedNoticeVersion });
  e.language && J.set("language", e.language);
  const Y = `${Pe(e.baseUrl, sCe)}?${J.toString()}`, Q = Te(D, e.sampleRate);
  for (let ee = 0; ; ee++) {
    const o = await ye(e, Y, {
      method: "POST",
      headers: { ...await Se(e), "Content-Type": "audio/wav" },
      body: Q.buffer
    });
    if (o.ok) {
      const ie = await fCe(o), ve = de(ie, "text"), se = de(ie, "language"), ge = de(ie, "durationMs");
      return {
        text: typeof ve == "string" ? ve : "",
        language: typeof se == "string" ? se : null,
        durationMs: typeof ge == "number" ? ge : 0
      };
    }
    const ue = await PCe(o);
    if (ue === le.busy && ee === 0) {
      await ACe(300 + Math.floor(Math.random() * 700), e.signal);
      continue;
    }
    throw o.status === 428 ? new ne(le.noticeRequired, 428) : new ne(ue, o.status);
  }
}
async function PCe(e) {
  try {
    const D = de(await e.json(), "errorCode");
    if (typeof D == "string" && /^dictation\.[a-z_]+$/.test(D)) return D;
  } catch {
  }
  return e.status === 428 ? le.noticeRequired : le.requestFailed;
}
async function fCe(e) {
  try {
    return await e.json();
  } catch {
    throw new ne(le.requestFailed, e.status);
  }
}
function de(e, D) {
  if (e === null || typeof e != "object") return;
  const J = D.toLowerCase();
  for (const [Y, Q] of Object.entries(e))
    if (Y.toLowerCase() === J) return Q;
}
async function* ICe(e, D, J, Y) {
  let Q = [], ee = 0, o = 0;
  const ue = Math.floor(D * vCe / 1e3), ie = Math.floor(D * hCe / 1e3);
  for await (const ve of e) {
    if (Y != null && Y.aborted) throw Y.reason ?? new DOMException("Aborted", "AbortError");
    let se = 0;
    for (; se < ve.length; ) {
      const ge = Math.min(ve.length - se, J - ee), me = ve.subarray(se, se + ge);
      Q.push(me), ee += ge, se += ge, o = jCe(me) < gCe ? o + ge : 0, (ee >= J || ee >= ie && o >= ue) && (yield Ce(Q, ee), Q = [], ee = 0, o = 0);
    }
  }
  ee > 0 && (yield Ce(Q, ee));
}
function jCe(e) {
  if (e.length === 0) return 0;
  let D = 0;
  for (let J = 0; J < e.length; J++) {
    const Y = e[J] ?? 0;
    D += Y * Y;
  }
  return Math.sqrt(D / e.length);
}
function Ce(e, D) {
  const J = new Int16Array(D);
  let Y = 0;
  for (const Q of e)
    J.set(Q, Y), Y += Q.length;
  return J;
}
function Te(e, D) {
  const J = e.length * 2, Y = new ArrayBuffer(44 + J), Q = new DataView(Y), ee = (o, ue) => {
    for (let ie = 0; ie < ue.length; ie++) Q.setUint8(o + ie, ue.charCodeAt(ie));
  };
  ee(0, "RIFF"), Q.setUint32(4, 36 + J, !0), ee(8, "WAVE"), ee(12, "fmt "), Q.setUint32(16, 16, !0), Q.setUint16(20, 1, !0), Q.setUint16(22, 1, !0), Q.setUint32(24, D, !0), Q.setUint32(28, D * 2, !0), Q.setUint16(32, 2, !0), Q.setUint16(34, 16, !0), ee(36, "data"), Q.setUint32(40, J, !0);
  for (let o = 0; o < e.length; o++) Q.setInt16(44 + o * 2, e[o] ?? 0, !0);
  return new Uint8Array(Y);
}
function Pe(e, D) {
  return e.replace(/\/+$/, "") + D;
}
function ACe(e, D) {
  return new Promise((J, Y) => {
    if (D != null && D.aborted) return Y(D.reason);
    const Q = setTimeout(J, e);
    D == null || D.addEventListener("abort", () => {
      clearTimeout(Q), Y(D.reason);
    }, { once: !0 });
  });
}
function he(e, D) {
  return (D == null ? void 0 : D.aborted) === !0 || e instanceof Error && e.name === "AbortError";
}
function GCe(e) {
  return e instanceof ne ? e : new ne(le.requestFailed);
}
const ISe = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  DictationCodes: le,
  DictationError: ne,
  NoticeKeys: uCe,
  startDictation: mCe,
  wav: Te
}, Symbol.toStringTag, { value: "Module" }));
export {
  RCe as AccountingService,
  bCe as ActivitiesService,
  kCe as AnalyticsService,
  wCe as ApprovalsService,
  MCe as AssetsService,
  ECe as BlockchainsService,
  DCe as CartService,
  BCe as CatalogService,
  $Ce as CommunicationsService,
  xCe as ContentService,
  FCe as CrmService,
  UCe as DealsService,
  ISe as Dictation,
  OCe as EmailTemplates,
  WCe as ForexService,
  HCe as GlobeService,
  qCe as HrmsService,
  VCe as IdentityService,
  _Ce as IntelligenceService,
  JCe as InventoryService,
  zCe as InvoicingService,
  QCe as LearningService,
  NCe as LicensingService,
  KCe as LocationsService,
  YCe as LogisticsService,
  ZCe as ManufacturingService,
  XCe as MarketingService,
  pCe as MarketplaceService,
  oCe as OrdersService,
  eSe as PaymentsService,
  rSe as PricingService,
  aSe as ProjectsService,
  tSe as QuotesService,
  cSe as ReachService,
  lSe as SalesService,
  nSe as SearchService,
  uSe as SecurityService,
  iSe as ServicesService,
  sSe as ShipmentsService,
  dSe as SocialService,
  gSe as StorageService,
  vSe as SubscriptionsService,
  hSe as SupportService,
  mSe as SystemService,
  CSe as TenantsService,
  SSe as TrustService,
  ySe as UblIntegration,
  TSe as UsersService,
  PSe as WalletsService,
  fSe as WorkflowsService
};
