# fillout-bridge
Notion Worker to give Custom Agents access to Fillout/Zite.

## Install

Install the Notion cli

```bash
npm i -g ntn
```
Clone the repo
**TODO**


Set the API Key (get this from your Fillout/Zite dashboard)
```bash
ntn workers env set FILLOUT_API_KEY=sk_prod_ABC123
```
Deploy
```bash
ntn workers deploy
```