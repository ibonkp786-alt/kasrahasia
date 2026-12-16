# KasRahasia — Private Arisan & Community Fund on AnomaPay

**The community cash box everyone can verify — without anyone seeing who paid what.**

Built for the **BNB Chain Privacy Hackathon** (15 Dec 2026 – 15 Jan 2027),
**AnomaPay track: "Onchain Privacy Made Easy"** ($10,000).

## The problem

Arisan (rotating savings) and neighborhood/community funds are how millions of
Indonesians save together. Today the ledger is a notebook or a WhatsApp
screenshot: balances get disputed, and whoever pays late or pays less is
publicly shamed. Moving that ledger onchain naively makes it worse — every
contribution, amount and timestamp becomes permanently public.

## The idea

KasRahasia splits visibility in two:

| | Public (everyone) | Private (member + fund only) |
|---|---|---|
| Pot total | ✅ aggregate | |
| Members paid | ✅ count only | |
| Who paid, how much, when | | 🔒 shielded via AnomaPay |
| Rotation winner | ✅ | payout amount shielded |

Rules are enforced in code, not by a treasurer: payout unlocks only when
every member has paid, rotation order is fixed, each member wins exactly
once per cycle, duplicate contributions are blocked.

Members never see the words "shielded pool" or "zero knowledge". They tap
**Send**, see a checkmark, and the neighborhood sees a healthy pot. That is
onchain privacy made easy — and made understandable, with a built-in
public-vs-private toggle that shows exactly what changes.

## Run the demo

No build step, no dependencies:

```bash
# any static server, or just open the file
python3 -m http.server 8000
# then visit http://localhost:8000
```

Try: contribute as each of the 5 members, flip the
**Public chain view / KasRahasia** toggle to compare what leaks, then pay
the rotation winner.

## Honest status: mock adapter, production path documented

This submission is a working front-end + fund-rules implementation with a
**mock AnomaPay adapter**. Reason: the Anoma App SDK
(`@anomaorg/anoma-app-sdk`) needs access to the Anoma Pay backend, indexer
and Envio endpoints, which the official docs gate behind Heliax-issued
credentials ("contact Heliax for credentials" —
https://docs.anoma.net/build-simple-app). The AnomaPay track explicitly
welcomes technical, LLM-assisted and non-code entries, so we shipped the
complete user experience and rule engine now, with the integration seam
isolated in one class:

```js
class MockAnomaPayAdapter {           // app.js
  async shieldedContribute(memberId, amount) { ... }
  async shieldedPayout(winnerId, amount) { ... }
}
```

Production swap (no UI/rule changes):

1. `npm install @anomaorg/anoma-app-sdk wagmi viem`
2. `initWasm()` once at startup; `createUserKeyring()` per member
   (WebAuthn passkey in the official guide — no seed phrase to lose).
3. Fund gets a Pay Address via `encodePayAddress(extractUserPublicKeys(...))`.
4. Contributions = shielded transfers to the fund Pay Address on **BSC**
   (included in the SDK's `allSupportedChains`); payout = shielded transfer
   to the winner's Pay Address; exit via burn to an EVM wallet.
5. Aggregate dashboard reads only pot/count/round/winner from the adapter.

## Files

- `index.html` — page + demo markup
- `style.css` — mobile-first styling (cheap-phone friendly)
- `app.js` — fund rules, rendering, mock AnomaPay adapter
- `SUBMISSION.md` — hackathon field pack (description, X post, video script)

## Who it's for

Arisan groups, RT/RW neighborhood funds, co-ops, UMKM teams — real users
with a real monthly habit, for whom privacy means dignity (no shaming) and
verifiability means trust (no disputes). Also a natural on-ramp: a whole
community's first onchain payment is a private one.
