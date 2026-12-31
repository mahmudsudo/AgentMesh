# AgentMesh

Browser-based agent manifest review assistant for developers evaluating agent networks.

## Run
Serve this directory over HTTP (for example `python -m http.server 8080`) and open localhost:8080. Inspect a manifest locally or select an HTTPS OpenAI-compatible provider, model and restricted key to ask the agent to review it. The key is not persisted; submitted text goes to the selected provider.

## Publication
The manifest, network JSON and links file are draft MVP-profile artifacts. The custom runtime currently executes a single model request only. It does not implement the full reference runtime, tool calls, peer consent or delegation. No conformance pass is claimed. The provider must allow browser CORS.

## Remaining
Integrate the reference runtime and grounded actions, verify public CORS, run the official conformance checker and test a real model request before submitting.
