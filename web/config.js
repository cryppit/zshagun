// The hosted agent was switched off on 26 Dec 2026, so the page says the demo has ended and calls nothing.
// To run it again: start the agent and a tunnel, put the tunnel's URL in `api` (and in the page's
// connect-src), set `ended` to false, and push. `npm run demo` serves its own config and still works.
export const config = {
  ended: true,
  api: null,
  agentAddress: 'utest14j43elrxtzx6umn9yzu3pp3tphzgl98gc703xzcs6t8sefhgwhaez9jv2szut7j00v0rfl03cjw0uv9dmcq2zqp3cufu7c2n254dffjfa8qcuyl7usvnktap49cyq343zryet5q5g3dz9rfwyz9a6nuxvwnrnjkzl673sjf2pglk9g5a5nszk4pj3z6z0uez37pfekrpda65sljvdfc',
};
