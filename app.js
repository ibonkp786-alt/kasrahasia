"use strict";
/* KasRahasia demo.
   Fund rules are real and enforced below. The AnomaPay layer is a MOCK
   adapter: live Anoma Pay backend/indexer access requires Heliax-issued
   credentials (docs.anoma.net/build-simple-app, Prerequisites).
   Production: swap MockAnomaPayAdapter for @anomaorg/anoma-app-sdk
   (createUserKeyring / encodePayAddress / shielded transfer on BSC). */

class MockAnomaPayAdapter {
  constructor() { this.seq = 0; }
  // Simulates a shielded transfer to the fund Pay Address.
  // Returns only a commitment-style receipt: no sender, no amount leaks
  // to the public ledger in private mode.
  async shieldedContribute(memberId, amount) {
    this.seq += 1;
    const receipt = "shielded:" + this.seq.toString(16).padStart(4, "0") +
      ":" + Math.abs([...memberId].reduce((a, c) => a * 31 + c.charCodeAt(0), 7) % 0xffff).toString(16);
    return { receipt, settled: true };
  }
  async shieldedPayout(winnerId, amount) {
    this.seq += 1;
    return { receipt: "payout:" + this.seq.toString(16).padStart(4, "0"), settled: true };
  }
}

const MEMBERS = ["Sari", "Budi", "Rina", "Agus", "Dewi"];
const state = freshState();
function freshState() {
  return {
    round: 3,
    pot: 0,
    paid: {},          // member -> amount (private data)
    won: { Sari: true, Budi: true }, // rounds 1-2 winners
    ledger: [],
    mode: "public"     // what the public ledger view reveals
  };
}
const adapter = new MockAnomaPayAdapter();
const rp = n => "Rp" + n.toLocaleString("id-ID");
const $ = id => document.getElementById(id);

function nextWinner() {
  return MEMBERS.find(m => !state.won[m]) || "— (cycle complete)";
}
function paidCount() { return Object.keys(state.paid).length; }

function render() {
  $("pot").textContent = rp(state.pot);
  $("paidCount").textContent = paidCount() + " / " + MEMBERS.length;
  $("nextWinner").textContent = nextWinner();
  $("round").textContent = state.round;
  $("modePublic").classList.toggle("active", state.mode === "public");
  $("modePrivate").classList.toggle("active", state.mode === "private");

  $("members").innerHTML = MEMBERS.map(m => {
    const paid = m in state.paid;
    let detail, pill;
    if (state.mode === "public") {
      // Public chain view WITHOUT KasRahasia: everything is exposed.
      detail = paid ? "paid " + rp(state.paid[m]) + " · wallet 0x" + m.length + "f3…a91c · visible to everyone"
                    : "not paid yet · visible to everyone";
    } else {
      detail = paid ? "contribution shielded · amount & timing hidden"
                    : "waiting · nothing to see, nothing to shame";
    }
    pill = state.won[m] ? '<span class="pill won">already won</span>'
         : paid ? '<span class="pill paid">paid ✓</span>'
         : '<span class="pill wait">waiting</span>';
    return "<li><span><strong>" + m + "</strong><br><small>" + detail + "</small></span>" + pill + "</li>";
  }).join("");

  $("ledgerBody").innerHTML = state.ledger.map(e => {
    const from = state.mode === "public" ? e.from : "🔒 shielded";
    const amt = state.mode === "public" ? rp(e.amount) : "🔒 hidden";
    return "<tr><td>" + e.event + "</td><td>" + from + "</td><td>" + amt +
           "</td><td><code>" + e.receipt + "</code></td></tr>";
  }).join("") || '<tr><td colspan="4">No events yet this round.</td></tr>';

  const allPaid = paidCount() === MEMBERS.length;
  $("payoutBtn").disabled = !allPaid;
  $("payoutBtn").textContent = allPaid
    ? "Pay " + rp(state.pot) + " to " + nextWinner()
    : "Pay rotation winner (needs all " + MEMBERS.length + " paid)";
}

$("who").innerHTML = MEMBERS.map(m => "<option>" + m + "</option>").join("");
$("modePublic").onclick = () => { state.mode = "public"; render(); };
$("modePrivate").onclick = () => { state.mode = "private"; render(); };

$("contributeForm").addEventListener("submit", async ev => {
  ev.preventDefault();
  const who = $("who").value;
  const amount = Number($("amount").value);
  if (!(amount > 0)) { $("msg").textContent = "Enter a valid amount."; return; }
  if (who in state.paid) { $("msg").textContent = who + " already paid this round — duplicates are blocked by the fund rules."; return; }
  const res = await adapter.shieldedContribute(who, amount);
  state.paid[who] = amount;
  state.pot += amount;
  state.ledger.push({ event: "Contribution", from: who, amount, receipt: res.receipt });
  $("msg").textContent = "✓ Shielded contribution settled. Public sees only: pot " + rp(state.pot) +
    ", " + paidCount() + "/" + MEMBERS.length + " paid.";
  render();
});

$("payoutBtn").addEventListener("click", async () => {
  if (paidCount() !== MEMBERS.length) return;
  const winner = nextWinner();
  const amount = state.pot;
  const res = await adapter.shieldedPayout(winner, amount);
  state.ledger.push({ event: "Payout to " + winner, from: "fund", amount, receipt: res.receipt });
  state.won[winner] = true;
  state.paid = {};
  state.pot = 0;
  state.round += 1;
  $("msg").textContent = "🎉 " + winner + " received the pot privately. Round " + state.round + " starts — next winner: " + nextWinner() + ".";
  render();
});

$("resetBtn").addEventListener("click", () => {
  Object.assign(state, freshState());
  $("msg").textContent = "Demo reset to round 3.";
  render();
});

render();
