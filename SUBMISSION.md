# BNB Chain Privacy Hackathon — KasRahasia field pack (AnomaPay track)

Deadline: 15 Jan 2027 23:59 UTC = **16 Jan 2027 06:59 WIB**
HackQuest: https://www.hackquest.io/hackathons/BNB-Privacy-Hackathon
Blog resmi: https://www.bnbchain.org/en/blog/introducing-the-bnb-chain-privacy-hackathon-with-65-000-in-base-prizes

Deliverables wajib (4 link): codebase, app website, 1 post X, video pitch.
Track AnomaPay: "Use AnomaPay to make onchain privacy easier to use or
understand. Technical builds, LLM-assisted projects and non-code entries are
welcome." Ide resmi termasuk payroll/payouts, gifting, recurring payments,
onboarding. Hadiah $10.000 total, alokasi split belum diumumkan (pending).
Judging (provisional): AnomaPay integration/use, real user value, ease of
use, quality of result (technical depth = plus).

---

**Project name:** KasRahasia — Private Arisan & Community Fund on AnomaPay

**Tagline:** The community cash box everyone can verify — without anyone
seeing who paid what.

**Description (English, paste into HackQuest):**

Arisan — rotating savings — is how millions of Indonesians save together:
a group pools money monthly, and one member takes the pot in rotation.
Neighborhood (RT/RW) funds, co-ops and UMKM teams run the same pattern.
Today the ledger is a notebook or a WhatsApp screenshot. Balances get
disputed, and whoever pays late or pays less is publicly shamed. Putting
that ledger onchain naively makes it worse: every contribution becomes
permanently public.

KasRahasia splits visibility in two. The public sees only aggregates —
pot total, how many members have paid, current round, rotation winner —
enough for the whole community to verify the fund is healthy. Each
member's contribution (who, how much, when) is a shielded AnomaPay
transfer to the fund's Pay Address, so dignity is preserved and no wallet
is publicly linked to "paid late". Rules are enforced in code, not by a
treasurer: payout unlocks only when every member has paid, rotation order
is fixed, each member wins exactly once per cycle, duplicates are blocked.

Members never see the words "shielded pool" or "zero knowledge". They tap
Send and see a checkmark — privacy made easy, and made understandable via
a built-in public-vs-private toggle in the demo that shows exactly what
leaks on a transparent chain versus what KasRahasia hides.

Honest status: working front-end and fund-rule engine with a mock AnomaPay
adapter, because live Anoma Pay backend/indexer access requires
Heliax-issued credentials per the official docs. The integration seam is
one class; the production path (Anoma App SDK, passkey keyring, Pay
Address, shielded transfers on BSC) is documented in the README with no UI
or rule changes needed.

**Links to fill at submit:**
- Codebase: [GitHub repo publik kasrahasia]
- App website: [GitHub Pages URL]
- X post: [link post X]
- Video pitch: [link YouTube publik]

---

**Teks post X (1 post, jangan burst — akun baru):**

```
Arisan is how millions of Indonesians save together — but the ledger is a WhatsApp screenshot, and paying late means public shaming.

KasRahasia fixes it with @AnomaPay: pot total public for everyone to verify, each contribution shielded. Privacy made easy. 🔒

Demo: [LINK WEBSITE]
Built for the @BNBCHAIN Privacy Hackathon.
```

**Skrip video pitch 60–90 detik (rekam layar demo + narasi):**

1. (0–10s) "This is an arisan ledger today: a photo in a WhatsApp group.
   Everyone sees who paid late. Balances get disputed."
2. (10–25s) "KasRahasia keeps the pot public and contributions private,
   using AnomaPay shielded transfers on BNB Chain."
3. (25–50s) [Demo: contribute as 2 members, flip Public view → amounts and
   wallets exposed; flip KasRahasia view → shielded, only aggregates.]
   "Same fund. On a transparent chain, everything leaks. With KasRahasia,
   the neighborhood sees a healthy pot — and nothing else."
4. (50–70s) [Demo: finish contributions, payout unlocks, pay winner.]
   "Payout only unlocks when everyone has paid. Rotation is fixed. No
   treasurer can cheat, no member gets shamed."
5. (70–90s) "Millions of arisan groups, co-ops and neighborhood funds
   already have this monthly habit. KasRahasia makes their first onchain
   payment a private one. Privacy, made easy."
