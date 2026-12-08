# GEI demo application

A dependency-free Node.js shipping quote calculator for the Azure DevOps to GitHub migration lab. All inputs are synthetic.

Run the tests with Node.js 22 or newer:

```sh
node --test
```

Generate a sample quote:

```sh
node app.js
```

Azure Pipelines runs the tests and publishes a `sample-quote` artifact. In Azure Repos, PR validation is configured through a branch policy on `main`; after rewiring to GitHub, the YAML PR trigger runs the same tests.

The generated quote example has a subtotal of 4,900 cents and a shipping charge of 599 cents. Free shipping starts at 5,000 cents.
