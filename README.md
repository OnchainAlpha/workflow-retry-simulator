# Workflow retry simulator

**[Try the live demo →](https://onchainalpha.github.io/workflow-retry-simulator/)** · [All demos](https://onchainalpha.github.io/onchain-bureau-demos/)

The first two reads fail. **The third succeeds six seconds after the first.** See what happens when the service stays unavailable and the retry budget runs out.

[Explore Wirebrain ↗](https://wirebrain.onchainbureau.com/) · [Read the code](model.js) · [See the tests](model.test.cjs)

![A failed read at zero seconds, another at two seconds and a successful third read at six seconds.](preview.png)

**Want the rest of the code?** Join [Web3 BD Hub](https://t.me/web3bdhub) by referral or email [info@onchainbureau.com](mailto:info@onchainbureau.com?subject=GitHub%20%2F%20workflow-retry-simulator) to request access. Mention `workflow-retry-simulator` and what you’re building.

## Try it locally

[Download the demo](https://github.com/OnchainAlpha/workflow-retry-simulator/archive/refs/heads/main.zip), unzip it and open `index.html`. It runs offline without an install, login or API key.

Choose **Always fails**. Four retries after the first attempt wait 2, 4, 8 and 8 seconds, for 22 seconds total. Remove the cap and the last wait increases to 16 seconds. Switch to **Fixed** to compare four equal two-second waits.

## How it works

The initial attempt happens immediately. Each exponential delay doubles the previous uncapped delay. The optional ceiling applies to each interval separately. The simulation stops at the first success or when all retries are exhausted. The timeline bars show elapsed time, and the sum below lists individual waits.

```js
const { retryTimeline } = require("./model.js");
const run = retryTimeline({ failures: Infinity, limit: 4 });
console.log(run.attempts.length, run.elapsed); // 5 22
```

Run `node --test model.test.cjs` with Node.js 22 from this folder to check the examples.

Independent Wirebrain teaching model, unaffiliated with n8n. The example uses its own timing rules and ignores request duration and random jitter. It sends no requests and never retries a real operation.

## Go further

[Browse all Onchain Bureau and Wirebrain demos](https://github.com/OnchainAlpha/onchain-bureau-demos)

[Explore Wirebrain](https://wirebrain.onchainbureau.com/) · [Visit Onchain Bureau](https://onchainbureau.com/)
