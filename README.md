# fillout-bridge
Notion Worker to give Custom Agents access to Fillout/Zite.

## Capabilities
- Fetch Forms: Returns a list of name/form id objects
- Get Form Link: Returns the the URL of the form passed to it
- Fetch Forms with Context: Returns a list of objects containing questions, scheduling info, payments, etc for all forms.


## Install

Install the Notion cli

```bash
npm i -g ntn
```
Clone the repo
```bash
git clone https://github.com/michael-masarik/fillout-bridge.git
```


Set the API Key (get this from your Fillout/Zite dashboard)
```bash
ntn workers env set FILLOUT_API_KEY=sk_prod_ABC123
```
Deploy
```bash
ntn workers deploy
```