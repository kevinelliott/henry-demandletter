export interface StateLaw {
  name: string;
  abbreviation: string;
  securityDeposit: {
    returnDays: string;
    maxDeposit: string;
    penalty: string;
    statute: string;
  };
  consumerProtection: {
    name: string;
    statute: string;
    trebleDamages: boolean;
  };
  smallClaims: {
    limit: number;
    statute: string;
  };
  insurance: {
    badFaithStatute: string;
  };
}

export const stateLaws: Record<string, StateLaw> = {
  AL: {
    name: "Alabama",
    abbreviation: "AL",
    securityDeposit: {
      returnDays: "35 days",
      maxDeposit: "1 month's rent",
      penalty: "double the deposit wrongfully withheld plus attorney fees",
      statute: "Ala. Code §35-9A-201",
    },
    consumerProtection: {
      name: "Alabama Consumer Protection Act",
      statute: "Ala. Code §8-19-1 et seq.",
      trebleDamages: false,
    },
    smallClaims: { limit: 3000, statute: "Ala. Code §12-12-31" },
    insurance: {
      badFaithStatute: "Alabama Insurance Bad Faith common law and Alabama Insurance Code",
    },
  },
  AK: {
    name: "Alaska",
    abbreviation: "AK",
    securityDeposit: {
      returnDays: "14 days (no deductions) / 30 days (with itemization)",
      maxDeposit: "2 months' rent (unless monthly rent exceeds $2,000)",
      penalty: "twice the wrongfully withheld amount",
      statute: "AS §34.03.070",
    },
    consumerProtection: {
      name: "Alaska Consumer Protection Act",
      statute: "AS §45.50.471",
      trebleDamages: false,
    },
    smallClaims: { limit: 10000, statute: "Alaska District Court Rules of Civil Procedure Rule 14" },
    insurance: {
      badFaithStatute: "Alaska Insurance Bad Faith common law and Alaska Insurance Code",
    },
  },
  AZ: {
    name: "Arizona",
    abbreviation: "AZ",
    securityDeposit: {
      returnDays: "14 business days",
      maxDeposit: "1.5 months' rent",
      penalty: "twice the wrongfully withheld amount plus attorney fees",
      statute: "A.R.S. §33-1321",
    },
    consumerProtection: {
      name: "Arizona Consumer Fraud Act",
      statute: "A.R.S. §44-1521",
      trebleDamages: false,
    },
    smallClaims: { limit: 3500, statute: "A.R.S. §22-503" },
    insurance: {
      badFaithStatute: "Arizona Insurance Bad Faith common law and A.R.S. §20-461",
    },
  },
  AR: {
    name: "Arkansas",
    abbreviation: "AR",
    securityDeposit: {
      returnDays: "60 days",
      maxDeposit: "2 months' rent",
      penalty: "twice the deposit wrongfully withheld plus attorney fees",
      statute: "A.C.A. §18-16-305",
    },
    consumerProtection: {
      name: "Arkansas Deceptive Trade Practices Act",
      statute: "A.C.A. §4-88-101",
      trebleDamages: false,
    },
    smallClaims: { limit: 5000, statute: "A.C.A. §16-17-202" },
    insurance: {
      badFaithStatute: "Arkansas Insurance Bad Faith common law and Ark. Code §23-66-206",
    },
  },
  CA: {
    name: "California",
    abbreviation: "CA",
    securityDeposit: {
      returnDays: "21 days",
      maxDeposit: "1 month's rent (unfurnished) / 2 months' rent (furnished)",
      penalty: "up to twice the deposit amount for bad faith retention plus actual damages",
      statute: "CA Civil Code §1950.5",
    },
    consumerProtection: {
      name: "California Consumer Legal Remedies Act",
      statute: "CA Civil Code §1750-1785",
      trebleDamages: true,
    },
    smallClaims: { limit: 12500, statute: "CA Code of Civil Procedure §116.220" },
    insurance: {
      badFaithStatute: "CA Ins Code §790.03, Unreasonable Claims Settlement Practices",
    },
  },
  CO: {
    name: "Colorado",
    abbreviation: "CO",
    securityDeposit: {
      returnDays: "30 days (deposit equal to 1 month's rent) / 60 days (more than 1 month's rent)",
      maxDeposit: "No statutory limit",
      penalty: "triple the wrongfully withheld amount plus attorney fees",
      statute: "C.R.S. §38-12-103",
    },
    consumerProtection: {
      name: "Colorado Consumer Protection Act",
      statute: "C.R.S. §6-1-101",
      trebleDamages: false,
    },
    smallClaims: { limit: 7500, statute: "C.R.S. §13-6-403" },
    insurance: {
      badFaithStatute: "Colorado Insurance Bad Faith common law and C.R.S. §10-3-1115",
    },
  },
  CT: {
    name: "Connecticut",
    abbreviation: "CT",
    securityDeposit: {
      returnDays: "30 days (tenants under 62) / 15 days (tenants 62 or older)",
      maxDeposit: "2 months' rent (tenants under 62) / 1 month's rent (tenants 62 or older)",
      penalty: "twice the deposit wrongfully withheld plus attorney fees",
      statute: "CGS §47a-21",
    },
    consumerProtection: {
      name: "Connecticut Unfair Trade Practices Act",
      statute: "CGS §42-110a",
      trebleDamages: false,
    },
    smallClaims: { limit: 5000, statute: "CGS §51-15" },
    insurance: {
      badFaithStatute: "Connecticut Insurance Bad Faith common law and CGS §38a-816",
    },
  },
  DE: {
    name: "Delaware",
    abbreviation: "DE",
    securityDeposit: {
      returnDays: "20 days",
      maxDeposit: "1 month's rent after 1 year of tenancy",
      penalty: "double the deposit wrongfully withheld plus attorney fees",
      statute: "25 Del. C. §5514",
    },
    consumerProtection: {
      name: "Delaware Consumer Fraud Act",
      statute: "6 Del. C. §2511",
      trebleDamages: false,
    },
    smallClaims: { limit: 15000, statute: "Del. Code tit. 10 §9301" },
    insurance: {
      badFaithStatute: "Delaware Insurance Bad Faith common law and Del. Code tit. 18 §2304",
    },
  },
  FL: {
    name: "Florida",
    abbreviation: "FL",
    securityDeposit: {
      returnDays: "15 days (no claim) / 30 days (with written claim) / 60 days (if tenant disputes)",
      maxDeposit: "No statutory limit",
      penalty: "triple the deposit amount wrongfully withheld plus attorney fees",
      statute: "FL Stat §83.49",
    },
    consumerProtection: {
      name: "Florida Deceptive and Unfair Trade Practices Act",
      statute: "FL Stat §501.201",
      trebleDamages: true,
    },
    smallClaims: { limit: 8000, statute: "FL Stat §34.01" },
    insurance: {
      badFaithStatute: "FL Stat §624.155",
    },
  },
  GA: {
    name: "Georgia",
    abbreviation: "GA",
    securityDeposit: {
      returnDays: "30 days",
      maxDeposit: "No statutory limit",
      penalty: "triple the deposit amount wrongfully withheld plus attorney fees",
      statute: "O.C.G.A. §44-7-34",
    },
    consumerProtection: {
      name: "Georgia Fair Business Practices Act",
      statute: "O.C.G.A. §10-1-390",
      trebleDamages: false,
    },
    smallClaims: { limit: 15000, statute: "O.C.G.A. §15-10-2" },
    insurance: {
      badFaithStatute: "Georgia Insurance Bad Faith common law and O.C.G.A. §33-4-6",
    },
  },
  HI: {
    name: "Hawaii",
    abbreviation: "HI",
    securityDeposit: {
      returnDays: "14 days",
      maxDeposit: "1 month's rent",
      penalty: "double the deposit wrongfully withheld plus attorney fees",
      statute: "HRS §521-44",
    },
    consumerProtection: {
      name: "Hawaii Unfair and Deceptive Trade Practices Act",
      statute: "HRS §480-1",
      trebleDamages: false,
    },
    smallClaims: { limit: 5000, statute: "HRS §633-27" },
    insurance: {
      badFaithStatute: "Hawaii Insurance Bad Faith common law and HRS §431:13-103",
    },
  },
  ID: {
    name: "Idaho",
    abbreviation: "ID",
    securityDeposit: {
      returnDays: "21 days (month-to-month) / 30 days (fixed-term lease)",
      maxDeposit: "No statutory limit",
      penalty: "up to 3 times the deposit wrongfully withheld",
      statute: "Idaho Code §6-321",
    },
    consumerProtection: {
      name: "Idaho Consumer Protection Act",
      statute: "Idaho Code §48-601",
      trebleDamages: false,
    },
    smallClaims: { limit: 5000, statute: "Idaho Code §1-2301" },
    insurance: {
      badFaithStatute: "Idaho Insurance Bad Faith common law and Idaho Code §41-1329",
    },
  },
  IL: {
    name: "Illinois",
    abbreviation: "IL",
    securityDeposit: {
      returnDays: "30 days",
      maxDeposit: "No statutory limit (local ordinances may apply)",
      penalty: "double the deposit wrongfully withheld plus attorney fees (Chicago adds 2x+5%)",
      statute: "765 ILCS 710/1",
    },
    consumerProtection: {
      name: "Illinois Consumer Fraud and Deceptive Business Practices Act",
      statute: "815 ILCS 505/1",
      trebleDamages: false,
    },
    smallClaims: { limit: 10000, statute: "735 ILCS 5/2-209" },
    insurance: {
      badFaithStatute: "215 ILCS 5/155",
    },
  },
  IN: {
    name: "Indiana",
    abbreviation: "IN",
    securityDeposit: {
      returnDays: "45 days",
      maxDeposit: "No statutory limit",
      penalty: "actual damages plus reasonable attorney fees",
      statute: "IC 32-31-3-12",
    },
    consumerProtection: {
      name: "Indiana Deceptive Consumer Sales Act",
      statute: "IC 24-5-0.5-1",
      trebleDamages: false,
    },
    smallClaims: { limit: 10000, statute: "IC 33-28-3-4" },
    insurance: {
      badFaithStatute: "Indiana Insurance Bad Faith common law and IC 27-4-1.5-4",
    },
  },
  IA: {
    name: "Iowa",
    abbreviation: "IA",
    securityDeposit: {
      returnDays: "30 days",
      maxDeposit: "2 months' rent",
      penalty: "up to twice the deposit wrongfully withheld plus attorney fees",
      statute: "Iowa Code §562A.12",
    },
    consumerProtection: {
      name: "Iowa Consumer Fraud Act",
      statute: "Iowa Code §714H.1",
      trebleDamages: false,
    },
    smallClaims: { limit: 6500, statute: "Iowa Code §631.1" },
    insurance: {
      badFaithStatute: "Iowa Insurance Bad Faith common law and Iowa Code §507B.4",
    },
  },
  KS: {
    name: "Kansas",
    abbreviation: "KS",
    securityDeposit: {
      returnDays: "30 days",
      maxDeposit: "1 month's rent (unfurnished) / 1.5 months' rent (furnished)",
      penalty: "up to 1.5 times the deposit wrongfully withheld",
      statute: "K.S.A. §58-2550",
    },
    consumerProtection: {
      name: "Kansas Consumer Protection Act",
      statute: "K.S.A. §50-623",
      trebleDamages: false,
    },
    smallClaims: { limit: 4000, statute: "K.S.A. §61-2703" },
    insurance: {
      badFaithStatute: "Kansas Insurance Bad Faith common law and K.S.A. §40-2,110",
    },
  },
  KY: {
    name: "Kentucky",
    abbreviation: "KY",
    securityDeposit: {
      returnDays: "30 days (no deductions) / 60 days (with itemization)",
      maxDeposit: "No statutory limit",
      penalty: "actual damages plus reasonable attorney fees",
      statute: "KRS §383.580",
    },
    consumerProtection: {
      name: "Kentucky Consumer Protection Act",
      statute: "KRS §367.110",
      trebleDamages: false,
    },
    smallClaims: { limit: 2500, statute: "KRS §24A.230" },
    insurance: {
      badFaithStatute: "Kentucky Insurance Bad Faith common law and KRS §304.12-230",
    },
  },
  LA: {
    name: "Louisiana",
    abbreviation: "LA",
    securityDeposit: {
      returnDays: "1 month",
      maxDeposit: "No statutory limit",
      penalty: "actual damages plus reasonable attorney fees",
      statute: "LA R.S. 9:3251",
    },
    consumerProtection: {
      name: "Louisiana Unfair Trade Practices Act",
      statute: "LA R.S. 51:1401",
      trebleDamages: false,
    },
    smallClaims: { limit: 5000, statute: "LA Code of Civil Procedure §4841" },
    insurance: {
      badFaithStatute: "Louisiana Insurance Bad Faith common law and LA R.S. 22:1892",
    },
  },
  ME: {
    name: "Maine",
    abbreviation: "ME",
    securityDeposit: {
      returnDays: "30 days",
      maxDeposit: "2 months' rent",
      penalty: "twice the deposit wrongfully withheld plus attorney fees",
      statute: "14 M.R.S. §6033",
    },
    consumerProtection: {
      name: "Maine Unfair Trade Practices Act",
      statute: "5 M.R.S. §205-A",
      trebleDamages: false,
    },
    smallClaims: { limit: 6000, statute: "14 M.R.S. §7482" },
    insurance: {
      badFaithStatute: "Maine Insurance Bad Faith common law and 24-A M.R.S. §2436-A",
    },
  },
  MD: {
    name: "Maryland",
    abbreviation: "MD",
    securityDeposit: {
      returnDays: "45 days",
      maxDeposit: "2 months' rent",
      penalty: "up to 3 times the deposit wrongfully withheld plus attorney fees",
      statute: "MD Real Property §8-203",
    },
    consumerProtection: {
      name: "Maryland Consumer Protection Act",
      statute: "MD Commercial Law §13-101",
      trebleDamages: false,
    },
    smallClaims: { limit: 5000, statute: "MD Code Courts §4-405" },
    insurance: {
      badFaithStatute: "Maryland Insurance Bad Faith common law and MD Insurance Code §27-1001",
    },
  },
  MA: {
    name: "Massachusetts",
    abbreviation: "MA",
    securityDeposit: {
      returnDays: "30 days",
      maxDeposit: "1 month's rent",
      penalty: "three times the deposit wrongfully withheld plus attorney fees",
      statute: "MGL ch. 186 §15B",
    },
    consumerProtection: {
      name: "Massachusetts Consumer Protection Act",
      statute: "MGL ch. 93A",
      trebleDamages: true,
    },
    smallClaims: { limit: 7000, statute: "MGL ch. 218 §21" },
    insurance: {
      badFaithStatute: "Massachusetts Insurance Bad Faith common law and MGL ch. 176D §3",
    },
  },
  MI: {
    name: "Michigan",
    abbreviation: "MI",
    securityDeposit: {
      returnDays: "30 days",
      maxDeposit: "1.5 months' rent",
      penalty: "twice the deposit amount wrongfully withheld plus attorney fees",
      statute: "MCL §554.609",
    },
    consumerProtection: {
      name: "Michigan Consumer Protection Act",
      statute: "MCL §445.901",
      trebleDamages: false,
    },
    smallClaims: { limit: 7000, statute: "MCL §600.8401" },
    insurance: {
      badFaithStatute: "Michigan Insurance Bad Faith common law and MCL §500.2006",
    },
  },
  MN: {
    name: "Minnesota",
    abbreviation: "MN",
    securityDeposit: {
      returnDays: "21 days",
      maxDeposit: "No statutory limit",
      penalty: "up to twice the deposit wrongfully withheld plus attorney fees",
      statute: "Minn. Stat. §504B.178",
    },
    consumerProtection: {
      name: "Minnesota Consumer Fraud Act",
      statute: "Minn. Stat. §325F.69",
      trebleDamages: false,
    },
    smallClaims: { limit: 15000, statute: "Minn. Stat. §491A.01" },
    insurance: {
      badFaithStatute: "Minnesota Insurance Bad Faith common law and Minn. Stat. §72A.201",
    },
  },
  MS: {
    name: "Mississippi",
    abbreviation: "MS",
    securityDeposit: {
      returnDays: "45 days",
      maxDeposit: "No statutory limit",
      penalty: "actual damages plus attorney fees",
      statute: "Miss. Code §89-8-21",
    },
    consumerProtection: {
      name: "Mississippi Consumer Protection Act",
      statute: "Miss. Code §75-24-1",
      trebleDamages: false,
    },
    smallClaims: { limit: 3500, statute: "Miss. Code §9-11-9" },
    insurance: {
      badFaithStatute: "Mississippi Insurance Bad Faith common law and Miss. Code §83-11-6",
    },
  },
  MO: {
    name: "Missouri",
    abbreviation: "MO",
    securityDeposit: {
      returnDays: "30 days",
      maxDeposit: "2 months' rent",
      penalty: "up to twice the deposit wrongfully withheld plus attorney fees",
      statute: "Mo. Rev. Stat. §535.300",
    },
    consumerProtection: {
      name: "Missouri Merchandising Practices Act",
      statute: "Mo. Rev. Stat. §407.010",
      trebleDamages: false,
    },
    smallClaims: { limit: 5000, statute: "Mo. Rev. Stat. §482.300" },
    insurance: {
      badFaithStatute: "Missouri Insurance Bad Faith common law and Mo. Rev. Stat. §375.420",
    },
  },
  MT: {
    name: "Montana",
    abbreviation: "MT",
    securityDeposit: {
      returnDays: "30 days",
      maxDeposit: "No statutory limit",
      penalty: "actual damages plus $500 if wrongful withholding proven",
      statute: "MCA §70-25-202",
    },
    consumerProtection: {
      name: "Montana Consumer Protection Act",
      statute: "MCA §30-14-101",
      trebleDamages: false,
    },
    smallClaims: { limit: 7000, statute: "MCA §25-35-502" },
    insurance: {
      badFaithStatute: "Montana Insurance Bad Faith common law and MCA §33-18-201",
    },
  },
  NE: {
    name: "Nebraska",
    abbreviation: "NE",
    securityDeposit: {
      returnDays: "14 days",
      maxDeposit: "No statutory limit",
      penalty: "actual damages plus attorney fees",
      statute: "Neb. Rev. Stat. §76-1416",
    },
    consumerProtection: {
      name: "Nebraska Consumer Protection Act",
      statute: "Neb. Rev. Stat. §59-1601",
      trebleDamages: false,
    },
    smallClaims: { limit: 3600, statute: "Neb. Rev. Stat. §25-2801" },
    insurance: {
      badFaithStatute: "Nebraska Insurance Bad Faith common law and Neb. Rev. Stat. §44-1525",
    },
  },
  NV: {
    name: "Nevada",
    abbreviation: "NV",
    securityDeposit: {
      returnDays: "30 days",
      maxDeposit: "3 months' rent",
      penalty: "up to twice the deposit wrongfully withheld plus attorney fees",
      statute: "NRS §118A.242",
    },
    consumerProtection: {
      name: "Nevada Deceptive Trade Practices Act",
      statute: "NRS §598.0903",
      trebleDamages: false,
    },
    smallClaims: { limit: 10000, statute: "NRS §73.010" },
    insurance: {
      badFaithStatute: "Nevada Insurance Bad Faith common law and NRS §686A.310",
    },
  },
  NH: {
    name: "New Hampshire",
    abbreviation: "NH",
    securityDeposit: {
      returnDays: "30 days",
      maxDeposit: "1 month's rent or $100, whichever is greater",
      penalty: "actual damages plus reasonable attorney fees",
      statute: "RSA 540-B:7",
    },
    consumerProtection: {
      name: "New Hampshire Consumer Protection Act",
      statute: "RSA 358-A:1",
      trebleDamages: false,
    },
    smallClaims: { limit: 10000, statute: "RSA 503:1" },
    insurance: {
      badFaithStatute: "New Hampshire Insurance Bad Faith common law and RSA 417:4",
    },
  },
  NJ: {
    name: "New Jersey",
    abbreviation: "NJ",
    securityDeposit: {
      returnDays: "30 days",
      maxDeposit: "1.5 months' rent",
      penalty: "twice the deposit wrongfully withheld plus attorney fees",
      statute: "N.J.S.A. 46:8-21.1",
    },
    consumerProtection: {
      name: "New Jersey Consumer Fraud Act",
      statute: "N.J.S.A. 56:8-1",
      trebleDamages: true,
    },
    smallClaims: { limit: 20000, statute: "N.J. Ct. R. 6:1-2" },
    insurance: {
      badFaithStatute: "New Jersey Insurance Bad Faith common law and N.J.S.A. 17:29B-4",
    },
  },
  NM: {
    name: "New Mexico",
    abbreviation: "NM",
    securityDeposit: {
      returnDays: "30 days",
      maxDeposit: "1 month's rent (under 1 year lease) / no limit (over 1 year)",
      penalty: "actual damages plus attorney fees",
      statute: "NMSA §47-8-18",
    },
    consumerProtection: {
      name: "New Mexico Unfair Practices Act",
      statute: "NMSA §57-12-1",
      trebleDamages: false,
    },
    smallClaims: { limit: 10000, statute: "NMSA §34-8A-3" },
    insurance: {
      badFaithStatute: "New Mexico Insurance Bad Faith common law and NMSA §59A-16-20",
    },
  },
  NY: {
    name: "New York",
    abbreviation: "NY",
    securityDeposit: {
      returnDays: "14 days",
      maxDeposit: "1 month's rent",
      penalty: "double the deposit wrongfully withheld plus attorney fees",
      statute: "NY Real Property Law §227-e",
    },
    consumerProtection: {
      name: "New York Consumer Protection from Deceptive Acts and Practices",
      statute: "NY General Business Law §349",
      trebleDamages: false,
    },
    smallClaims: { limit: 10000, statute: "NY Uniform City Court Act §1801 (NYC) / NY Uniform District Court Act §1801 (other)" },
    insurance: {
      badFaithStatute: "NY Ins Law §2601",
    },
  },
  NC: {
    name: "North Carolina",
    abbreviation: "NC",
    securityDeposit: {
      returnDays: "30 days",
      maxDeposit: "1.5 months' rent (month-to-month) / 2 months' rent (longer tenancy)",
      penalty: "forfeiture of entire deposit plus actual damages and attorney fees",
      statute: "N.C.G.S. §42-52",
    },
    consumerProtection: {
      name: "North Carolina Unfair and Deceptive Trade Practices Act",
      statute: "N.C.G.S. §75-1.1",
      trebleDamages: true,
    },
    smallClaims: { limit: 10000, statute: "N.C.G.S. §7A-210" },
    insurance: {
      badFaithStatute: "North Carolina Insurance Bad Faith common law and N.C.G.S. §58-63-15",
    },
  },
  ND: {
    name: "North Dakota",
    abbreviation: "ND",
    securityDeposit: {
      returnDays: "30 days",
      maxDeposit: "1 month's rent",
      penalty: "actual damages plus a penalty of up to $500",
      statute: "N.D.C.C. §47-16-07.1",
    },
    consumerProtection: {
      name: "North Dakota Consumer Fraud Act",
      statute: "N.D.C.C. §51-15-01",
      trebleDamages: false,
    },
    smallClaims: { limit: 15000, statute: "N.D.C.C. §27-08.1-01" },
    insurance: {
      badFaithStatute: "North Dakota Insurance Bad Faith common law and N.D.C.C. §26.1-04-03",
    },
  },
  OH: {
    name: "Ohio",
    abbreviation: "OH",
    securityDeposit: {
      returnDays: "30 days",
      maxDeposit: "No statutory limit",
      penalty: "twice the deposit wrongfully withheld plus attorney fees",
      statute: "ORC §5321.16",
    },
    consumerProtection: {
      name: "Ohio Consumer Sales Practices Act",
      statute: "ORC §1345.01",
      trebleDamages: false,
    },
    smallClaims: { limit: 6000, statute: "ORC §1925.02" },
    insurance: {
      badFaithStatute: "Ohio Insurance Bad Faith common law and ORC §3901.21",
    },
  },
  OK: {
    name: "Oklahoma",
    abbreviation: "OK",
    securityDeposit: {
      returnDays: "45 days",
      maxDeposit: "No statutory limit",
      penalty: "actual damages plus 100% of the deposit wrongfully withheld",
      statute: "41 O.S. §115",
    },
    consumerProtection: {
      name: "Oklahoma Consumer Protection Act",
      statute: "15 O.S. §751",
      trebleDamages: false,
    },
    smallClaims: { limit: 10000, statute: "12 O.S. §1751" },
    insurance: {
      badFaithStatute: "Oklahoma Insurance Bad Faith common law and 36 O.S. §1250.5",
    },
  },
  OR: {
    name: "Oregon",
    abbreviation: "OR",
    securityDeposit: {
      returnDays: "31 days",
      maxDeposit: "No statutory limit",
      penalty: "twice the deposit wrongfully withheld plus attorney fees",
      statute: "ORS §90.300",
    },
    consumerProtection: {
      name: "Oregon Unlawful Trade Practices Act",
      statute: "ORS §646.605",
      trebleDamages: false,
    },
    smallClaims: { limit: 10000, statute: "ORS §46.405" },
    insurance: {
      badFaithStatute: "Oregon Insurance Bad Faith common law and ORS §746.230",
    },
  },
  PA: {
    name: "Pennsylvania",
    abbreviation: "PA",
    securityDeposit: {
      returnDays: "30 days",
      maxDeposit: "2 months' rent (first year) / 1 month's rent (subsequent years)",
      penalty: "double the deposit wrongfully withheld plus attorney fees",
      statute: "68 P.S. §250.512",
    },
    consumerProtection: {
      name: "Pennsylvania Unfair Trade Practices and Consumer Protection Law",
      statute: "73 P.S. §201-1",
      trebleDamages: false,
    },
    smallClaims: { limit: 12000, statute: "PA Rules of Civil Procedure for Magisterial District Judges Rule 301" },
    insurance: {
      badFaithStatute: "Pennsylvania Insurance Bad Faith common law and 42 Pa. C.S. §8371",
    },
  },
  RI: {
    name: "Rhode Island",
    abbreviation: "RI",
    securityDeposit: {
      returnDays: "20 days",
      maxDeposit: "1 month's rent",
      penalty: "actual damages plus twice the deposit wrongfully withheld",
      statute: "RI Gen Laws §34-18-19",
    },
    consumerProtection: {
      name: "Rhode Island Unfair Trade Practices Act",
      statute: "RI Gen Laws §6-13.1-1",
      trebleDamages: false,
    },
    smallClaims: { limit: 2500, statute: "RI Gen Laws §10-16-1" },
    insurance: {
      badFaithStatute: "Rhode Island Insurance Bad Faith common law and RI Gen Laws §27-9.1-4",
    },
  },
  SC: {
    name: "South Carolina",
    abbreviation: "SC",
    securityDeposit: {
      returnDays: "30 days",
      maxDeposit: "No statutory limit",
      penalty: "actual damages plus reasonable attorney fees",
      statute: "SC Code §27-40-410",
    },
    consumerProtection: {
      name: "South Carolina Unfair Trade Practices Act",
      statute: "SC Code §39-5-10",
      trebleDamages: false,
    },
    smallClaims: { limit: 7500, statute: "SC Code §22-3-10" },
    insurance: {
      badFaithStatute: "South Carolina Insurance Bad Faith common law and SC Code §38-59-20",
    },
  },
  SD: {
    name: "South Dakota",
    abbreviation: "SD",
    securityDeposit: {
      returnDays: "14 days",
      maxDeposit: "1 month's rent",
      penalty: "actual damages plus attorney fees",
      statute: "SDCL §43-32-24",
    },
    consumerProtection: {
      name: "South Dakota Deceptive Trade Practices and Consumer Protection Act",
      statute: "SDCL §37-24-1",
      trebleDamages: false,
    },
    smallClaims: { limit: 12000, statute: "SDCL §15-39-45" },
    insurance: {
      badFaithStatute: "South Dakota Insurance Bad Faith common law and SDCL §58-33-67",
    },
  },
  TN: {
    name: "Tennessee",
    abbreviation: "TN",
    securityDeposit: {
      returnDays: "30 days",
      maxDeposit: "No statutory limit",
      penalty: "actual damages plus reasonable attorney fees",
      statute: "TCA §66-28-301",
    },
    consumerProtection: {
      name: "Tennessee Consumer Protection Act",
      statute: "TCA §47-18-101",
      trebleDamages: true,
    },
    smallClaims: { limit: 25000, statute: "TCA §16-15-501" },
    insurance: {
      badFaithStatute: "Tennessee Insurance Bad Faith common law and TCA §56-7-105",
    },
  },
  TX: {
    name: "Texas",
    abbreviation: "TX",
    securityDeposit: {
      returnDays: "30 days",
      maxDeposit: "No statutory limit",
      penalty: "up to three times the deposit wrongfully withheld plus attorney fees",
      statute: "TX Prop Code §92.103",
    },
    consumerProtection: {
      name: "Texas Deceptive Trade Practices Act",
      statute: "TX Bus & Com Code §17.41",
      trebleDamages: true,
    },
    smallClaims: { limit: 20000, statute: "TX Gov't Code §27.031" },
    insurance: {
      badFaithStatute: "TX Ins Code §541.060",
    },
  },
  UT: {
    name: "Utah",
    abbreviation: "UT",
    securityDeposit: {
      returnDays: "30 days",
      maxDeposit: "No statutory limit",
      penalty: "actual damages plus attorney fees",
      statute: "Utah Code §57-17-3",
    },
    consumerProtection: {
      name: "Utah Consumer Sales Practices Act",
      statute: "Utah Code §13-11-1",
      trebleDamages: false,
    },
    smallClaims: { limit: 11000, statute: "Utah Code §78A-8-102" },
    insurance: {
      badFaithStatute: "Utah Insurance Bad Faith common law and Utah Code §31A-26-301",
    },
  },
  VT: {
    name: "Vermont",
    abbreviation: "VT",
    securityDeposit: {
      returnDays: "14 days (no deductions) / 30 days (with deductions)",
      maxDeposit: "No statutory limit",
      penalty: "actual damages plus reasonable attorney fees",
      statute: "9 V.S.A. §4461",
    },
    consumerProtection: {
      name: "Vermont Consumer Protection Act",
      statute: "9 V.S.A. §2451",
      trebleDamages: false,
    },
    smallClaims: { limit: 5000, statute: "12 V.S.A. §5531" },
    insurance: {
      badFaithStatute: "Vermont Insurance Bad Faith common law and 8 V.S.A. §4723",
    },
  },
  VA: {
    name: "Virginia",
    abbreviation: "VA",
    securityDeposit: {
      returnDays: "45 days",
      maxDeposit: "2 months' rent",
      penalty: "damages equal to the deposit wrongfully withheld plus 10% annual interest",
      statute: "VA Code §55.1-1226",
    },
    consumerProtection: {
      name: "Virginia Consumer Protection Act",
      statute: "VA Code §59.1-196",
      trebleDamages: false,
    },
    smallClaims: { limit: 5000, statute: "VA Code §16.1-77" },
    insurance: {
      badFaithStatute: "Virginia Insurance Bad Faith common law and VA Code §38.2-510",
    },
  },
  WA: {
    name: "Washington",
    abbreviation: "WA",
    securityDeposit: {
      returnDays: "21 days",
      maxDeposit: "No statutory limit",
      penalty: "twice the deposit wrongfully withheld plus attorney fees",
      statute: "RCW §59.18.280",
    },
    consumerProtection: {
      name: "Washington Consumer Protection Act",
      statute: "RCW §19.86.010",
      trebleDamages: true,
    },
    smallClaims: { limit: 10000, statute: "RCW §12.40.010" },
    insurance: {
      badFaithStatute: "Washington Insurance Bad Faith common law and RCW §48.30.010",
    },
  },
  WV: {
    name: "West Virginia",
    abbreviation: "WV",
    securityDeposit: {
      returnDays: "60 days",
      maxDeposit: "No statutory limit",
      penalty: "actual damages plus attorney fees",
      statute: "WV Code §37-6A-2",
    },
    consumerProtection: {
      name: "West Virginia Consumer Credit and Protection Act",
      statute: "WV Code §46A-1-101",
      trebleDamages: false,
    },
    smallClaims: { limit: 10000, statute: "WV Code §50-2-1" },
    insurance: {
      badFaithStatute: "West Virginia Insurance Bad Faith common law and WV Code §33-11-4",
    },
  },
  WI: {
    name: "Wisconsin",
    abbreviation: "WI",
    securityDeposit: {
      returnDays: "21 days",
      maxDeposit: "No statutory limit",
      penalty: "twice the deposit wrongfully withheld plus court costs and attorney fees",
      statute: "Wis. Stat. §704.28",
    },
    consumerProtection: {
      name: "Wisconsin Consumer Act",
      statute: "Wis. Stat. §421.101",
      trebleDamages: false,
    },
    smallClaims: { limit: 10000, statute: "Wis. Stat. §799.01" },
    insurance: {
      badFaithStatute: "Wisconsin Insurance Bad Faith common law and Wis. Stat. §628.46",
    },
  },
  WY: {
    name: "Wyoming",
    abbreviation: "WY",
    securityDeposit: {
      returnDays: "30 days",
      maxDeposit: "No statutory limit",
      penalty: "actual damages plus reasonable attorney fees",
      statute: "WY Stat. §1-21-1207",
    },
    consumerProtection: {
      name: "Wyoming Consumer Protection Act",
      statute: "WY Stat. §40-12-101",
      trebleDamages: false,
    },
    smallClaims: { limit: 6000, statute: "WY Stat. §1-21-201" },
    insurance: {
      badFaithStatute: "Wyoming Insurance Bad Faith common law and WY Stat. §26-13-124",
    },
  },
};

export const stateList = Object.values(stateLaws).sort((a, b) =>
  a.name.localeCompare(b.name)
);
